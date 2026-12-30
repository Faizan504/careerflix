import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-quantity.html; edit freely */
export const metadata = pageMetadata('tool-quantity');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Quantity calculator</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM quantity calculator</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>For sense-checking model quantities, not replacing them. Every calculator shows its formula and assumptions. Results are not a substitute for a quantity surveyor, an engineer's review or your project's measurement rules.</p>
        </div>
      </section>
      <section className="container page-end">
        <div className="tabs" role="tablist" aria-label="Calculators" id="tabs" />
        <div className="layout layout--right">
          <form className="stack-md" id="calc" noValidate />
          <aside className="aside" id="log" />
        </div>
      </section>
      <PageSeo name="tool-quantity" />
      <PageScript name="tool-quantity" />
    </>
  );
}
