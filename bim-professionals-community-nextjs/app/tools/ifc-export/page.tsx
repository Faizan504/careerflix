import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-ifc-export.html; edit freely */
export const metadata = pageMetadata('tool-ifc-export');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>IFC export checklist</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>IFC export checklist</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Most IFC problems are found by the person receiving the file. These checks find them first: agreed settings before you export, software-specific steps, and a look at the result in a viewer that is not the one you exported from.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <form className="aside stack-md no-print" id="opts" aria-label="Checklist options">
          <div className="field"><label htmlFor="i-s">Exporting from</label><select className="input" id="i-s" name="sw"><option value="rvt">Revit</option><option value="ac">Archicad</option><option value="tk">Tekla Structures</option><option value="c3d">Civil 3D</option></select></div>
          <div className="field"><label htmlFor="i-v">Schema agreed in the BEP</label><select className="input" id="i-v" name="ver"><option>IFC4</option><option>IFC2x3</option><option>IFC4.3</option></select><span className="hint">IFC4.3 adds roads, rail, bridges and ports.</span></div>
          <label className="check"><input type="checkbox" name="ids" />{" "}The client supplied an IDS file</label>
          <button className="btn" type="submit">Generate checklist</button>
        </form>
        <div id="list" />
      </section>
      <PageSeo name="tool-ifc-export" />
      <PageScript name="tool-ifc-export" />
    </>
  );
}
