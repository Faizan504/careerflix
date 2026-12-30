import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's resources.html; edit freely */
export const metadata = pageMetadata('resources');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>BIM resource library</h1>
            <p className="lead">Approved families, scripts, templates, checklists and sample models from the community. Browse freely; join to download, rate and bookmark.</p>
            <div className="row"><a className="btn" href="#upload">Upload a resource</a><a className="btn btn--quiet" href="/tools">Free BIM tools</a></div>
          </div>
        </div>
      </section>
      <section className="container layout">
        <aside className="aside" aria-label="Filter resources"><div><h2>Category</h2><div className="filter-list" id="r-cat" /></div></aside>
        <div>
          <div className="toolbar">
            <div className="grow field"><label className="visually-hidden" htmlFor="r-q">Search resources</label><input className="input" id="r-q" type="search" placeholder="Search resources" /></div>
            <label className="visually-hidden" htmlFor="r-sw">Software</label><select className="input" id="r-sw" style={{ width: "auto" }} />
            <label className="visually-hidden" htmlFor="r-ft">File type</label><select className="input" id="r-ft" style={{ width: "auto" }} />
            <label className="visually-hidden" htmlFor="r-sort">Sort by</label><select className="input" id="r-sort" style={{ width: "auto" }} />
            <label className="check"><input type="checkbox" id="r-bm" />{" "}Bookmarked</label>
          </div>
          <p className="results-meta" id="r-meta" role="status" />
          <div className="grid grid-2" id="r-list" />
        </div>
      </section>
      <section className="container container--narrow section page-end" id="upload" aria-labelledby="up-h">
        <h2 id="up-h">Share a resource</h2>
        <p className="lead" style={{ marginTop: "var(--space-sm)" }}>Uploads are checked by moderators before they appear for everyone. Remove client names and project data first.</p>
        <form className="formcard" id="up-form" style={{ marginTop: "var(--space-lg)" }} noValidate>
          <div className="form-grid">
            <div className="field full"><label htmlFor="u-t">Title</label><input className="input" id="u-t" name="title" required minLength={6} /></div>
            <div className="field"><label htmlFor="u-c">Category</label><select className="input" id="u-c" name="cat" required /></div>
            <div className="field"><label htmlFor="u-s">Software</label><input className="input" id="u-s" name="software" placeholder="Revit 2025" required /></div>
            <div className="field full"><label htmlFor="u-d">What it does</label><textarea className="input" id="u-d" name="desc" required minLength={20} /></div>
            <div className="field full"><label htmlFor="u-f">File</label><input className="input" id="u-f" name="file" type="file" required style={{ paddingTop: "12px" }} /><span className="hint" data-live-text="File storage comes with the full platform. For now only the name and size are shared, and moderators review the listing.">Up to 25 MB. In this preview the file stays on your computer: only its name and size are recorded.</span></div>
          </div>
          <label className="check"><input type="checkbox" name="rights" required />{" "}I made this or have the right to share it, and it contains no client data</label>
          <p className="status" role="status" />
          <button className="btn" type="submit" style={{ justifySelf: "start" }}>Submit for review</button>
        </form>
      </section>
      <PageSeo name="resources" />
      <PageScript name="resources" />
    </>
  );
}
