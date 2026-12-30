import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Photo, PhotoCredits } from '@/components/Photo';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's events.html; edit freely */
export const metadata = pageMetadata('events');

export default function Page() {
  return (
    <>
      <section className="page-head page-head--photo">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Learn together, live</h1>
            <p className="lead">Webinars, hands-on workshops, community sessions where you bring your own file, and meetups in the cities where BIM people work. Every time is shown in your time zone. Register to get a reminder; slides and files are posted here afterwards.</p>
            <div className="card card--tint" id="next" style={{ width: "100%" }} />
          </div>
          <Photo k="conference" cls="eager" />
        </div>
      </section>
      <section className="container page-end">
        <div className="toolbar">
          <div className="row" role="group" aria-label="When" id="ev-when" />
          <div className="row" role="group" aria-label="Type" id="ev-kind" />
          <div className="row" role="group" aria-label="View" id="ev-view" style={{ marginLeft: "auto" }} />
          <button className="btn btn--quiet btn--sm" type="button" id="propose-btn">Propose a session</button>
        </div>
        <p className="results-meta" id="ev-meta" role="status" />
        <div id="ev-cal" hidden />
        <ul className="stack-md" id="ev-list" />
      </section>
      <dialog className="modal" id="propose-dialog" aria-labelledby="pr-title">
        <form className="modal__in" id="propose-form" noValidate>
          <div className="modal__head"><h2 id="pr-title">Propose a session</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div>
          <div className="field"><label htmlFor="pr-t">Session title</label><input className="input" id="pr-t" name="title" required minLength={8} /></div>
          <div className="form-grid">
            <div className="field"><label htmlFor="pr-k">Type</label><select className="input" id="pr-k" name="kind"><option>Webinar</option><option>Workshop</option><option>Community session</option><option>Meetup</option></select></div>
            <div className="field"><label htmlFor="pr-d">Preferred date</label><input className="input" id="pr-d" name="date" type="date" required /></div>
          </div>
          <div className="field"><label htmlFor="pr-a">What will people learn?</label><textarea className="input" id="pr-a" name="about" required minLength={30} /></div>
          <p className="status" role="status" />
          <div className="row"><button className="btn" type="submit">Send for review</button><span className="small muted">The events team reviews proposals before they are listed.</span></div>
        </form>
      </dialog>
      <PageSeo name="events" />
      <PhotoCredits keys={["conference"]} />
      <PageScript name="events" />
    </>
  );
}
