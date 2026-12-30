import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's assessment.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  return detailMetadata('assessment', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container container--narrow page-end" id="av">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-assessments">Skill assessments</a></li><li id="crumb" /></ol></nav>
        <div id="quiz" />
      </div>
      <PageSeo name="assessment" id={id} />
      <PageScript name="assessment" params={{ id }} />
    </>
  );
}
