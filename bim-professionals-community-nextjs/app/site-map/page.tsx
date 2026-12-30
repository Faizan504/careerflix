import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's sitemap.html; edit freely */
export const metadata = pageMetadata('sitemap');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Site map</h1>
            <p className="lead">Every page, grouped by the modules in the product scope. Pages marked private need an account and are kept out of search engines.</p>
          </div>
        </div>
      </section>
      <section className="container page-end">
        <div className="grid grid-3" id="sm" />
      </section>
      <PageSeo name="sitemap" />
      <PageScript name="sitemap" />
    </>
  );
}
