"use client";

import { useEffect, useState } from "react";
import { BarChart3, FileText, MessageSquareText, Pause, Play, Sparkles, Star, Video } from "lucide-react";
import { Words } from "@/components/motion/Words";
import { Stage } from "@/components/motion/Stage";
import { useInView } from "@/components/motion/hooks";
import { RECORD_STEP, RecordScene } from "@/components/tour/RecordScene";
import { Pill } from "./Bits";

const items = [
  { k: "AI score", t: "AI score and summary", b: "An overall score out of 100 and a plain-language summary of why, the moment the interview is in.", icon: Sparkles },
  { k: "Answers", t: "Every recorded answer", b: "Watch each answer at your own pace, with the question list beside it.", icon: Video },
  { k: "Analysis", t: "Per-answer analysis", b: "A score for each answer, the transcript, and the points the candidate covered or missed.", icon: BarChart3 },
  { k: "Team notes", t: "Team notes and ratings", b: "Star ratings, quick tags and private feedback your whole hiring team can see.", icon: Star },
  { k: "Key info", t: "Key information, extracted", b: "Salary, notice period, location and experience pulled from the interview and CV.", icon: FileText },
  { k: "Shortlist", t: "Shortlist, and they hear on WhatsApp", b: "Move a candidate on and the update reaches them automatically.", icon: MessageSquareText },
];

export function RecordSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const running = !paused && inView;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % items.length), RECORD_STEP);
    return () => clearTimeout(id);
  }, [active, running]);

  const it = items[active];
  return (
    <section id="features" aria-labelledby="record-title" className="relative pb-12 pt-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-10">
        <Pill>The candidate record</Pill>
        <h2 id="record-title" className="mt-5 text-display-l text-ink">
          <Words parts={[{ text: "One candidate record." }, { text: "Everything on it.", accent: true, br: true }]} />
        </h2>
        <p data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className="text-lede mx-auto mt-5 max-w-2xl text-ink-2">
          Scores, answers, team notes and the facts that matter sit on one page for every candidate, whether they came in through an interview, an assessment or a
          form.
        </p>
      </div>
      <ol className="sr-only">
        {items.map((x) => (
          <li key={x.k}>
            {x.t}: {x.b}
          </li>
        ))}
      </ol>
      <div ref={ref} className="mx-auto mt-12 max-w-[1240px] px-4 sm:mt-14 sm:px-6 lg:px-10">
        <div data-reveal="up" className="flex items-center gap-2 sm:justify-center">
          <div role="tablist" aria-label="What's on the candidate record" className="no-scrollbar relative -ml-4 flex min-w-0 flex-1 snap-x gap-1 overflow-x-auto pl-4 sm:ml-0 sm:w-fit sm:flex-none sm:rounded-full sm:bg-white sm:p-1.5 sm:ring-1 sm:ring-line">
            {items.map((x, i) => {
              const on = i === active;
              return (
                <button
                  key={x.k}
                  role="tab"
                  id={`record-tab-${i}`}
                  aria-selected={on}
                  aria-controls="record-panel"
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 snap-start overflow-hidden rounded-full px-4 py-2 text-[14.5px] font-semibold transition-colors duration-300 ${on ? "bg-ink text-white" : "text-ink-2 hover:bg-canvas-2"}`}
                >
                  {x.k}
                  {on && (
                    <span
                      key={`${active}-${running}`}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand"
                      style={{ animation: running ? `record-progress ${RECORD_STEP}ms linear forwards` : "none", transform: running ? undefined : "scaleX(0)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play the walkthrough" : "Pause the walkthrough"}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-line transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            {paused ? <Play className="size-4 fill-current" /> : <Pause className="size-4 fill-current" />}
          </button>
        </div>
        <div id="record-panel" role="tabpanel" aria-labelledby={`record-tab-${active}`} data-reveal="fade" style={{ "--d": "100ms" } as React.CSSProperties} className="mt-6 sm:mt-8">
          <div className="mx-auto w-full max-w-[min(1120px,calc((100svh-310px)*1.6))]">
            <Stage
              width={1440}
              height={900}
              label="A candidate record in CareerFlix"
              description="Lian Chen's candidate record in CareerFlix: an overall AI score of 94 with a summary, her four recorded video answers, per-answer AI analysis with the transcript and the points she covered, the team's rating and feedback, key information extracted from the interview and CV, and finally a shortlist with a WhatsApp update."
              showControl={false}
            >
              <RecordScene active={active} />
            </Stage>
          </div>
          <div className="relative mx-auto mt-6 min-h-[150px] max-w-[640px] text-center sm:mt-8 sm:min-h-[96px]">
            <div key={active} style={{ animation: "row-in .5s var(--ease-cut) both" }}>
              <h3 className="flex items-center justify-center gap-2.5 text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink sm:text-[1.35rem]">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white max-sm:hidden">
                  <it.icon className="size-4" />
                </span>
                {it.t}
              </h3>
              <p className="mx-auto mt-2 max-w-[560px] text-[0.98rem] leading-relaxed text-ink-2">{it.b}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
