import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's workspace.html; edit freely */
export const metadata = pageMetadata('workspace');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container row row--between">
          <div className="stack-sm"><h1>Employer workspace</h1><p className="lead" id="ws-lead">Set up your company, post roles, review applicants and search members who agreed to be found.</p></div>
          <div id="ws-badge" />
        </div>
      </section>
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Workspace sections" id="wtabs">
          <button className="tab" role="tab" type="button" data-tab="company" aria-selected="true">Company profile</button>
          <button className="tab" role="tab" type="button" data-tab="jobs" aria-selected="false">Jobs</button>
          <button className="tab" role="tab" type="button" data-tab="applicants" aria-selected="false">Applicants</button>
          <button className="tab" role="tab" type="button" data-tab="search" aria-selected="false">Candidate search</button>
        </div>
      </div>
      <section className="container page-end" id="wp" />
      <PageSeo name="workspace" />
      <PageScript name="workspace" />
    </>
  );
}
