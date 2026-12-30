import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Terms } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-dictionary.html; edit freely */
export const metadata = pageMetadata('tool-dictionary');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Dictionary</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM terminology dictionary</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Plain definitions of the terms you meet in BEPs, standards and coordination meetings. Follow related terms to see how they fit together.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <aside className="aside" aria-label="Browse"><div><h2>Category</h2><div className="filter-list" id="d-cat" /></div></aside>
        <div>
          <div className="toolbar"><div className="grow field"><label className="visually-hidden" htmlFor="d-q">Search terms</label><input className="input" id="d-q" type="search" placeholder="Search terms and definitions" /></div></div>
          <p className="results-meta" id="d-meta" role="status" />
          <dl className="terms" id="d-list"><Terms /></dl>
        </div>
      </section>
      <PageSeo name="tool-dictionary" />
      <PageScript name="tool-dictionary" />
    </>
  );
}
