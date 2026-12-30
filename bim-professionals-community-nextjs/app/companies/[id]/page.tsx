import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's company.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;
export async function generateMetadata({ params }: Props) {
  return detailMetadata('company', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container page-end" id="cv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/companies">Companies</a></li><li id="crumb" /></ol></nav>
        <div id="co" />
      </div>
      <PageSeo name="company" id={id} />
      <PageScript name="company" params={{ id }} />
    </>
  );
}
