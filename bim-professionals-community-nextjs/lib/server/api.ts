/* The community server: who may read what, and every change members, employers and administrators make.
   Pages talk to it through /api/<action> (app/api/[action]/route.ts). The same rules apply to the first
   server render (lib/server/session.ts), so nothing private ever reaches a page it should not. */
import 'server-only';
import { sql } from 'drizzle-orm';
import { getDb } from './db';
import { env } from './env';
import { hashPassword, verifyPassword, newToken, sha256, rid, safeEqual } from './crypto';

/* ---------- what the client may store, and who may read it ---------- */
type Vis = 'public' | 'moderated' | 'private' | 'owner' | 'app';
type Policy = { vis: Vis; protect: string[]; create: Record<string, unknown>; admin?: boolean };
export const KINDS: Record<string, Policy> = {
  posts: { vis: 'public', protect: ['approved', 'rejected', 'pinned'], create: { approved: false, rejected: false } },
  comments: { vis: 'public', protect: [], create: {} },
  questions: { vis: 'public', protect: [], create: {} },
  answers: { vis: 'public', protect: ['accepted'], create: { accepted: false } },
  groups: { vis: 'moderated', protect: ['status'], create: { status: 'Pending review' } },
  companies: { vis: 'public', protect: ['verified', 'status'], create: { verified: false, status: 'Pending verification' } },
  jobs: { vis: 'moderated', protect: ['status', 'pending', 'verified'], create: { status: 'Pending review', pending: true } },
  resources: { vis: 'moderated', protect: ['status'], create: { status: 'Pending review' } },
  proposals: { vis: 'moderated', protect: ['status'], create: { status: 'Pending review' } },
  applications: { vis: 'app', protect: ['status', 'history'], create: { status: 'Applied' } },
  privacyRequests: { vis: 'private', protect: ['status'], create: { status: 'Open' } },
  reports: { vis: 'private', protect: ['status'], create: { status: 'Open' } },
  practical: { vis: 'private', protect: ['status', 'feedback'], create: { status: 'Pending review' } },
  notes: { vis: 'owner', protect: [], create: {} },
  contacts: { vis: 'private', protect: ['status'], create: { status: 'Open' } },
  /* agency: quote requests, delivery network applications, published projects */
  quotes: { vis: 'private', protect: ['status', 'notes'], create: { status: 'New' } },
  partners: { vis: 'private', protect: ['status', 'feedback'], create: { status: 'Pending review' } },
  cases: { vis: 'public', protect: [], create: {}, admin: true }
};
const HIDDEN = ['Pending review', 'Not approved', 'Rejected'];
/* per-member values that other members may read (after privacy filtering) */
const PUB = ['profile', 'portfolio', 'groups', 'followPeople', 'registered', 'attended', 'reacts', 'entries', 'accepted', 'attempts', 'privacy:employerSearch', 'privacy:scores'];
/* per-member values that others only see as totals */
const AGG = ['votes', 'pollVotes', 'chvotes', 'ratings', 'downloads', 'views'];
/* what administrators can read across all members, for analytics and reviews */
const ADMIN_KV = ['progress', 'attempts', 'usage:tools', 'savedJobs', 'activeDays', 'profile', 'portfolio', 'groups', 'registered', 'attended', 'entries', 'tutorialsDone'];

export class ApiError extends Error { constructor(msg: string, public status = 400) { super(msg); } }
const fail = (msg: string, status = 400): never => { throw new ApiError(msg, status); };

/* ---------- small helpers ---------- */
type Row = Record<string, any>;
type User = { id: string; email: string; pass: string; name: string; role: string; status: string; verified: number; disc: string | null; country: string | null; city: string | null; stage: string | null; created: number | null; last: number | null };
const now = () => Math.floor(Date.now() / 1000);
const ms = () => Date.now();
const str = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);
const isEmail = (s: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s) && s.length <= 160;
const J = (s: unknown) => { try { return JSON.parse(String(s)); } catch { return null; } };
const enc = (v: unknown) => JSON.stringify(v);
const isObj = (v: unknown): v is Row => !!v && typeof v === 'object' && !Array.isArray(v);

async function all(query: ReturnType<typeof sql>): Promise<Row[]> { const db = await getDb(); return db.all(query) as Promise<Row[]>; }
async function one(query: ReturnType<typeof sql>): Promise<Row | undefined> { return (await all(query))[0]; }
async function run(query: ReturnType<typeof sql>) { const db = await getDb(); await db.run(query); }

async function rev(): Promise<number> { const r = await one(sql`SELECT v FROM meta WHERE k = 'rev'`); return r ? Number(r.v) : 0; }
async function bump() { await run(sql`INSERT INTO meta (k, v) VALUES ('rev', '1') ON CONFLICT(k) DO UPDATE SET v = CAST(v AS INTEGER) + 1`); }

/* ---------- request context ---------- */
export type Ctx = { token: string | null; ip: string; https: boolean; setCookie?: { value: string; maxAge: number } };
export const COOKIE = 'bpc_s';

async function limit(ctx: Ctx, act: string, max: number, secs: number) {
  await run(sql`DELETE FROM hits WHERE ts < ${now() - 3600}`);
  const r = await one(sql`SELECT COUNT(*) AS n FROM hits WHERE ip = ${ctx.ip} AND act = ${act} AND ts > ${now() - secs}`);
  if (Number(r?.n || 0) >= max) fail('Too many attempts. Wait a few minutes and try again.', 429);
  await run(sql`INSERT INTO hits (ip, act, ts) VALUES (${ctx.ip}, ${act}, ${now()})`);
}

/* ---------- sessions ---------- */
async function startSession(ctx: Ctx, uid: string) {
  const tok = newToken(), days = env.sessionDays;
  await run(sql`INSERT INTO sessions (token, uid, expires) VALUES (${sha256(tok)}, ${uid}, ${now() + 86400 * days})`);
  ctx.setCookie = { value: tok, maxAge: 86400 * days };
}
const viewerCache = new WeakMap<Ctx, User | null>();
export async function viewer(ctx: Ctx): Promise<User | null> {
  if (viewerCache.has(ctx)) return viewerCache.get(ctx)!;
  let u: User | null = null;
  if (ctx.token && /^[a-f0-9]{64}$/.test(ctx.token)) {
    const row = await one(sql`SELECT u.* FROM sessions s JOIN users u ON u.id = s.uid WHERE s.token = ${sha256(ctx.token)} AND s.expires > ${now()}`);
    if (row) { u = row as User; if (Number(row.last || 0) < now() - 300) await run(sql`UPDATE users SET last = ${now()} WHERE id = ${row.id}`); }
  }
  viewerCache.set(ctx, u);
  return u;
}
async function needUser(ctx: Ctx): Promise<User> { const u = await viewer(ctx); if (!u) fail('Sign in first.', 401); return u!; }
const isAdmin = (u: User | null) => !!u && (u.role === 'admin' || u.role === 'moderator');

async function memberStatuses(): Promise<(uid: string, rowStatus?: string | null) => string> {
  const g = await one(sql`SELECT v FROM globals WHERE k = 'admin:members'`);
  const m = isObj(J(g?.v)) ? J(g!.v) : {};
  return (uid, rowStatus) => {
    const s = m[uid] !== undefined ? enc(m[uid]) : '';
    if (rowStatus === 'Suspended' || /suspended/i.test(s)) return 'Suspended';
    if (rowStatus === 'Restricted' || /restricted/i.test(s)) return 'Restricted';
    return 'Active';
  };
}
async function memberStatus(uid: string) {
  const f = await memberStatuses();
  const r = await one(sql`SELECT status FROM users WHERE id = ${uid}`);
  return f(uid, r?.status);
}
const publicUser = (u: User) => ({ id: u.id, name: u.name, disc: u.disc, country: u.country, city: u.city, stage: u.stage, role: u.role, verified: !!u.verified, joined: Number(u.created || 0) * 1000 });

/* ---------- reading ---------- */
async function kvOf(uid: string, k: string, d: any = null) { const r = await one(sql`SELECT v FROM kv WHERE uid = ${uid} AND k = ${k}`); return r ? J(r.v) : d; }
async function item(kind: string, id: string): Promise<{ kind: string; id: string; owner: string; data: Row } | null> {
  const r = await one(sql`SELECT * FROM items WHERE kind = ${kind} AND id = ${id}`);
  return r ? { kind: r.kind, id: r.id, owner: r.owner, data: J(r.data) || {} } : null;
}
const hiddenStatus = (d: Row) => isObj(d) && HIDDEN.includes(String(d.status ?? ''));

/* profile sections a member keeps private are removed before anyone else sees them */
function filterProfile(p: any, signedIn: boolean): Row | null {
  if (!isObj(p) || !p.public) return null;
  const pv = isObj(p.privacy) ? p.privacy : {};
  const drop: Record<string, string[]> = { contact: ['cemail', 'phone'], career: ['salary', 'targetRoles', 'targetCountries', 'workModel', 'open', 'noticePeriod', 'relocate'], resume: ['resume', 'cv'], projects: ['projects'], software: ['swl', 'software'], knowledge: ['knowledge'], skills: ['skills', 'certs', 'edu'], portfolio: ['portfolio'], professional: ['role', 'exp', 'expSet', 'employer'] };
  const o: Row = { ...p };
  for (const [sec, fields] of Object.entries(drop)) if (!pv[sec]) for (const f of fields) delete o[f];
  /* contact details, when a member shares them, are shown to signed-in members only */
  if (!signedIn) { delete o.cemail; delete o.phone; }
  return o;
}

export type ServerState = Awaited<ReturnType<typeof state>>;
export async function state(u: User | null) {
  const me = u?.id ?? null, admin = isAdmin(u);
  const statusOf = await memberStatuses();
  const out: Row = { ok: true, rev: await rev(), me: null, kv: {}, items: {}, pub: {}, agg: {}, globals: {}, members: [], msgs: [] };
  const users = (await all(sql`SELECT * FROM users`)) as User[];
  const byId: Record<string, User> = {}; users.forEach(x => { byId[x.id] = x; });
  const suspended = (id: string) => !!byId[id] && statusOf(id, byId[id].status) === 'Suspended';
  if (u) {
    out.me = { ...publicUser(u), email: u.email, status: statusOf(u.id, u.status) };
    for (const r of await all(sql`SELECT k, v FROM kv WHERE uid = ${me}`)) out.kv[r.k] = J(r.v);
  }
  /* jobs and companies decide who can read applications */
  const coOwner: Record<string, string> = {}, jobCo: Record<string, string> = {};
  for (const r of await all(sql`SELECT id, owner FROM items WHERE kind = 'companies'`)) coOwner[r.id] = r.owner;
  for (const r of await all(sql`SELECT id, data FROM items WHERE kind = 'jobs'`)) jobCo[r.id] = (J(r.data) || {}).co || '';
  for (const kind of Object.keys(KINDS)) out.items[kind] = [];
  for (const r of await all(sql`SELECT kind, id, owner, data FROM items ORDER BY created DESC, rowid DESC`)) {
    const pol = KINDS[r.kind]; if (!pol) continue;
    const own = me !== null && r.owner === me, d = J(r.data) || {};
    const ok = pol.vis === 'public' ? true
      : pol.vis === 'moderated' ? own || admin || !hiddenStatus(d)
      : pol.vis === 'private' ? own || admin
      : pol.vis === 'owner' ? own
      : own || admin || (me !== null && coOwner[jobCo[d.job ?? ''] ?? ''] === me);
    if (!ok) continue;
    if (suspended(r.owner) && !own && !admin && pol.vis !== 'app') continue;
    out.items[r.kind].push({ id: r.id, owner: r.owner, d });
  }
  /* what other members chose to share */
  const scores: Record<string, boolean> = {};
  for (const r of await all(sql`SELECT uid, v FROM kv WHERE k = 'privacy:scores'`)) scores[r.uid] = !!J(r.v);
  for (const r of await all(sql`SELECT uid, k, v FROM kv WHERE k IN (${sql.join(PUB.map(k => sql`${k}`), sql`, `)})`)) {
    if (r.uid === me || !byId[r.uid]) continue;
    let v = J(r.v);
    if (r.k === 'profile') { v = filterProfile(v, !!u); if (v === null) continue; }
    if (r.k === 'portfolio') v = (Array.isArray(v) ? v : []).filter((x: any) => isObj(x) && x.consent && x.vis === 'public');
    if (r.k === 'attempts' && !scores[r.uid]) continue;
    (out.pub[r.k] ||= {})[r.uid] = v;
  }
  /* totals from other members: votes, ratings, downloads, views */
  for (const r of await all(sql`SELECT uid, k, v FROM kv WHERE k IN (${sql.join(AGG.map(k => sql`${k}`), sql`, `)})`)) {
    if (r.uid === me) continue;
    const m = J(r.v); if (!isObj(m)) continue;
    for (const [t, val] of Object.entries(m)) {
      if (val === null || val === 0 || val === '') continue;
      const a = (out.agg[r.k] ||= {});
      if (r.k === 'downloads' || r.k === 'views') a[t] = (a[t] || 0) + (Number(val) || 0);
      else if (r.k === 'ratings') { const c = a[t] || { sum: 0, n: 0 }; c.sum += Number(val) || 0; c.n++; a[t] = c; }
      else { const key = typeof val === 'object' ? enc(val) : String(val); (a[t] ||= {})[key] = ((a[t] || {})[key] || 0) + 1; }
    }
  }
  for (const r of await all(sql`SELECT k, v FROM globals`)) out.globals[r.k] = J(r.v);
  for (const x of users) if (x.id !== me) out.members.push({ ...publicUser(x), suspended: suspended(x.id) });
  if (me) out.msgs = await all(sql`SELECT id, sender, recip, body, ts FROM msgs WHERE sender = ${me} OR recip = ${me} ORDER BY id DESC LIMIT 800`);
  if (admin) {
    const akv: Row = {};
    for (const r of await all(sql`SELECT uid, k, v FROM kv WHERE k IN (${sql.join(ADMIN_KV.map(k => sql`${k}`), sql`, `)})`)) (akv[r.k] ||= {})[r.uid] = J(r.v);
    const n = await one(sql`SELECT COUNT(*) AS n FROM msgs`);
    out.adm = { users: users.map(x => ({ ...publicUser(x), email: x.email, status: statusOf(x.id, x.status), last: Number(x.last || 0) * 1000 })), kv: akv, msgCount: Number(n?.n || 0) };
  }
  return out;
}

/* ---------- notifications made by the server ---------- */
async function note(to: string, kind: string, text: string, href = '') {
  if (!(await one(sql`SELECT 1 AS x FROM users WHERE id = ${to}`))) return;
  const pref = await kvOf(to, 'notePrefs', {});
  if (isObj(pref) && isObj(pref[kind]) && pref[kind].app === false) return;
  const id = rid('n-');
  await run(sql`INSERT INTO items (kind, id, owner, data, created, updated) VALUES ('notes', ${id}, ${to}, ${enc({ id, kind, text: text.slice(0, 300), href, ts: ms(), read: false, by: to })}, ${now()}, ${now()})`);
}
const title = (d: any) => String(d?.title ?? d?.name ?? d?.type ?? '').slice(0, 80);
async function staffIds(): Promise<string[]> { return (await all(sql`SELECT id FROM users WHERE role IN ('admin', 'moderator')`)).map(r => r.id); }

/* ---------- writing ---------- */
const LABEL: Record<string, string> = { groups: 'group', partners: 'delivery network application', quotes: 'quote request', jobs: 'job', resources: 'resource', proposals: 'event proposal', companies: 'company', practical: 'practical assessment', reports: 'report', privacyRequests: 'privacy request', posts: 'tutorial', applications: 'application' };

async function opKv(u: User, op: Row) {
  const k = str(op.k, 60);
  if (!/^[a-zA-Z][\w:.-]{0,59}$/.test(k) || k.startsWith('admin:') || k.startsWith('my:') || ['user', 'account', 'examples', 'notes', 'applications', 'reports', 'practical', 'privacyRequests'].includes(k)) fail('That value cannot be stored: ' + k);
  const v = op.v ?? null, json = enc(v);
  if (json.length > 1500000) fail('That is too large to save.');
  const old = await kvOf(u.id, k);
  if (v === null) await run(sql`DELETE FROM kv WHERE uid = ${u.id} AND k = ${k}`);
  else await run(sql`INSERT INTO kv (uid, k, v, updated) VALUES (${u.id}, ${k}, ${json}, ${now()}) ON CONFLICT(uid, k) DO UPDATE SET v = excluded.v, updated = excluded.updated`);
  if ((k === 'followPeople' || k === 'ws:requests') && Array.isArray(v)) {
    const before = new Set(Array.isArray(old) ? old : []);
    for (const t of v.filter((x: unknown) => typeof x === 'string' && !before.has(x))) {
      if (t === u.id) continue;
      if (k === 'followPeople') await note(t, 'community', u.name + ' started following you.', '/bim-professionals/' + u.id);
      else await note(t, 'jobs', u.name + ' (employer workspace) would like to contact you about a role. Reply in Messages if you want to share your details.', '/messages?to=' + u.id);
    }
  }
}

/* the same rule as clean() on the client: pick-list fields never carry markup, links are http(s) or relative */
const ENUM_K = /^(mode|level|type|mono|ftype|software|kind|cur|per|cat|status|stage|lvl|topic|workModel|sw|ver|year|role|vis)$/;
const URL_K = /(url|link|href|website|site|portfolio|img|image|shot|^web)$/i;
export function scrub(v: any, k = ''): any {
  if (Array.isArray(v)) return v.map(x => scrub(x, k));
  if (isObj(v)) { const o: Row = {}; for (const [kk, x] of Object.entries(v)) o[kk] = scrub(x, kk); return o; }
  if (typeof v !== 'string') return v;
  if (ENUM_K.test(k)) return v.replace(/[<>"'`&\\]/g, '');
  if (URL_K.test(k) && v !== '' && !/^(https?:|mailto:|data:image\/(png|jpe?g|gif|webp);|[\w./?=&%-]+$|#)/i.test(v)) return '';
  return v;
}

async function opPut(u: User, op: Row, status: string) {
  const kind = String(op.kind ?? ''), id = str(op.id, 120);
  let d = op.d;
  if (isObj(d)) d = scrub(d);
  if (!KINDS[kind] || !/^[\w:.-]{1,120}$/.test(id) || !isObj(d)) fail('Unknown item.');
  if (enc(d).length > 2500000) fail('That item is too large. Use a smaller image.');
  const pol = KINDS[kind], admin = isAdmin(u), old = await item(kind, id), me = u.id;
  if (pol.admin && !admin) fail('Only administrators can publish projects.');
  if (kind === 'partners' && !old && (await one(sql`SELECT 1 AS x FROM items WHERE kind = 'partners' AND owner = ${me} AND json_extract(data, '$.status') IN ('Pending review', 'Approved')`))) fail('You already have an application in review or approved.');
  if (status === 'Restricted' && !old && ['posts', 'comments', 'questions', 'answers', 'groups', 'resources', 'jobs'].includes(kind)) fail('Your account is restricted, so you cannot post right now.');
  if (!old) {
    if (!admin) Object.assign(d, pol.create);
    if (kind === 'applications' && d.history) d.history = [{ s: 'Applied', ts: ms() }];
    d.by = me;
    await run(sql`INSERT INTO items (kind, id, owner, data, created, updated) VALUES (${kind}, ${id}, ${me}, ${enc(d)}, ${now()}, ${now()})`);
    /* tell the people this concerns */
    if (kind === 'answers') { const qq = await item('questions', String(d.q ?? '')); if (qq && qq.owner !== me) await note(qq.owner, 'community', u.name + ' answered your question "' + title(qq.data) + '".', '/bim-qa/' + qq.id); }
    if (kind === 'comments') { const pp = await item('posts', String(d.post ?? '')); if (pp && pp.owner !== me) await note(pp.owner, 'community', u.name + ' commented on your post.', '/feed#' + pp.id); }
    if (kind === 'applications') { const jj = await item('jobs', String(d.job ?? '')); const cc = jj ? await item('companies', String(jj.data.co ?? '')) : null; if (jj && cc) await note(cc.owner, 'jobs', u.name + ' applied for ' + title(jj.data) + '.', '/workspace#applicants'); }
    if (['groups', 'jobs', 'resources', 'proposals', 'companies', 'practical', 'reports', 'privacyRequests', 'partners'].includes(kind) && !admin) {
      for (const a of await staffIds()) if (a !== me) await note(a, 'account', 'New in the review queue: ' + LABEL[kind] + (title(d) ? ' "' + title(d) + '"' : '') + '.', '/admin');
    }
    return;
  }
  const own = old.owner === me, prev = old.data;
  let nd: Row;
  if (admin) nd = d;
  else if (own) {
    nd = d;
    for (const f of pol.protect) { if (f in prev) nd[f] = prev[f]; else delete nd[f]; }
    if (kind === 'jobs' && d.status === 'Closed') { nd.status = 'Closed'; nd.closed = true; }
    if (kind === 'applications' && d.status === 'Withdrawn') { nd.status = 'Withdrawn'; nd.history = Array.isArray(d.history) ? d.history : (prev.history || []); }
  } else {
    const jj = kind === 'applications' ? await item('jobs', String(prev.job ?? '')) : null;
    const cc = jj ? await item('companies', String(jj.data.co ?? '')) : null;
    if (cc && cc.owner === me) { nd = { ...prev }; for (const f of ['status', 'history', 'u']) if (f in d) nd[f] = d[f]; }
    else return fail('You can only change your own items.');
  }
  nd.by = old.owner;
  await run(sql`UPDATE items SET data = ${enc(nd)}, updated = ${now()} WHERE kind = ${kind} AND id = ${id}`);
  /* status changes made by someone else reach the owner */
  if (!own) {
    const was = String(prev.status ?? ''), nowS = String(nd.status ?? '');
    const label = LABEL[kind] && kind !== 'reports' ? LABEL[kind] : '';
    const nk = ({ partners: 'account', quotes: 'account', jobs: 'jobs', companies: 'jobs', applications: 'jobs', practical: 'learning', resources: 'learning', proposals: 'events', privacyRequests: 'account' } as Record<string, string>)[kind] || 'community';
    const href = ({ partners: '/delivery-network', quotes: '/get-a-quote#mine', jobs: '/workspace#jobs', companies: '/workspace', applications: '/my-jobs', practical: '/bim-assessments', resources: '/resources', proposals: '/events', privacyRequests: '/settings#data', groups: '/bim-community-groups', posts: '/feed' } as Record<string, string>)[kind] || '';
    let subj = prev;
    if (kind === 'applications') { const jx = await item('jobs', String(prev.job ?? '')); subj = jx ? jx.data : {}; }
    if (label && old.owner !== 'visitor' && nowS !== '' && nowS !== was) await note(old.owner, nk, 'Your ' + label + (title(subj) ? ' "' + title(subj) + '"' : '') + ' is now: ' + nowS + '.', href);
    if (kind === 'companies' && !prev.verified && nd.verified) await note(old.owner, 'jobs', 'Your company "' + title(prev) + '" is verified. Roles you post can now be approved.', '/workspace');
    if (kind === 'posts' && !prev.approved && nd.approved) await note(old.owner, 'community', 'Your tutorial "' + title(prev) + '" was approved.', '/feed#' + id);
  }
}
async function opDel(u: User, op: Row) {
  const kind = String(op.kind ?? ''), id = str(op.id, 120);
  const old = await item(kind, id); if (!old) return;
  if (old.owner !== u.id && !isAdmin(u)) fail('You can only delete your own items.');
  await run(sql`DELETE FROM items WHERE kind = ${kind} AND id = ${id}`);
}
async function opMsg(u: User, op: Row) {
  const to = str(op.to, 64), body = str(op.body, 2000);
  if (!to || !body || to === u.id) fail('Empty message.');
  const bl = await kvOf(to, 'blocked', []);
  if (Array.isArray(bl) && bl.includes(u.id)) return; /* blocked: dropped without telling the sender */
  const recent = await one(sql`SELECT COUNT(*) AS n FROM msgs WHERE sender = ${u.id} AND recip = ${to} AND ts > ${ms() - 600000}`);
  await run(sql`INSERT INTO msgs (sender, recip, body, ts) VALUES (${u.id}, ${to}, ${body}, ${ms()})`);
  if (!Number(recent?.n)) await note(to, 'community', 'New message from ' + u.name + '.', '/messages?to=' + u.id);
}
async function opGlob(u: User, op: Row) {
  if (!isAdmin(u)) fail('Only administrators can change that.');
  const k = str(op.k, 60); if (!/^admin:[\w:.-]{1,50}$/.test(k)) fail('Unknown setting.');
  const json = enc(op.v ?? null); if (json.length > 1000000) fail('Too large.');
  await run(sql`INSERT INTO globals (k, v, updated) VALUES (${k}, ${json}, ${now()}) ON CONFLICT(k) DO UPDATE SET v = excluded.v, updated = excluded.updated`);
}
async function opMe(u: User, op: Row) {
  const lim: Record<string, number> = { name: 80, disc: 10, country: 60, city: 60, stage: 40 };
  const f: Row = {};
  for (const [k, m] of Object.entries(lim)) if (op[k] !== undefined) f[k] = str(op[k], m);
  if (f.name === '') delete f.name;
  for (const [k, v] of Object.entries(f)) await run(sql`UPDATE users SET ${sql.identifier(k)} = ${v} WHERE id = ${u.id}`);
}

/* ---------- actions ---------- */
async function register(ctx: Ctx, input: Row, asAdmin: boolean) {
  await limit(ctx, 'register', 10, 900);
  if (!asAdmin && !env.allowRegistration) fail('New sign-ups are closed at the moment.', 403);
  const email = str(input.email, 160).toLowerCase(), name = str(input.name, 80), pass = String(input.password ?? '');
  if (!isEmail(email)) fail('Enter a valid email address.');
  if (!name) fail('Enter your name.');
  if (pass.length < 8 || pass.length > 200) fail('Use a password of at least 8 characters.');
  if (await one(sql`SELECT 1 AS x FROM users WHERE email = ${email}`)) fail('That email already has an account. Sign in instead.', 409);
  const id = rid('u'), role = asAdmin ? 'admin' : 'member';
  await run(sql`INSERT INTO users (id, email, pass, name, role, status, verified, disc, country, city, stage, created, last) VALUES (${id}, ${email}, ${await hashPassword(pass)}, ${name}, ${role}, 'Active', ${asAdmin ? 1 : 0}, ${str(input.disc ?? 'crd', 10)}, ${str(input.country, 60)}, ${str(input.city, 60)}, ${str(input.stage, 40)}, ${now()}, ${now()})`);
  if (!asAdmin) await note(id, 'account', 'Welcome to BIM Professionals Community. An administrator verifies new accounts; until then everything works, but your profile shows as unverified.', '/settings#account');
  await startSession(ctx, id); await bump();
  return { ok: true, id };
}

export async function handle(action: string, method: string, ctx: Ctx, input: Row): Promise<Row> {
  switch (action) {
    case 'health': {
      const admin = await one(sql`SELECT 1 AS x FROM users WHERE role = 'admin' LIMIT 1`);
      const n = await one(sql`SELECT COUNT(*) AS n FROM users`);
      return { ok: true, registration: env.allowRegistration, checks: { node: process.version, database: true, https: ctx.https, codeSet: env.setupCode.length >= 8, admin: !!admin, members: Number(n?.n || 0) } };
    }
    case 'rev': { const u = await viewer(ctx); return { ok: true, rev: await rev(), me: u?.id ?? null }; }
    case 'state': return state(await viewer(ctx));
  }
  if (method !== 'POST') fail('Use POST.', 405);
  switch (action) {
    case 'setup': {
      await limit(ctx, 'setup', 8, 900);
      if (env.setupCode.length < 8) fail('Set SETUP_CODE in your environment first (at least 8 characters).');
      if (!safeEqual(env.setupCode, String(input.code ?? ''))) fail('That setup code does not match SETUP_CODE.', 403);
      if (await one(sql`SELECT 1 AS x FROM users WHERE role = 'admin' LIMIT 1`)) fail('An administrator already exists. Sign in instead.', 409);
      return register(ctx, input, true);
    }
    case 'register': return register(ctx, input, false);
    case 'login': {
      await limit(ctx, 'login', 12, 600);
      const u = (await one(sql`SELECT * FROM users WHERE email = ${str(input.email, 160).toLowerCase()}`)) as User | undefined;
      if (!u || !(await verifyPassword(String(input.password ?? ''), u.pass))) fail('Email or password is wrong.', 401);
      if ((await memberStatus(u!.id)) === 'Suspended') fail('This account is suspended. Contact the moderators.', 403);
      await startSession(ctx, u!.id); await run(sql`UPDATE users SET last = ${now()} WHERE id = ${u!.id}`);
      return { ok: true, id: u!.id };
    }
    case 'logout': {
      if (ctx.token) await run(sql`DELETE FROM sessions WHERE token = ${sha256(ctx.token)}`);
      ctx.setCookie = { value: '', maxAge: 0 };
      return { ok: true };
    }
    case 'contact': {
      await limit(ctx, 'contact', 6, 3600); const u = await viewer(ctx);
      const d: Row = { topic: str(input.topic, 40), name: str(input.name, 80), email: str(input.email, 160), msg: str(input.msg, 4000), extra: str(input.extra, 200), ts: ms(), status: 'Open' };
      if (!d.name || !isEmail(d.email) || d.msg.length < 20) fail('Add your name, a valid email and a message of at least 20 characters.');
      const id = rid('ct-'); d.id = id; d.by = u?.id ?? 'visitor';
      await run(sql`INSERT INTO items (kind, id, owner, data, created, updated) VALUES ('contacts', ${id}, ${u?.id ?? 'visitor'}, ${enc(d)}, ${now()}, ${now()})`);
      for (const a of await staffIds()) await note(a, 'account', 'New contact message from ' + d.name + ' (' + d.topic + ').', '/admin#inbox');
      await bump(); return { ok: true };
    }
    case 'quote': {
      await limit(ctx, 'quote', 8, 3600); const u = await viewer(ctx);
      const list = (v: unknown, n: number) => (Array.isArray(v) ? v : []).filter(x => typeof x === 'string').map(x => str(x, 60)).slice(0, n);
      let d: Row = { services: list(input.services, 12), inputs: list(input.inputs, 10), model: str(input.model, 30), title: str(input.project, 120), sector: str(input.sector, 60),
        location: str(input.location, 120), stage: str(input.stage, 40), area: str(input.area, 40), lod: str(input.lod, 40), standard: str(input.standard, 60),
        start: str(input.start, 20), deadline: str(input.deadline, 20), budget: str(input.budget, 40), msg: str(input.msg, 5000),
        name: str(input.name, 80), company: str(input.company, 120), email: str(input.email, 160), phone: str(input.phone, 40), nda: !!input.nda };
      if (!d.services.length) fail('Choose at least one service.');
      if (!d.name || !isEmail(d.email)) fail('Add your name and a valid email so we can send the proposal.');
      if (d.msg.length < 20) fail('Describe the project in at least 20 characters.');
      d = scrub(d); const id = rid('qt-'); Object.assign(d, { id, by: u?.id ?? 'visitor', status: 'New', ts: ms() });
      await run(sql`INSERT INTO items (kind, id, owner, data, created, updated) VALUES ('quotes', ${id}, ${u?.id ?? 'visitor'}, ${enc(d)}, ${now()}, ${now()})`);
      for (const a of await staffIds()) await note(a, 'account', 'New quote request from ' + d.name + (d.company ? ' (' + d.company + ')' : '') + ': ' + d.services.join(', ') + '.', '/admin#quotes');
      await bump(); return { ok: true, id };
    }
    case 'password': {
      const u = await needUser(ctx); await limit(ctx, 'password', 8, 600);
      if (!(await verifyPassword(String(input.old ?? ''), u.pass))) fail('Your current password is wrong.', 403);
      if (String(input.new ?? '').length < 8) fail('Use a new password of at least 8 characters.');
      await run(sql`UPDATE users SET pass = ${await hashPassword(String(input.new))} WHERE id = ${u.id}`);
      return { ok: true };
    }
    case 'sync': {
      const u = await needUser(ctx), st = await memberStatus(u.id);
      if (st === 'Suspended') fail('This account is suspended.', 403);
      const ops: Row[] = Array.isArray(input.ops) ? input.ops.slice(0, 200) : [];
      const errors: Row[] = [];
      for (let i = 0; i < ops.length; i++) {
        const op = ops[i] || {};
        try {
          switch (op.t) {
            case 'kv': await opKv(u, op); break;
            case 'put': await opPut(u, op, st); break;
            case 'del': await opDel(u, op); break;
            case 'msg': await opMsg(u, op); break;
            case 'glob': await opGlob(u, op); break;
            case 'me': await opMe(u, op); break;
            default: fail('Unknown change.');
          }
        } catch (e) { if (e instanceof ApiError) errors.push({ i, error: e.message }); else throw e; }
      }
      if (errors.length < ops.length) await bump();
      return { ok: true, rev: await rev(), errors };
    }
    case 'admin-user': {
      const u = await needUser(ctx); if (!isAdmin(u)) fail('Administrators only.', 403);
      const t = (await one(sql`SELECT * FROM users WHERE id = ${str(input.id, 40)}`)) as User | undefined; if (!t) fail('No such member.', 404);
      const op = String(input.op ?? ''), T = t!;
      if (op === 'verify') { await run(sql`UPDATE users SET verified = ${input.value ? 1 : 0} WHERE id = ${T.id}`); if (input.value) await note(T.id, 'account', 'Your account is verified.', '/settings#account'); }
      else if (op === 'status') {
        const v = ['Active', 'Restricted', 'Suspended'].includes(input.value) ? input.value : 'Active';
        if (T.id === u.id) fail('You cannot change your own status.');
        await run(sql`UPDATE users SET status = ${v} WHERE id = ${T.id}`);
        if (v === 'Suspended') await run(sql`DELETE FROM sessions WHERE uid = ${T.id}`);
      } else if (op === 'role') {
        if (u.role !== 'admin') fail('Only full administrators can change roles.', 403);
        if (T.id === u.id) fail('You cannot change your own role.');
        const v = ['member', 'moderator', 'admin'].includes(input.value) ? input.value : 'member';
        await run(sql`UPDATE users SET role = ${v} WHERE id = ${T.id}`);
      } else if (op === 'password') {
        const p = String(input.value ?? ''); if (p.length < 8) fail('Use at least 8 characters.');
        await run(sql`UPDATE users SET pass = ${await hashPassword(p)} WHERE id = ${T.id}`);
        await run(sql`DELETE FROM sessions WHERE uid = ${T.id}`);
      } else fail('Unknown action.');
      await bump(); return { ok: true };
    }
    case 'delete-account': {
      const u = await needUser(ctx);
      if (!(await verifyPassword(String(input.password ?? ''), u.pass))) fail('Your password is wrong.', 403);
      const admins = await one(sql`SELECT COUNT(*) AS n FROM users WHERE role = 'admin'`);
      if (u.role === 'admin' && Number(admins?.n) < 2) fail('You are the only administrator. Make someone else an administrator first.');
      if (input.keep === 'anon') {
        for (const r of await all(sql`SELECT kind, id, data FROM items WHERE owner = ${u.id} AND kind IN ('posts', 'comments', 'questions', 'answers')`)) {
          const d = J(r.data) || {}; d.by = 'deleted';
          await run(sql`UPDATE items SET owner = 'deleted', data = ${enc(d)} WHERE kind = ${r.kind} AND id = ${r.id}`);
        }
      }
      await run(sql`DELETE FROM items WHERE owner = ${u.id}`); await run(sql`DELETE FROM kv WHERE uid = ${u.id}`);
      await run(sql`DELETE FROM msgs WHERE sender = ${u.id} OR recip = ${u.id}`); await run(sql`DELETE FROM sessions WHERE uid = ${u.id}`);
      await run(sql`DELETE FROM users WHERE id = ${u.id}`);
      await bump(); ctx.setCookie = { value: '', maxAge: 0 }; return { ok: true };
    }
  }
  return fail('Unknown action.', 404);
}

/* ---------- read-only helpers for server-rendered pages, sitemap and structured data ---------- */
export async function publicItems(kind: string): Promise<{ id: string; owner: string; d: Row; created: number; updated: number }[]> {
  const pol = KINDS[kind]; if (!pol || (pol.vis !== 'public' && pol.vis !== 'moderated')) return [];
  const rows = await all(sql`SELECT id, owner, data, created, updated FROM items WHERE kind = ${kind} ORDER BY created DESC`);
  return rows.map(r => ({ id: r.id, owner: r.owner, d: J(r.data) || {}, created: Number(r.created || 0), updated: Number(r.updated || 0) })).filter(r => !hiddenStatus(r.d));
}
export async function publicProfiles(): Promise<{ id: string; name: string; profile: Row; updated: number }[]> {
  const rows = await all(sql`SELECT u.id, u.name, k.v, k.updated FROM users u JOIN kv k ON k.uid = u.id AND k.k = 'profile' WHERE u.status != 'Suspended'`);
  return rows.map(r => ({ id: r.id, name: r.name, profile: filterProfile(J(r.v), false) as Row, updated: Number(r.updated || 0) })).filter(r => r.profile);
}
