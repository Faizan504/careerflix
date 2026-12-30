import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-bep.html; edit freely */
export const metadata = pageMetadata('tool-bep');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>BEP template and checklist</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM execution plan template and checklist</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Generate the sections a BEP should cover for your appointment, following the structure of ISO 19650-2. Tick items as you write them and keep notes on who owns each one.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <form className="aside stack-md no-print" id="opts" aria-label="Checklist options">
          <div className="field"><label htmlFor="b-type">Project type</label><select className="input" id="b-type" name="type"><option>Building</option><option>Healthcare</option><option>Infrastructure</option><option>Interior fit-out</option></select></div>
          <div className="field"><label htmlFor="b-phase">BEP stage</label><select className="input" id="b-phase" name="phase"><option>Pre-appointment</option><option>Post-appointment</option></select></div>
          <fieldset className="stack-sm" style={{ border: "0", padding: "0", margin: "0" }}><legend className="label" style={{ fontWeight: "600" }}>Disciplines</legend>
            <label className="check"><input type="checkbox" name="d" defaultValue="arc" defaultChecked />{" "}Architecture</label><label className="check"><input type="checkbox" name="d" defaultValue="str" defaultChecked />{" "}Structural</label><label className="check"><input type="checkbox" name="d" defaultValue="mep" defaultChecked />{" "}MEP</label><label className="check"><input type="checkbox" name="d" defaultValue="civ" />{" "}Civil</label><label className="check"><input type="checkbox" name="d" defaultValue="fm" />{" "}Facilities handover</label></fieldset>
          <button className="btn" type="submit">Generate checklist</button>
          <div className="card card--tint stack-sm"><h2 className="card__title">BEP template</h2><p className="small muted">A Word document with every section heading and a prompt for what to write, following the same ISO 19650-2 structure. Uses the project type and stage you chose.</p><button className="btn btn--quiet btn--sm" type="button" id="tpl"><svg className="ic" aria-hidden="true"><use href="#i-download" /></svg>Download template (.doc)</button></div>
        </form>
        <div id="list" />
      </section>
      <PageSeo name="tool-bep" />
      <PageScript name="tool-bep" />
    </>
  );
}
