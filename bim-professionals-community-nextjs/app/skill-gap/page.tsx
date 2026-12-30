import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's skill-gap.html; edit freely */
export const metadata = pageMetadata('skill-gap');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Skill gap analyser</li></ol></nav>
            <h1>BIM skill gap analyser</h1>
            <p className="lead">Choose the role you want next. We compare it with the software, skills and standards on your profile and turn each gap into something you can do this month.</p>
          </div>
          <div className="card card--tint stack-sm"><label className="label" htmlFor="sg-role" style={{ fontWeight: "600" }}>Target role</label><select className="input" id="sg-role" /><p className="small muted">Role skill sets are written by the community team from typical job requirements. They are guidance, not a standard.</p></div>
        </div>
      </section>
      <section className="container page-end" id="sg" />
      <PageSeo name="skill-gap" />
      <PageScript name="skill-gap" />
    </>
  );
}
