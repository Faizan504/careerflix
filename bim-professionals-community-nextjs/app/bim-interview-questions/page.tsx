import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's interview-prep.html; edit freely */
export const metadata = pageMetadata('interview-prep');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Interview preparation</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM interview preparation</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Questions BIM interviewers ask, by role. Say your answer out loud first, then open what a strong answer covers and mark how you did. Your ratings and notes stay in this browser.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <aside className="aside stack-md" aria-label="Filter questions">
          <div className="field"><label htmlFor="ip-role">Role</label><select className="input" id="ip-role" /></div>
          <div><h2>Type</h2><div className="filter-list" id="ip-type" /></div>
          <div><h2>Show</h2><div className="filter-list" id="ip-state" /></div>
          <div className="card card--tint stack-sm"><h2 className="card__title">Practice drill</h2><p className="small muted">One random question at a time with a two-minute timer.</p><button className="btn btn--sm" type="button" id="drill">Start a drill</button></div>
        </aside>
        <div className="stack-md">
          <div className="card meter" id="ip-prog" />
          <ol className="stack-md" id="ip-list" />
        </div>
      </section>
      <dialog className="modal modal--wide" id="drill-dialog" aria-labelledby="dr-q"><div className="modal__in" id="drill-body" /></dialog>
      <PageSeo name="interview-prep" />
      <PageScript name="interview-prep" />
    </>
  );
}
