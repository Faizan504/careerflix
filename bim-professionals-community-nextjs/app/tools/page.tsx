import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tools.html; edit freely */
export const metadata = pageMetadata('tools');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Free BIM tools</h1>
            <p className="lead">Twelve career tools and fifteen technical tools. They are free, they work without an account, and none of them sends your text anywhere: everything runs in your browser. Join to keep your work between visits.</p>
          </div>
        </div>
      </section>
      <section className="container page-end">
        <div className="toolbar">
          <div className="grow field"><label className="visually-hidden" htmlFor="t-q">Search tools</label><input className="input" id="t-q" type="search" placeholder="Search tools, for example IFC, resume, clash" /></div>
          <div className="chips" role="group" aria-label="Show">
            <button className="chip" type="button" data-f="all" aria-pressed="true">All</button>
            <button className="chip" type="button" data-f="career" aria-pressed="false">Career</button>
            <button className="chip" type="button" data-f="tech" aria-pressed="false">Technical</button>
            <button className="chip" type="button" data-f="used" aria-pressed="false">Used before</button>
          </div>
        </div>
        <p className="results-meta" id="t-meta" role="status" />
        <div id="t-off" />
        <div className="stack-xl">
          <section aria-labelledby="h-career" id="g-career">
            <h2 id="h-career" className="h-sm">Career tools</h2>
            <p className="small muted" style={{ marginBottom: "var(--space-md)" }}>Build your profile, resume and applications. Scores and matches are rule-based and every point is explained.</p>
            <div className="grid grid-3 toolgrid" id="l-career" />
          </section>
          <section aria-labelledby="h-tech" id="g-tech">
            <h2 id="h-tech" className="h-sm">Technical tools</h2>
            <p className="small muted" style={{ marginBottom: "var(--space-md)" }}>Checklists, templates, references and calculators for project work. Calculators state their assumptions next to the result.</p>
            <div className="grid grid-3 toolgrid" id="l-tech" />
          </section>
        </div>
        <p className="empty" id="t-empty" hidden>No tool matches that search. Try a shorter word, or{" "}<a href="/bim-qa">ask the community</a>.</p>
      </section>
      <PageSeo name="tools" />
      <PageScript name="tools" />
    </>
  );
}
