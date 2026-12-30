import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's salary-explorer.html; edit freely */
export const metadata = pageMetadata('salary-explorer');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Salary explorer</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM salary explorer</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Pay ranges from job listings on this site where the employer chose to publish them. Nothing is estimated or converted: each range is shown in the currency and period the employer used, and listings without pay are counted, not guessed.</p>
        </div>
      </section>
      <section className="container page-end stack-lg">
        <div className="toolbar">
          <div className="field"><label htmlFor="se-country">Country</label><select className="input input--sm" id="se-country" /></div>
          <div className="field"><label htmlFor="se-disc">Discipline</label><select className="input input--sm" id="se-disc" /></div>
          <div className="field"><label htmlFor="se-level">Level</label><select className="input input--sm" id="se-level"><option value="">Any level</option><option>Junior</option><option>Mid</option><option>Senior</option><option>Lead</option></select></div>
        </div>
        <p className="results-meta" id="se-meta" role="status" />
        <div id="se-out" className="stack-lg" />
        <p className="small muted">Employers post more pay ranges when candidates ask for them. When you post a role in the{" "}<a className="link" href="/workspace">employer workspace</a>, add the range.</p>
      </section>
      <PageSeo name="salary-explorer" />
      <PageScript name="salary-explorer" />
    </>
  );
}
