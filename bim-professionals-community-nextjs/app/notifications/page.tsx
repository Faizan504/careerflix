import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's notifications.html; edit freely */
export const metadata = pageMetadata('notifications');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container row row--between">
          <div className="stack-sm"><h1>Notifications</h1><p className="lead">Replies, application updates, job alert matches and event reminders in one place.</p></div>
          <div className="row"><button className="btn btn--quiet btn--sm" type="button" id="all-read">Mark all as read</button><a className="btn btn--ghost btn--sm" href="/settings#notifications">Notification settings</a></div>
        </div>
      </section>
      <section className="container layout page-end" id="nv">
        <aside className="aside" aria-label="Filter notifications"><div><h2>Show</h2><div className="filter-list" id="kinds" /></div></aside>
        <div className="stack-lg">
          <section aria-labelledby="h-soon" id="soon-wrap"><h2 className="h-sm" id="h-soon">Coming up and matching</h2><p className="small muted">Worked out each time you open this page from your registrations and saved job alerts. Email reminders need the live platform.</p><ul className="notes" id="soon" /></section>
          <section aria-labelledby="h-notes"><h2 className="h-sm" id="h-notes">Activity</h2><ul className="notes" id="list" /></section>
        </div>
      </section>
      <PageSeo name="notifications" />
      <PageScript name="notifications" />
    </>
  );
}
