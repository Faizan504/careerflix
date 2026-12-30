import { pageMetadata } from '@/lib/seo';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's employers.html; edit freely */
export const metadata = pageMetadata('employers');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Hire BIM talent with confidence</h1>
            <p className="lead">A workspace for AEC employers to publish roles and manage the whole hiring process, next to the people who answer the hard questions in your field.</p>
            <div className="row"><a className="btn" href="/workspace">Open the employer workspace</a><a className="btn btn--quiet" href="#post">How it works</a></div>
          </div>
          <ul className="stack-md">
      <li className="promise"><h3>Employer profiles</h3><p>Verified companies get a profile that links candidates to their open roles. Unverified employers are not listed.</p></li>
      <li className="promise"><h3>Employer workspace</h3><p>Post roles with salary ranges, review applicants through a clear status pipeline and search members who agreed to be found.</p></li>
      <li className="promise"><h3>Verification</h3><p>Companies are reviewed before they appear, and members can report any listing that looks fake.</p></li>
      </ul>
        </div>
      </section>
      <section className="container section" aria-labelledby="why-h">
        <div className="head head--split"><h2 id="why-h">See the work, not only the CV</h2><p className="lead">Candidates here have more than a resume: answers other professionals voted up, challenge entries, assessments and the 100-point CV score.</p></div>
        <div className="grid grid-4">
          <div className="card card--tint"><h3 className="card__title">Skill match</h3><p className="small muted">Every applicant is matched against the skills in your posting, with gaps shown.</p></div>
          <div className="card card--tint"><h3 className="card__title">Q&amp;A reputation</h3><p className="small muted">Accepted answers show who can solve problems in Revit, Navisworks or Civil 3D.</p></div>
          <div className="card card--tint"><h3 className="card__title">Challenge entries</h3><p className="small muted">Families, scripts and clash setups judged by peers.</p></div>
          <div className="card card--tint"><h3 className="card__title">Private by default</h3><p className="small muted">Contact details reach you only when a candidate applies and chooses to share them.</p></div>
        </div>
      </section>
      <section className="container section page-end" id="post" aria-labelledby="post-h">
        <div className="head head--split"><h2 id="post-h">How hiring works here</h2><p className="lead">Everything happens in the employer workspace, on the same free account members use.</p></div>
        <ol className="grid grid-4 steps-cards">
      <li className="card stack-sm"><span className="toolic" aria-hidden="true">1</span><h3 className="card__title">Create your company profile</h3><p className="small muted">Name, website, size and a work email on your domain. An admin verifies it before any role goes live.</p></li>
      <li className="card stack-sm"><span className="toolic" aria-hidden="true">2</span><h3 className="card__title">Post a role</h3><p className="small muted">Discipline, role, country, experience, work model and, if you publish it, the salary range. Each role is reviewed for BIM relevance.</p></li>
      <li className="card stack-sm"><span className="toolic" aria-hidden="true">3</span><h3 className="card__title">Review applicants</h3><p className="small muted">Move each applicant through Applied, Shortlisted, Interview, Offer and Closed. Candidates see every change.</p></li>
      <li className="card stack-sm"><span className="toolic" aria-hidden="true">4</span><h3 className="card__title">Search with consent</h3><p className="small muted">Only members who chose to be found appear in candidate search, and their contact details stay private until they agree.</p></li>
      </ol>
        <div className="row" style={{ marginTop: "var(--space-xl)" }}><a className="btn" href="/workspace">Open the employer workspace</a><a className="btn btn--quiet" href="/trust#jobs">Job posting rules</a></div>
        <div className="card card--tint stack-sm" style={{ marginTop: "var(--space-2xl)" }} id="register"><h3 className="card__title">What we never do</h3><ul className="small stack-sm"><li>Add a member's profile to an employer database without their explicit consent.</li><li>Show a member's email, phone, salary expectations or resume unless they apply to you or accept your contact request.</li><li>Sell member data or let an employer export the directory.</li></ul></div>
      </section>
      <PageSeo name="employers" />
    </>
  );
}
