import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { TutorialBody } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';
import { D } from '@/lib/data/data';

/* generated from the static site's tutorial.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return D.tutorials.map((t: any) => ({ id: t.id }));
}
export async function generateMetadata({ params }: Props) {
  return detailMetadata('tutorial', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container container--narrow page-end" id="tv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-learning#tutorials">Tutorials</a></li><li id="crumb" /></ol></nav>
        <div id="tut"><TutorialBody id={id} /></div>
      </div>
      <PageSeo name="tutorial" id={id} />
      <PageScript name="tutorial" params={{ id }} />
    </>
  );
}
