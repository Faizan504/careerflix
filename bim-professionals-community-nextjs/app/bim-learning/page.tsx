import type { CSSProperties } from 'react';
import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { Photo, PhotoCredits } from '@/components/Photo';
import { Tutorials } from '@/components/seo/Content';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's learning.html; edit freely */
export const metadata = pageMetadata('learning');

export default function Page() {
  return (
    <>
      <section className="page-head page-head--photo">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>BIM learning hub</h1>
            <p className="lead">Courses, short tutorials and eight learning paths that string them together with the right tools and assessments. Your progress, attempts and achievements are saved to your profile.</p>
            <div className="stats" style={{ "--n": "4", width: "100%" } as CSSProperties} id="my-learning" />
          </div>
          <Photo k="ductwork" cls="eager" caption="What the model becomes on site" />
        </div>
      </section>
      <div className="container">
        <div className="tabs" role="tablist" aria-label="Learning hub sections" id="ltabs">
          <button className="tab" role="tab" type="button" data-tab="paths" aria-selected="true">Learning paths</button>
          <button className="tab" role="tab" type="button" data-tab="courses" aria-selected="false">Courses</button>
          <button className="tab" role="tab" type="button" data-tab="tutorials" aria-selected="false">Tutorials</button>
          <button className="tab" role="tab" type="button" data-tab="resources" aria-selected="false">Resources</button>
          <button className="tab" role="tab" type="button" data-tab="mine" aria-selected="false">My learning</button>
        </div>
      </div>
      <section className="container page-end" id="p-paths" data-panel="paths">
        <p className="muted" style={{ marginBottom: "var(--space-lg)", maxWidth: "var(--measure)" }}>Each path mixes courses, tutorials, free tools and an assessment. Steps tick themselves as you finish them, wherever you finish them on the site.</p>
        <div className="grid grid-2" id="track-list" />
      </section>
      <section className="container page-end" id="p-courses" data-panel="courses" hidden>
        <h2 className="h-sm">Categories</h2>
        <div className="grid grid-4" id="cats" style={{ margin: "var(--space-md) 0 var(--space-2xl)" }} />
        <div className="head head--split"><h2 className="h-sm" id="courses-h">Courses</h2><div className="row" id="levels" role="group" aria-label="Level" /></div>
        <p className="results-meta" id="paths-meta" role="status" />
        <div className="grid grid-3" id="path-list" />
      </section>
      <section className="container page-end" id="p-tutorials" data-panel="tutorials" hidden>
        <p className="muted" style={{ marginBottom: "var(--space-lg)", maxWidth: "var(--measure)" }}>Short written procedures for one task each. Members can also post tutorials in the feed; moderators review them before they get the approved badge.</p>
        <div className="grid grid-2" id="tut-list"><Tutorials /></div>
        <h2 className="h-sm" style={{ marginTop: "var(--space-2xl)" }}>Approved community tutorials</h2>
        <ul className="stack-sm" id="tut-community" style={{ marginTop: "var(--space-md)" }} />
      </section>
      <section className="container page-end" id="p-resources" data-panel="resources" hidden>
        <p className="muted" style={{ marginBottom: "var(--space-lg)", maxWidth: "var(--measure)" }}>Templates, families, scripts and guides shared by members and checked by moderators. The full library has search, ratings and filters.</p>
        <div className="grid grid-3" id="res-list" />
        <div className="row" style={{ marginTop: "var(--space-lg)" }}><a className="btn btn--sm" href="/resources">Open the resource library</a><a className="btn btn--quiet btn--sm" href="/tools/families">Revit family library</a><a className="btn btn--quiet btn--sm" href="/tools/dictionary">BIM dictionary</a></div>
      </section>
      <section className="container page-end" id="p-mine" data-panel="mine" hidden>
        <div id="mine" />
      </section>
      <PageSeo name="learning" />
      <PhotoCredits keys={["ductwork"]} />
      <PageScript name="learning" />
    </>
  );
}
