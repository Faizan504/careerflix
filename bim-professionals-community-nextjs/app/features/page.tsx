import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's features.html; edit freely */
export const metadata = pageMetadata('features');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Features and who can use them</h1>
            <p className="lead">Membership is free. Visitors can read discussions, portfolios, jobs and resources; an account is needed to post, message, apply, save progress or see anything private. Employers and admins get their own workspaces on top.</p>
          </div>
        </div>
      </section>
      <section className="container page-end">
        <div className="toolbar">
          <div className="grow field"><label className="visually-hidden" htmlFor="fq">Search features</label><input className="input" id="fq" type="search" placeholder="Search features, for example alerts or IFC" /></div>
          <p className="small muted" style={{ margin: "0" }}><span className="yes" aria-hidden="true">&#10003;</span>{" "}can use &nbsp;{" "}<span className="part">read</span>{" "}can read only &nbsp;{" "}<span className="part">no</span>{" "}no access</p>
        </div>
        <div id="fm" className="stack-xl" />
      </section>
      <PageSeo name="features" />
      <PageScript name="features" />
    </>
  );
}
