import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { ServiceBody } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';
import { AG } from '@/lib/data/agency';

/* generated from the static site's service.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return AG.services.map((s: any) => ({ id: s.id }));
}
export async function generateMetadata({ params }: Props) {
  return detailMetadata('service', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container page-end" id="sv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-services">Services</a></li><li id="crumb" /></ol></nav>
        <div id="svc"><ServiceBody id={id} /></div>
      </div>
      <PageSeo name="service" id={id} />
      <PageScript name="service" params={{ id }} />
    </>
  );
}
