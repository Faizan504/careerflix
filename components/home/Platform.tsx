"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Words } from "@/components/motion/Words";
import { Stage } from "@/components/motion/Stage";
import { useInView } from "@/components/motion/hooks";
import { CountUp } from "@/components/motion/CountUp";
import { AssessmentsScene, InterviewsScene, JobFormsScene, MODULE_LOOP, ResumeAnalyserScene, ResumeEditorScene } from "@/components/tour/ModuleScenes";
import { site } from "@/lib/site";
import { Pill, Tick } from "./Bits";
import { BrandButton } from "./BrandButton";

const tabs = [
  {
    id: "interviews",
    label: "Interviews",
    href: "/one-way-video-interview-software/",
    caption: ["Interviews: One-way video, on their schedule", "A three-question interview is built with per-question timers, thinking time and retakes. A CSV of 100 candidates is dropped in and invites go out with automatic reminders. Recorded answers arrive in a grid, and the team rates and comments on each one."],
    title: "Screen a hundred people without booking a single call",
    body: "Build a structured set of questions, set a time limit per answer, then send one link. Candidates record whenever suits them — your team reviews, scores and shortlists together afterwards.",
    stat: ["62%", "faster time-to-hire"],
    cta: "interviews",
    points: ["Question templates or fully custom sets", "Per-question timing, retakes and thinking time", "Intro and closing videos carrying your branding", "Bulk invites by CSV, with automatic reminders", "Team ratings, comments and shared shortlists", "Share a candidate externally with a secure link"],
    Scene: InterviewsScene,
  },
  {
    id: "assessments",
    label: "Assessments",
    href: "/skills-assessment-software/",
    caption: ["Assessments: Graded the moment they finish", "A candidate answers a timed SQL question while results for five others are graded against the 70% pass mark as they finish."],
    title: "Find out who can actually do the work",
    body: "Send a role-relevant test before the first conversation. Everything is scored automatically and lands on the same candidate record as their application, interview and notes.",
    stat: ["3×", "fewer unqualified interviews"],
    cta: "assessments",
    points: ["Question bank organised into your own categories", "Custom questions with your own correct answers", "Timed sections, graded automatically", "Set a pass mark and see who clears it", "Review each candidate's full breakdown, question by question", "Single or bulk invites with secure test links"],
    Scene: AssessmentsScene,
  },
  {
    id: "job-forms",
    label: "Job Forms",
    href: "/job-application-form-software/",
    caption: ["Job Forms: Knock-outs do the first filter", "A Store Manager application form is built field by field with a right-to-work knock-out question; applications arrive live and the knock-out filters the obvious no's."],
    title: "Collect the right details the first time",
    body: "Build an application form per role with the questions that actually matter, then let knock-out answers filter the obvious no’s out before anybody spends time reading them.",
    stat: ["40%", "less manual screening"],
    cta: "job forms",
    points: ["Drag-and-drop form builder", "Knock-out questions that filter automatically", "File uploads, portfolios and links", "Conditional fields that change per role", "Every submission lands in one filtered applicant list", "Publish as a public application page for the role"],
    Scene: JobFormsScene,
  },
  {
    id: "resume-analyser",
    label: "Resume Analyser",
    href: "/ai-resume-screening-software/",
    caption: ["Resume Analyser: 50 CVs, ranked", "A batch of 50 resumes is analysed against the Product Designer job description with a live progress bar; candidates appear ranked with a recommendation and the reasoning behind each score."],
    title: "Read the whole pile in the time one takes",
    body: "Drop in a folder of CVs and get every one parsed, matched against the role and ranked — with the reasoning shown next to each score, so you can disagree with it where it’s wrong.",
    stat: ["50", "resumes per batch"],
    cta: "resume analyser",
    points: ["Upload up to 50 resumes in one batch", "Scored against your actual job description", "Live progress tracker while the batch runs", "The reasoning behind every score", "Extracted skills, experience and contact details", "Sort, filter and export the ranked shortlist"],
    Scene: ResumeAnalyserScene,
  },
  {
    id: "resume-editor",
    label: "Resume Editor",
    href: "/recruitment-resume-editor/",
    caption: ["Resume Editor: Your template, every CV", "A raw CV is scanned and extracted into clean, editable sections, then restyled in the agency's template and accent colour and exported as a branded PDF."],
    title: "Send a CV that looks like it came from you",
    body: "Bulk-import raw CVs and every section comes out structured and editable — reformat into your own template, straighten out the layout and export a clean file, without retyping a single line.",
    stat: ["Bulk", "import, one shared template"],
    cta: "resume editor",
    points: ["Your template, your branding", "Automatic extraction into clean, editable sections", "Inline editing of any section", "Reorder, merge or hide sections", "Live preview before you export", "Share the finished CV via a secure link"],
    Scene: ResumeEditorScene,
  },
];

export function Platform() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 });
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto || !inView) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % tabs.length), MODULE_LOOP);
    return () => clearTimeout(id);
  }, [active, auto, inView]);

  // keep the active tab visible inside the (scrollbar-free) strip on small screens
  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (el && strip.current) strip.current.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const choose = (i: number) => {
    setActive((i + tabs.length) % tabs.length);
    setAuto(false);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") choose(active + 1);
    if (e.key === "ArrowLeft") choose(active - 1);
  };

  const tab = tabs[active];
  return (
    <section id="modules" aria-labelledby="modules-title" className="relative isolate text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden bg-night [clip-path:inset(0_0_round_0)] sm:[clip-path:inset(0_2%_round_40px)] lg:[clip-path:inset(0_4%_round_48px)]">
        <div className="absolute left-1/2 top-0 h-[70%] w-[90%] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_0%,rgb(254_77_14/0.35),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]" />
      </div>
      <div ref={ref} className="mx-auto max-w-[1320px] px-4 py-24 sm:px-6 sm:py-28 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Pill tone="dark">The platform</Pill>
          <h2 id="modules-title" className="mt-5 text-display-l">
            <Words parts={[{ text: "Five tools your hiring team" }, { text: "already needs", accent: true }]} />
          </h2>
          <p data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className="text-lede mx-auto mt-5 max-w-2xl text-white/65">
            Interviews, assessments, application forms, bulk resume analysis and a resume editor — one login, one candidate record, one bill.
          </p>
        </div>

        <div data-reveal="up" className="mt-12 flex items-center justify-center gap-2">
          <button type="button" aria-label="Previous module" onClick={() => choose(active - 1)} className="grid size-10 shrink-0 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-white/10 transition-colors hover:bg-white/15 sm:hidden">
            <ChevronLeft className="size-4" />
          </button>
          <div
            ref={strip}
            role="tablist"
            aria-label="Modules"
            onKeyDown={onKey}
            className="no-scrollbar flex min-w-0 snap-x gap-1 overflow-x-auto scroll-smooth sm:w-fit sm:rounded-full sm:bg-white/[0.06] sm:p-1.5 sm:ring-1 sm:ring-white/10"
          >
            {tabs.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.id}
                  data-tab={i}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(i)}
                  className={`relative shrink-0 snap-start overflow-hidden rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors duration-300 ${
                    on ? "bg-white text-ink" : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {t.label}
                  {on && (
                    <span
                      key={`${active}-${auto}-${inView}`}
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-brand"
                      style={{ animation: auto && inView ? `record-progress ${MODULE_LOOP}ms linear forwards` : "none", transform: auto && inView ? undefined : "scaleX(1)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <button type="button" aria-label="Next module" onClick={() => choose(active + 1)} className="grid size-10 shrink-0 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-white/10 transition-colors hover:bg-white/15 sm:hidden">
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div data-reveal="develop" className="mx-auto mt-8 max-w-[1120px]">
          <Stage width={1440} height={900} tone="dark" label={tab.caption[0]} description={tab.caption[1]}>
            <div key={tab.id} className="size-full" style={{ animation: "toast-in .5s var(--ease-cut) both" }}>
              <tab.Scene />
            </div>
          </Stage>
        </div>

        <div className="mx-auto mt-12 max-w-[1120px]">
          <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="grid grid-cols-1 gap-10 md:grid-cols-12" style={{ animation: "row-in .6s var(--ease-cut) both" }}>
            <div className="md:col-span-6">
              <h3 className="text-display-m">{tab.title}</h3>
              <p className="text-lede mt-4 text-white/65">{tab.body}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl font-extrabold tracking-[-0.045em] text-white">
                    <CountUp value={tab.stat[0]} duration={1100} />
                  </span>
                  <span className="max-w-[9rem] text-sm leading-tight text-white/60">{tab.stat[1]}</span>
                </div>
                <BrandButton href={site.links.signup} play>
                  Try {tab.cta} free
                </BrandButton>
                <a href={tab.href} className="text-[15px] font-semibold text-brand-lift underline-offset-4 hover:underline">
                  Learn more →
                </a>
              </div>
            </div>
            <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2 md:col-span-6 md:pt-2">
              {tab.points.map((p, i) => (
                <li key={p} className="flex gap-3 text-[0.97rem] leading-snug text-white/80" style={{ animation: `row-in .5s var(--ease-cut) ${100 + i * 60}ms both` }}>
                  <Tick tone="dark" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
