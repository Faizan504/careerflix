import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's partners.html; edit freely */
export const metadata = pageMetadata('partners');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container svc-hero">
          <div className="page-head__text">
            <h1>Work on paid projects with the delivery network</h1>
            <p className="lead">Client projects from the agency are staffed from community members. Your profile, assessment results and project evidence are your application, so the work you share here leads to paid work.</p>
            <div className="row"><a className="btn" href="#apply">Apply</a><a className="btn btn--quiet" href="/bim-services">What clients order</a></div>
          </div>
          <div className="artbox" id="hero-art" />
        </div>
      </section>
      
      <section className="container section--s" aria-labelledby="how-h">
        <div className="head head--split"><h2 id="how-h">How it works</h2><p className="lead">The network grows from the community: learn here, show your work, get assessed, then deliver.</p></div>
        <div className="loop">
          <div><span className="loop__n">01</span><b>Apply</b><span>Tell us the services you can deliver and your availability.</span></div>
          <div><span className="loop__n">02</span><b>Review</b><span>An administrator checks your profile, results and evidence.</span></div>
          <div><span className="loop__n">03</span><b>Matched</b><span>When a project needs your skills, you get the brief first.</span></div>
          <div><span className="loop__n">04</span><b>Deliver</b><span>You work with a lead and the QA checklists. Terms are agreed per project.</span></div>
        </div>
      </section>
      
      <section className="section container layout layout--right" id="apply" aria-labelledby="apply-h">
        <div className="stack-lg">
          <h2 id="apply-h">Your application</h2>
          <div id="app" />
        </div>
        <aside className="aside">
          <div className="card stack-sm"><h2 className="card__title">What we look for</h2><div id="needs" /><p className="small muted">You can apply before every item is done. Reviewers see what is missing.</p></div>
        </aside>
      </section>
      
      <section className="section container" aria-labelledby="net-h" id="net-sec">
        <div className="head head--split"><h2 id="net-h">Members of the network</h2><p className="lead">Approved delivery partners. Clients can read their profiles before a project starts.</p></div>
        <ul id="net" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,16rem),1fr))", gap: "var(--space-sm)" }} />
      </section>
      
      <section className="section container cols2" aria-labelledby="pfaq-h">
        <div className="stack-md"><h2 id="pfaq-h">Questions from members</h2></div>
        <div className="faq">
          <details><summary>Do I have to leave my job?</summary><p>No. Many partners work part time on projects that fit their hours. You choose your availability, and you can pause it in your application at any time.</p></details>
          <details><summary>How is work paid?</summary><p>Each project has its own terms, agreed with you before you start: scope, hours or deliverables, rate and dates. Your rate expectation in the application stays private to administrators.</p></details>
          <details><summary>Will clients contact me directly?</summary><p>Clients see your public profile. Contact goes through the project lead, and your email and phone stay private unless you share them.</p></details>
          <details><summary>Does applying change my profile?</summary><p>Only after approval: a Delivery partner badge appears on your public profile and in the professionals directory.</p></details>
        </div>
      </section>
      <PageSeo name="partners" />
      <PageScript name="partners" />
    </>
  );
}
