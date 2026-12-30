import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-naming.html; edit freely */
export const metadata = pageMetadata('tool-naming');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Naming assistant</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>ISO 19650 naming assistant</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Build information container names in the UK National Annex pattern: Project, Originator, Volume or System, Level or Location, Type, Role, Number. Check your project's own naming standard for local rules.</p>
        </div>
      </section>
      <section className="container layout layout--right page-end">
        <form className="stack-lg" id="nf" noValidate>
          <div className="tool-out" id="out" aria-live="polite" />
          <p className="status" id="nstatus" role="status" />
          <div className="form-grid">
            <div className="field"><label htmlFor="n-proj">Project</label><input className="input mono" id="n-proj" name="proj" maxLength={6} defaultValue="PRJ01" /><span className="hint">2 to 6 letters or digits</span></div>
            <div className="field"><label htmlFor="n-orig">Originator</label><input className="input mono" id="n-orig" name="orig" maxLength={6} defaultValue="SEL" /><span className="hint">3 to 6 letters or digits, your organisation</span></div>
            <div className="field"><label htmlFor="n-vol">Volume or system</label><input className="input mono" id="n-vol" name="vol" maxLength={2} defaultValue="ZZ" /><span className="hint">2 characters. ZZ for several, XX for none</span></div>
            <div className="field"><label htmlFor="n-lvl">Level or location</label><input className="input mono" id="n-lvl" name="lvl" maxLength={2} defaultValue="00" /><span className="hint">2 characters. ZZ for several, XX for none</span></div>
            <div className="field"><label htmlFor="n-type">Type</label><select className="input" id="n-type" name="type" /></div>
            <div className="field"><label htmlFor="n-role">Role</label><select className="input" id="n-role" name="role" /></div>
            <div className="field"><label htmlFor="n-num">Number</label><input className="input mono" id="n-num" name="num" maxLength={6} defaultValue="0001" /><span className="hint">Padded to 6 digits</span></div>
            <div className="field"><label htmlFor="n-stat">Status (metadata)</label><select className="input" id="n-stat" name="stat" /></div>
            <div className="field"><label htmlFor="n-rev">Revision (metadata)</label><input className="input mono" id="n-rev" name="rev" defaultValue="P01" maxLength={5} /><span className="hint">P01 for preliminary, C01 for contractual</span></div>
            <div className="field"><label htmlFor="n-ext">File extension</label><input className="input mono" id="n-ext" name="ext" defaultValue="rvt" maxLength={5} /></div>
          </div>
          <div className="row"><button className="btn" type="button" id="copy">Copy name</button><button className="btn btn--quiet" type="button" id="keep">Add to my list</button><button className="btn btn--ghost" type="button" id="next">Next number</button></div>
        </form>
        <aside className="aside" aria-label="Saved names"><div className="card"><h2 className="card__title">Your names</h2><ul className="stack-sm small mono" id="saved" /><div className="row"><button className="btn btn--quiet btn--sm" type="button" id="csv">Export CSV</button><button className="btn btn--ghost btn--sm" type="button" id="clear">Clear</button></div></div></aside>
      </section>
      <PageSeo name="tool-naming" />
      <PageScript name="tool-naming" />
    </>
  );
}
