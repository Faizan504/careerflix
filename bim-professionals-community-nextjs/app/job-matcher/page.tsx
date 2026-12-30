import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's job-matcher.html; edit freely */
export const metadata = pageMetadata('job-matcher');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Job matcher</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM job matcher</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Pick a role from the board or paste any job description. The match uses four factors with fixed weights, shows the reason for every point and updates as soon as you correct your profile.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <aside className="aside stack-md" aria-label="Choose a role">
          <div className="tabs" role="tablist" aria-label="Source" style={{ marginBottom: "0" }}><button className="tab" role="tab" type="button" aria-selected="true" data-src="board">From the board</button><button className="tab" role="tab" type="button" aria-selected="false" data-src="paste">Paste a role</button></div>
          <div id="src-board" className="stack-sm"><label className="visually-hidden" htmlFor="jm-q">Filter roles</label><input className="input input--sm" id="jm-q" type="search" placeholder="Filter roles" /><div className="filter-list" id="jm-list" /></div>
          <form id="src-paste" className="stack-sm" hidden noValidate>
            <div className="field"><label htmlFor="jm-title">Role title</label><input className="input" id="jm-title" name="title" placeholder="BIM Coordinator" /></div>
            <div className="field"><label htmlFor="jm-jd">Job description</label><textarea className="input" id="jm-jd" name="jd" required placeholder="Paste the description. Skills we recognise are picked out." /></div>
            <div className="form-grid">
              <div className="field"><label htmlFor="jm-disc">Discipline</label><select className="input" id="jm-disc" name="disc" /></div>
              <div className="field"><label htmlFor="jm-level">Level</label><select className="input" id="jm-level" name="level" defaultValue="Mid"><option>Junior</option><option>Mid</option><option>Senior</option><option>Lead</option></select></div>
              <div className="field"><label htmlFor="jm-mode">Work model</label><select className="input" id="jm-mode" name="mode"><option>On-site</option><option>Hybrid</option><option>Remote</option></select></div>
              <div className="field"><label htmlFor="jm-country">Country</label><input className="input" id="jm-country" name="country" placeholder="UAE" /></div>
            </div>
            <button className="btn btn--sm" type="submit">Match this role</button>
          </form>
        </aside>
        <div className="stack-lg" id="res" />
      </section>
      <PageSeo name="job-matcher" />
      <PageScript name="job-matcher" />
    </>
  );
}
