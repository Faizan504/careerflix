import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's my-jobs.html; edit freely */
export const metadata = pageMetadata('my-jobs');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container row row--between">
          <div className="stack-sm"><h1>Applications and alerts</h1><p className="lead">Every application with its status, the roles you saved and the alerts you set. Employers change the status from their workspace and you get a notification.</p></div>{" "}
          <a className="btn btn--quiet btn--sm" href="/bim-jobs">Find roles</a>
        </div>
      </section>
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Job sections" id="jtabs">
          <button className="tab" role="tab" type="button" data-tab="applications" aria-selected="true">Applications</button>
          <button className="tab" role="tab" type="button" data-tab="saved" aria-selected="false">Saved jobs</button>
          <button className="tab" role="tab" type="button" data-tab="alerts" aria-selected="false">Alerts</button>
        </div>
      </div>
      <section className="container page-end" id="jp" />
      <PageSeo name="my-jobs" />
      <PageScript name="my-jobs" />
    </>
  );
}
