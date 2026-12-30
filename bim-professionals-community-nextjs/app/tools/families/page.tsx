import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-families.html; edit freely */
export const metadata = pageMetadata('tool-families');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Revit family library</li></ol></nav>
            <h1>Revit family library</h1>
            <p className="lead">Families you can use on a real project: every one states its licence and Revit version and is checked against the vetting list before it is listed. Families still in review are shown, but cannot be downloaded.</p>
          </div>
          <div className="card card--tint"><h2 className="card__title">The vetting list</h2><ol className="small stack-sm" id="vet" /></div>
        </div>
      </section>
      <section className="container page-end stack-lg">
        <div className="toolbar"><div className="grow field"><label className="visually-hidden" htmlFor="fl-q">Search families</label><input className="input" id="fl-q" type="search" placeholder="Search families" /></div><label className="visually-hidden" htmlFor="fl-v">Revit version</label><select className="input input--sm" id="fl-v" style={{ width: "auto" }} /><label className="check"><input type="checkbox" id="fl-ok" defaultChecked />{" "}Vetted only</label><button className="btn btn--sm" type="button" id="submit-btn"><svg className="ic" aria-hidden="true"><use href="#i-plus" /></svg>Submit a family</button></div>
        <p className="results-meta" id="fl-meta" role="status" />
        <div className="grid grid-3" id="fl-list" />
      </section>
      <dialog className="modal" id="fam-dialog" aria-labelledby="fam-title">
        <form className="modal__in" id="fam-form" noValidate>
          <div className="modal__head"><h2 id="fam-title">Submit a family for vetting</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div>
          <div className="field"><label htmlFor="ff-t">Family name</label><input className="input" id="ff-t" name="title" required maxLength={90} /></div>
          <div className="form-grid"><div className="field"><label htmlFor="ff-v">Saved in</label><select className="input" id="ff-v" name="version"><option>Revit 2022</option><option>Revit 2023</option><option>Revit 2024</option><option>Revit 2025</option><option>Revit 2026</option></select></div>
          <div className="field"><label htmlFor="ff-l">Licence</label><select className="input" id="ff-l" name="licence" required><option value="">Choose a licence</option><option>CC BY 4.0</option><option>CC0 (public domain)</option><option>Manufacturer licence</option></select></div></div>
          <div className="field"><label htmlFor="ff-d">What it is and its main parameters</label><textarea className="input" id="ff-d" name="desc" required minLength={20} maxLength={400} /></div>
          <div className="field"><label htmlFor="ff-f">Family file</label><input className="input" id="ff-f" name="file" type="file" accept=".rfa" required /><span className="hint">.rfa only. In the preview only the name and size are kept.</span></div>
          <label className="check consent"><input type="checkbox" name="rights" required />{" "}I made this family or have the right to share it under the licence above. It contains no client or confidential content.</label>
          <p className="status" role="status" />
          <button className="btn" type="submit" style={{ justifySelf: "start" }}>Submit for vetting</button>
        </form>
      </dialog>
      <PageSeo name="tool-families" />
      <PageScript name="tool-families" />
    </>
  );
}
