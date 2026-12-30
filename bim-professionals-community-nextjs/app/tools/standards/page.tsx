import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-standards.html; edit freely */
export const metadata = pageMetadata('tool-standards');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Standards comparison</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM standards comparison</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>The same ideas go by different names depending on which document your client or your last employer used. This table lines up the concepts. It is a map for conversations, not a substitute for reading the standards or your appointment documents.</p>
        </div>
      </section>
      <section className="container page-end stack-lg">
        <div className="toolbar"><div className="grow field"><label className="visually-hidden" htmlFor="sc-q">Search concepts</label><input className="input" id="sc-q" type="search" placeholder="Search: EIR, CDE, level of information need" /></div><div className="row" id="sc-g" role="group" aria-label="Topic" /></div>
        <div className="table-wrap"><table className="table stdtable">
      <thead><tr><th scope="col">Concept</th><th scope="col">ISO 19650 series</th><th scope="col">Older UK documents (BS 1192, PAS 1192)</th><th scope="col">Common US practice</th></tr></thead>
      <tbody id="sc-rows" />
      </table></div>
        <p className="small muted">Status: in the UK the BS 1192 and PAS 1192 parts listed here have been superseded by the ISO 19650 series and its UK National Annex. Many teams and older contracts still use the older terms. US projects often follow the BIMForum Level of Development Specification and owner-specific BIM requirements alongside or instead of ISO 19650.</p>
      </section>
      <PageSeo name="tool-standards" />
      <PageScript name="tool-standards" />
    </>
  );
}
