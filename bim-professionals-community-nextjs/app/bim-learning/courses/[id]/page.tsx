import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's path.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  return detailMetadata('path', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container container--narrow page-end" id="lv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-learning">Learning hub</a></li><li id="crumb" /></ol></nav>
        <div id="path" />
      </div>
      <PageSeo name="path" id={id} />
      <PageScript name="path" params={{ id }} />
    </>
  );
}
