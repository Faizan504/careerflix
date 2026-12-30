import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';
import { D } from '@/lib/data/data';

/* generated from the static site's track.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return D.tracks.map((t: any) => ({ id: t.id }));
}
export async function generateMetadata({ params }: Props) {
  return detailMetadata('track', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container container--narrow page-end" id="kv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-learning#paths">Learning paths</a></li><li id="crumb" /></ol></nav>
        <div id="track" />
      </div>
      <PageSeo name="track" id={id} />
      <PageScript name="track" params={{ id }} />
    </>
  );
}
