import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Shortcuts } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-shortcuts.html; edit freely */
export const metadata = pageMetadata('tool-shortcuts');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Revit shortcuts</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>Revit shortcut reference</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>The default two-letter shortcuts, searchable. Star the ones you are learning and practise them until they stick.</p>
        </div>
      </section>
      <section className="container layout layout--right page-end">
        <div>
          <div className="toolbar">
            <div className="grow field"><label className="visually-hidden" htmlFor="k-q">Search shortcuts</label><input className="input" id="k-q" type="search" placeholder="Type a command or keys, for example align or VV" /></div>
            <div className="row" id="k-cat" role="group" aria-label="Category" />
          </div>
          <ul className="keys" id="k-list"><Shortcuts /></ul>
        </div>
        <aside className="aside"><div className="card" id="practice" /></aside>
      </section>
      <PageSeo name="tool-shortcuts" />
      <PageScript name="tool-shortcuts" />
    </>
  );
}
