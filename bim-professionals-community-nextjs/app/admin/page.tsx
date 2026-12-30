import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's admin.html; edit freely */
export const metadata = pageMetadata('admin');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container stack-sm">
          <h1>Admin portal</h1>
          <p className="note" id="adm-note">Preview of the admin and moderator role. On the live platform only staff with the admin or moderator role can open this page, and each action is limited by role. Here it works on the examples and on what you create in this browser, so you can try both sides.</p>
        </div>
      </section>
      <section className="container layout page-end" id="adm-body">
        <aside className="aside" aria-label="Admin sections"><div className="filter-list" id="anav" /></aside>
        <div id="apanel" className="stack-lg" />
      </section>
      <PageSeo name="admin" />
      <PageScript name="admin" />
    </>
  );
}
