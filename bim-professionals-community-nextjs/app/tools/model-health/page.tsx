import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-model-health.html; edit freely */
export const metadata = pageMetadata('tool-model-health');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Model health guide</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>Revit model health guide</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Slow, crash-prone models usually have the same causes. Enter what you find in your model and the guide flags what to look at first. The limits are starting points you can change to match your office standard; they are not industry rules.</p>
        </div>
      </section>
      <section className="container page-end stack-lg">
        <form className="stack-md" id="mh" noValidate>
          <div className="table-wrap"><table className="table mh">
      <thead><tr><th scope="col">Check</th><th scope="col">Where to find it</th><th scope="col">Your model</th><th scope="col">Your limit</th><th scope="col">Status</th></tr></thead>
      <tbody id="rows" />
      </table></div>
          <div className="row"><input className="input input--sm" name="label" aria-label="Model name" placeholder="Model name, for example ARC-L01" style={{ width: "auto", flex: "1 1 220px" }} /><button className="btn btn--sm" type="submit">Save this check</button><button className="btn btn--ghost btn--sm" type="button" id="reset">Reset limits</button></div>
        </form>
        <section id="fix" aria-live="polite" />
        <section id="hist" />
      </section>
      <PageSeo name="tool-model-health" />
      <PageScript name="tool-model-health" />
    </>
  );
}
