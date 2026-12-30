import type { CSSProperties } from 'react';
import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-clash.html; edit freely */
export const metadata = pageMetadata('tool-clash');

export default function Page() {
  return (
    <>
      <section className="page-head no-print">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Clash report</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>Clash detection report</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Log the clashes that need a decision, classify them, assign a discipline and track them to closure. Export to CSV or print the report for the coordination meeting.</p>
        </div>
      </section>
      <section className="container page-end stack-lg">
        <form className="card" id="meta" noValidate><div className="form-grid">
          <div className="field"><label htmlFor="c-p">Project</label><input className="input" id="c-p" name="project" placeholder="Project name" /></div>
          <div className="field"><label htmlFor="c-t">Test name</label><input className="input" id="c-t" name="test" placeholder="Ductwork vs structural framing" /></div>
          <div className="field"><label htmlFor="c-d">Report date</label><input className="input" id="c-d" name="date" type="date" /></div>
          <div className="field"><label htmlFor="c-by">Coordinator</label><input className="input" id="c-by" name="by" /></div>
        </div></form>
        <div className="stats" style={{ "--n": "4" } as CSSProperties} id="sum" />
        <div className="row no-print"><button className="btn btn--sm" type="button" id="add">Add clash</button><button className="btn btn--quiet btn--sm" type="button" id="csv">Export CSV</button><button className="btn btn--quiet btn--sm" type="button" id="print">Print or save PDF</button><button className="btn btn--ghost btn--sm" type="button" id="sample">Load sample rows</button></div>
        <div className="table-wrap"><table className="table"><thead><tr><th scope="col">ID</th><th scope="col">Level</th><th scope="col">Grid</th><th scope="col">Element A</th><th scope="col">Element B</th><th scope="col">Type</th><th scope="col">Priority</th><th scope="col">Responsible</th><th scope="col">Status</th><th scope="col">Due</th><th scope="col"><span className="visually-hidden">Remove</span></th></tr></thead><tbody id="rows" /></table></div>
      </section>
      <PageSeo name="tool-clash" />
      <PageScript name="tool-clash" />
    </>
  );
}
