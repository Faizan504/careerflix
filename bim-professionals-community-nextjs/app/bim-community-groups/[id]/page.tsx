import { detailMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's group.html; edit freely */
type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;
export async function generateMetadata({ params }: Props) {
  return detailMetadata('group', decodeURIComponent((await params).id));
}

export default async function Page({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><a href="/bim-community-groups">Groups</a></li><li id="g-kind" /></ol></nav>
          <div className="profile-head" style={{ marginTop: "var(--space-lg)" }}>
            <span className="av av--lg t-crd" id="g-mono" aria-hidden="true" />{" "}
            <div className="stack-sm"><h1 id="g-name" style={{ maxWidth: "none" }} /><p className="lead" id="g-desc" /></div>
            <button className="btn" type="button" id="g-join" />
          </div>
        </div>
      </section>
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Group sections">
          <button className="tab" role="tab" aria-selected="true" data-tab="posts">Posts</button>
          <button className="tab" role="tab" aria-selected="false" data-tab="events">Events</button>
          <button className="tab" role="tab" aria-selected="false" data-tab="members">Members</button>
          <button className="tab" role="tab" aria-selected="false" data-tab="about">About and rules</button>
        </div>
      </div>
      <section className="container layout layout--right page-end">
        <div id="g-panel" />
        <aside className="aside" aria-label="Group details"><div className="card card--tint" id="g-side" /></aside>
      </section>
      <PageSeo name="group" id={id} />
      <PageScript name="group" params={{ id }} />
    </>
  );
}
