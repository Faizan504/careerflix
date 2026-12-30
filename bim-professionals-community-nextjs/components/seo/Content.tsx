/* Server-rendered content for search engines and AI answer engines. Each component fills a container that the
   page script later refreshes with live, personalised data, so the HTML a crawler receives already carries the
   real text: services, process, FAQs, the BIM dictionary, shortcuts, LOD scale, tutorials, and members' public
   jobs, questions and profiles from the database. Example content is not rendered here. */
import { AG } from '@/lib/data/agency';
import { D } from '@/lib/data/data';
import { artSvg } from '@/lib/data/art';
import { to } from '@/lib/routes';
import { Icon } from '@/components/Icon';
import { findDetail } from '@/lib/seo';
import { publicItems } from '@/lib/server/api';

const Art = ({ kind, label, className = 'artbox' }: { kind: string; label: string; className?: string }) => (
  /* drawn from code, contains no user input */
  <div className={className} dangerouslySetInnerHTML={{ __html: artSvg(kind, label) }} />
);
function SvcCard({ s }: { s: any }) {
  return (
    <a className="svc" href={to.service(s.id)}>
      <Art kind={s.art} label={s.name} />
      <h3>{s.name}</h3><p>{s.short}</p><span className="more-link">Scope and deliverables</span>
    </a>
  );
}

/* ---------- agency ---------- */
export const HomeServices = () => {
  const pick = ['bim-modelling', 'coordination', 'scan-to-bim', 'cad-to-bim', '4d', '5d', 'shop-drawings', 'consulting'];
  return <>{pick.map(id => AG.services.find((s: any) => s.id === id)).filter(Boolean).map((s: any) => <SvcCard key={s.id} s={s} />)}</>;
};
export const ServiceGroups = () => (
  <>{AG.groups.map((g: any) => (
    <div className="svc-group" key={g.id}>
      <div><h3>{g.name}</h3><p>{g.line}</p></div>
      <div className="svc-grid">{AG.services.filter((s: any) => s.group === g.id).map((s: any) => <SvcCard key={s.id} s={s} />)}</div>
    </div>
  ))}</>
);
export const Why = () => <>{AG.why.map(([t, d]: string[]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}</>;
export const Flow = () => <>{AG.process.map(([t, d]: string[]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</>;
export const Models = () => (
  <>{AG.models.map((m: any) => (
    <div className="card" key={m.id}><h3 className="card__title">{m.name}</h3><p className="small">{m.line}</p><p className="small muted">Good for: {m.best}</p><a className="link small" href={'/get-a-quote?model=' + m.id}>Ask about this</a></div>
  ))}</>
);
export const Sectors = () => <>{AG.sectors.map((s: string) => <span className="tag" key={s}>{s}</span>)}</>;
export const Faq = ({ items }: { items?: [string, string][] }) => <>{(items || AG.faq).map(([q, a]: string[]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</>;

const Ticks = ({ items }: { items: string[] }) => <ul className="ticks">{items.map(t => <li key={t}><Icon name="check" /><span>{t}</span></li>)}</ul>;
export function ServiceBody({ id }: { id: string }) {
  const s = AG.services.find((x: any) => x.id === id);
  if (!s) return null;
  const roles = (s.roles || []).map((r: string) => (D.roles || []).find((x: any) => x.id === r)).filter(Boolean);
  const others = AG.services.filter((x: any) => x.group === s.group && x.id !== s.id);
  const stat = (k: string, v: string) => <div><dt className="small muted">{k}</dt><dd><b style={{ fontSize: 'var(--text-title)' }}>{v}</b></dd></div>;
  return (
    <>
      <div className="svc-hero">
        <div className="stack-lg"><h1>{s.name}</h1><p className="lead">{s.intro}</p>
          <div className="row"><a className="btn" href={'/get-a-quote?service=' + s.id}>Get a quote for this</a><a className="btn btn--quiet" href="#price">What affects the price</a></div>
        </div>
        <Art kind={s.art} label={s.name} />
      </div>
      <dl className="stats" style={{ ['--n' as string]: 3, marginTop: 'var(--space-2xl)' }}>{stat('Level of development', s.lod)}{stat('Project stages', s.stages.join(', '))}{stat('Software', s.software.join(', '))}</dl>
      <div className="cols2 section--s" style={{ paddingTop: 'var(--space-3xl)' }}>
        <div className="stack-md"><h2 className="h-sm">What you get</h2><Ticks items={s.deliverables} /></div>
        <div className="stack-md"><h2 className="h-sm">What we need from you</h2><Ticks items={s.inputs} /></div>
      </div>
      <div className="cols2" style={{ paddingTop: 'var(--space-3xl)' }}>
        <div className="stack-md"><h2 className="h-sm">Good for</h2><Ticks items={s.for} /></div>
        <div className="stack-md" id="price"><h2 className="h-sm">What affects the price</h2><Ticks items={s.price} /><p className="small muted">Every proposal shows the breakdown. There is no charge for a quote.</p></div>
      </div>
      {roles.length ? (
        <section style={{ paddingTop: 'var(--space-3xl)' }} aria-labelledby="team-h">
          <div className="head head--split"><h2 id="team-h">Who delivers it</h2><p className="lead">The roles on a typical team, staffed from the <a className="link" href="/delivery-network">delivery network</a>. Each role has a public career path.</p></div>
          <div className="models">{roles.map((r: any) => <div className="card" key={r.id}><h3 className="card__title">{r.title}</h3><p className="small">{r.does}</p><a className="link small" href={'/career-roadmap#' + r.id}>Skills for this role</a></div>)}</div>
        </section>
      ) : null}
      <section style={{ paddingTop: 'var(--space-3xl)' }} aria-labelledby="tools-h">
        <div className="head head--split"><h2 id="tools-h">The checklists we deliver against</h2><p className="lead">Free on this site, so you can check our work the same way we do.</p></div>
        <div className="row">{s.tools.map(([h, t]: string[]) => <a key={h} className="btn btn--quiet btn--sm" href={h}>{t}</a>)}</div>
      </section>
      <section className="cols2" style={{ paddingTop: 'var(--space-3xl)' }} aria-labelledby="q-h">
        <div className="stack-md"><h2 id="q-h" className="h-sm">Questions about {s.name.toLowerCase()}</h2><div className="faq"><Faq items={s.faq} /></div></div>
      </section>
      {others.length ? (
        <section style={{ paddingTop: 'var(--space-3xl)' }} aria-labelledby="o-h"><h2 id="o-h" className="h-sm" style={{ marginBottom: 'var(--space-lg)' }}>Often combined with</h2><div className="svc-grid">{others.map((o: any) => <SvcCard key={o.id} s={o} />)}</div></section>
      ) : null}
    </>
  );
}

/* ---------- technical reference ---------- */
export const Terms = () => (
  <>{[...D.terms].sort((a: any, b: any) => a.abbr.localeCompare(b.abbr)).map((t: any) => (
    <div className="term" id={t.id} key={t.id}>
      <dt><b>{t.abbr}</b>{t.name !== t.abbr ? <> <span className="muted">{t.name}</span></> : null} <span className="tag">{t.cat}</span></dt>
      <dd><p>{t.def}</p>{t.related.length ? <p className="small">Related: {t.related.map((r: string, i: number) => <span key={r}>{i ? ', ' : ''}<a className="link" href={'#' + encodeURIComponent(r)}>{r}</a></span>)}</p> : null}</dd>
    </div>
  ))}</>
);
export const Shortcuts = () => <>{D.shortcuts.map((s: any) => <li key={s.k + s.cmd}><kbd>{s.k}</kbd><span>{s.cmd}</span><span className="small muted">{s.cat}</span></li>)}</>;
export const LodScale = () => (
  <>{D.lod.map((l: any) => <li className="card lod" key={l.v}><span className="lod__v">{l.v}</span><h2 className="card__title">{l.name}</h2><p className="small">{l.def}</p><p className="small muted"><b>Example:</b> {l.eg}</p></li>)}</>
);
export const Tutorials = () => (
  <>{D.tutorials.map((t: any) => (
    <a className="card card--link" href={to.tutorial(t.id)} key={t.id}>
      <div className="row"><span className="tag tag--kind">{t.software}</span><span className="tag">{t.level}</span><span className="small muted">{t.steps.length} steps, about {t.mins} min</span></div>
      <h3 className="card__title">{t.title}</h3><p className="small muted">{t.why}</p><span className="link small">Open tutorial</span>
    </a>
  ))}</>
);
export function TutorialBody({ id }: { id: string }) {
  const t = D.tutorials.find((x: any) => x.id === id);
  if (!t) return null;
  return (
    <>
      <h1>{t.title}</h1>
      <p className="lead">{t.why}</p>
      <ol className="stack-sm">{t.steps.map((s: string, i: number) => <li key={i}>{s}</li>)}</ol>
    </>
  );
}

/* ---------- members' public content from the database ---------- */
const txt = (v: unknown, n = 400) => String(v ?? '').slice(0, n);
export async function JobList() {
  const jobs = (await safe(() => publicItems('jobs'))).filter(j => j.d.status !== 'Closed' && !j.d.closed).slice(0, 30);
  return <>{jobs.map(j => <li key={j.id} className="card"><h3 className="card__title"><a href={to.job(j.id)}>{txt(j.d.title, 120)}</a></h3><p className="small muted">{[j.d.city, j.d.country, j.d.type, j.d.mode].filter(Boolean).map(x => txt(x, 40)).join(' · ')}</p></li>)}</>;
}
export async function JobBody({ id }: { id: string }) {
  const f = await findDetail('job', id);
  if (!f || !f.rec || f.rec.ex) return null;
  const j = f.rec;
  return <div className="stack-md"><h1 style={{ maxWidth: 'none' }}>{txt(j.title, 120)}</h1><p className="small muted">{[j.city, j.country, j.type, j.mode, j.level].filter(Boolean).map(x => txt(x, 40)).join(' · ')}</p><p style={{ whiteSpace: 'pre-line' }}>{txt(j.about || j.desc, 6000)}</p>{Array.isArray(j.skills) && j.skills.length ? <div className="row">{j.skills.slice(0, 20).map((s: string) => <span className="tag" key={s}>{txt(s, 40)}</span>)}</div> : null}</div>;
}
export async function QuestionList() {
  const qs = (await safe(() => publicItems('questions'))).slice(0, 30);
  return <>{qs.map(q => <article key={q.id} className="qrow"><h3><a href={to.question(q.id)}>{txt(q.d.title, 200)}</a></h3><p className="small muted">{txt(q.d.cat, 40)}</p></article>)}</>;
}
export async function QuestionBody({ id }: { id: string }) {
  const f = await findDetail('question', id);
  if (!f || !f.rec || f.rec.ex) return null;
  const q = f.rec;
  return <article className="answer" style={{ borderBottom: 0 }}><h1 style={{ fontSize: 'var(--text-section)' }}>{txt(q.title, 200)}</h1><p style={{ whiteSpace: 'pre-line' }}>{txt(q.body, 8000)}</p></article>;
}
export async function AnswerList({ id }: { id: string }) {
  const as = (await safe(() => publicItems('answers'))).filter(a => a.d.q === id);
  return <>{as.map(a => <article key={a.id} className="answer"><p style={{ whiteSpace: 'pre-line' }}>{txt(a.d.body, 8000)}</p></article>)}</>;
}
export async function MemberHead({ id }: { id: string }) {
  const f = await findDetail('member', id);
  if (!f || !f.rec || !f.real) return null;
  const p = f.rec;
  return <div className="stack-sm"><h1>{txt(p.name, 80)}</h1>{p.headline ? <p className="lead">{txt(p.headline, 200)}</p> : null}{p.bio ? <p>{txt(p.bio, 1200)}</p> : null}</div>;
}
async function safe<T>(fn: () => Promise<T[]>): Promise<T[]> { try { return await fn(); } catch { return []; } }
