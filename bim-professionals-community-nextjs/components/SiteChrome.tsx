/* Header, footer and the dialogs every page shares (search, quick join, report). Server-rendered; the runtime
   (lib/client/runtime.ts) fills in the account menu, notifications and search results in the browser. */
import { Icon } from './Icon';
import { NavLinks } from './NavLinks';
import { NAV, MORE, FOOT, LEGAL, DISCIPLINES } from '@/lib/nav';

const MARK = (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path className="m-a" d="M16 4 27 10 16 16 5 10z" /><path className="m-o" d="M5 10v12l11 6 11-6V10M16 16v12" /></svg>
);
const REASONS = ['Spam or advertising', 'Harassment or abuse', 'Misinformation or unsafe technical advice', 'Unauthorised or confidential content', 'Fake job or employer', 'Something else'];

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="container nav__in">
        <a className="wordmark" href="/" aria-label="BIM Professionals Community, home">{MARK}<span>BIM Professionals<span className="wordmark__long"> Community</span></span></a>
        <NavLinks />
        <div className="nav__act">
          <button className="icon-btn" type="button" data-open-search="" aria-label="Search the community (Ctrl K)"><Icon name="search" /></button>
          <a className="btn btn--sm btn--quiet nav__quote" href="/get-a-quote">Get a quote</a>
          <div className="nav__act" id="account"><a className="signin" href="/join#signin">Sign in</a><a className="btn btn--sm btn--join" href="/join">Join free</a></div>
          <button className="icon-btn menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu"><Icon name="menu" /></button>
        </div>
      </div>
      <nav className="mnav" id="mnav" hidden aria-label="All sections"><ul className="container">{NAV.concat(MORE).map(([k, h, t]) => <li key={k}><a href={h}>{t}</a></li>)}</ul></nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__mast"><p className="foot__word">BIM Professionals Community</p><p className="foot__tag">Connect. Learn. Build. Grow.</p></div>
        <nav className="foot__cols" id="site-map" aria-label="Site map">
          {FOOT.map(([h, links]) => (
            <div key={h}><h3>{h}</h3><ul>{links.map(([u, t, k]) => <li key={u}><a href={u} data-k={k}>{t}</a></li>)}</ul></div>
          ))}
        </nav>
        <div className="foot__legal">
          <span>Live figures copied from bimprofessionals.community on 14 December 2026. Example content is marked and can be hidden.</span>
          <span className="foot__links">{LEGAL.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</span>
        </div>
      </div>
    </footer>
  );
}

export function SharedDialogs() {
  return (
    <>
      <div className="preview-pill" id="preview-pill"><span>Showing example content for design review</span><button type="button">Hide examples</button></div>
      <dialog className="modal gsearch" id="search-dialog" aria-label="Search">
        <div className="modal__in">
          <div className="gsearch__box"><Icon name="search" /><input id="gsearch-input" type="search" placeholder="Search questions, people, jobs, tools, terms" aria-label="Search" autoComplete="off" /><kbd>Esc</kbd></div>
          <div className="gresults" id="gsearch-results" role="listbox" aria-label="Results" />
        </div>
      </dialog>
      <dialog className="modal" id="join-dialog" aria-labelledby="join-title">
        <form className="modal__in" id="join-quick" noValidate>
          <div className="modal__head"><h2 id="join-title">Join the community</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><Icon name="close" /></button></div>
          <p className="muted" id="join-why">Join to take part. It is free for professionals.</p>
          <div className="form-grid">
            <div className="field full"><label htmlFor="jq-name">Full name</label><input className="input" id="jq-name" name="name" autoComplete="name" required /></div>
            <div className="field full"><label htmlFor="jq-email">Email</label><input className="input" id="jq-email" name="email" type="email" autoComplete="email" required /></div>
            <div className="field"><label htmlFor="jq-disc">Discipline</label><select className="input" id="jq-disc" name="disc">{DISCIPLINES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></div>
            <div className="field"><label htmlFor="jq-country">Country</label><input className="input" id="jq-country" name="country" autoComplete="country-name" /></div>
            <div className="field full"><label htmlFor="jq-pw">Password</label><input className="input" id="jq-pw" name="pw" type="password" autoComplete="new-password" minLength={8} required /><span className="hint">At least 8 characters.</span></div>
          </div>
          <p className="small muted">By joining you agree to the <a className="link" href="/trust#terms">terms</a> and <a className="link" href="/trust#guidelines">community guidelines</a>.</p>
          <p className="status" id="join-quick-status" role="status" />
          <div className="row"><button className="btn" type="submit">Join and continue</button><a className="link small" href="/join#signin">I already have an account</a></div>
        </form>
      </dialog>
      <dialog className="modal" id="report-dialog" aria-labelledby="report-title">
        <form className="modal__in" id="report-form" noValidate>
          <div className="modal__head"><h2 id="report-title">Report to the moderators</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><Icon name="close" /></button></div>
          <p className="small muted">You are reporting: <b id="report-what" /></p>
          <fieldset className="stack-sm" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="label" style={{ fontWeight: 600 }}>Why?</legend>
            {REASONS.map(r => <label key={r} className="check"><input type="radio" name="reason" value={r} /> {r}</label>)}
          </fieldset>
          <div className="field"><label htmlFor="report-detail">Anything the moderators should know (optional)</label><textarea className="input" id="report-detail" name="detail" maxLength={600} /></div>
          <div className="row"><button className="btn" type="submit">Send report</button><span className="small muted">Your name is not shown to the person you report.</span></div>
        </form>
      </dialog>
    </>
  );
}

/* the opening animation on the home page (shown once per visit) */
export function Loader() {
  const tints = ['arc', 'str', 'mep', 'inf', 'crd'];
  return (
    <div className="loader" id="loader" aria-hidden="true">
      <svg className="loader__mark" viewBox="0 0 96 96">
        <path className="top" d="M48 12 81 30 48 48 15 30z" />
        {['M15 30v36l33 18', 'M81 30v36L48 84', 'M48 48v36', 'M15 30 48 12l33 18-33 18z'].map((d, i) => <path key={i} className="l" pathLength={1} style={{ ['--d' as string]: i }} d={d} />)}
      </svg>
      <span className="loader__word">BIM Professionals Community</span>
      <span className="loader__people">{tints.map((t, i) => <span key={t} className={'av t-' + t} style={{ ['--d' as string]: i }}>{t.toUpperCase()}</span>)}</span>
      <span className="loader__step" />
      {['Opening the community', 'Loading questions and groups', "Checking this week's events", 'Finding people in your field'].map(s => <span key={s} hidden data-step="">{s}</span>)}
    </div>
  );
}
