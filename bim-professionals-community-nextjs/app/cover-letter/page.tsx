import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's cover-letter.html; edit freely */
export const metadata = pageMetadata('cover-letter');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Cover letter</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>BIM cover letter generator</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>A first draft built from templates, your profile and the role: the skills you match, a project you choose and your reason for applying. It is not written by AI. Read it, make it sound like you and check every claim before you send it.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <form className="aside stack-md" id="cl" noValidate aria-label="Letter options">
          <div className="field"><label htmlFor="cl-job">Role</label><select className="input" id="cl-job" name="job" /></div>
          <div id="manual" className="stack-sm" hidden><div className="field"><label htmlFor="cl-title">Role title</label><input className="input" id="cl-title" name="title" /></div><div className="field"><label htmlFor="cl-co">Company</label><input className="input" id="cl-co" name="co" /></div></div>
          <div className="field"><label htmlFor="cl-proj">Project to mention</label><select className="input" id="cl-proj" name="proj" /></div>
          <div className="field"><label htmlFor="cl-why">Why this company, in your words</label><textarea className="input" id="cl-why" name="why" maxLength={300} placeholder="Their healthcare work, the team, the location" /></div>
          <div className="field"><label htmlFor="cl-tone">Tone</label><select className="input" id="cl-tone" name="tone"><option>Direct</option><option>Warm</option><option>Formal</option></select></div>
          <button className="btn" type="submit">Draft the letter</button>
        </form>
        <div className="stack-md">
          <div className="field"><label htmlFor="cl-out">Your letter</label><textarea className="input letter" id="cl-out" placeholder="Choose a role and draft the letter." /></div>
          <div className="row"><button className="btn btn--quiet btn--sm" type="button" id="copy"><svg className="ic" aria-hidden="true"><use href="#i-share" /></svg>Copy</button><button className="btn btn--quiet btn--sm" type="button" id="dl"><svg className="ic" aria-hidden="true"><use href="#i-download" /></svg>Download .txt</button><button className="btn btn--ghost btn--sm" type="button" id="save">Save to my letters</button><span className="small muted" id="cl-count" /></div>
          <div id="letters" />
        </div>
      </section>
      <PageSeo name="cover-letter" />
      <PageScript name="cover-letter" />
    </>
  );
}
