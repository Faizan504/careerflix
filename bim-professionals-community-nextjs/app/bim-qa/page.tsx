import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { QuestionList } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's questions.html; edit freely */
export const metadata = pageMetadata('questions');
export const revalidate = 60;

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>BIM Q&amp;A</h1>
            <p className="lead">Technical questions on Revit, Navisworks, Civil 3D, Dynamo, Tekla, ISO 19650 and IFC. Add the software version, a screenshot or the code you tried. The best answer is voted up and the asker marks the one that worked.</p>
            <button className="btn" type="button" id="ask-btn">Ask a question</button>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Q&amp;A views">
          <button className="tab" role="tab" id="t-questions" aria-selected="true" aria-controls="p-list" data-tab="questions">Questions</button>
          <button className="tab" role="tab" id="t-unanswered" aria-selected="false" aria-controls="p-list" data-tab="unanswered">Unanswered</button>
          <button className="tab" role="tab" id="t-tags" aria-selected="false" aria-controls="p-tags" data-tab="tags">Tags</button>
          <button className="tab" role="tab" id="t-leaders" aria-selected="false" aria-controls="p-leaders" data-tab="leaders">Leaderboard</button>
        </div>
      </div>
      <section className="container layout page-end" id="p-list" role="tabpanel" aria-labelledby="t-questions">
        <aside className="aside" aria-label="Filter questions">
          <div><h2>Category</h2><div className="filter-list" id="f-cat" /></div>
          <div><h2>Difficulty</h2><div className="filter-list" id="f-level" /></div>
          <div><h2>Status</h2><div className="filter-list" id="f-status" /></div>
        </aside>
        <div>
          <div className="toolbar">
            <div className="grow field"><label className="visually-hidden" htmlFor="q-search">Search questions</label><input className="input" id="q-search" type="search" placeholder="Search questions and tags" /></div>
            <div className="field"><label className="visually-hidden" htmlFor="q-sort">Sort by</label><select className="input" id="q-sort" /></div>
          </div>
          <p className="results-meta" id="q-meta" role="status" />
          <div id="q-list"><QuestionList /></div>
        </div>
      </section>
      <section className="container page-end" id="p-tags" role="tabpanel" aria-labelledby="t-tags" hidden><div className="grid grid-4" id="tags" /></section>
      <section className="container container--narrow page-end" id="p-leaders" role="tabpanel" aria-labelledby="t-leaders" hidden>
        <p className="muted" style={{ marginBottom: "var(--space-lg)" }}>Points: 10 for each answer, 15 more when it is accepted, 1 for each upvote received.</p>
        <div className="table-wrap"><table className="table"><thead><tr><th scope="col">Rank</th><th scope="col">Member</th><th scope="col">Answers</th><th scope="col">Accepted</th><th scope="col">Points</th></tr></thead><tbody id="leaders" /></table></div>
      </section>
      
      <dialog className="modal modal--wide" id="ask-dialog" aria-labelledby="ask-title">
        <form className="modal__in" id="ask-form" noValidate>
          <div className="modal__head"><h2 id="ask-title">Ask the community</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div>
          <div className="field"><label htmlFor="a-title">Question title</label><input className="input" id="a-title" name="title" minLength={15} maxLength={160} required /><span className="hint">Be specific: say what you tried and what happened.</span></div>
          <div className="form-grid">
            <div className="field"><label htmlFor="a-cat">Category</label><select className="input" id="a-cat" name="cat" required /></div>
            <div className="field"><label htmlFor="a-level">Difficulty</label><select className="input" id="a-level" name="level" /></div>
          </div>
          <div className="field"><label htmlFor="a-body">Details</label><textarea className="input" id="a-body" name="body" minLength={30} required /><span className="hint">Include the software version, the steps and any error message. Remove client names.</span></div>
          <div className="form-grid">
            <div className="field"><label htmlFor="a-sw">Software</label><input className="input" id="a-sw" name="sw" list="a-swl" placeholder="Revit" /><datalist id="a-swl"><option>Revit</option><option>Navisworks</option><option>AutoCAD</option><option>Civil 3D</option><option>Dynamo</option><option>Tekla Structures</option><option>Archicad</option><option>Solibri</option><option>BIM Collaborate Pro</option><option>Bentley OpenRoads</option></datalist></div>
            <div className="field"><label htmlFor="a-ver">Version</label><input className="input" id="a-ver" name="ver" placeholder="2025.2" /></div>
          </div>
          <div className="field"><label htmlFor="a-code">Code, formula or error text (optional)</label><textarea className="input mono-area" id="a-code" name="code" rows={4} spellCheck="false" placeholder="Paste a Dynamo Python node, a formula or the exact error message" /><span className="hint">Shown in a code block so the spacing stays exact.</span></div>
          <div className="field"><label htmlFor="a-shot">Screenshot (optional)</label><input className="input" id="a-shot" name="shot" type="file" accept="image/png,image/jpeg,image/webp" /><span className="hint">Resized in your browser to 1200 pixels wide. Crop out client names and title blocks first.</span><img id="a-prev" className="it-prev" alt="" hidden /></div>
          <div className="field"><label htmlFor="a-tags">Tags</label><input className="input" id="a-tags" name="tags" placeholder="Revit, Worksharing" /><span className="hint">Separate with commas. Up to five.</span></div>
          <p className="status" role="status" />
          <div className="row"><button className="btn" type="submit">Post question</button><button className="btn btn--quiet" type="button" data-close="">Cancel</button></div>
        </form>
      </dialog>
      <PageSeo name="questions" />
      <PageScript name="questions" />
    </>
  );
}
