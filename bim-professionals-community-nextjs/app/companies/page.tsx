import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Photo, PhotoCredits } from '@/components/Photo';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's companies.html; edit freely */
export const metadata = pageMetadata('companies');

export default function Page() {
  return (
    <>
      <section className="page-head page-head--photo">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Companies that hire BIM people</h1>
            <p className="lead">Consultancies, contractors, infrastructure firms and operators. Follow the ones you would work for and their new roles appear on your dashboard.</p>
          </div>
          <Photo k="riyadh" cls="eager" />
        </div>
      </section>
      <section className="container page-end">
        <div className="toolbar">
          <div className="grow field"><label className="visually-hidden" htmlFor="c-q">Search companies</label><input className="input" id="c-q" type="search" placeholder="Search by name, type or city" /></div>
          <label className="check"><input type="checkbox" id="c-following" />{" "}Following only</label>
        </div>
        <div className="grid grid-3" id="c-list" />
      </section>
      <PageSeo name="companies" />
      <PhotoCredits keys={["riyadh"]} />
      <PageScript name="companies" />
    </>
  );
}
