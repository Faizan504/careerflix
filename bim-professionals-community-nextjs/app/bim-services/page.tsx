import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { ServiceGroups, Why, Flow, Models, Sectors, Faq } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's services.html; edit freely */
export const metadata = pageMetadata('services');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container svc-hero">
          <div className="page-head__text">
            <h1>BIM services, delivered by the community</h1>
            <p className="lead">Models, coordination, Scan to BIM, 4D and 5D, shop drawings and ISO 19650 consulting. Each project is staffed from members who passed our assessments and show their work in public.</p>
            <div className="row"><a className="btn" href="/get-a-quote">Get a quote</a><a className="btn btn--quiet" href="/bim-projects">See projects</a></div>
            <p className="small muted">The community stays free for professionals. Clients pay only for the services they order.</p>
          </div>
          <figure className="artbox" id="hero-art" aria-label="3D model of an air handling unit going from LOD 100 to LOD 400" />
        </div>
      </section>
      
      <section className="container" aria-labelledby="svc-h">
        <h2 className="visually-hidden" id="svc-h">Services</h2>
        <div id="svc-groups"><ServiceGroups /></div>
      </section>
      
      <section className="section" aria-labelledby="why-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="why-h">Why an agency built on a community</h2><p className="lead">The same people who answer questions, publish tutorials and pass assessments here are the people who deliver your project.</p></div>
          <div className="why" id="why"><Why /></div>
        </div>
      </section>
      
      <section className="band dark" aria-labelledby="flow-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="flow-h">How a project runs</h2><p className="lead">Five steps from your first message to handover. You can see every check along the way.</p></div>
          <ol className="flow" id="flow"><Flow /></ol>
        </div>
      </section>
      
      <section className="section" aria-labelledby="models-h">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="models-h">Ways to work with us</h2><p className="lead">Pick the shape that fits the work. Many clients start with a fixed-scope project and move to a dedicated team.</p></div>
          <div className="models" id="models"><Models /></div>
        </div>
      </section>
      
      <section className="section" aria-labelledby="sec-h">
        <div className="container cols2">
          <div className="stack-md"><h2 id="sec-h" className="h-sm">Sectors</h2><div className="sectors" id="sectors"><Sectors /></div></div>
          <div className="stack-md"><h2 className="h-sm">Standards and software</h2><p className="muted">ISO 19650 information management, your EIR and BEP, LOD and LOIN by stage, IFC and COBie handover. Autodesk Revit, Navisworks, AutoCAD, Civil 3D, ACC and BIM Collaborate Pro, Tekla, Solibri, Synchro, Dynamo and Twinmotion.</p><p className="small"><a className="link" href="/tools/standards">Compare the standards</a></p></div>
        </div>
      </section>
      
      <section className="section" aria-labelledby="cases-h" id="cases-sec">
        <div className="container">
          <div className="head head--split" data-reveal=""><h2 id="cases-h">Recent projects</h2><p className="lead">What the work looks like, from the brief to the handover.</p></div>
          <div className="cases" id="cases" />
          <p style={{ marginTop: "var(--space-xl)" }}><a className="btn btn--quiet" href="/bim-projects">All projects</a></p>
        </div>
      </section>
      
      <section className="section" aria-labelledby="faq-h">
        <div className="container cols2">
          <div className="stack-md"><h2 id="faq-h">Questions clients ask</h2><p className="muted">Anything else, ask in the quote form or on the{" "}<a className="link" href="/contact?topic=partner">contact page</a>.</p></div>
          <div className="faq" id="faq"><Faq /></div>
        </div>
      </section>
      
      <section className="band band--tint" aria-labelledby="cta-h">
        <div className="container duo">
          <div className="duo__card duo__card--dark"><h2 id="cta-h">Have a project?</h2><p>Tell us the scope, the files you have and your dates. You get a proposal with a named team and a price breakdown.</p><div className="row"><a className="btn" href="/get-a-quote">Get a quote</a></div></div>
          <div className="duo__card"><h2>Are you a BIM professional?</h2><p className="muted">Join the delivery network to work on paid client projects, chosen for your assessed skills.</p><div className="row"><a className="btn btn--quiet" href="/delivery-network">Join the delivery network</a></div></div>
        </div>
      </section>
      <PageSeo name="services" />
      <PageScript name="services" />
    </>
  );
}
