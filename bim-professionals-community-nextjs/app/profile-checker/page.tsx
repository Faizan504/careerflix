import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's profile-checker.html; edit freely */
export const metadata = pageMetadata('profile-checker');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Profile checker</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>Profile completeness checker</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Nine sections, each with a fixed weight that adds up to 100. A section counts only when it meets the rule shown next to it, so you always know why your score is what it is.</p>
        </div>
      </section>
      <section className="container layout layout--right page-end">
        <div className="stack-lg" id="chk" />
        <aside className="aside" id="side" />
      </section>
      <PageSeo name="profile-checker" />
      <PageScript name="profile-checker" />
    </>
  );
}
