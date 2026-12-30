import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's setup.html; edit freely */
export const metadata = pageMetadata('setup');

export default function Page() {
  return (
    <>
      <section className="container page-end join-page">
        <div className="stack-lg">
          <h1>Set up your community</h1>
          <p className="lead">A one-time step after you upload the site. It checks that your hosting can run it, then creates the first administrator account.</p>
          <div className="card stack-sm" id="checks"><h2 className="card__title">Server check</h2><p className="small muted">Checking...</p></div>
        </div>
        <div className="formcard">
          <form className="stack-md" id="su" noValidate>
            <h2 className="h-sm">Create the administrator</h2>
            <div className="field"><label htmlFor="su-code">Setup code</label><input className="input" id="su-code" name="code" required autoComplete="off" /><span className="hint">The SETUP_CODE from your .env.local file, or your host&#39;s environment variables.</span></div>
            <div className="field"><label htmlFor="su-name">Your name</label><input className="input" id="su-name" name="name" required autoComplete="name" /></div>
            <div className="field"><label htmlFor="su-email">Email</label><input className="input" id="su-email" name="email" type="email" required autoComplete="email" /></div>
            <div className="field"><label htmlFor="su-pw">Password</label><input className="input" id="su-pw" name="password" type="password" minLength={10} required autoComplete="new-password" /><span className="hint">At least 10 characters. This account can moderate and change everything.</span></div>
            <button className="btn" type="submit">Create administrator</button>
            <p className="status" role="status" />
          </form>
        </div>
      </section>
      <PageSeo name="setup" />
      <PageScript name="setup" />
    </>
  );
}
