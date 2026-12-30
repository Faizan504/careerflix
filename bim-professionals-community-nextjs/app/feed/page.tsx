import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's feed.html; edit freely */
export const metadata = pageMetadata('feed');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Community feed</h1>
            <p className="lead">Insights, project write-ups, tutorials, polls and career stories from members. Filter by the twelve community topics, or only the people you follow. Anyone can read; join to post, react, vote and comment.</p>
          </div>
        </div>
      </section>
      <section className="container layout page-end">
        <aside className="aside" aria-label="Filter the feed">
          <div><h2>Show</h2><div className="filter-list" id="scope" /></div>
          <div><h2><label htmlFor="f-topic">Topic</label></h2><select className="input input--sm" id="f-topic" /></div>
          <div><h2>Post type</h2><div className="filter-list" id="kinds" /></div>
          <div><h2>Groups you joined</h2><div className="filter-list" id="mygroups" /></div>
          <div><h2>Top contributors</h2><p className="small muted">Posts, answers and accepted answers. Counted from what is on this page, so you can check it.</p><ol className="stack-sm" id="top" style={{ marginTop: "var(--space-sm)" }} /></div>
        </aside>
        <div className="stack-lg">
          <div id="composer" />
          <p className="results-meta" id="feed-meta" role="status" />
          <div className="stack-md" id="feed" />
        </div>
      </section>
      <PageSeo name="feed" />
      <PageScript name="feed" />
    </>
  );
}
