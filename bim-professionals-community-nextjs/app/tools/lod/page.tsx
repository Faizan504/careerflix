import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { LodScale } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-lod.html; edit freely */
export const metadata = pageMetadata('tool-lod');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>LOD guide</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>LOD reference guide</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>What each level of development lets you rely on, with examples. LOD describes how far an element can be trusted, not how detailed it looks. Your contract's element table always wins.</p>
        </div>
      </section>
      <section className="container page-end stack-lg">
        <div className="toolbar"><div className="grow field"><label className="visually-hidden" htmlFor="l-q">Search the guide</label><input className="input" id="l-q" type="search" placeholder="Search, for example hangers or as-built" /></div></div>
        <ol className="lodscale" id="scale"><LodScale /></ol>
        <section className="card" aria-labelledby="cmp-h">
          <h2 id="cmp-h" className="h-sm">Compare two levels</h2>
          <div className="row"><label className="visually-hidden" htmlFor="l-a">First level</label><select className="input" id="l-a" style={{ width: "auto" }} /><span className="muted">with</span><label className="visually-hidden" htmlFor="l-b">Second level</label><select className="input" id="l-b" style={{ width: "auto" }} /></div>
          <div className="grid grid-2" id="cmp" />
        </section>
        <section className="card card--tint"><h2 className="h-sm">LOD, LOI and LOIN</h2><p className="small">LOD covers geometry and how far it can be relied on. LOI covers the attached data. Level of Information Need (EN 17412-1) replaces both with a statement of exactly the geometry, information and documents needed for each purpose. See the{" "}<a className="link" href="/tools/dictionary#LOIN">dictionary</a>.</p></section>
      </section>
      <PageSeo name="tool-lod" />
      <PageScript name="tool-lod" />
    </>
  );
}
