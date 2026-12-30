import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-deliverables.html; edit freely */
export const metadata = pageMetadata('tool-deliverables');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Deliverables checklist</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM deliverables checklist</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>The deliverables a discipline usually owes at each stage. Your appointment and BEP decide the real list, so treat this as a starting point: generate it, delete what does not apply and add what your contract asks for.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <form className="aside stack-md no-print" id="opts" aria-label="Checklist options">
          <div className="field"><label htmlFor="d-d">Discipline</label><select className="input" id="d-d" name="disc"><option value="arc">Architecture</option><option value="str">Structure</option><option value="mep">MEP</option><option value="inf">Infrastructure</option></select></div>
          <fieldset className="stack-sm" style={{ border: "0", padding: "0", margin: "0" }}><legend className="label" style={{ fontWeight: "600" }}>Stages</legend>
            <label className="check"><input type="checkbox" name="s" defaultValue="Concept" defaultChecked />{" "}Concept</label><label className="check"><input type="checkbox" name="s" defaultValue="Detailed design" defaultChecked />{" "}Detailed design</label><label className="check"><input type="checkbox" name="s" defaultValue="Construction" defaultChecked />{" "}Construction</label><label className="check"><input type="checkbox" name="s" defaultValue="Handover" defaultChecked />{" "}Handover</label></fieldset>
          <label className="check"><input type="checkbox" name="common" defaultChecked />{" "}Include items common to every discipline</label>
          <button className="btn" type="submit">Generate checklist</button>
        </form>
        <div id="list" />
      </section>
      <PageSeo name="tool-deliverables" />
      <PageScript name="tool-deliverables" />
    </>
  );
}
