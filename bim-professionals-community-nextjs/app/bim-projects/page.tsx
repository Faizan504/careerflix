import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's projects.html; edit freely */
export const metadata = pageMetadata('projects');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Projects</h1>
            <p className="lead">Case studies from the delivery network: the brief, how the team approached it, what was handed over and what changed for the client.</p>
            <div className="row"><a className="btn" href="/get-a-quote">Start a project</a><a className="btn btn--quiet" href="/bim-services">All services</a></div>
          </div>
        </div>
      </section>
      <section className="container page-end stack-xl">
        <div className="toolbar row">
          <div className="field"><label className="small" htmlFor="f-sector">Sector</label><select className="input input--sm" id="f-sector"><option value="">All sectors</option></select></div>
          <div className="field"><label className="small" htmlFor="f-svc">Service</label><select className="input input--sm" id="f-svc"><option value="">All services</option></select></div>
          <p className="small muted" id="count" role="status" style={{ alignSelf: "end" }} />
        </div>
        <div className="cases" id="list" />
      </section>
      <PageSeo name="projects" />
      <PageScript name="projects" />
    </>
  );
}
