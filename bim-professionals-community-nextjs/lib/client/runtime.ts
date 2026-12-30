// @ts-nocheck
/* The community runtime in the browser: store synced with /api, sign-in, search, notifications, dialogs.
   Ported from the static site's app.js. Pages reach it as window.BPC (see components/PageScript.tsx). */
export function installRuntime() {
/* BIM Professionals Community: shared behaviour for every page.
   Shared state lives on the server (/api) and syncs across open tabs (BroadcastChannel); device-only
   settings (examples switch, tool drafts) stay in localStorage. */
(function () {
  'use strict';
  const D = window.BPC_DATA;
  const PFX = 'bpc:';
  const listeners = [];
  const chan = 'BroadcastChannel' in window ? new BroadcastChannel('bpc') : null;

  /* ---------- store ----------
     Two modes. On a PHP host (api/index.php answers) everything is shared through the server and every open page
     refreshes within a few seconds. Opened as files, the site keeps state in this browser only, as a design preview. */
  const API = '/api/';
  const M = new Map();            /* key -> JSON string: what get() reads in live mode */
  let LIVE = false, S = null, MEID = null, ready_ = false;
  const readyQ = [];
  const LOCAL = /^(examples|my:unread|tool:|cv:transfer|ip:)/;    /* device-only, never sent */
  const LISTS = { 'my:posts': 'posts', 'my:comments': 'comments', 'my:questions': 'questions', 'my:answers': 'answers', 'my:groups': 'groups', 'my:companies': 'companies', 'my:jobs': 'jobs', 'my:resources': 'resources', 'my:proposals': 'proposals', notes: 'notes', applications: 'applications', 'ws:apps': 'applications', privacyRequests: 'privacyRequests', contacts: 'contacts', 'my:quotes': 'quotes', 'my:partners': 'partners', 'my:cases': 'cases' };
  const MAPS = { reports: 'reports', practical: 'practical' };
  const MERGED = { accepted: 1, entries: 1 };
  const others = {}, mapIds = {};
  const TEXT = /^(body|title|text|name|desc|about|note|detail|headline|bio|summary|code|reason|label|msg|options|opts|answer|question|comment)$/;
  function swap(v, from, to, k) {
    if (v === from && !(k && TEXT.test(k))) return to;
    if (Array.isArray(v)) return v.map(x => swap(x, from, to, k));
    if (v && typeof v === 'object') { const o = {}; for (const kk in v) o[kk] = swap(v[kk], from, to, kk); return o; }
    return v;
  }
  const toMe = v => MEID ? swap(v, MEID, 'me') : v;
  const fromMe = v => MEID ? swap(v, 'me', MEID) : v;
  const realId = id => id === 'me' ? MEID : id;
  /* content written by other members is cleaned before any page sees it: numbers stay numbers, ids stay ids, links stay web links */
  const NUM = /^(likes|helpful|insightful|votes|views|downloads|ratings|rating|ago|days|day|ts|mins|h|m|exp|min|max|pct|secs|size|kb|seats|score|u)$/;
  const IDK = /^(id|by|q|post|job|co|group|ch|with|owner|cv|disc|_k)$/;
  const URLK = /(url|link|href|website|site|portfolio|img|image|shot|^web)$/i;
  /* short pick-list fields: some pages print them as trusted labels, so markup characters never survive */
  const ENUM = /^(mode|level|type|mono|ftype|software|kind|cur|per|cat|status|stage|lvl|topic|workModel|sw|ver|year|role|vis)$/;
  function safeUrl(u) { u = String(u || '').trim(); if (/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i.test(u)) return u; if (/^(https?:\/\/|mailto:)/i.test(u) || (/^[\w./?=#&%-]+$/.test(u) && !/^[a-z]+:/i.test(u))) return u.replace(/["'<>\s]/g, encodeURIComponent); return ''; }
  function clean(v, k) {
    if (Array.isArray(v)) return k === 'poll' ? v.map(o => Array.isArray(o) ? [String(o[0] == null ? '' : o[0]), Number(o[1]) || 0] : o) : v.map(x => clean(x, k));
    if (v && typeof v === 'object') { const o = {}; for (const kk in v) o[kk] = clean(v[kk], kk); return o; }
    if (k && NUM.test(k) && typeof v !== 'boolean' && v !== null) return Number(v) || 0;
    if (k && IDK.test(k) && typeof v === 'string') return v.replace(/[^\w:.@-]/g, '');
    if (k && URLK.test(k) && typeof v === 'string') return safeUrl(v);
    if (k && ENUM.test(k) && typeof v === 'string') return v.replace(/[<>"'`&\\]/g, '');
    return v;
  }

  function get(k, d) {
    if (!LIVE || LOCAL.test(k)) { try { const v = localStorage.getItem(PFX + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
    const v = M.get(k); return v === undefined ? d : JSON.parse(v);
  }
  function set(k, v) {
    if (!LIVE || LOCAL.test(k)) {
      try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { toast('This browser blocked local storage, so changes will not be kept.'); }
    } else {
      const old = M.has(k) ? JSON.parse(M.get(k)) : undefined;
      if (v === undefined || v === null) M.delete(k); else M.set(k, JSON.stringify(v));
      push(k, old, v);
    }
    if (chan) chan.postMessage(k);
    fire(k);
  }
  function upd(k, d, fn) { const v = fn(get(k, d)); set(k, v); return v; }
  function fire(k) { listeners.forEach(fn => { try { fn(k); } catch (e) { console.error(e); } }); }
  if (chan) chan.onmessage = e => { if (LIVE && !LOCAL.test(e.data)) pull(true); else fire(e.data); };
  window.addEventListener('storage', e => { if (e.key && e.key.indexOf(PFX) === 0 && !chan) fire(e.key.slice(PFX.length)); });
  function on(fn) { listeners.push(fn); }
  function ready(fn) { if (ready_) { try { fn(); } catch (e) { console.error(e); } } else readyQ.push(fn); }

  /* ---------- live mode: turning local writes into server changes ---------- */
  let ops = [], pending = new Set(), flushT = null, busy = false;
  const byId = a => { const m = {}; (Array.isArray(a) ? a : []).forEach(x => { if (x && x.id) m[x.id] = x; }); return m; };
  function push(k, old, v) {
    if (!MEID) return;
    pending.add(k);
    if (LISTS[k]) {
      const kind = LISTS[k], a = byId(old), b = byId(v);
      Object.keys(b).forEach(id => { if (JSON.stringify(a[id]) !== JSON.stringify(b[id])) ops.push({ t: 'put', kind, id, d: fromMe(b[id]) }); });
      Object.keys(a).forEach(id => { if (!b[id]) ops.push({ t: 'del', kind, id }); });
    } else if (MAPS[k]) {
      const kind = MAPS[k], a = old || {}, b = v || {}, ids = mapIds[k] || (mapIds[k] = {});
      Object.keys(b).forEach(mk => { if (JSON.stringify(a[mk]) !== JSON.stringify(b[mk])) { const d = Object.assign({}, fromMe(b[mk])); if (!d._k) d._k = mk; ops.push({ t: 'put', kind, id: ids[mk] || (MEID + ':' + mk), d }); } });
      Object.keys(a).forEach(mk => { if (!(mk in b)) ops.push({ t: 'del', kind, id: ids[mk] || (MEID + ':' + mk) }); });
    } else if (MERGED[k]) {
      const mine = {}; const skip = others[k] || new Set();
      Object.entries(v || {}).forEach(([mk, val]) => { if (!skip.has(mk) && val !== undefined) mine[mk] = fromMe(val); });
      ops.push({ t: 'kv', k, v: mine });
    } else if (k === 'my:threads') {
      Object.entries(v || {}).forEach(([tk, t]) => { const n = ((old || {})[tk] || { msgs: [] }).msgs.length; (t.msgs || []).slice(n).forEach(m => { if (m.me && !m.sid) ops.push({ t: 'msg', to: realId(t.with), body: m.body }); }); });
    } else if (k === 'user' || k === 'account') {
      if (v && old && ['name', 'disc', 'country', 'city', 'stage'].some(f => v[f] !== old[f])) ops.push({ t: 'me', name: v.name, disc: v.disc, country: v.country, city: v.city, stage: v.stage });
    } else if (k.indexOf('admin:') === 0) {
      ops.push({ t: 'glob', k, v: fromMe(v) });
    } else {
      ops.push({ t: 'kv', k, v: fromMe(v === undefined ? null : v) });
    }
    clearTimeout(flushT); flushT = setTimeout(flush, 200);
  }
  function call(a, body) {
    return fetch(API + a, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json', 'X-BPC': '1' } : {}, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' })
      .then(r => r.text().then(t => { let j; try { j = JSON.parse(t); } catch (e) { throw new Error('The server did not answer with data (HTTP ' + r.status + ').'); } if (!r.ok || j.ok === false) { const er = new Error(j.error || ('HTTP ' + r.status)); er.status = r.status; throw er; } return j; }));
  }
  function flush() {
    if (busy) { clearTimeout(flushT); flushT = setTimeout(flush, 150); return; }
    if (!ops.length) { pending.clear(); return; }
    const send = ops; ops = []; busy = true;
    call('sync', { ops: send }).then(r => { if (r.errors && r.errors.length) toast(r.errors[0].error); })
      .catch(e => toast(e.status === 401 ? 'Your session ended. Sign in again.' : 'Could not save: ' + e.message))
      .then(() => { busy = false; if (!ops.length) pending.clear(); pull(true); });
  }
  window.addEventListener('beforeunload', () => {
    if (!ops.length || !navigator.sendBeacon) return;
    /* sendBeacon cannot set our header, so finish with a keepalive fetch instead */
    try { fetch(API + 'sync', { method: 'POST', keepalive: true, credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-BPC': '1' }, body: JSON.stringify({ ops }) }); ops = []; } catch (e) { /* ignore */ }
  });

  /* ---------- live mode: turning server state into the values pages read ---------- */
  function derive(st) {
    const V = {}; MEID = st.me ? st.me.id : null;
    if (st.me) { const u = { id: 'me', name: st.me.name, email: st.me.email, disc: st.me.disc || 'crd', country: st.me.country || '', city: st.me.city || '', stage: st.me.stage || '', joined: st.me.joined, verified: !!st.me.verified, role: st.me.role, status: st.me.status }; V.user = u; V.account = u; }
    Object.entries(st.kv || {}).forEach(([k, v]) => { if (!LOCAL.test(k)) V[k] = toMe(v); });
    Object.entries(st.globals || {}).forEach(([k, v]) => { V[k] = toMe(v); });
    const items = st.items || {};
    Object.entries(LISTS).forEach(([k, kind]) => {
      let l = (items[kind] || []).map(x => toMe(clean(Object.assign({}, x.d, { id: x.id }))));
      if (k === 'applications') l = l.filter(x => x.by === 'me'); else if (k === 'ws:apps') l = l.filter(x => x.by !== 'me');
      V[k] = l;
    });
    /* announcements from the admin portal reach every member as a notification */
    if (st.me) {
      const have = new Set(V.notes.map(n => n.id));
      (V['admin:announcements'] || []).forEach(an => { const id = 'an-' + an.ts; if (an.ts > (st.me.joined || 0) && !have.has(id)) V.notes.push({ id, kind: 'account', text: 'Announcement: ' + an.text, href: safeUrl(an.href), ts: an.ts, read: false }); });
      V.notes.sort((x, y) => (y.ts || 0) - (x.ts || 0));
    }
    Object.entries(MAPS).forEach(([k, kind]) => {
      const m = {}, ids = mapIds[k] = {};
      (items[kind] || []).forEach(x => { const d = clean(x.d); const mk = x.owner === MEID ? (d._k || x.id) : x.id; m[mk] = toMe(d); ids[mk] = x.id; });
      V[k] = m;
    });
    const qOwner = {}; (items.questions || []).forEach(x => { qOwner[x.id] = x.owner; });
    ['accepted', 'entries'].forEach(k => {
      const m = Object.assign({}, V[k] || {}), skip = others[k] = new Set();
      Object.entries((st.pub || {})[k] || {}).forEach(([uid, map]) => Object.entries(map || {}).forEach(([key, val]) => {
        if (k === 'accepted') { if (qOwner[key] === uid && !(key in m)) { m[key] = val; skip.add(key); } }
        else { const mk = uid + ':' + key; m[mk] = Object.assign({}, val, { ch: key, by: uid }); skip.add(mk); }
      }));
      V[k] = m;
    });
    const th = {};
    (st.msgs || []).slice().reverse().forEach(m => {
      const mine = m.sender === MEID, w = mine ? m.recip : m.sender, key = 'with:' + w;
      (th[key] = th[key] || { with: w, msgs: [] }).msgs.push({ me: mine, body: m.body, ts: m.ts, sid: m.id });
    });
    V['my:threads'] = th;
    return V;
  }
  function apply(st) {
    if (st.pub) Object.keys(st.pub).forEach(k => { const o = st.pub[k]; Object.keys(o).forEach(u => { o[u] = clean(o[u], k === 'profile' || k === 'entries' ? null : k); }); });
    if (st.members) st.members = st.members.map(m => clean(m));
    const prevMe = MEID, prevS = S, V = derive(st); S = st;
    const changed = [];
    /* other members' activity has no key of its own: announce it under the key pages already listen to */
    const J = v => JSON.stringify(v === undefined ? null : v);
    const P = prevS || {};
    Object.keys(Object.assign({}, (P.pub || {}), st.pub || {})).forEach(k => { if (J((P.pub || {})[k]) !== J((st.pub || {})[k])) changed.push(k); });
    Object.keys(Object.assign({}, (P.agg || {}), st.agg || {})).forEach(k => { if (J((P.agg || {})[k]) !== J((st.agg || {})[k])) changed.push(k); });
    if (J(P.members) !== J(st.members)) changed.push('profile', 'followPeople');
    if (J(P.adm) !== J(st.adm)) changed.push('adm');
    const keys = new Set(Array.from(M.keys()).concat(Object.keys(V)));
    keys.forEach(k => {
      if (pending.has(k)) return;
      const nv = V[k] === undefined ? undefined : JSON.stringify(V[k]);
      if (nv !== M.get(k)) { if (nv === undefined) M.delete(k); else M.set(k, nv); changed.push(k); }
    });
    peopleCache = null;
    if (prevMe !== MEID && ready_) changed.push('user');
    if (!ready_) return;
    Array.from(new Set(changed)).forEach(fire);
    if (changed.length) fire('live');
  }
  let pulling = null, lastRev = -1, again = false;
  function pull(force) {
    if (!LIVE) return Promise.resolve();
    if (pulling) { if (force) again = true; return pulling; }
    const go = () => call('state').then(st => { lastRev = st.rev; apply(st); });
    pulling = (force ? go() : call('rev').then(r => (r.rev !== lastRev || (r.me || null) !== MEID) ? go() : null))
      .catch(() => {}).then(() => { pulling = null; if (again) { again = false; return pull(true); } });
    return pulling;
  }
  function start() {
    const done = () => { if (ready_) return; ready_ = true; document.documentElement.classList.toggle('is-live', LIVE); readyQ.splice(0).forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); };
    if (location.protocol === 'file:' || !API) { done(); return; }
    const t = setTimeout(done, 8000);
    call('state').then(st => {
      LIVE = true; lastRev = st.rev; apply(st); clearTimeout(t); done();
      setInterval(() => { if (document.visibilityState === 'visible') pull(false); }, 4000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(false); });
    }).catch(() => { clearTimeout(t); done(); });
  }
  /* what other members shared, and totals of their votes, ratings, downloads and views */
  const pub = k => LIVE && S && S.pub && S.pub[k] ? S.pub[k] : {};
  function agg(k, id) { const a = LIVE && S && S.agg && S.agg[k]; return a && a[id] != null ? a[id] : (k === 'downloads' || k === 'views' ? 0 : k === 'ratings' ? { sum: 0, n: 0 } : {}); }
  function aggCount(k, id, val) { const a = agg(k, id); return Number(a[String(val)] || 0); }
  /* real members who did something: joined a group, registered, follow someone */
  function whoHas(k, id) { return Object.entries(pub(k)).filter(([, v]) => Array.isArray(v) ? v.includes(id) : v && typeof v === 'object' && v[id] != null && v[id] !== false).map(([u]) => u); }
  const live = () => LIVE;
  const serverState = () => S;
  let peopleCache = null;

  /* ---------- helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = p => (p || 'u') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const qs = k => { const p = window.BPC_PARAMS || {}; return p[k] != null ? String(p[k]) : new URLSearchParams(location.search).get(k); };
  const now = () => Date.now();
  const MIN = 60000, DAY = 86400000;
  /* example items carry "ago" in minutes; your items carry "ts" */
  const tsOf = o => o.ts || (now() - (o.ago || 0) * MIN - (o.days || 0) * DAY);
  function timeAgo(t) {
    const m = Math.round((now() - t) / MIN);
    if (m < 1) return 'just now';
    if (m < 60) return m + ' min ago';
    const h = Math.round(m / 60); if (h < 24) return h + (h === 1 ? ' hour ago' : ' hours ago');
    const d = Math.round(h / 24); if (d < 30) return d + (d === 1 ? ' day ago' : ' days ago');
    return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }
  const fmtDay = t => new Date(t).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  const fmtTime = t => new Date(t).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const plural = (n, a, b) => n + ' ' + (n === 1 ? a : (b || a + 's'));
  function icon(n, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }

  /* ---------- examples switch ---------- */
  /* each device can switch examples off; in live mode the default for everyone is set in the admin portal */
  const examples = () => { const v = get('examples', null); return v === null ? (LIVE ? get('admin:examples', true) !== false : true) : v; };

  /* ---------- people ---------- */
  const DISC = Object.fromEntries(D.LIVE.disciplines.map(d => [d.id, d]));
  function user() { return get('user', null); }
  function me() {
    const u = user(); if (!u) return null;
    const p = get('profile', {});
    const o = Object.assign({ id: 'me', name: u.name, city: u.city || '', country: u.country || '', disc: u.disc || 'crd', exp: 0, software: [], skills: [], bio: '', open: false, stage: u.stage || '' }, p, { id: 'me', name: p.name || u.name, me: true });
    if (Array.isArray(p.swl) && p.swl.length) o.software = p.swl.map(x => x.n);
    return o;
  }
  /* members of this site (live mode): everyone gets a byline; only public profiles appear in the directory */
  function members() {
    if (peopleCache) return peopleCache;
    const prof = pub('profile'), port = pub('portfolio');
    peopleCache = (S && S.members ? S.members : []).filter(m => !m.suspended).map(m => {
      const p = prof[m.id];
      const o = Object.assign({ id: m.id, name: m.name, city: m.city || '', country: m.country || '', disc: m.disc || 'crd', exp: 0, software: [], skills: [], bio: '', stage: m.stage || '' }, p || {}, { id: m.id, name: (p && p.name) || m.name, site: true, verified: m.verified, joined: m.joined, admin: m.role === 'admin' || m.role === 'moderator', isPublic: !!p, portfolioItems: port[m.id] || [] });
      if (p && Array.isArray(p.swl) && p.swl.length) o.software = p.swl.map(x => x.n);
      return o;
    });
    return peopleCache;
  }
  function allPeople() {
    const list = members().filter(m => m.isPublic).concat(D.LIVE.publicProfiles);
    if (examples()) list.push.apply(list, D.people);
    return list;
  }
  function person(id) {
    if (id === 'me') return me() || { id: 'me', name: 'You', disc: 'crd' };
    if (id === 'deleted') return { id, name: 'Former member', disc: 'crd' };
    return members().find(p => p.id === id) || D.LIVE.publicProfiles.concat(D.people).find(p => p.id === id) || { id, name: 'Member', disc: 'crd' };
  }
  function mono(p) {
    if (p.mono) return p.mono;
    if (p.ex) return (DISC[p.disc] || DISC.crd).code;
    return String(p.name || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }
  function label(p) { return p.ex ? p.name + (p.city ? ', ' + p.city : '') : p.name; }
  function av(p, size) {
    const d = DISC[p.disc] || DISC.crd;
    return '<span class="av ' + (size ? 'av--' + size + ' ' : '') + d.tint + '" aria-hidden="true">' + esc(mono(p)) + '</span>';
  }
  function byline(id, extra) {
    const p = person(id);
    const href = '/bim-professionals/' + encodeURIComponent(p.id);
    return '<div class="post__by">' + av(p) + '<div><a href="' + href + '"><b>' + esc(label(p)) + '</b></a><span class="post__where">' + esc(extra || (DISC[p.disc] || {}).name || '') + '</span></div></div>';
  }
  const exBadge = o => o && o.ex ? '<span class="badge badge--plain">Example</span>' : '';
  /* agency helpers */
  const svcName = id => ((window.BPC_AGENCY || { services: [] }).services.find(s => s.id === id) || { name: id }).name;
  /* delivery network: approved partners are listed in the admin:partners setting, keyed by real member id */
  const EX_PARTNERS = ['ex-mep-riyadh', 'ex-mgr-dubai', 'ex-crd-abudhabi', 'ex-fam-karachi', 'ex-vdc-newyork', 'ex-cmp-manila'];
  function isPartner(id) { const m = get('admin:partners', {}); return !!(m[realId(id)] || m[id]) || (examples() && EX_PARTNERS.includes(id)); }
  function caseCover(c, lg) {
    const team = (c.team || []).reduce((n, t) => n + (+t[1] || 0), 0);
    const cell = (k, v) => '<div><span>' + k + '</span><b>' + esc(v || 'n/a') + '</b></div>';
    return '<div class="tblock' + (lg ? ' tblock--lg' : '') + '" aria-hidden="true"><div class="tblock__top"><span class="tblock__cty">' + esc(c.country || '') + '</span><span class="tblock__city">' + esc(c.city || c.sector || 'Project') + '</span></div><div class="tblock__rows">' +
      cell('Sector', String(c.sector || '').split(' and ')[0]) + cell('LOD', String(c.lod || '').replace(/^LOD /, '').replace(/ \(.*\)$/, '')) + cell('Team', team ? team + ' people' : '') + cell('Year', c.year ? String(c.year) : '') + '</div></div>';
  }
  function caseCard(c) {
    return '<a class="case" href="/bim-projects/' + esc(c.id) + '">' + caseCover(c) + (c.ex ? '<div class="case__meta">' + exBadge(c) + '</div>' : '') + '<h3>' + esc(c.title) + '</h3><p>' + esc(c.summary) + '</p><div class="row" style="gap:var(--space-2xs)">' + c.services.map(id => '<span class="tag">' + esc(svcName(id)) + '</span>').join('') + '</div></a>';
  }

  /* ---------- merged lists: live/real + examples (when on) + yours ---------- */
  function list(kind) {
    const mine = get('my:' + kind, []);
    const ex = examples() ? (D[kind] || []) : [];
    const gone = get('admin:removed', {}), bl = get('blocked', []);
    return mine.concat(ex).filter(o => !gone[o.id] && !(o.by && bl.includes(o.by)));
  }

  /* ---------- events: dates are relative to today, times are Gulf Standard Time ---------- */
  function eventStart(e) {
    if (e.start) return e.start;
    const t = new Date(); t.setUTCHours(0, 0, 0, 0);
    return t.getTime() + e.day * DAY + ((e.h - 4) * 60 + e.m) * MIN;
  }
  function ics(e) {
    const s = eventStart(e), f = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BIM Professionals Community//Events//EN', 'BEGIN:VEVENT', 'UID:' + e.id + '@bimprofessionals.community', 'DTSTAMP:' + f(now()), 'DTSTART:' + f(s), 'DTEND:' + f(s + (e.mins || 60) * MIN), 'SUMMARY:' + e.title.replace(/[,;]/g, ' '), 'LOCATION:' + (e.where || 'Online').replace(/[,;]/g, ' '), 'DESCRIPTION:' + (e.about || '').replace(/[,;\n]/g, ' '), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    download(e.id + '.ics', txt, 'text/calendar');
  }

  /* ---------- files ---------- */
  function download(name, text, mime) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime || 'text/plain' }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const csv = rows => rows.map(r => r.map(c => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\r\n');

  /* ---------- toast ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3600);
  }

  /* ---------- join gate ---------- */
  let pendingAfterJoin = null;
  function requireUser(why, then) {
    if (user()) return true;
    pendingAfterJoin = then || null;
    const d = $('#join-dialog'); if (!d) { location.href = '/join'; return false; }
    $('#join-why', d).textContent = why || 'Join to take part. It is free for professionals.';
    d.showModal(); setTimeout(() => $('input', d).focus(), 30);
    return false;
  }
  /* sign up, sign in, sign out: real accounts in live mode, this browser only as a design preview */
  function signup(f) {
    if (!LIVE) return Promise.resolve(createUser(f));
    return call('register', { name: f.name, email: f.email, password: f.pw || f.password || '', disc: f.disc || 'crd', country: f.country || '', city: f.city || '', stage: f.stage || '' })
      .then(() => pull(true)).then(() => { if (!get('profile', null)) set('profile', defaultProfile(user())); return user(); });
  }
  function signin(email, pw) {
    if (!LIVE) {
      const acc = get('account', null);
      if (!acc || acc.email.toLowerCase() !== String(email).trim().toLowerCase()) return Promise.reject(new Error('No account with that email in this browser. Create one first.'));
      set('user', acc); return Promise.resolve(acc);
    }
    return call('login', { email, password: pw }).then(() => pull(true)).then(() => user());
  }
  function signout() {
    if (!LIVE) { localStorage.removeItem(PFX + 'user'); if (chan) chan.postMessage('user'); fire('user'); toast('Signed out. Your saved items stay in this browser.'); return; }
    call('logout', {}).catch(() => {}).then(() => { if (chan) chan.postMessage('user'); location.href = '/'; });
  }
  const defaultProfile = u => ({ name: u.name, disc: u.disc, country: u.country, city: u.city, stage: u.stage, public: false, slug: slug(u.name), privacy: { professional: true, software: true, knowledge: true, projects: true, skills: true, portfolio: true, career: false, community: true, contact: false, resume: false } });
  const isAdmin = () => { const u = user(); return !!u && (!LIVE || u.role === 'admin' || u.role === 'moderator'); };
  function createUser(f) {
    const u = { id: 'me', name: f.name.trim(), email: f.email.trim(), disc: f.disc || 'crd', country: f.country || '', city: f.city || '', stage: f.stage || '', joined: now(), verified: false };
    set('user', u); set('account', u);
    /* private by default: contact details, resume and career preferences start hidden */
    if (!get('profile', null)) set('profile', defaultProfile(u));
    notify('account', 'Welcome. Check your inbox for a verification link. In this preview you can verify from Settings.', '/settings#account');
    return u;
  }
  function validate(form) {
    let ok = true;
    $$('[required]', form).forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)) || (i.minLength > 0 && i.value.length < i.minLength);
      i.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad && ok) { i.focus(); ok = false; }
    });
    return ok;
  }

  /* ---------- search index ---------- */
  function searchIndex() {
    const idx = [];
    const add = (t, href, kind, extra) => idx.push({ t, href, kind, s: (t + ' ' + (extra || '')).toLowerCase() });
    (window.BPC_PAGES || []).forEach(pg => add(pg[0], pg[1], 'Page', pg[2]));
    const AG = window.BPC_AGENCY;
    if (AG) { AG.services.forEach(v => add(v.name, '/bim-services/' + v.id, 'BIM service', v.short + ' ' + v.software.join(' '))); if (examples()) AG.cases.forEach(c => add(c.title, '/bim-projects/' + c.id, 'Project', c.sector + ' ' + c.city)); }
    (D.tutorials || []).forEach(t => add(t.title, '/bim-learning/tutorials/' + t.id, 'Tutorial', t.software));
    (D.roles || []).forEach(r => add(r.title + ' career path', '/career-roadmap#' + r.id, 'Career role', r.skills.join(' ')));
    list('questions').forEach(q => add(q.title, '/bim-qa/' + q.id, 'Question', q.cat + ' ' + (q.tags || []).join(' ')));
    D.groups.forEach(g => add(g.name, '/bim-community-groups/' + g.id, 'Group', g.desc));
    list('events').forEach(e => add(e.title, '/events#' + e.id, 'Event', e.kind));
    if (examples()) {
      D.jobs.forEach(j => add(j.title + ' at ' + company(j.co).name, '/bim-jobs/' + j.id, 'Job', j.city + ' ' + j.skills.join(' ')));
      D.companies.forEach(c => add(c.name, '/companies/' + c.id, 'Company', c.type + ' ' + c.city));
      D.paths.forEach(p => add(p.title, '/bim-learning/courses/' + p.id, 'Learning path', p.lessons.join(' ')));
      D.resources.forEach(r => add(r.title, '/resources#' + r.id, 'Resource', r.cat));
      D.challenges.forEach(c => add(c.title, '/challenges#' + c.id, 'Challenge', c.cat));
    }
    allPeople().forEach(p => add(label(p), '/bim-professionals/' + p.id, 'Professional', (p.skills || []).join(' ') + ' ' + (p.software || []).join(' ')));
    D.terms.forEach(t => add(t.abbr + ': ' + t.name, '/tools/dictionary#' + encodeURIComponent(t.id), 'Term', t.def));
    D.shortcuts.forEach(s => add(s.k + ' ' + s.cmd, '/revit-shortcuts?q=' + s.k, 'Revit shortcut'));
    return idx;
  }
  /* groups: the directory plus groups members proposed (approved ones are public; your own pending ones show only to you) */
  function allGroups() { const k = get('admin:groupKinds', {}); return D.groups.concat(get('my:groups', []).filter(g => g.status === 'Approved' || g.by === 'me')).map(g => k[g.id] ? Object.assign({}, g, { kind: k[g.id] }) : g); }
  function company(id) { return D.companies.find(c => c.id === id) || get('my:companies', []).find(c => c.id === id) || { id, name: 'Company', mono: 'CO', disc: 'crd' }; }

  function initSearch() {
    const d = $('#search-dialog'); if (!d) return;
    const inp = $('#gsearch-input', d), out = $('#gsearch-results', d);
    let idx = null, sel = -1;
    function open() { idx = searchIndex(); d.showModal(); inp.value = ''; render(); setTimeout(() => inp.focus(), 20); }
    function render() {
      const q = inp.value.trim().toLowerCase();
      if (!q) { out.innerHTML = '<p>Search questions, groups, events, jobs, people, tools, terms and Revit shortcuts.</p>'; return; }
      const words = q.split(/\s+/);
      const hits = idx.filter(i => words.every(w => i.s.indexOf(w) > -1)).slice(0, 24);
      sel = hits.length ? 0 : -1;
      out.innerHTML = hits.length ? hits.map((h, i) => '<a href="' + esc(h.href) + '" role="option" aria-selected="' + (i === 0) + '"><span>' + esc(h.t) + '</span><small>' + esc(h.kind) + '</small></a>').join('') : '<p>Nothing matches "' + esc(inp.value) + '". Try a software name or a discipline.</p>';
    }
    inp.addEventListener('input', render);
    inp.addEventListener('keydown', e => {
      const items = $$('a', out); if (!items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach((a, i) => a.setAttribute('aria-selected', i === sel)); items[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && sel > -1) { e.preventDefault(); location.href = items[sel].getAttribute('href'); }
    });
    $$('[data-open-search]').forEach(b => b.addEventListener('click', open));
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
      else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); open(); }
    });
  }


  /* ---------- notifications (in-app; email is sent by the live platform) ---------- */
  function notes() { const n = get('notes', []); return Array.isArray(n) ? n : []; }
  function notify(kind, text, href) {
    const pref = get('notePrefs', {})[kind];
    if (pref && pref.app === false) return;
    upd('notes', [], l => [{ id: uid('n'), kind, text, href: href || '', ts: now(), read: false }].concat(Array.isArray(l) ? l : []).slice(0, 80));
  }

  /* ---------- following, blocking, bookmarks ---------- */
  const follows = () => get('followPeople', []);
  function toggleFollow(id) { return upd('followPeople', [], l => l.includes(id) ? l.filter(x => x !== id) : l.concat(id)).includes(id); }
  const blocked = () => get('blocked', []);
  function block(id, on_) { upd('blocked', [], l => on_ === false ? l.filter(x => x !== id) : (l.includes(id) ? l : l.concat(id))); }
  const isSaved = id => get('bookmarks', []).some(b => b.id === id);
  function toggleSave(item) { const was = isSaved(item.id); upd('bookmarks', [], l => was ? l.filter(b => b.id !== item.id) : l.concat(Object.assign({ ts: now() }, item))); return !was; }

  /* ---------- reporting: goes to the moderation queue in the admin portal ---------- */
  const REASONS = ['Spam or advertising', 'Harassment or abuse', 'Misinformation or unsafe technical advice', 'Unauthorised or confidential content', 'Fake job or employer', 'Something else'];
  let reportTarget = null;
  function report(target) {
    if (!requireUser('Join to report content to the moderators.')) return;
    reportTarget = target;
    const d = $('#report-dialog'); $('#report-what', d).textContent = target.title || 'This item';
    $('#report-form', d).reset(); d.showModal();
  }
  function initReport() {
    const f = $('#report-form'); if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault(); const t = reportTarget; if (!t) return;
      const reason = (new FormData(f)).get('reason'); if (!reason) { toast('Pick a reason.'); return; }
      upd('reports', {}, m => { m[t.id] = { id: t.id, kind: t.kind, title: t.title, href: t.href || '', by: t.by || '', reason, detail: f.detail.value.trim(), ts: now(), status: 'Open' }; return m; });
      $('#report-dialog').close(); toast('Reported. It is in the moderation queue. Moderators never see your private messages unless you report them.');
    });
  }

  /* ---------- profile completeness: one definition used everywhere ---------- */
  const has = (v, n) => Array.isArray(v) ? v.length >= (n || 1) : !!(v && String(v).trim());
  const PROFILE_SECTIONS = [
    { id: 'personal', label: 'Personal', w: 10, ok: p => has(p.name) && has(p.headline) && (has(p.city) || has(p.country)), tip: 'Add a headline and where you are based.' },
    { id: 'professional', label: 'Professional', w: 12, ok: p => has(p.disc) && has(p.role) && p.expSet && has(p.workModel), tip: 'Add your current role, years in BIM and preferred work model.' },
    { id: 'software', label: 'Software', w: 12, ok: p => has(p.swl, 3), tip: 'List at least three tools with your proficiency.' },
    { id: 'knowledge', label: 'BIM knowledge', w: 10, ok: p => has(p.knowledge, 3), tip: 'Tick at least three standards or practices you work with.' },
    { id: 'projects', label: 'Project experience', w: 14, ok: p => (p.projects || []).some(x => has(x.role) && has(x.resp)), tip: 'Add a project with your role and responsibilities.' },
    { id: 'skills', label: 'Skills and credentials', w: 12, ok: p => has(p.skills, 5) && (has(p.certs) || has(p.edu)), tip: 'Add five skills and a certification or your education.' },
    { id: 'portfolio', label: 'Portfolio', w: 12, ok: p => get('portfolio', []).some(x => x.consent) || has(p.portfolio), tip: 'Publish one portfolio item or add a portfolio link.' },
    { id: 'career', label: 'Career preferences', w: 8, ok: p => has(p.targetRoles) && (has(p.targetCountries) || has(p.workModel)), tip: 'Add the roles and countries you are aiming for.' },
    { id: 'about', label: 'About you', w: 10, ok: p => String(p.bio || '').trim().length >= 80, tip: 'Write a short summary of at least 80 characters.' }
  ];
  function completeness(p) {
    p = p || get('profile', {});
    const secs = PROFILE_SECTIONS.map(s => ({ id: s.id, label: s.label, w: s.w, tip: s.tip, ok: !!s.ok(p) }));
    return { pct: secs.reduce((a, s) => a + (s.ok ? s.w : 0), 0), secs };
  }

  /* ---------- achievements: earned from what you actually did ---------- */
  function achievements() {
    const prog = get('progress', {}), at = get('attempts', {});
    const pathsDone = (D.paths || []).filter(x => (prog[x.id] || []).length === x.lessons.length).length;
    const passed = Object.values(at).some(l => l.some(a => a.pct >= 70));
    const list_ = [
      ['profile', 'Profile builder', 'Profile at least 80% complete', completeness().pct >= 80],
      ['portfolio', 'On show', 'Published a portfolio item', get('portfolio', []).some(x => x.consent && x.vis === 'public')],
      ['post', 'First post', 'Shared something in the feed', get('my:posts', []).some(x => x.by === 'me')],
      ['ask', 'Curious', 'Asked a question', get('my:questions', []).some(x => x.by === 'me')],
      ['answer', 'Helper', 'Answered a question', get('my:answers', []).some(x => x.by === 'me')],
      ['groups', 'Connected', 'Joined three groups', get('groups', []).length >= 3],
      ['event', 'In the room', 'Attended an event', get('attended', []).length > 0],
      ['path', 'Finisher', 'Completed a course', pathsDone > 0],
      ['assess', 'Tested', 'Scored 70% or more in an assessment', passed],
      ['challenge', 'Challenger', 'Entered a challenge', Object.keys(get('entries', {})).some(k => k.indexOf(':') < 0)],
      ['tools', 'Tool user', 'Used five free tools', Object.keys(get('usage:tools', {})).length >= 5]
    ];
    return list_.map(([id, name, how, ok]) => ({ id, name, how, ok }));
  }

  const slug = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 60);
  function money(n, cur) { return (cur ? cur + ' ' : '') + Number(n).toLocaleString(); }
  function salaryText(s) { if (!s) return ''; return s.cur + ' ' + Number(s.min).toLocaleString() + ' to ' + Number(s.max).toLocaleString() + ' a ' + s.per; }

  /* ---------- tools: usage counts and the admin on/off switch ---------- */
  function initTool() {
    const t = document.body.dataset.tool; if (!t) return;
    upd('usage:tools', {}, m => { m[t] = (m[t] || 0) + 1; return m; });
    if (get('admin:toolsOff', []).includes(t)) {
      const m = $('main'); if (m) m.insertAdjacentHTML('afterbegin', '<div class="container"><p class="note" role="status" style="margin-top:var(--space-lg)">An administrator has switched this tool off for maintenance. You can still read the page, but it may not work as expected.</p></div>');
    }
  }
  function initActivity() { if (!user()) return; const d = new Date().toISOString().slice(0, 10); const a = get('activeDays', []); if (!a.includes(d)) set('activeDays', a.concat(d).slice(-120)); }

  /* ---------- header account area ---------- */
  function renderAccount() {
    const box = $('#account'); if (!box) return;
    const u = user();
    const unread = get('my:unread', 0);
    if (!u) {
      box.innerHTML = '<a class="signin" href="/join#signin">Sign in</a><a class="btn btn--sm btn--join" href="/join">Join free</a>';
    } else {
      const p = me();
      const n = notes().filter(x => !x.read).length;
      box.innerHTML = '<a class="icon-btn bell" href="/notifications" aria-label="Notifications' + (n ? ', ' + n + ' unread' : '') + '">' + icon('bell') + (n ? '<span class="bell__n" aria-hidden="true">' + (n > 9 ? '9+' : n) + '</span>' : '') + '</a>' +
        '<details class="more user-menu"><summary aria-label="Your account">' + av(p, 'sm') + '</summary><div class="dropdown">' +
        '<a href="/dashboard">Dashboard</a><a href="/profile">Edit profile</a><a href="/bim-professionals/me">View public profile</a><a href="/bim-portfolio-builder">Portfolio</a><a href="/my-jobs">Applications and saved jobs</a><a href="/saved">Bookmarks</a><a href="/messages">Messages</a><a href="/settings">Settings and privacy</a><hr>' +
        '<a href="/workspace">Employer workspace</a>' + (isAdmin() ? '<a href="/admin">Admin portal</a>' : '') + '<hr>' +
        '<button type="button" id="signout">Sign out</button></div></details>';
      $('#signout').addEventListener('click', signout);
    }
    void unread;
  }

  /* ---------- preview pill ---------- */
  function renderPill() {
    const p = $('#preview-pill'); if (!p) return;
    const on_ = examples();
    $('span', p).textContent = on_ ? 'Showing example content for design review' : 'Showing live data only';
    $('button', p).textContent = on_ ? 'Hide examples' : 'Show examples';
  }

  /* ---------- dialogs: close buttons, outside click ---------- */
  function initDialogs() {
    $$('dialog').forEach(d => {
      d.addEventListener('click', e => { if (e.target === d) d.close(); });
      $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
    });
    const jf = $('#join-quick');
    if (jf) jf.addEventListener('submit', e => {
      e.preventDefault(); if (!validate(jf)) return;
      const btn = $('button[type=submit]', jf); btn.disabled = true;
      signup(Object.fromEntries(new FormData(jf))).then(() => {
        $('#join-dialog').close(); toast(LIVE ? 'Welcome to the community.' : 'Welcome. Your account is saved in this browser for the preview.');
        if (pendingAfterJoin) { const f = pendingAfterJoin; pendingAfterJoin = null; f(); }
      }).catch(er => { const st = $('#join-quick-status'); if (st) { st.textContent = er.message; st.className = 'status is-error'; } else toast(er.message); }).then(() => { btn.disabled = false; });
    });
  }

  /* ---------- reveal + loader ---------- */
  function initReveal() {
    const els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }
  function initLoader() {
    const l = $('#loader'); if (!l) return;
    if (sessionStorage.getItem('bpc-loaded')) return;
    sessionStorage.setItem('bpc-loaded', '1');
    l.classList.add('is-on');
    const steps = $$('[data-step]', l).map(s => s.textContent); const out = $('.loader__step', l); let i = 0;
    out.textContent = steps[0];
    const tick = setInterval(() => { i = (i + 1) % steps.length; out.textContent = steps[i]; }, 450);
    const t0 = performance.now();
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const loaded = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }));
    const lift = () => { clearInterval(tick); l.classList.add('is-done'); setTimeout(() => l.remove(), 900); };
    Promise.race([Promise.all([fonts, loaded]), new Promise(r => setTimeout(r, 3000))]).then(() => setTimeout(lift, Math.max(0, 1400 - (performance.now() - t0))));
  }

  /* ---------- live feed hook (to be connected to the platform API) ---------- */
  const LIVE_FEED = ''; /* e.g. 'https://bimprofessionals.community/api/public/stats' returning {members, jobs, questions} */
  function initLiveFeed() {
    const el = $('#live'); if (!el || !LIVE_FEED) return;
    const pull = () => fetch(LIVE_FEED, { headers: { accept: 'application/json' } }).then(r => r.ok ? r.json() : null).then(j => {
      if (!j) return; el.hidden = false;
      $$('[data-live]', el).forEach(n => { if (j[n.dataset.live] != null) n.textContent = Number(j[n.dataset.live]).toLocaleString(); });
    }).catch(() => {});
    pull(); setInterval(pull, 60000);
  }

  /* ---------- boot ---------- */
  function boot() {
    document.documentElement.classList.add('js');
    initDialogs(); initSearch(); initLoader(); initLiveFeed(); initReport();
    ready(() => { if (LIVE) $$('[data-live-text]').forEach(el => { el.textContent = el.dataset.liveText; }); renderAccount(); renderPill(); initReveal(); initTool(); initActivity(); });
    const mb = $('#menu-btn'), mn = $('#mnav');
    if (mb) mb.addEventListener('click', () => { const o = mn.hidden; mn.hidden = !o; mb.setAttribute('aria-expanded', String(o)); });
    const pill = $('#preview-pill button');
    if (pill) pill.addEventListener('click', () => { set('examples', !examples()); fire('examples'); toast(examples() ? 'Example content is back on.' : 'Examples hidden. You are seeing only live data and your own activity.'); });
    document.addEventListener('click', e => { $$('details.more[open]').forEach(d => { if (!d.contains(e.target)) d.removeAttribute('open'); }); });
    on(k => { if (k === 'user' || k === 'profile' || k === 'notes') renderAccount(); if (k === 'examples' || k === 'admin:examples') renderPill(); });
  }

  window.BPC = { svcName, caseCard, caseCover, EX_PARTNERS, isPartner, safeUrl, ready, live, serverState, pub, agg, aggCount, whoHas, members, signup, signin, signout, isAdmin, call, pull, realId, allGroups, D, get, set, upd, on, $, $$, esc, uid, qs, now, MIN, DAY, tsOf, timeAgo, fmtDay, fmtTime, plural, icon, examples, user, me, person, allPeople, label, av, byline, exBadge, DISC, list, company, eventStart, ics, download, csv, toast, requireUser, createUser, validate, notes, notify, follows, toggleFollow, blocked, block, isSaved, toggleSave, report, REASONS, completeness, PROFILE_SECTIONS, achievements, slug, money, salaryText };
  boot();
  start();
})();

}
