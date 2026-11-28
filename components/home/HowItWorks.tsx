"use client";

import { useEffect, useRef, useState } from "react";
import { Words } from "@/components/motion/Words";
import { Stage } from "@/components/motion/Stage";
import { HOW_LOOP, StepOne, StepThree, StepTwo } from "@/components/tour/HowScenes";
import { Pill } from "./Bits";

const steps = [
  {
    title: "One link, not a calendar",
    body: "Candidates record their interview or sit their assessment whenever suits them — on their phone or laptop, with time to think and a retake.",
    caption: "A candidate opens the interview link on her phone, reads the welcome screen with the company's branding and starts recording. Meanwhile answers from five candidates arrive at different times of day, with no calls booked.",
    Scene: StepOne,
  },
  {
    title: "Every response scored automatically",
    body: "Interviews, assessments and resumes all get an AI-generated score and a plain-language reason, the moment they arrive.",
    caption: "A video interview, a skills assessment and a resume are each scored as they arrive — 94, 96% and 92 — and each score comes with its reason.",
    Scene: StepTwo,
  },
  {
    title: "Your team makes the call",
    body: "Review the ranking, comment, shortlist, and push strong candidates into your talent pool. Nothing moves without you.",
    caption: "A recruiter and a hiring manager comment on a ranked shortlist; the hiring manager shortlists the top candidate and keeps another in the talent pool.",
    Scene: StepThree,
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Pill>How it works</Pill>
            <h2 id="how-title" className="mt-5 text-display-l text-ink">
              <Words parts={[{ text: "From open role to shortlist," }, { text: "without the back-and-forth", accent: true }]} />
            </h2>
          </div>
          <p data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className="text-lede text-ink-2 lg:col-span-5">
            Build a structured interview, assessment or application form, send one link, and let CareerFlix score every response as it comes in. Your team
            reviews the ranked results and decides.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <ol className="lg:col-span-5">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} ref={(el) => { items.current[i] = el; }} data-step={i} className="relative flex flex-col justify-center py-8 lg:min-h-[72vh] lg:py-0">
                  <div data-reveal="up" className="flex items-center gap-4">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full text-[16px] font-extrabold transition-colors duration-500 ${on ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-line"}`}>{i + 1}</span>
                    <span aria-hidden="true" className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-line">
                      {on && <span key={active} className="absolute inset-0 origin-left bg-brand" style={{ animation: `record-progress ${HOW_LOOP}ms linear forwards` }} />}
                    </span>
                    <span className={`text-[13px] font-semibold tabular-nums transition-colors duration-500 ${on ? "text-brand" : "text-muted-2"}`}>
                      Step {i + 1} of {steps.length}
                    </span>
                  </div>
                  <h3 className={`mt-6 text-display-m transition-colors duration-500 ${on ? "text-ink" : "text-ink lg:text-ink/35"}`}>
                    <Words parts={s.title} />
                  </h3>
                  <p data-reveal="up" style={{ "--d": "120ms" } as React.CSSProperties} className="text-lede mt-4 max-w-md text-ink-2">
                    {s.body}
                  </p>
                  <div data-reveal="develop" style={{ "--d": "150ms" } as React.CSSProperties} className="mt-8 lg:hidden">
                    <Stage width={800} height={600} label={s.title} description={s.caption}>
                      <s.Scene />
                    </Stage>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-[14vh]">
              <div data-reveal="develop" className="grid">
                {steps.map((s, i) => (
                  <div
                    key={s.title}
                    aria-hidden={i !== active}
                    className={`col-start-1 row-start-1 transition-[opacity,transform,filter] duration-700 ease-(--ease-cut) ${
                      i === active ? "opacity-100" : "pointer-events-none scale-[0.97] opacity-0 blur-sm"
                    }`}
                  >
                    <Stage width={800} height={600} label={s.title} description={s.caption}>
                      {i === active ? <s.Scene key={`on-${active}`} /> : <div className="size-full bg-canvas-2" />}
                    </Stage>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
