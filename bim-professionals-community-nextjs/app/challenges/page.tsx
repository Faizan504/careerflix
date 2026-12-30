import type { CSSProperties } from 'react';
import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Photo, PhotoCredits } from '@/components/Photo';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's challenges.html; edit freely */
export const metadata = pageMetadata('challenges');

export default function Page() {
  return (
    <>
      <section className="page-head page-head--photo">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>BIM challenges</h1>
            <p className="lead">Recurring challenges to show your skills. Enter, collect community votes, earn points and badges. Your entries appear on your profile.</p>
            <div className="stats" style={{ "--n": "3", width: "100%" } as CSSProperties} id="ch-counts" />
          </div>
          <Photo k="crane-climber" cls="eager" caption="Show what you can do" />
        </div>
      </section>
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Challenge views"><button className="tab" role="tab" aria-selected="true" data-tab="list">Challenges</button><button className="tab" role="tab" aria-selected="false" data-tab="board">Leaderboard</button></div>
      </div>
      <section className="container page-end" id="ch-list-wrap">
        <div className="toolbar">
          <div className="row" id="ch-when" role="group" aria-label="Status" />
          <label className="visually-hidden" htmlFor="ch-cat">Category</label><select className="input input--sm" id="ch-cat" style={{ width: "auto" }} />
          <label className="visually-hidden" htmlFor="ch-lvl">Difficulty</label><select className="input input--sm" id="ch-lvl" style={{ width: "auto" }}><option value="">Any difficulty</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
        </div>
        <p className="results-meta" id="ch-meta" role="status" />
        <div className="stack-lg" id="ch-list" />
      </section>
      <section className="container container--narrow page-end" id="ch-board" hidden>
        <p className="muted" style={{ marginBottom: "var(--space-lg)" }}>Points: 50 for entering, 5 for each vote your entries receive, plus the prize points for winning entries in closed challenges.</p>
        <div className="table-wrap"><table className="table"><thead><tr><th scope="col">Rank</th><th scope="col">Member</th><th scope="col">Entries</th><th scope="col">Votes</th><th scope="col">Points</th></tr></thead><tbody id="board" /></table></div>
      </section>
      <dialog className="modal" id="enter-dialog" aria-labelledby="en-title">
        <form className="modal__in" id="enter-form" noValidate>
          <div className="modal__head"><h2 id="en-title">Enter the challenge</h2><button className="icon-btn" type="button" data-close="" aria-label="Close"><svg className="ic" aria-hidden="true"><use href="#i-close" /></svg></button></div>
          <input type="hidden" name="ch" />
          <div className="field"><label htmlFor="en-t">Entry title</label><input className="input" id="en-t" name="title" required minLength={6} /></div>
          <div className="field"><label htmlFor="en-d">How you approached it</label><textarea className="input" id="en-d" name="desc" required minLength={20} /></div>
          <div className="field"><label htmlFor="en-l">Link to your files</label><input className="input" id="en-l" name="link" type="url" placeholder="https://" /><span className="hint">A shared folder or repository. In the live platform you can upload files here.</span></div>
          <p className="status" role="status" />
          <button className="btn" type="submit" style={{ justifySelf: "start" }}>Submit entry</button>
        </form>
      </dialog>
      <PageSeo name="challenges" />
      <PhotoCredits keys={["crane-climber"]} />
      <PageScript name="challenges" />
    </>
  );
}
