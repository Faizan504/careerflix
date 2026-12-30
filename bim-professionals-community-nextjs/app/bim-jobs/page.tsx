import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Photo, PhotoCredits } from '@/components/Photo';
import { JobList } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's jobs.html; edit freely */
export const metadata = pageMetadata('jobs');
export const revalidate = 60;

export default function Page() {
  return (
    <>
      <section className="page-head page-head--photo">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Your next BIM role starts here</h1>
            <p className="lead">BIM, Revit, VDC, digital construction and coordination roles, screened for BIM relevance. Filter by discipline, role, country, experience and work model, see the salary when the employer publishes it, and see exactly why each role does or does not fit your profile.</p>
          </div>
          <Photo k="hvac-room" cls="eager" caption="Coordination roles from design office to plant room" />
        </div>
      </section>
      <section className="container layout page-end">
        <aside className="aside" aria-label="Filter jobs">
          <div className="field"><label htmlFor="j-q">Role, skill or company</label><input className="input" id="j-q" type="search" placeholder="Navisworks, BIM manager" /></div>
          <div className="field"><label htmlFor="j-disc">Discipline</label><select className="input" id="j-disc" /></div>
          <div className="field"><label htmlFor="j-role">Role</label><select className="input" id="j-role"><option value="">Any role</option><option value="modeller">BIM modeller</option><option value="coordinator">BIM coordinator</option><option value="manager">BIM manager</option><option value="vdc">VDC engineer</option><option value="engineer|specialist">BIM engineer or specialist</option><option value="computational|dynamo">Computational BIM</option><option value="family">Family creator</option><option value="asset|information">Asset information</option></select></div>
          <div className="field"><label htmlFor="j-level">Experience</label><select className="input" id="j-level"><option value="">Any level</option><option>Junior</option><option>Mid</option><option>Senior</option><option>Lead</option></select></div>
          <div className="field"><label htmlFor="j-mode">Work model</label><select className="input" id="j-mode"><option value="">Any</option><option>On-site</option><option>Hybrid</option><option>Remote</option></select></div>
          <div className="field"><label htmlFor="j-country">Country</label><select className="input" id="j-country" /></div>
          <label className="check"><input type="checkbox" id="j-saved" />{" "}Saved roles only</label>
          <label className="check"><input type="checkbox" id="j-pay" />{" "}Salary published</label>
          <label className="check"><input type="checkbox" id="j-ver" />{" "}Verified employers only</label>
          <button className="btn btn--quiet btn--sm" type="button" id="alert-btn">Create an alert for this search</button>
          <div id="alerts" />
        </aside>
        <div>
          <div className="toolbar"><p className="results-meta" id="j-meta" role="status" style={{ margin: "0" }} /><label className="visually-hidden" htmlFor="j-sort">Sort</label><select className="input input--sm" id="j-sort" style={{ width: "auto", marginLeft: "auto" }}><option>Newest</option><option>Best match</option></select></div>
          <ul className="stack-md" id="j-list"><JobList /></ul>
        </div>
      </section>
      <PageSeo name="jobs" />
      <PhotoCredits keys={["hvac-room"]} />
      <PageScript name="jobs" />
    </>
  );
}
