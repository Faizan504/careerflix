import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's join.html; edit freely */
export const metadata = pageMetadata('join');

export default function Page() {
  return (
    <>
      <section className="container page-end join-page">
        <div className="stack-lg">
          <h1>Join the global BIM community</h1>
          <p className="lead">Free for professionals, no credit card, private by default. One profile for your questions, your work, your learning and your next role.</p>
          <ol className="firstweek"><li>Build your BIM profile</li><li>Join your discipline and region groups</li><li>Introduce yourself in the feed</li><li>Ask or answer your first question</li></ol>
        </div>
        <div className="formcard">
          <div className="tabs" role="tablist" aria-label="Account" style={{ marginBottom: "0" }}><button className="tab" role="tab" type="button" aria-selected="true" data-t="join">Create account</button><button className="tab" role="tab" type="button" aria-selected="false" data-t="signin">Sign in</button></div>
          <div className="stack-sm">
            <button className="btn btn--quiet" type="button" data-oauth="Google">Continue with Google</button>
            <button className="btn btn--quiet" type="button" data-oauth="Microsoft">Continue with Microsoft</button>
            <button className="btn btn--quiet" type="button" data-oauth="Yahoo">Continue with Yahoo</button>
            <p className="status" id="oauth-status" role="status" />
          </div>
          <p className="small muted or">or with your email</p>
          <form className="stack-md" id="jf" noValidate>
            <div className="field"><label htmlFor="jf-name">Full name</label><input className="input" id="jf-name" name="name" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="jf-email">Email</label><input className="input" id="jf-email" name="email" type="email" autoComplete="email" required /></div>
            <div className="field"><label htmlFor="jf-pw">Password</label><input className="input" id="jf-pw" name="pw" type="password" autoComplete="new-password" minLength={8} required /><span className="hint">At least 8 characters.</span></div>
            <div className="form-grid">
              <div className="field"><label htmlFor="jf-disc">Discipline</label><select className="input" id="jf-disc" name="disc" /></div>
              <div className="field"><label htmlFor="jf-stage">Career stage</label><select className="input" id="jf-stage" name="stage" defaultValue="Mid career"><option>Student or graduate</option><option>Early career</option><option>Mid career</option><option>Lead</option><option>Hiring or managing</option></select></div>
              <div className="field"><label htmlFor="jf-city">City</label><input className="input" id="jf-city" name="city" autoComplete="address-level2" /></div>
              <div className="field"><label htmlFor="jf-country">Country</label><input className="input" id="jf-country" name="country" autoComplete="country-name" required /></div>
            </div>
            <p className="small muted" id="verify-note">An administrator verifies new accounts. Until then everything works, and your profile shows as unverified.</p>
            <label className="check"><input type="checkbox" name="terms" required />{" "}I agree to the{" "}<a className="link" href="/trust#terms">terms</a>{" "}and{" "}<a className="link" href="/trust#guidelines">community guidelines</a></label>
            <button className="btn" type="submit">Create my account</button>
            <p className="status" role="status" />
          </form>
          <form className="stack-md" id="sf" noValidate hidden>
            <div className="field"><label htmlFor="sf-email">Email</label><input className="input" id="sf-email" name="email" type="email" autoComplete="email" required /></div>
            <div className="field"><label htmlFor="sf-pw">Password</label><input className="input" id="sf-pw" name="pw" type="password" autoComplete="current-password" required /></div>
            <button className="btn" type="submit">Sign in</button>
            <div className="row"><button className="btn btn--ghost btn--sm" type="button" id="code">Email me a sign-in code instead</button><button className="btn btn--ghost btn--sm" type="button" id="forgot">Forgot your password?</button></div>
            <p className="status" role="status" />
          </form>
          <form className="stack-md" id="rf" noValidate hidden>
            <h2 className="h-sm">Reset your password</h2>
            <p className="small muted">Enter the email you joined with. We send a link that works for one hour.</p>
            <div className="field"><label htmlFor="rf-email">Email</label><input className="input" id="rf-email" name="email" type="email" autoComplete="email" required /></div>
            <div className="row"><button className="btn" type="submit">Send reset link</button><button className="btn btn--ghost btn--sm" type="button" id="back-signin">Back to sign in</button></div>
            <p className="status" role="status" />
          </form>
          <p className="small muted"><span id="mode-note">Your password is stored only as a secure hash.</span>{" "}Hiring? Employers use the same account, then open the{" "}<a className="link" href="/workspace">employer workspace</a>.</p>
        </div>
      </section>
      <PageSeo name="join" />
      <PageScript name="join" />
    </>
  );
}
