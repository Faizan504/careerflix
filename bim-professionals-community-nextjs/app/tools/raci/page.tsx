import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's tool-raci.html; edit freely */
export const metadata = pageMetadata('tool-raci');

export default function Page() {
  return (
    <>
      <section className="page-head no-print">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Responsibility matrix</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM responsibility matrix</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Click a cell to cycle Responsible, Accountable, Consulted, Informed and blank. Each task needs exactly one A and at least one R: the matrix tells you when it does not.</p>
        </div>
      </section>
      <section className="container page-end stack-lg">
        <div className="row no-print">
          <form className="row" id="addt" noValidate><label className="visually-hidden" htmlFor="nt">New task</label><input className="input input--sm" id="nt" placeholder="New task" style={{ width: "16rem" }} /><button className="btn btn--sm btn--quiet" type="submit">Add task</button></form>
          <form className="row" id="addp" noValidate><label className="visually-hidden" htmlFor="np">New party</label><input className="input input--sm" id="np" placeholder="New party or discipline" style={{ width: "14rem" }} /><button className="btn btn--sm btn--quiet" type="submit">Add party</button></form>
          <button className="btn btn--sm btn--quiet" type="button" id="csv">Export CSV</button><button className="btn btn--sm btn--quiet" type="button" id="print">Print</button><button className="btn btn--sm btn--ghost" type="button" id="reset">Reset to starter</button>
        </div>
        <div className="table-wrap raci"><table className="table"><thead id="th" /><tbody id="tb" /></table></div>
        <p className="small muted">R responsible for doing it. A accountable, signs it off. C consulted before. I informed after.</p>
      </section>
      <PageSeo name="tool-raci" />
      <PageScript name="tool-raci" />
    </>
  );
}
