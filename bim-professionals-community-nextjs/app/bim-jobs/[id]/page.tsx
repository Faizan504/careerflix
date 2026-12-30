import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { JobBody } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's job.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;
export async function generateMetadata({ params }: Props) {
  return detailMetadata('job', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <div className="container page-end" id="jv">
        <nav aria-label="Breadcrumb" className="page-head" style={{ paddingBottom: "var(--space-lg)" }}><ol className="crumbs"><li><a href="/bim-jobs">Jobs</a></li><li id="crumb" /></ol></nav>
        <div className="layout layout--right">
          <article className="stack-lg" id="job"><JobBody id={id} /></article>
          <aside className="aside" aria-label="Apply"><div className="card" id="apply-card" /><div className="card card--tint" id="co-card" /></aside>
        </div>
      </div>
      <dialog className="modal" id="apply-dialog" aria-labelledby="ap-title">
        <form className="modal__in" id="apply-form" noValidate>
          <div className="modal__head"><h2 id="ap-title">Apply</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div>
          <div className="field"><label htmlFor="ap-cv">Resume version</label><select className="input" id="ap-cv" name="cv" /><span className="hint">Each saved resume is a version. Make a tailored one in the{" "}<a className="link" href="/bim-resume-builder">resume builder</a>.</span></div>
          <fieldset className="field"><legend>Portfolio items to include</legend><div id="ap-pf" className="stack-sm" /><span className="hint">Only items you published as public can be attached.</span></fieldset>
          <div className="field"><label htmlFor="ap-note">Short note to the employer</label><textarea className="input" id="ap-note" name="note" maxLength={800} placeholder="Two or three lines on why this role fits your work." /></div>
          <label className="check"><input type="checkbox" name="share" />{" "}Share my email and phone with this employer only</label>
          <p className="status" role="status" />
          <div className="row"><button className="btn" type="submit">Apply</button><span className="small muted" data-live-text="The employer sees what you choose to send. Your profile is never added to an employer database without your consent.">Nothing was sent: this preview records the application so you can track it. Your profile is never added to an employer database without your consent.</span></div>
        </form>
      </dialog>
      <PageSeo name="job" id={id} />
      <PageScript name="job" params={{ id }} />
    </>
  );
}
