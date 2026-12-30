import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { QuestionBody, AnswerList } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's question.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;
export async function generateMetadata({ params }: Props) {
  return detailMetadata('question', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container container--narrow page-end" id="qv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "0" }}><ol className="crumbs"><li><a href="/bim-qa">BIM Q&amp;A</a></li><li id="crumb-cat" /></ol></nav>
        <div id="question"><QuestionBody id={id} /></div>
        <h2 className="section--s" style={{ paddingTop: "var(--space-2xl)", fontSize: "clamp(1.4rem,1.2rem + 0.8vw,1.9rem)" }} id="ans-h" />
        <div id="answers"><AnswerList id={id} /></div>
        <form className="composer" id="answer-form" style={{ marginTop: "var(--space-xl)" }} noValidate>
          <h3>Your answer</h3>
          <div className="field"><label className="visually-hidden" htmlFor="ans-body">Your answer</label><textarea className="input" id="ans-body" name="body" minLength={20} placeholder="Explain the steps that worked for you. Name menus and settings exactly." required /></div>
          <details><summary className="small">Add code or a formula</summary><div className="field" style={{ marginTop: "var(--space-sm)" }}><label className="visually-hidden" htmlFor="ans-code">Code or formula</label><textarea className="input mono-area" id="ans-code" name="code" rows={4} spellCheck="false" /></div></details>
          <p className="status" role="status" />
          <div className="row"><button className="btn" type="submit">Post answer</button><span className="small muted">Answers earn 10 points, plus 15 if accepted.</span></div>
        </form>
        <section className="section--s" style={{ paddingTop: "var(--space-2xl)" }} aria-labelledby="rel-h"><h2 id="rel-h" style={{ fontSize: "clamp(1.4rem,1.2rem + 0.8vw,1.9rem)" }}>Related questions</h2><ul className="stack-sm" id="related" style={{ marginTop: "var(--space-md)" }} /></section>
      </div>
      <PageSeo name="question" id={id} />
      <PageScript name="question" params={{ id }} />
    </>
  );
}
