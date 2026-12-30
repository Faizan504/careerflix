import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's quote.html; edit freely */
export const metadata = pageMetadata('quote');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Get a quote</h1>
            <p className="lead">Three short steps. You get a proposal with the scope, a named team, the standards we follow and a price breakdown. A quote is free and does not commit you.</p>
          </div>
          <div className="card card--tint stack-sm"><h2 className="card__title">What happens next</h2><ol className="ticks small" id="next" /></div>
        </div>
      </section>
      <section className="container page-end layout layout--right">
        <div>
          <form className="formcard stack-lg" id="qf" noValidate>
            <div className="qsteps" aria-hidden="true"><span data-s="1"><b>1</b>What you need</span><span data-s="2"><b>2</b>The project</span><span data-s="3"><b>3</b>Your details</span></div>
            <fieldset className="stack-md" data-step="1">
              <legend className="h-sm" tabIndex={-1}>What do you need?</legend>
              <div className="field"><span className="small" id="qs-l">Services (choose one or more)</span><div className="chips-check" id="q-services" role="group" aria-labelledby="qs-l" /></div>
              <div className="field"><span className="small" id="qm-l">How would you like to work?</span><div className="chips-check" id="q-models" role="radiogroup" aria-labelledby="qm-l" /></div>
            </fieldset>
            <fieldset className="stack-md" data-step="2" hidden>
              <legend className="h-sm" tabIndex={-1}>About the project</legend>
              <div className="form-grid">
                <div className="field"><label htmlFor="q-project">Project name or type</label><input className="input" id="q-project" name="project" placeholder="For example: 12-storey office tower" /></div>
                <div className="field"><label htmlFor="q-sector">Sector</label><select className="input" id="q-sector" name="sector"><option value="">Choose</option></select></div>
                <div className="field"><label htmlFor="q-location">Location</label><input className="input" id="q-location" name="location" placeholder="City, country" /></div>
                <div className="field"><label htmlFor="q-stage">Stage</label><select className="input" id="q-stage" name="stage"><option value="">Choose</option><option>Concept</option><option>Design development</option><option>Tender</option><option>Construction</option><option>Handover</option><option>Operation</option></select></div>
                <div className="field"><label htmlFor="q-area">Approximate area</label><input className="input" id="q-area" name="area" placeholder="For example: 18,000 m²" /></div>
                <div className="field"><label htmlFor="q-lod">Target LOD</label><select className="input" id="q-lod" name="lod"><option value="">Not sure</option><option>LOD 200</option><option>LOD 300</option><option>LOD 350</option><option>LOD 400</option><option>LOD 500 (as-built)</option></select><span className="hint"><a className="link" href="/tools/lod">What the levels mean</a></span></div>
                <div className="field"><label htmlFor="q-standard">Standard</label><select className="input" id="q-standard" name="standard"><option value="">Not sure</option><option>ISO 19650</option><option>Client EIR or BEP</option><option>Our office standard</option><option>None yet</option></select></div>
                <div className="field"><label htmlFor="q-budget">Budget range (optional)</label><select className="input" id="q-budget" name="budget"><option value="">Prefer not to say</option><option>Under USD 5,000</option><option>USD 5,000 to 20,000</option><option>USD 20,000 to 50,000</option><option>Over USD 50,000</option><option>Monthly team budget</option></select></div>
                <div className="field"><label htmlFor="q-start">Start</label><input className="input" id="q-start" name="start" type="date" /></div>
                <div className="field"><label htmlFor="q-deadline">First deadline</label><input className="input" id="q-deadline" name="deadline" type="date" /></div>
              </div>
              <div className="field"><span className="small" id="qi-l">What files do you have?</span><div className="chips-check" id="q-inputs" role="group" aria-labelledby="qi-l" /></div>
              <div className="field"><label htmlFor="q-msg">Describe the scope</label><textarea className="input" id="q-msg" name="msg" rows={6} minLength={20} required placeholder="Disciplines, what the model is for, issue dates, anything unusual about the site" /><span className="hint">At least 20 characters. Do not paste confidential drawings here; we ask for files after an NDA if you need one.</span></div>
            </fieldset>
            <fieldset className="stack-md" data-step="3" hidden>
              <legend className="h-sm" tabIndex={-1}>Where should we send the proposal?</legend>
              <div className="form-grid">
                <div className="field"><label htmlFor="q-name">Your name</label><input className="input" id="q-name" name="name" autoComplete="name" required /></div>
                <div className="field"><label htmlFor="q-company">Company</label><input className="input" id="q-company" name="company" autoComplete="organization" /></div>
                <div className="field"><label htmlFor="q-email">Work email</label><input className="input" id="q-email" name="email" type="email" autoComplete="email" required /></div>
                <div className="field"><label htmlFor="q-phone">Phone (optional)</label><input className="input" id="q-phone" name="phone" type="tel" autoComplete="tel" /></div>
              </div>
              <label className="check"><input type="checkbox" name="nda" />{" "}We need an NDA before sharing files</label>
              <p className="small muted">We use these details only to reply to this request. See the{" "}<a className="link" href="/trust#privacy">privacy policy</a>.</p>
            </fieldset>
            <p className="status" role="status" id="q-status" />
            <div className="row row--between"><button className="btn btn--quiet" type="button" id="q-back" hidden>Back</button><span /><button className="btn" type="submit" id="q-next">Next</button></div>
          </form>
          <div id="q-done" hidden />
        </div>
        <aside className="aside">
          <div className="card stack-sm"><h2 className="card__title">Not ready for a quote?</h2><p className="small muted">Ask the community a technical question, free, or read how we work.</p><a className="link small" href="/bim-qa#ask">Ask a question</a><a className="link small" href="/bim-services">How a project runs</a></div>
          <div className="card stack-sm" id="mine" hidden><h2 className="card__title">Your quote requests</h2><ul className="stack-sm small" id="mine-l" /></div>
        </aside>
      </section>
      <PageSeo name="quote" />
      <PageScript name="quote" />
    </>
  );
}
