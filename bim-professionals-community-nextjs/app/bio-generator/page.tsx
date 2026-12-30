import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's bio-generator.html; edit freely */
export const metadata = pageMetadata('bio-generator');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/tools">Free tools</a></li><li>Bio generator</li></ol></nav>
          <h1 style={{ marginTop: "var(--space-md)" }}>Professional bio generator</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>Headlines and summaries assembled from your profile: discipline, years, software, standards and a project. Built from templates, not AI, so every claim comes from what you entered. Pick one, edit it and use it.</p>
        </div>
      </section>
      <section className="container layout page-end">
        <form className="aside stack-md" id="bg" aria-label="Bio options">
          <fieldset className="stack-sm" style={{ border: "0", padding: "0", margin: "0" }}><legend className="label" style={{ fontWeight: "600" }}>Voice</legend><label className="check"><input type="radio" name="voice" defaultValue="first" defaultChecked />{" "}First person (I)</label><label className="check"><input type="radio" name="voice" defaultValue="third" />{" "}Third person (for event pages)</label></fieldset>
          <div className="field"><label htmlFor="bg-focus">Lead with</label><select className="input" id="bg-focus" name="focus"><option value="work">The work I do</option><option value="impact">A result I delivered</option><option value="next">What I am looking for next</option></select></div>
          <button className="btn" type="submit">Write drafts</button>
        </form>
        <div className="stack-md" id="out" />
      </section>
      <PageSeo name="bio-generator" />
      <PageScript name="bio-generator" />
    </>
  );
}
