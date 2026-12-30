import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's saved.html; edit freely */
export const metadata = pageMetadata('saved');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container"><h1>Bookmarks</h1><p className="lead">Everything you saved: posts, questions, resources, tutorials and jobs.{" "}<span data-live-text="They follow your account on every device.">Kept on this device in the preview; on the live platform they follow your account.</span></p></div>
      </section>
      <section className="container layout page-end" id="bv">
        <aside className="aside" aria-label="Filter bookmarks"><div><h2>Show</h2><div className="filter-list" id="kinds" /></div></aside>
        <div className="stack-md">
          <div className="toolbar"><div className="grow field"><label className="visually-hidden" htmlFor="b-q">Search bookmarks</label><input className="input" id="b-q" type="search" placeholder="Search your bookmarks" /></div></div>
          <p className="results-meta" id="b-meta" role="status" />
          <ul className="notes" id="list" />
        </div>
      </section>
      <PageSeo name="saved" />
      <PageScript name="saved" />
    </>
  );
}
