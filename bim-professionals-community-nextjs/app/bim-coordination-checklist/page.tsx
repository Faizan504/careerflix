import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-coordination.html; edit freely */
export const metadata = pageMetadata('tool-coordination');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Coordination checklist</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM coordination checklist</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>One coordination cycle, from model drop to closed issues. Pick your platform and the parts of the cycle you run, then tick through it each week and keep the record.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <form className="aside stack-md no-print" id="opts" aria-label="Checklist options">
          <div className="field"><label htmlFor="c-p">Coordination platform</label><select className="input" id="c-p" name="plat"><option value="nw">Navisworks Manage</option><option value="acc">Autodesk Construction Cloud or BIM Collaborate Pro</option><option value="sol">Solibri</option><option value="any">Other or mixed</option></select></div>
          <fieldset className="stack-sm" style={{ border: "0", padding: "0", margin: "0" }}><legend className="label" style={{ fontWeight: "600" }}>Parts of the cycle</legend>
            <label className="check"><input type="checkbox" name="c" defaultValue="Before the meeting" defaultChecked />{" "}Before the meeting</label><label className="check"><input type="checkbox" name="c" defaultValue="In the meeting" defaultChecked />{" "}In the meeting</label><label className="check"><input type="checkbox" name="c" defaultValue="After the meeting" defaultChecked />{" "}After the meeting</label></fieldset>
          <button className="btn" type="submit">Generate checklist</button>
          <p className="small muted">Pair it with the{" "}<a className="link" href="/tools/clash">clash report template</a>{" "}and the{" "}<a className="link" href="/tools/raci">responsibility matrix</a>.</p>
        </form>
        <div id="list" />
      </section>
      <PageSeo name="tool-coordination" />
      <PageScript name="tool-coordination" />
    </>
  );
}
