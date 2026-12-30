import type { CSSProperties } from 'react';
import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's scope.html; edit freely */
export const metadata = pageMetadata('scope');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Scope coverage</h1>
            <p className="lead">Every requirement in the Website Strategy and Development Scope (14 December 2026), the page where you can try it in this design build, and whether it already works here or needs the live platform: a server, a database, email and file storage.</p>
            <p className="small muted">Working: you can use it now. Running on the Next.js server with its database (see the README), accounts, posts, answers, votes, groups, messages, notifications, companies, jobs and applications are shared between members and update within seconds. Needs live platform: needs email sending, file storage or the production setup.</p>
          </div>
        </div>
      </section>
      <section className="container page-end stack-xl">
        <div className="stats" style={{ "--n": "3" } as CSSProperties} id="sc-stats" />
        <div className="toolbar"><div className="grow field"><label className="visually-hidden" htmlFor="sc-q">Search requirements</label><input className="input" id="sc-q" type="search" placeholder="Search requirements, for example IFC or consent" /></div><label className="check"><input type="checkbox" id="sc-live" />{" "}Only items that need the live platform</label></div>
        <div id="sc" className="stack-xl" />
        <section aria-labelledby="road-h"><h2 id="road-h" className="h-sm">Development roadmap from the scope</h2><div className="grid grid-4" style={{ marginTop: "var(--space-md)" }} id="road" /></section>
        <section aria-labelledby="tech-h"><h2 id="tech-h" className="h-sm">Recommended technology for the live build</h2><p className="small muted">From section 12 of the scope. This design build is plain HTML, CSS and JavaScript so the client can approve it before development starts; its pages and flows map one to one onto these components.</p><div id="tech" style={{ marginTop: "var(--space-md)" }} /></section>
        <section aria-labelledby="acc-h"><h2 id="acc-h" className="h-sm">Developer acceptance checklist</h2><div id="acc" style={{ marginTop: "var(--space-md)" }} /></section>
      </section>
      <PageSeo name="scope" />
      <PageScript name="scope" />
    </>
  );
}
