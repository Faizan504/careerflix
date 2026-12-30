import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's case.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;
export async function generateMetadata({ params }: Props) {
  return detailMetadata('case', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container page-end" id="cv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-projects">Projects</a></li><li id="crumb" /></ol></nav>
        <article id="case" />
      </div>
      <PageSeo name="case" id={id} />
      <PageScript name="case" params={{ id }} />
    </>
  );
}
