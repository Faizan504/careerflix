import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's cv-score.html; edit freely */
export const metadata = pageMetadata('cv-score');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Free BIM CV score</h1>
            <p className="lead">Paste your CV and get a deterministic 100-point score built for BIM roles, with the exact gaps to close. The same text always gets the same score. No account needed.</p>
          </div>
          <ol className="rubric card card--tint" id="weights" aria-label="How the 100 points are split" />
        </div>
      </section>
      <section className="container layout layout--right page-end">
        <form className="stack-md" id="cvf" noValidate>
          <div className="tabs" role="tablist" aria-label="Input"><button className="tab" type="button" role="tab" aria-selected="true" data-m="paste">Paste text</button><button className="tab" type="button" role="tab" aria-selected="false" data-m="file">Upload a file</button></div>
          <div className="field" id="m-paste"><label htmlFor="cv-text">Your CV</label><textarea className="input" id="cv-text" name="text" style={{ minHeight: "360px" }} placeholder="Paste the full text of your CV here" /></div>
          <div className="field" id="m-file" hidden><label htmlFor="cv-file">Your CV as a text file</label><input className="input" id="cv-file" type="file" accept=".txt,.md,text/plain" style={{ paddingTop: "12px" }} /><span className="hint">This preview reads .txt files in your browser. PDF and DOCX reading arrives with the live platform; until then, copy the text from your document and paste it.</span></div>
          <div className="row"><button className="btn" type="submit">Score my CV</button><button className="btn btn--ghost" type="button" id="sample">Try a sample CV</button><span className="small muted">Scored in your browser. Nothing is sent or kept on a server.</span></div>
          <p className="status" role="status" />
        </form>
        <aside className="aside" aria-live="polite" id="result"><div className="card"><p className="muted">Your score and the exact gaps to close will appear here.</p><p className="small">No CV yet?{" "}<a className="link" href="/bim-resume-builder">Build one free in the resume builder</a>.</p></div></aside>
      </section>
      <PageSeo name="cv-score" />
      <PageScript name="cv-score" />
    </>
  );
}
