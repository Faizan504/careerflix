import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's ats-checker.html; edit freely */
export const metadata = pageMetadata('ats-checker');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>ATS checker</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>ATS resume checker</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Applicant tracking systems read your resume as plain text. This check looks for the things that break that reading: missing headings, contact details they cannot find, mixed date formats, columns and rating bars. It checks the file, not you. For a quality score, use the{" "}<a className="link" href="/bim-resume-score">resume score</a>.</p>
        </div>
      </section>
      <section className="container layout layout--right page-end">
        <form className="stack-md" id="af" noValidate>
          <div className="field"><label htmlFor="af-text">Resume text</label><textarea className="input mono-area" id="af-text" name="text" required minLength={200} placeholder="Paste the text of your resume. Copy it from the PDF you send: what pastes here is close to what an ATS reads." /></div>
          <div className="form-grid">
            <div className="field"><label htmlFor="af-file">Or open a .txt file</label><input className="input" id="af-file" type="file" accept=".txt,text/plain" /><span className="hint" id="af-fname">The live platform also reads PDF and Word files.</span></div>
            <div className="field"><label htmlFor="af-job">Compare keywords with a role (optional)</label><select className="input" id="af-job" name="job" /></div>
          </div>
          <div className="field" id="jd-wrap" hidden><label htmlFor="af-jd">Job description</label><textarea className="input" id="af-jd" name="jd" placeholder="Paste the job description" /></div>
          <div className="row"><button className="btn" type="submit">Check my resume</button><button className="btn btn--ghost btn--sm" type="button" id="sample">Load a sample resume</button></div>
        </form>
        <aside className="aside" id="out" aria-live="polite"><div className="card card--tint"><h2 className="card__title">What gets checked</h2><ul className="small stack-sm"><li>Standard section headings</li><li>Email and phone near the top</li><li>One date format, with dates on every role</li><li>Columns, tables and tab layouts</li><li>Rating bars and decorative symbols</li><li>Length</li><li>Keywords from the role you are applying for</li></ul></div></aside>
      </section>
      <PageSeo name="ats-checker" />
      <PageScript name="ats-checker" />
    </>
  );
}
