import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's dashboard.html; edit freely */
export const metadata = pageMetadata('dashboard');

export default function Page() {
  return (
    <>
      <section className="page-head"><div className="container" id="dhead" /></section>
      <section className="container page-end" id="dv" />
      <PageSeo name="dashboard" />
      <PageScript name="dashboard" />
    </>
  );
}
