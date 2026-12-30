import type { CSSProperties } from 'react';
import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Photo, PhotoCredits } from '@/components/Photo';
import { HomeServices } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';
import { Loader } from '@/components/SiteChrome';

/* generated from the static site's index.html; edit freely */
export const metadata = pageMetadata('index');

export default function Page() {
  return (
    <>
      <Loader />
      <section className="hero" aria-labelledby="hero-h">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1 className="display" id="hero-h">BIM delivered by the community that knows it best</h1>
            <p className="lead">An agency and a community in one. Hire assessed BIM professionals for modelling, coordination and Scan to BIM, or join free to learn, share your work and find your next role.</p>
            <div className="row"><a className="btn" href="/get-a-quote">Get a quote</a><a className="btn btn--quiet" href="/join">Join the community free</a></div>
            <button className="hsearch" type="button" data-open-search=""><svg className="ic" aria-hidden="true"><use href="#i-search" /></svg><span>Search services, questions, people, jobs and tools</span><kbd>Ctrl K</kbd></button>
            <div className="popular"><span>Popular:</span>{" "}
              <a className="chip" href="/bim-services/coordination">Clash detection</a><a className="chip" href="/bim-services/scan-to-bim">Scan to BIM</a><a className="chip" href="/bim-qa?cat=Revit">Revit Q&amp;A</a><a className="chip" href="/bim-qa?cat=ISO+19650">ISO 19650</a><a className="chip" href="/bim-jobs">BIM jobs</a>
            </div>
          </div>
          <figure className="artbox stage--hero" id="hero-3d" aria-label="3D model of a building with every discipline federated" />
        </div>
      </section>
      
      <section className="live" id="live" aria-label="Live from the platform" hidden>
        <div className="container row"><span className="livebar"><span className="pulse" />Live</span><span><b data-live="members" />{" "}members</span><span><b data-live="jobs" />{" "}open BIM jobs</span><span><b data-live="questions" />{" "}questions answered</span></div>
      </section>
      
      <section className="section section--s" aria-label="Two ways in">
        <div className="container duo">
          <div className="duo__card duo__card--dark" data-reveal="">
            <p className="small" style={{ fontWeight: "600", color: "var(--color-accent)" }}>For clients</p>
            <h2>BIM services, staffed from a bench you can look up</h2>
            <ul><li><svg className="ic" aria-hidden="true"><use href="#i-check" /></svg><span>Modelling, coordination, Scan to BIM, 4D and 5D, shop drawings</span></li><li><svg className="ic" aria-hidden="true"><use href="#i-check" /></svg><span>ISO 19650 consulting, staffing and team training</span></li><li><svg className="ic" aria-hidden="true"><use href="#i-check" /></svg><span>Delivered against checklists that are public on this site</span></li></ul>
            <div className="row"><a className="btn" href="/get-a-quote">Get a quote</a><a className="btn btn--quiet" style={{ color: "inherit", borderColor: "currentColor" }} href="/bim-services">See services</a></div>
          </div>
          <div className="duo__card" data-reveal="" style={{ "--i": "1" } as CSSProperties}>
            <p className="small" style={{ fontWeight: "600", color: "var(--color-accent-ink)" }}>For professionals</p>
            <h2>A free community to learn, share and grow</h2>
            <ul><li><svg className="ic" aria-hidden="true"><use href="#i-check" /></svg><span>Q&amp;A, feed, groups and events with BIM people worldwide</span></li><li><svg className="ic" aria-hidden="true"><use href="#i-check" /></svg><span>Learning paths, assessments and 27 free tools</span></li><li><svg className="ic" aria-hidden="true"><use href="#i-check" /></svg><span>Jobs, a portfolio, and paid projects through the delivery network</span></li></ul>
            <div className="row"><a className="btn" href="/join">Join free</a><a className="btn btn--quiet" href="/feed">See what members share</a></div>
          </div>
        </div>
      </section>
      
      <section className="section" aria-labelledby="svc-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="svc-h">What we deliver</h2><p className="lead">Twelve services across modelling, coordination and BIM management. Each page lists the deliverables, what we need from you and what affects the price.</p></div>
          <div className="svc-grid" id="home-svc"><HomeServices /></div>
          <p style={{ marginTop: "var(--space-xl)" }}><a className="btn btn--quiet" href="/bim-services">All 12 services</a></p>
        </div>
      </section>
      
      <section className="section" aria-labelledby="loop-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="loop-h">One community powers the agency</h2><p className="lead">Members learn and prove their skills here. The best of them deliver client projects. What they learn on projects comes back as answers and tutorials for everyone.</p></div>
          <div className="loop" data-reveal="">
            <div><span className="loop__n">01 Learn</span><b>Free learning for everyone</b><span>Paths, tutorials, Q&amp;A and 27 tools.</span><a className="link small" href="/bim-learning">Learning hub</a></div>
            <div><span className="loop__n">02 Prove</span><b>Assessed skills and evidence</b><span>Tests, practical reviews and approved project work.</span><a className="link small" href="/bim-assessments">Assessments</a></div>
            <div><span className="loop__n">03 Deliver</span><b>Paid client projects</b><span>Approved members join the delivery network.</span><a className="link small" href="/delivery-network">Delivery network</a></div>
            <div><span className="loop__n">04 Share</span><b>Lessons back to the community</b><span>Project lessons become answers and tutorials.</span><a className="link small" href="/bim-qa">BIM Q&amp;A</a></div>
          </div>
        </div>
      </section>
      
      <section className="section" aria-labelledby="feed-h">
        <div className="container split">
          <div className="stack-md" data-reveal=""><h2 id="feed-h">Fresh from the community</h2><p className="lead">Resources, polls and project lessons that members are sharing right now. The same people deliver the projects above.</p></div>
          <div className="feedpre" aria-label="Latest from the community feed" id="home-feed" />
        </div>
      </section>
      
      <section className="section" aria-labelledby="cases-h" id="home-cases-sec">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="cases-h">Recent projects</h2><p className="lead">The brief, the approach and what was handed over, from the delivery network.</p></div>
          <div className="cases" id="home-cases" />
          <p style={{ marginTop: "var(--space-xl)" }}><a className="btn btn--quiet" href="/bim-projects">All projects</a></p>
        </div>
      </section>
      
      <section className="section" aria-labelledby="pillars-h">
        <div className="container">
          <div className="head head--split" data-reveal="">
            <h2 className="pillars-h" id="pillars-h">Connect. Learn. Build. Grow.</h2>
            <p className="lead">The community side: five connected parts, all powered by one profile you control. Free for professionals, and useful even when you are not looking for a job.</p>
          </div>
          <div className="pillars pillars--5">
            <div className="pillar" data-reveal="" style={{ "--i": "0" } as CSSProperties}><h3>Identity</h3><p>One profile and portfolio, private until you choose.</p><ul>
      <li><a href="/profile"><b>BIM profile</b><span>Software, standards, projects and credentials</span></a></li>
      <li><a href="/bim-portfolio-builder"><b>Portfolio</b><span>A shareable page of approved project work</span></a></li>
      <li><a href="/bim-professionals"><b>Explore professionals</b><span>Search by discipline and country</span></a></li></ul></div>
            <div className="pillar" data-reveal="" style={{ "--i": "1" } as CSSProperties}><h3>Community</h3><p>Share knowledge and meet people who do your job.</p><ul>
      <li><a href="/feed"><b>Community feed</b><span>Insights, projects, tutorials and polls</span></a></li>
      <li><a href="/bim-qa"><b>BIM Q&amp;A</b><span>Technical answers, voted and accepted</span></a></li>
      <li><a href="/bim-community-groups"><b>Groups and events</b><span>Discipline, software and regional groups</span></a></li></ul></div>
            <div className="pillar" data-reveal="" style={{ "--i": "2" } as CSSProperties}><h3>Learning</h3><p>Get better at the work, at your own pace.</p><ul>
      <li><a href="/bim-learning"><b>Learning hub</b><span>Eight learning paths, courses and tutorials</span></a></li>
      <li><a href="/bim-assessments"><b>Assessments</b><span>Software, scenario and practical tests</span></a></li>
      <li><a href="/challenges"><b>Challenges</b><span>Enter, compare and earn achievements</span></a></li></ul></div>
            <div className="pillar" data-reveal="" style={{ "--i": "3" } as CSSProperties}><h3>Career</h3><p>Turn your work into your next role.</p><ul>
      <li><a href="/bim-jobs"><b>BIM jobs</b><span>Matching you can see the reasons for</span></a></li>
      <li><a href="/bim-resume-builder"><b>Resume builder and score</b><span>A transparent 100-point rubric</span></a></li>
      <li><a href="/career-roadmap"><b>Career roadmap</b><span>From modeller to manager, and the branches</span></a></li></ul></div>
            <div className="pillar" data-reveal="" style={{ "--i": "4" } as CSSProperties}><h3>Tools</h3><p>Free utilities for the day job.</p><ul>
      <li><a href="/bim-execution-plan-template"><b>BEP template</b><span>Checklist and a downloadable template</span></a></li>
      <li><a href="/bim-coordination-checklist"><b>Coordination checklist</b><span>Before, during and after the meeting</span></a></li>
      <li><a href="/tools"><b>All 27 free tools</b><span>Career and technical, no account needed</span></a></li></ul></div>
          </div>
        </div>
      </section>
      
      <section className="section section--l" aria-labelledby="week-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="week-h">Happening this week</h2><p className="lead">The next session to join, the challenge that is open and a question waiting for its first answer.</p></div>
          <div className="week" id="home-week" />
        </div>
      </section>
      
      <section className="section section--l" aria-labelledby="found-h">
        <div className="container photo-band">
          <Photo k="site-team" />
          <div className="stack-lg" data-reveal="">
            <h2 id="found-h">Early days. Your answer could be the first.</h2>
            <p className="lead">The platform opened its Q&amp;A, challenges, learning hub and library recently. These are the real counts today, so founding contributors are seen by everyone who arrives next.</p>
            <div className="stats stats--3" style={{ "--n": "3" } as CSSProperties} id="home-counts" />
            <p className="small muted" data-live-text="Copied from bimprofessionals.community on 14 December 2026, plus everything members add on this site.">Copied from bimprofessionals.community on 14 December 2026. Your own activity in this preview is added as you go.</p>
            <div className="row"><a className="btn" href="/bim-qa#ask">Ask the first question</a><a className="btn btn--quiet" href="/resources#upload">Share a resource</a></div>
          </div>
        </div>
      </section>
      
      <section className="section section--l" aria-labelledby="clock-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="clock-h">Somebody in your field is at work right now</h2><p className="lead">Members ask from the Gulf in the morning and get answers from Manila, London and New York by evening. The same spread keeps client projects moving around the clock. Live local times:</p></div>
          <ul className="clocks" id="clocks" data-reveal="" />
        </div>
      </section>
      
      <section className="section section--l" aria-labelledby="value-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="value-h">Free to join. Worth coming back to.</h2><p className="lead">Anyone can read. Members take part, and it costs professionals nothing.</p></div>
          <div className="value">
            <table className="compare" data-reveal="">
      <caption className="visually-hidden">What visitors and members can do</caption>
      <thead><tr><th scope="col">What you can do</th><th scope="col">Visitor</th><th scope="col">Member, free</th></tr></thead>
      <tbody id="compare-rows" />
      </table>
            <div className="promises" data-reveal="" style={{ "--i": "1" } as CSSProperties}>
              <div className="promise"><h3>Free for professionals</h3><p>No paid tiers for members, in any country.</p></div>
              <div className="promise"><h3>Private by default</h3><p>Your resume, phone, email and salary expectations stay private until you share them.</p></div>
              <div className="promise"><h3>Moderated and screened</h3><p>Listings link to their source, and members can report anything that looks wrong.</p></div>
            </div>
          </div>
          <p className="principle" data-reveal="">A practical reason to join, a useful reason to return, and a community worth contributing to.</p>
        </div>
      </section>
      
      <section className="band dark joinband" aria-labelledby="join-h">
        <div className="container join-grid">
          <div>
            <h2 id="join-h">Join the global BIM community</h2>
            <ol className="firstweek"><li>Build your BIM profile</li><li>Join your discipline and region groups</li><li>Introduce yourself in the feed</li><li>Ask or answer your first question</li></ol>
          </div>
          <form className="formcard" id="home-join" noValidate>
            <div className="field"><label htmlFor="h-name">Full name</label><input className="input" id="h-name" name="name" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="h-email">Email address</label><input className="input" id="h-email" name="email" type="email" autoComplete="email" required /></div>
            <div className="form-grid">
              <div className="field"><label htmlFor="h-disc">Discipline</label><select className="input" id="h-disc" name="disc" defaultValue="crd"><option value="arc">Architecture</option><option value="str">Structural</option><option value="mep">MEP</option><option value="inf">Civil / Infrastructure</option><option value="crd">Coordination</option><option value="mgr">BIM Management</option><option value="vdc">Construction / VDC</option><option value="fm">Facilities / Operations</option><option value="cmp">Computational Design</option></select></div>
              <div className="field"><label htmlFor="h-country">Country</label><input className="input" id="h-country" name="country" autoComplete="country-name" required /></div>
            </div>
            <div className="field"><label htmlFor="h-pw">Password</label><input className="input" id="h-pw" name="pw" type="password" autoComplete="new-password" minLength={8} required /><span className="hint">At least 8 characters.</span></div>
            <button className="btn" type="submit">Join free</button>
            <p className="status" id="home-join-status" role="status" />
            <p className="small muted" id="home-join-note">Free, private by default. By joining you agree to the{" "}<a className="link" href="/trust#terms">terms</a>{" "}and{" "}<a className="link" href="/trust#guidelines">community guidelines</a>.</p>
          </form>
        </div>
      </section>
      <PageSeo name="index" />
      <PhotoCredits keys={["site-team"]} />
      <PageScript name="index" />
    </>
  );
}
