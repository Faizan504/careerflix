import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's professionals.html; edit freely */
export const metadata = pageMetadata('professionals');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>BIM professionals</h1>
            <p className="lead">Public profiles from members who chose to be found. Contact details are never shown: message someone through the community and they decide whether to reply.</p>
          </div>
          <div className="card card--tint" id="me-card" />
        </div>
      </section>
      <section className="container page-end">
        <div className="toolbar">
          <div className="row" id="p-disc" role="group" aria-label="Discipline" />
        </div>
        <div className="toolbar">
          <div className="grow field"><label className="visually-hidden" htmlFor="p-q">Search professionals</label><input className="input" id="p-q" type="search" placeholder="Search by skill, software or city" /></div>
          <label className="visually-hidden" htmlFor="p-country">Country</label><select className="input" id="p-country" style={{ width: "auto" }} /><label className="check"><input type="checkbox" id="p-open" />{" "}Open to work</label><label className="check"><input type="checkbox" id="p-fol" />{" "}People I follow</label>
        </div>
        <p className="results-meta" id="p-meta" role="status" />
        <div className="grid grid-3" id="p-list" />
      </section>
      <PageSeo name="professionals" />
      <PageScript name="professionals" />
    </>
  );
}
