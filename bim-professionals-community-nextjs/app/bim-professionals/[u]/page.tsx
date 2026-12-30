import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { MemberHead } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's member.html; edit freely */
type Props = { params: Promise<{ u: string }> };

export const revalidate = 60;
export async function generateMetadata({ params }: Props) {
  return detailMetadata('member', decodeURIComponent((await params).u));
}

export default async function Page({ params }: Props) {
  const u = decodeURIComponent((await params).u);
  return (
    <>
      <div className="container page-end" id="mv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-professionals">Professionals</a></li><li id="crumb" /></ol></nav>
        <div id="banner" />
        <div id="ph"><MemberHead id={u} /></div>
        <div className="layout layout--right" style={{ marginTop: "var(--space-2xl)" }}>
          <div className="stack-xl" id="pmain" />
          <aside className="aside" id="pside" aria-label="Profile details" />
        </div>
      </div>
      <dialog className="modal modal--wide" id="lightbox" aria-label="Portfolio image"><div className="modal__in"><div className="modal__head"><h2 id="lb-title" className="h-sm" /><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div><img id="lb-img" alt="" style={{ width: "100%", borderRadius: "var(--radius-sm)" }} /><p className="small muted" id="lb-desc" /></div></dialog>
      <PageSeo name="member" id={u} />
      <PageScript name="member" params={{ u }} />
    </>
  );
}
