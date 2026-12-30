import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's resume-builder.html; edit freely */
export const metadata = pageMetadata('resume-builder');

export default function Page() {
  return (
    <>
      <section className="page-head no-print">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Resume builder</h1>
            <p className="lead">Templates for BIM roles and career stages. Fill in your details once, switch templates freely, print to PDF and check the score before you send it.</p>
          </div>
        </div>
      </section>
      <section className="container rb page-end">
        <form className="stack-lg no-print" id="rf" noValidate>
          <div className="card stack-md">
            <div className="row row--between"><h2 className="h-sm">Template</h2><select className="input input--sm" id="rlist" style={{ width: "auto" }} aria-label="Your saved resumes" /></div>
            <div className="row" id="tpls" role="radiogroup" aria-label="Template" />
          </div>
          <fieldset className="card stack-md"><legend className="h-sm">Contact</legend><div className="form-grid">
            <div className="field"><label htmlFor="r-name">Full name</label><input className="input" id="r-name" name="name" required /></div>
            <div className="field"><label htmlFor="r-head">Headline</label><input className="input" id="r-head" name="headline" placeholder="BIM Coordinator, MEP" /></div>
            <div className="field"><label htmlFor="r-email">Email</label><input className="input" id="r-email" name="email" type="email" /></div>
            <div className="field"><label htmlFor="r-phone">Phone</label><input className="input" id="r-phone" name="phone" /></div>
            <div className="field"><label htmlFor="r-loc">Location</label><input className="input" id="r-loc" name="location" /></div>
            <div className="field"><label htmlFor="r-link">Portfolio or LinkedIn</label><input className="input" id="r-link" name="link" /></div>
          </div></fieldset>
          <fieldset className="card stack-md"><legend className="h-sm">Summary</legend><label className="visually-hidden" htmlFor="r-sum">Summary</label><textarea className="input" id="r-sum" name="summary" placeholder="Three lines: your role, years, project types and the standards you work to." /></fieldset>
          <fieldset className="card stack-md"><legend className="h-sm">Experience</legend><div className="stack-md" id="jobs" /><button className="btn btn--quiet btn--sm" type="button" id="addjob" style={{ justifySelf: "start" }}>Add a role</button></fieldset>
          <fieldset className="card stack-md"><legend className="h-sm">Skills and education</legend>
            <div className="field"><label htmlFor="r-sw">Software</label><input className="input" id="r-sw" name="software" placeholder="Revit, Navisworks, Dynamo" /></div>
            <div className="field"><label htmlFor="r-sk">Skills</label><input className="input" id="r-sk" name="skills" placeholder="Clash detection, ISO 19650, BEP" /></div>
            <div className="field"><label htmlFor="r-edu">Education</label><textarea className="input" id="r-edu" name="education" style={{ minHeight: "70px" }} placeholder="One per line" /></div>
            <div className="field"><label htmlFor="r-cert">Certifications</label><textarea className="input" id="r-cert" name="certs" style={{ minHeight: "70px" }} placeholder="One per line" /></div>
            <div className="field"><label htmlFor="r-proj">Key projects</label><textarea className="input" id="r-proj" name="projects" style={{ minHeight: "70px" }} placeholder="One per line, with type and scale" /></div>
          </fieldset>
          <div className="row"><button className="btn" type="button" id="save">Save resume</button><button className="btn btn--quiet" type="button" id="print">Print or save as PDF</button><button className="btn btn--quiet" type="button" id="score">Check my score</button><button className="btn btn--ghost" type="button" id="fill">Fill from my profile</button><button className="btn btn--ghost" type="button" id="demo">Load sample content</button></div>
          <p className="status" role="status" />
        </form>
        <div className="rb__preview"><div className="resume-sheet" id="sheet" /></div>
      </section>
      <PageSeo name="resume-builder" />
      <PageScript name="resume-builder" />
    </>
  );
}
