import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's contact.html; edit freely */
export const metadata = pageMetadata('contact');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Contact the team</h1>
            <p className="lead">Choose what it is about so it reaches the right person. For a problem with a specific post, answer or job, the Report button on it is faster.</p>
          </div>
        </div>
      </section>
      <section className="container layout layout--right page-end">
        <form className="formcard" id="cf" noValidate>
          <div className="field"><label htmlFor="c-topic">Topic</label><select className="input" id="c-topic" name="topic" required>
      <option value="">Choose a topic</option><option value="general">General question</option><option value="privacy">Privacy request: export, deletion or consent</option><option value="employer">Employer verification</option><option value="copyright">Copyright notice</option><option value="problem">Something is not working</option><option value="partner">Partnerships, events and speaking</option><option value="press">Press</option></select></div>
          <div className="form-grid">
            <div className="field"><label htmlFor="c-name">Your name</label><input className="input" id="c-name" name="name" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="c-email">Email</label><input className="input" id="c-email" name="email" type="email" autoComplete="email" required /></div>
          </div>
          <div className="field" id="c-extra" hidden />
          <div className="field"><label htmlFor="c-msg">Message</label><textarea className="input" id="c-msg" name="msg" minLength={20} required /></div>
          <button className="btn" type="submit" style={{ justifySelf: "start" }}>Send</button>
          <p className="status" role="status" />
        </form>
        <aside className="aside">
          <div className="card stack-sm"><h2 className="card__title">What happens next</h2><ul className="small stack-sm"><li>General questions: a reply within two working days.</li><li>Privacy requests: confirmed within 72 hours and completed within 30 days.</li><li>Copyright notices: the content is hidden while we review.</li><li>Employer verification: usually one working day.</li></ul></div>
          <div className="card card--tint stack-sm"><h2 className="card__title">Faster routes</h2><ul className="small stack-sm"><li><a className="link" href="/settings#data">Download or delete your data</a></li><li><a className="link" href="/workspace#company">Verify your company</a></li><li><a className="link" href="/bim-qa">Ask a technical question</a></li></ul></div>
        </aside>
      </section>
      <PageSeo name="contact" />
      <PageScript name="contact" />
    </>
  );
}
