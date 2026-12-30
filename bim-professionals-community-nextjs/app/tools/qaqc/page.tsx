import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-qaqc.html; edit freely */
export const metadata = pageMetadata('tool-qaqc');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>QA/QC checklist</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM QA/QC checklist</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>The checks to run before a model leaves your team. Pick the discipline and the review categories, then tick them off and export the record.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <form className="aside stack-md no-print" id="opts" aria-label="Checklist options">
          <div className="field"><label htmlFor="q-d">Discipline</label><select className="input" id="q-d" name="disc"><option value="arc">Architecture</option><option value="str">Structural</option><option value="mep">MEP</option><option value="civ">Civil</option></select></div>
          <fieldset className="stack-sm" style={{ border: "0", padding: "0", margin: "0" }}><legend className="label" style={{ fontWeight: "600" }}>Review categories</legend>
            <label className="check"><input type="checkbox" name="c" defaultValue="Model setup" defaultChecked />{" "}Model setup</label><label className="check"><input type="checkbox" name="c" defaultValue="Geometry" defaultChecked />{" "}Geometry</label><label className="check"><input type="checkbox" name="c" defaultValue="Data" defaultChecked />{" "}Data</label><label className="check"><input type="checkbox" name="c" defaultValue="Documentation" defaultChecked />{" "}Documentation</label><label className="check"><input type="checkbox" name="c" defaultValue="Coordination" defaultChecked />{" "}Coordination</label></fieldset>
          <button className="btn" type="submit">Generate checklist</button>
        </form>
        <div id="list" />
      </section>
      <PageSeo name="tool-qaqc" />
      <PageScript name="tool-qaqc" />
    </>
  );
}
