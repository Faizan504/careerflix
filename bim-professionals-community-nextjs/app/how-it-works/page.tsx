import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's how-it-works.html; edit freely */
export const metadata = pageMetadata('how-it-works');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>How it works</h1>
            <p className="lead">One free account, four ways to use it. Pick the one that sounds like you to see the path through the site, then see exactly how the numbers you meet along the way are worked out.</p>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Choose who you are" id="who">
          <button className="tab" role="tab" type="button" data-w="pro" aria-selected="true">BIM professional</button>
          <button className="tab" role="tab" type="button" data-w="student" aria-selected="false">Student or graduate</button>
          <button className="tab" role="tab" type="button" data-w="employer" aria-selected="false">Employer</button>
          <button className="tab" role="tab" type="button" data-w="mod" aria-selected="false">Moderator or admin</button>
        </div>
      </div>
      <section className="container" id="journey" aria-live="polite" style={{ paddingTop: "var(--space-xl)" }} />
      <section className="container section" aria-labelledby="scores-h">
        <div className="head head--split"><h2 id="scores-h">Every number is explained</h2><p className="lead">Nothing here is scored by a black box. These are the rules, with the same weights the site uses.</p></div>
        <div className="grid grid-2">
          <div className="card stack-md"><h3 className="card__title">Job match, out of 100</h3><div className="weights" id="w-match" /><p className="small muted">Each job page shows your score on every factor. If a skill is missing only because your profile does not list it, one click adds it.</p><a className="link small" href="/job-matcher">Try the job matcher</a></div>
          <div className="card stack-md"><h3 className="card__title">Profile completeness, out of 100</h3><div className="weights" id="w-profile" /><p className="small muted">Nine sections with fixed weights. The checker tells you what each missing section adds.</p><a className="link small" href="/profile-checker">Check your profile</a></div>
          <div className="card stack-md"><h3 className="card__title">Assessments</h3><p className="small">One point per correct answer, shown as a percentage. 70% is a pass. Practical tasks use a published rubric and a human reviewer. Every attempt is kept in your history.</p><a className="link small" href="/bim-assessments">See assessments</a></div>
          <div className="card stack-md"><h3 className="card__title">Contributor points</h3><p className="small">In Q&amp;A: 10 points per answer, 15 more when it is accepted, 1 per upvote. In the feed: posts and answers count toward top contributors. The counts are on the page so anyone can check them.</p><a className="link small" href="/bim-qa">Open Q&amp;A</a></div>
        </div>
      </section>
      <section className="container section page-end" aria-labelledby="ret-h">
        <div className="head head--split"><h2 id="ret-h">Why members come back</h2><p className="lead">A job board is useful when you are looking. These are the reasons to return when you are not.</p></div>
        <div className="grid grid-3">
          <a className="card card--link" href="/bim-qa"><h3 className="card__title">A problem solved this week</h3><p className="small muted">Search answered Q&amp;A first; ask when nobody has hit it before.</p></a>{" "}
          <a className="card card--link" href="/tools"><h3 className="card__title">A tool for the job in front of you</h3><p className="small muted">BEP template, naming helper, IFC checklist, quantity calculator and 23 more.</p></a>{" "}
          <a className="card card--link" href="/events"><h3 className="card__title">A session on your calendar</h3><p className="small muted">Webinars, workshops and community sessions with slides posted afterwards.</p></a>
        </div>
      </section>
      <PageSeo name="how-it-works" />
      <PageScript name="how-it-works" />
    </>
  );
}
