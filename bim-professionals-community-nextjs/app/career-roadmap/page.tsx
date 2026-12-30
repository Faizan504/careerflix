import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's career-roadmap.html; edit freely */
export const metadata = pageMetadata('career-roadmap');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Career roadmap</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM career roadmap</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>The common routes through BIM work, what each role does and what usually shows you are ready for the next one. Pick where you are and where you want to be, and the roadmap lays out the steps between.</p>
        </div>
      </section>
      <section className="container page-end stack-xl">
        <div className="card">
          <div className="form-grid">
            <div className="field"><label htmlFor="rm-from">Where I am now</label><select className="input" id="rm-from" /></div>
            <div className="field"><label htmlFor="rm-to">Where I want to be</label><select className="input" id="rm-to" /></div>
          </div>
        </div>
        <ol className="route" id="route" aria-label="Your route" />
        <section aria-labelledby="map-h">
          <h2 id="map-h" className="h-sm">Every role on the map</h2>
          <div className="rmap" id="rmap" />
        </section>
      </section>
      <PageSeo name="career-roadmap" />
      <PageScript name="career-roadmap" />
    </>
  );
}
