"use client";

import { Check, Download, MessageSquareText, Plus, Sparkles } from "lucide-react";
import { useStage } from "@/components/motion/Stage";
import { useClock } from "@/components/motion/hooks";
import { countTo, fmtClock, typed } from "@/components/motion/timeline";
import { people, type PersonKey } from "@/components/ui/Avatar";
import { Chip, Face, Ring, Toast } from "./kit";

/* 800×600 scenes for the three "How it works" steps. Each loops every 7s (the step's progress bar). */
export const HOW_LOOP = 7000;

export function StepOne() {
  const { playing } = useStage();
  const t = useClock(HOW_LOOP, playing);
  const recording = t > 2200;
  const left = 118 - Math.max(0, (t - 2200) / 1000) * 17;
  const rows: [PersonKey, string][] = [
    ["rupinder", "Mon 22:10"],
    ["theo", "Tue 07:45"],
    ["lian", "Tue 21:08"],
    ["dami", "Wed 13:12"],
    ["ana", "Thu 18:55"],
  ];
  return (
    <div className="grid size-full grid-cols-[300px_1fr] items-center gap-8 bg-canvas-2 p-10">
      <div className="mx-auto h-[500px] w-[250px] rounded-[42px] border-[9px] border-ink bg-ink shadow-2xl">
        <div className="relative size-full overflow-hidden rounded-[33px]">
          {!recording ? (
            <div className="flex size-full flex-col bg-white p-5" key="welcome">
              <span className="flex items-center gap-2 text-[13px] font-extrabold">
                <span className="grid size-6 place-items-center rounded-md bg-brand text-[11px] text-white">A</span> Acme Studio
              </span>
              <span className="mt-1 text-[11px] text-muted">Product Designer</span>
              <p className="mt-6 text-[19px] font-extrabold leading-tight">Hi Lian, your interview is ready</p>
              <p className="mt-2 text-[12px] leading-relaxed text-ink-2">4 questions, about 8 minutes. Record whenever suits you — the link stays open until Friday.</p>
              <ul className="mt-4 space-y-1.5 text-[11.5px] font-medium">
                {["30 seconds to think first", "One retake per answer", "Works in your browser"].map((x) => (
                  <li key={x} className="flex items-center gap-1.5"><Check className="size-3.5 text-brand" strokeWidth={3} /> {x}</li>
                ))}
              </ul>
              <span className={`mt-auto rounded-full py-3 text-center text-[13px] font-bold text-white transition-transform ${t > 1500 ? "scale-95 bg-brand-deep" : "bg-brand"}`}>Start interview</span>
            </div>
          ) : (
            <div className="anim-row-in relative size-full" key="rec">
              <video src="/media/lian-answer.mp4" poster="/media/lian-answer.jpg" muted loop playsInline autoPlay className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/50" />
              <p className="relative p-4 text-[11px] font-semibold text-white/75">Question 2 of 4</p>
              <p className="relative px-4 text-[15px] font-bold leading-snug text-white">Tell us about a product decision you’d make differently.</p>
              <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-1.5">
                <span className="grid size-14 place-items-center rounded-full border-[3px] border-white" style={{ animation: "pulse-ring 1.6s infinite" }}>
                  <span className="size-6 rounded-md bg-[#ef4444]" />
                </span>
                <span className="text-[12px] font-bold text-white">{fmtClock(Math.max(31, left))} left</span>
              </div>
            </div>
          )}
        </div>
      </div>
      <div>
        <p className="text-[14px] font-bold text-muted">Recorded this week</p>
        <ul className="mt-3 space-y-2.5">
          {rows.map(([w, when], i) =>
            t > 600 + i * 900 ? (
              <li key={w} className="anim-row-in flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5">
                <Face who={w} size={38} />
                <span className="flex-1">
                  <b className="block text-[15px]">{people[w].name}</b>
                  <span className="text-[12.5px] text-muted">Answered all 4 questions</span>
                </span>
                <span className="text-[12.5px] font-semibold text-muted">{when}</span>
              </li>
            ) : null,
          )}
        </ul>
        <p className={`mt-4 text-[15px] font-bold transition-opacity duration-500 ${t > 5000 ? "opacity-100" : "opacity-0"}`}>0 calls booked. Nobody waited for a calendar slot.</p>
      </div>
    </div>
  );
}

export function StepTwo() {
  const { playing } = useStage();
  const t = useClock(HOW_LOOP, playing);
  const rows: [PersonKey, string, number, string][] = [
    ["lian", "Video interview · scored automatically", 94, "Clear trade-offs, cites a user test"],
    ["elena", "Assessment · scored automatically", 96, "48 of 50 correct · passed"],
    ["rupinder", "Resume · scored automatically", 92, "Skills 95% · Experience 90%"],
    ["ana", "Video interview · scored automatically", 34, "Answers off-topic, no examples"],
  ];
  const summary = "AI summary: clear, structured answers with directly relevant examples.";
  return (
    <div className="size-full bg-canvas-2 p-10">
      <div className="flex items-center justify-between rounded-2xl bg-brand-wash px-5 py-3.5">
        <b className="text-[15px] text-brand-strong">4 candidates in this view</b>
        <span className="flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white"><Download className="size-3.5" /> Export all</span>
      </div>
      <ul className="mt-4 space-y-3">
        {rows.map(([w, sub, s, why], i) => {
          const start = 400 + i * 1100;
          const v = countTo(t, start, start + 1100, s);
          return (
            <li key={w} className="flex items-center gap-4 rounded-2xl border border-l-[3px] border-line border-l-sky bg-white p-4">
              <Face who={w} size={44} className="rounded-xl" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[15px] font-bold">{people[w].name} <Chip>To Evaluate</Chip></span>
                <span className="block text-[12.5px] text-muted">{sub}</span>
                <span className={`block text-[12.5px] font-semibold text-ink-2 transition-opacity duration-500 ${t > start + 1100 ? "opacity-100" : "opacity-0"}`}>{why}</span>
              </span>
              <Ring value={v} size={56} sub="/100" />
              <span className={`grid size-8 place-items-center rounded-lg ${s >= 70 ? "bg-[#e3f6ec] text-success" : "bg-[#fde8e8] text-[#dc2626]"}`}><Check className="size-4" /></span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex min-h-[52px] items-center gap-2.5 rounded-2xl bg-white px-5 py-3.5 text-[13.5px] text-ink-2 ring-1 ring-line">
        <Sparkles className="size-4 shrink-0 text-brand" /> {typed(summary, t, 4800, 40)}
      </p>
    </div>
  );
}

export function StepThree() {
  const { playing } = useStage();
  const t = useClock(HOW_LOOP, playing);
  const moved = t > 4200;
  const cols: { title: string; cards: [PersonKey, string, number, string][] }[] = [
    { title: "AI Match", cards: [["ana", "Designer II", 34, "Unassigned"], ["sam", "Product Designer", 58, "Unassigned"]] },
    { title: "Screening", cards: [["dami", "Product Designer", 71, "Sara"]] },
    { title: "Video Interview", cards: [["elena", "Senior Designer", 92, "Tom"], ...(moved ? [] : ([["lian", "Product Designer", 94, "Sara"]] as [PersonKey, string, number, string][]))] },
    { title: "Shortlisted", cards: moved ? [["lian", "Product Designer", 94, "Sara"]] : [] },
  ];
  return (
    <div className="relative size-full bg-canvas-2 p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[20px] font-extrabold">Pipeline Tracker</p>
          <p className="text-[13px] text-muted">Move candidates through your hiring stages.</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-[13px] font-semibold text-white"><Plus className="size-4" /> Add Candidates</span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-3">
        {cols.map((c) => (
          <div key={c.title} className="min-h-[300px] rounded-2xl bg-white/70 p-2.5 ring-1 ring-line">
            <p className="flex items-center justify-between px-1.5 pb-1 text-[13px] font-bold">
              {c.title} <span className="rounded-full bg-canvas-2 px-2 text-muted">{c.cards.length}</span>
            </p>
            {c.cards.map(([w, role, m, owner]) => (
              <div key={w} className={`mt-2 rounded-xl border bg-white p-3 ${w === "lian" ? "anim-row-in border-brand/50 shadow-[0_10px_24px_-14px_rgb(254_77_14/0.7)]" : "border-line"}`}>
                <div className="flex items-center gap-2">
                  <Face who={w} size={30} />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold">{people[w].name}</p>
                    <p className="truncate text-[11.5px] text-muted">{role}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11.5px]">
                  <span className="text-muted">Owner · {owner}</span>
                  <b className={m >= 85 ? "text-success" : m >= 60 ? "text-[#d97706]" : "text-[#dc2626]"}>{m}%</b>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      {t > 1500 && (
        <div className="anim-toast-in absolute bottom-8 left-8 flex max-w-[360px] items-start gap-3 rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-line">
          <Face who="tom" size={36} />
          <div>
            <p className="text-[12px] font-semibold text-muted">Tom · Hiring manager</p>
            <p className="mt-0.5 flex gap-1.5 text-[14px] text-ink">
              <MessageSquareText className="mt-0.5 size-4 shrink-0 text-brand" /> {typed("Lian’s Q2 answer was the best we’ve had. Shortlist.", t, 1700, 34)}
            </p>
          </div>
        </div>
      )}
      <Toast show={moved && t < 6800} className="bottom-8 right-8">Lian moved to Shortlisted</Toast>
    </div>
  );
}
