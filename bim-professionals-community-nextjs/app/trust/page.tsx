import { pageMetadata } from '@/lib/seo';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's trust.html; edit freely */
export const metadata = pageMetadata('trust');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container container--narrow">
          <h1>Guidelines, privacy and terms</h1>
          <p className="lead" style={{ marginTop: "var(--space-md)" }}>How members treat each other, what happens to your information and the rules of using the platform.</p>
          <p className="note" style={{ marginTop: "var(--space-lg)" }}>Draft wording for client review. It is not legal advice and must be checked before launch.</p>
          <nav aria-label="On this page" className="row" style={{ marginTop: "var(--space-lg)" }}><a className="chip" href="#guidelines">Community guidelines</a><a className="chip" href="#moderation">Reporting and moderation</a><a className="chip" href="#privacy">Privacy</a><a className="chip" href="#recommendations">How recommendations work</a><a className="chip" href="#careerflix">CareerFlix</a><a className="chip" href="#deletion">Data deletion</a><a className="chip" href="#copyright">Copyright</a><a className="chip" href="#jobs">Job posting rules</a><a className="chip" href="#terms">Terms</a></nav>
        </div>
      </section>
      <article className="container container--narrow prose page-end">
        <h2 id="guidelines">Community guidelines</h2>
        <p>This is a professional community. Write the way you would speak to a colleague you respect.</p>
        <ul><li>Share knowledge freely, and credit the people and sources you learned from.</li><li>Never share client data, project names under NDA or models you do not have the right to share.</li><li>Ask clear questions: say what you tried, the software and version, and what happened.</li><li>No spam, paid visa or agency offers, or recruitment posts without a named company and city.</li><li>Disagree with the idea, not the person. Harassment of any kind gets you removed.</li><li>Report anything that looks wrong. Moderators review every report.</li></ul>
        <h2 id="moderation">Reporting and moderation</h2>
        <p>Every post, comment, question, answer, message, profile and job has a Report button. Reports go to a moderation queue with one of these reasons: spam or advertising, harassment or abuse, misinformation or unsafe technical advice, unauthorised or confidential content, a fake job or employer, or something else.</p>
        <ul><li>Moderators can hide content, warn, restrict or suspend accounts. Every action is written to an audit log.</li><li>Moderators do not have open access to private conversations. If you report a conversation, only the reported messages are shared with them.</li><li>You can block any member. They are not told, cannot message you, and their posts disappear from your feed.</li></ul>
        <h2 id="privacy">Privacy</h2>
        <p>Your profile is private by default. You choose which sections are public, and your email, phone number and salary expectations are never shown on your public profile.</p>
        <ul><li>We use your profile to match you to roles and groups. You can switch off matching at any time.</li><li>Employers see your contact details only when you apply and choose to share them.</li><li>The CV score tool keeps the text of checked CVs and their scores so the team can review them; the uploaded file itself is not kept.</li><li>You can download or delete your data from your dashboard.</li></ul>
        <h2 id="recommendations">How recommendations work</h2>
        <p>Job matches, profile completeness, resume scores and suggested learning are calculated by published rules, not by a black box. Each one is labelled and shows its reasons.</p>
        <ul><li><b>Job match:</b>{" "}skills 60 points, discipline 15, experience level 15, work model and location 10. The job page lists each factor, and if a skill is missing only because your profile does not list it, you can add it with one click.</li><li><b>Profile completeness:</b>{" "}nine sections with fixed weights, shown in the profile checker.</li><li><b>Resume score:</b>{" "}a 100-point rubric shown line by line.</li><li>If a future feature uses AI, it will be labelled as AI, explain its output and let you correct it.</li></ul>
        <h2 id="careerflix">Data sharing with CareerFlix</h2>
        <p>BIM Professionals Community is a community first. CareerFlix, our recruitment partner, can only see a member's information when the member chooses to share it.</p>
        <ul><li>Sharing with CareerFlix is off by default. You switch it on in Settings and can switch it off at any time.</li><li>Your profile is never added to an employer or recruiter database automatically.</li><li>Applying for a job shares only what you choose for that application: a resume version, public portfolio items and, if you tick it, your contact details.</li></ul>
        <h2 id="deletion">Data deletion</h2>
        <p>You can download everything we hold about you and delete your account from Settings.</p>
        <ul><li>Deletion removes your profile, portfolio, resumes, messages you sent and your application history. Posts and answers can be deleted with the account or kept without your name; you choose.</li><li>Deletion is completed within 30 days. Backups that still hold your data expire within a further 30 days.</li><li>You can also ask by email through the{" "}<a className="link" href="/contact?topic=privacy">contact page</a>, choosing Privacy request.</li></ul>
        <h2 id="copyright">Copyright</h2>
        <p>Share only what you have the right to share. Project images, models and drawings usually belong to the client or employer.</p>
        <ul><li>Portfolio items need a tick confirming you have permission, and you choose whether each item is public.</li><li>Resources and families carry the licence the uploader chose. Check it before use on a project.</li><li>If you own content posted here without permission, use the Report button with "Unauthorised or confidential content", or send a notice through the{" "}<a className="link" href="/contact?topic=copyright">contact page</a>. We remove it while we review.</li></ul>
        <h2 id="jobs">Job posting rules</h2>
        <ul><li>Employers must have a verified company profile before roles go live.</li><li>Every role is reviewed for BIM relevance and must describe a real, open position.</li><li>Publishing a salary range is encouraged and shown on every listing that has one.</li><li>Members can report a listing as fake. Reported listings are reviewed and removed if they break these rules.</li></ul>
        <h2 id="terms">Terms</h2>
        <p>Membership is free for professionals. By joining you agree to follow the community guidelines and to share only content you have the right to share.</p>
        <ul><li>Content you post stays yours. You give the community permission to show it on the platform.</li><li>The platform is not a party to any employment agreement between members and employers.</li><li>Resources in the library are shared by members under the licence they choose. Check it before use on a project.</li><li>Accounts that break the guidelines can be suspended or removed.</li></ul>
      </article>
      <PageSeo name="trust" />
    </>
  );
}
