import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's assessments.html; edit freely */
export const metadata = pageMetadata('assessments');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>BIM skill assessments</h1>
            <p className="lead">Four kinds of check: software tests, skill tests, workplace scenarios and practical tasks. Multiple-choice tests mark themselves; practical tasks are self-checked against a published rubric and then reviewed. Every attempt is saved, and you choose whether your best score shows on your profile.</p>
          </div>
        </div>
      </section>
      <section className="container layout page-end">
        <aside className="aside" aria-label="Filter assessments">
          <div><h2>For</h2><div className="filter-list" id="f-role" /></div>
          <div><h2>Type</h2><div className="filter-list" id="f-type" /></div>
        </aside>
        <div className="stack-xl">
          <div><p className="results-meta" id="a-meta" role="status" /><div className="grid grid-2" id="a-list" /></div>
          <section aria-labelledby="hist-h" id="hist-wrap"><h2 className="h-sm" id="hist-h">Your results</h2><div id="hist" style={{ marginTop: "var(--space-md)" }} /></section>
          <div className="card card--tint stack-sm"><h2 className="card__title">How scores work</h2><ul className="small stack-sm"><li>Multiple-choice and scenario tests: one point per correct answer, shown as a percentage. 70% or more is a pass.</li><li>Practical tasks: you tick each rubric line you met and submit. A reviewer checks the file on the live platform; until then the result shows as Pending review.</li><li>No hidden weighting and no AI marking. The correct answers are shown after you submit.</li></ul></div>
        </div>
      </section>
      <PageSeo name="assessments" />
      <PageScript name="assessments" />
    </>
  );
}
