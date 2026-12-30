import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's portfolio-builder.html; edit freely */
export const metadata = pageMetadata('portfolio-builder');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Portfolio builder</li></ol></nav>
            <h1>BIM portfolio builder</h1>
            <p className="lead">Show the work behind your CV: models, drawings and coordination outputs, with your role on each. Every item has its own visibility, and nothing goes public until you confirm you have the right to share it.</p>
          </div>
          <div className="card card--tint" id="share-card" />
        </div>
      </section>
      <section className="container page-end">
        <div className="toolbar"><button className="btn" type="button" id="add"><svg className="ic" aria-hidden="true"><use href="#i-plus" /></svg>Add a portfolio item</button><a className="btn btn--quiet" href="/bim-professionals/me#portfolio"><svg className="ic" aria-hidden="true"><use href="#i-eye" /></svg>Preview public portfolio</a><button className="btn btn--ghost" type="button" id="print">Print or save as PDF</button></div>
        <p className="results-meta" id="meta" role="status" />
        <ul className="pbuild" id="items" />
      </section>
      <dialog className="modal modal--wide" id="item-dialog" aria-labelledby="it-title">
        <form className="modal__in" id="item-form" noValidate>
          <div className="modal__head"><h2 id="it-title">Portfolio item</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div>
          <div className="form-grid">
            <div className="field full"><label htmlFor="it-t">Title</label><input className="input" id="it-t" name="title" required maxLength={90} placeholder="Hospital plant room coordination" /></div>
            <div className="field"><label htmlFor="it-type">Project type</label><select className="input" id="it-type" name="type"><option>Healthcare</option><option>Residential</option><option>Commercial</option><option>Mixed-use</option><option>Education</option><option>Hospitality</option><option>Data centre</option><option>Industrial</option><option>Transport</option><option>Infrastructure</option><option>Student project</option><option>Other</option></select></div>
            <div className="field"><label htmlFor="it-stage">Output</label><select className="input" id="it-stage" name="stage"><option>Model</option><option>Drawings</option><option>Coordination report</option><option>Family or content</option><option>Script or automation</option><option>Visualisation</option><option>Data or handover</option></select></div>
            <div className="field"><label htmlFor="it-role">Your role</label><input className="input" id="it-role" name="role" maxLength={80} placeholder="MEP coordinator" /></div>
            <div className="field"><label htmlFor="it-year">Year</label><input className="input" id="it-year" name="year" inputMode="numeric" maxLength={4} placeholder="2025" /></div>
            <div className="field full"><label htmlFor="it-sw">Software</label><input className="input" id="it-sw" name="software" placeholder="Revit, Navisworks" /></div>
            <div className="field full"><label htmlFor="it-d">What you did and what changed because of it</label><textarea className="input" id="it-d" name="desc" maxLength={700} required minLength={20} /></div>
            <div className="field"><label htmlFor="it-img">Image</label><input className="input" id="it-img" name="file" type="file" accept="image/png,image/jpeg,image/webp" /><span className="hint">PNG, JPG or WebP. Resized in your browser to 1200 pixels wide.</span></div>
            <div className="field"><label htmlFor="it-alt">Describe the image</label><input className="input" id="it-alt" name="alt" maxLength={140} placeholder="Section through the plant room showing ducts and pipework" /></div>
            <div className="field full" id="it-prev" />
            <div className="field"><label htmlFor="it-vis">Who can see it</label><select className="input" id="it-vis" name="vis"><option value="private">Only me</option><option value="members">Signed-in members</option><option value="public">Anyone with my profile link</option></select></div>
          </div>
          <label className="check consent"><input type="checkbox" name="consent" />{" "}I own this work or have permission from the client and my employer to share it. I removed client names, logos and confidential information.</label>
          <p className="status" role="status" />
          <div className="row"><button className="btn" type="submit">Save item</button><span className="small muted">Without permission the item stays visible only to you.</span></div>
        </form>
      </dialog>
      <PageSeo name="portfolio-builder" />
      <PageScript name="portfolio-builder" />
    </>
  );
}
