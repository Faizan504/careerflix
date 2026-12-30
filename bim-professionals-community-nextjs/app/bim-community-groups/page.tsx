import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Photo, PhotoCredits } from '@/components/Photo';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's groups.html; edit freely */
export const metadata = pageMetadata('groups');

export default function Page() {
  return (
    <>
      <section className="page-head page-head--photo">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Find the people who do your job</h1>
            <p className="lead">Groups by discipline, software, region, career stage and project type. Join a few and the feed fills with the work you care about. Anyone can propose a new group; moderators approve it before it is listed.</p>
            <button className="btn btn--quiet btn--sm" type="button" id="g-new">Propose a group</button>
            <p className="small muted" id="g-mine" />
          </div>
          <Photo k="crane-crew" cls="eager" caption="Coordination is a team sport" />
        </div>
      </section>
      <section className="container page-end">
        <dialog className="modal" id="new-dialog" aria-labelledby="new-title">
          <form className="modal__in" id="new-form" noValidate>
            <div className="modal__head"><h2 id="new-title">Propose a group</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div>
            <div className="field"><label htmlFor="n-name">Group name</label><input className="input" id="n-name" name="name" minLength={4} maxLength={60} required /></div>
            <div className="field"><label htmlFor="n-kind">Type</label><select className="input" id="n-kind" name="kind"><option>Discipline</option><option>Region</option><option>Software</option><option>Project collaboration</option><option>Topic</option><option>Career stage</option></select></div>
            <div className="field"><label htmlFor="n-desc">What the group is for</label><textarea className="input" id="n-desc" name="desc" minLength={30} maxLength={400} required /></div>
            <div className="field"><label htmlFor="n-rules">Group rules</label><input className="input" id="n-rules" name="rules" maxLength={200} placeholder="For example: no client names, tag the software version" /><span className="hint">The community guidelines apply too.</span></div>
            <p className="status" role="status" />
            <div className="row"><button className="btn" type="submit">Send for approval</button><button className="btn btn--quiet" type="button" data-close="">Cancel</button></div>
          </form>
        </dialog>
        <div className="toolbar">
          <div className="row" id="g-kinds" role="group" aria-label="Group type" />
          <div className="grow field"><label className="visually-hidden" htmlFor="g-search">Search groups</label><input className="input" id="g-search" type="search" placeholder="Search groups" /></div>
        </div>
        <div className="grid grid-3" id="g-list" />
      </section>
      <PageSeo name="groups" />
      <PhotoCredits keys={["crane-crew"]} />
      <PageScript name="groups" />
    </>
  );
}
