import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's messages.html; edit freely */
export const metadata = pageMetadata('messages');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container row row--between">
          <div className="stack-sm"><h1>Messages</h1><p className="lead">Talk directly with members. You choose who can message you.</p></div>
          <div className="field" style={{ minWidth: "16rem" }}><label htmlFor="who">Who can message me</label><select className="input" id="who"><option value="all">Any member</option><option value="groups">Members of my groups</option><option value="none">Nobody</option></select></div>
        </div>
      </section>
      <section className="container page-end" id="mv">
        <div className="tabs" role="tablist" aria-label="Message folders" id="folders" />
        <div className="inbox">
          <nav className="inbox__list" id="threads" aria-label="Conversations" />
          <div className="chat" id="chat" />
        </div>
        <p className="small muted" style={{ marginTop: "var(--space-md)" }}>Messages from people you do not follow arrive as requests: they cannot see whether you read them until you accept. Moderators cannot open private conversations. If you report one, only the messages you report go to them.</p>
      </section>
      <PageSeo name="messages" />
      <PageScript name="messages" />
    </>
  );
}
