import { pageMetadata } from '@/lib/seo';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's about.html; edit freely */
export const metadata = pageMetadata('about');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1 className="display" style={{ maxWidth: "16ch" }}>A professional community for BIM people, built around how the work is done</h1>
          <p className="lead" style={{ marginTop: "var(--space-lg)" }}>BIM Professionals Community is a place for BIM knowledge sharing, networking, career development and collaboration. It runs on CareerPoint, the career operating system for BIM professionals.</p>
        </div>
      </section>
      <section className="container section--s" style={{ paddingTop: "var(--space-2xl)" }} aria-labelledby="tag-h">
        <h2 className="pillars-h" id="tag-h">Connect. Learn. Build. Grow.</h2>
        <div className="value" style={{ marginTop: "var(--space-2xl)" }}>
          <div className="prose"><p>We want to be the global community for BIM professionals, and a BIM services agency that runs on it. The community comes first: members should get real value here even when they are not looking for work. The agency turns the skills members prove here into paid client projects, delivered by the{" "}<a className="link" href="/delivery-network">delivery network</a>.</p><p>Success is measured by active members, completed profiles, useful participation, learning and career outcomes. Registrations alone do not count.</p></div>
          <ol className="stack-md principles">
      <li><b>Free professional membership</b>{" "}and useful public resources.</li>
      <li><b>One profile you control</b>{" "}powers the directory, applications, resumes and your portfolio.</li>
      <li><b>Contribution comes first:</b>{" "}technical knowledge is treated as the main product.</li>
      <li><b>Private by default,</b>{" "}with clear controls for your public profile and portfolio.</li>
      <li><b>Scores and recommendations show their reasons,</b>{" "}and you can correct them.</li>
      <li><b>Built in modules:</b>{" "}a useful core first, then what members ask for.</li>
      </ol>
        </div>
      </section>
      <section className="container section" aria-labelledby="how-h">
        <div className="head head--split"><h2 id="how-h">From resume to offer in three steps</h2><p className="lead">The way the platform is built today, in the words it uses itself.</p></div>
        <ol className="steps">
      <li><b>Check your resume</b><span>Run the free score tool or build a resume. No sign-up needed.</span></li>
      <li><b>Create your profile</b><span>Add your software, skills and projects, and sign in to unlock jobs, communities and employer profiles.</span></li>
      <li><b>Apply and connect</b><span>Apply on the employer's own page, track progress, join communities and ask for referrals.</span></li>
      </ol>
      </section>
      <section className="container section" aria-labelledby="trust-h">
        <div className="head head--split"><h2 id="trust-h">Built to be trusted</h2><p className="lead">Three rules the platform holds itself to.</p></div>
        <div className="grid grid-3">
          <div className="promise"><h3>Applicants go to the source</h3><p>Listings link to the employer's own application page, with when each job was found and last checked.</p></div>
          <div className="promise"><h3>Relevance you can see</h3><p>Jobs and communities are scored for BIM relevance with the reasons shown, so results stay about BIM.</p></div>
          <div className="promise"><h3>Moderated and members-only</h3><p>Listings are for signed-in members, communities are moderated, and anything that looks wrong can be reported and removed.</p></div>
        </div>
      </section>
      <section className="container section" aria-labelledby="who-h">
        <div className="head head--split"><h2 id="who-h">Who it is for</h2><p className="lead">Everyone who creates, checks, manages or hires for building information.</p></div>
        <ul className="grid grid-3 whofor">
      <li className="card card--tint"><b>Students and graduates</b><span className="small muted">A first portfolio, a mentor and a first BIM role.</span></li>
      <li className="card card--tint"><b>Modellers and technicians</b><span className="small muted">Answers to the problem on screen right now.</span></li>
      <li className="card card--tint"><b>Coordinators and engineers</b><span className="small muted">Clash workflows, standards and people who run the same meetings.</span></li>
      <li className="card card--tint"><b>BIM managers and leads</b><span className="small muted">BEPs, CDEs, teams and clients.</span></li>
      <li className="card card--tint"><b>Employers and recruiters</b><span className="small muted">Verified profiles, real skills and applications in one place.</span></li>
      <li className="card card--tint"><b>Trainers and content creators</b><span className="small muted">Paths, workshops and resources that reach the right people.</span></li>
      </ul>
      </section>
      <section className="container section page-end" aria-labelledby="cf-h">
        <div className="head head--split"><h2 id="cf-h">How we relate to CareerFlix</h2><p className="lead">Two separate products with different jobs. Nothing moves between them without your consent.</p></div>
        <div className="table-wrap"><table className="table">
      <thead><tr><th scope="col" /><th scope="col">BIM Professionals Community</th><th scope="col">CareerFlix</th></tr></thead>
      <tbody>
      <tr><th scope="row">Core purpose</th><td>A free BIM professional community</td><td>An AI-powered hiring and workforce platform</td></tr>
      <tr><th scope="row">Primary users</th><td>BIM professionals, students and community members</td><td>Employers, recruiters, candidates and organisations</td></tr>
      <tr><th scope="row">Main value</th><td>Networking, learning, careers and free tools</td><td>Recruitment, assessments, interviews, onboarding and operations</td></tr>
      <tr><th scope="row">Industry focus</th><td>BIM and AEC</td><td>Many industries</td></tr>
      <tr><th scope="row">Commercial approach</th><td>Community first, free for members</td><td>Business software (B2B SaaS)</td></tr>
      </tbody></table></div>
        <p className="small muted" style={{ marginTop: "var(--space-md)" }}>Your community profile is never added to an employer recruitment database automatically. Sharing is off until you switch it on in{" "}<a className="link" href="/settings#privacy">privacy settings</a>, and you can switch it off again at any time.</p>
        <div className="card card--tint" style={{ marginTop: "var(--space-2xl)" }}><h2 className="card__title">Questions, partnerships or a privacy request?</h2><p className="small muted">The contact page routes your message to the right people.</p><a className="btn btn--sm" href="/contact" style={{ justifySelf: "start" }}>Contact the team</a></div>
      </section>
      <PageSeo name="about" />
    </>
  );
}
