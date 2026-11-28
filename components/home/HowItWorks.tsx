import { Check, Download, MessageSquareText, Sparkles } from "lucide-react";
import { Avatar, people, type PersonKey } from "@/components/ui/Avatar";
import { Reveal } from "@/components/ui/Reveal";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { HiringFlowMock } from "@/components/mocks/ModuleMock";

const recorded: [PersonKey, string][] = [
  ["rupinder", "Mon 22:10"],
  ["theo", "Tue 07:45"],
  ["lian", "Tue 21:08"],
  ["dami", "Wed 13:12"],
  ["ana", "Thu 18:55"],
];

function Visual1() {
  return (
    <div className="grid items-center gap-5 rounded-[28px] border border-line bg-canvas-2 p-5 sm:grid-cols-[0.8fr_1fr] sm:p-8" aria-hidden="true">
      <div className="mx-auto w-full max-w-[220px] rounded-[34px] border-[7px] border-ink bg-ink shadow-2xl">
        <div className="relative aspect-[9/17] overflow-hidden rounded-[26px] bg-gradient-to-b from-[#3a3330] to-[#d9d3cc]">
          <p className="p-3 text-[10px] text-white/70">Question 2 of 4</p>
          <p className="px-3 text-[13px] font-semibold leading-snug text-white">Tell us about a product decision you’d make differently.</p>
          <div className="absolute inset-x-0 bottom-4 flex flex-col items-center gap-1.5">
            <span className="grid size-11 place-items-center rounded-full border-2 border-white">
              <span className="size-5 rounded-md bg-[#ef4444]" />
            </span>
            <span className="text-[10px] font-semibold text-white">1:12 left</span>
          </div>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-muted">Recorded this week</p>
        <ul className="mt-3 space-y-2">
          {recorded.map(([w, t]) => (
            <li key={w} className="flex items-center gap-3 rounded-xl border border-line bg-white p-2.5 text-sm">
              <Avatar who={w} size={28} />
              <span className="flex-1">
                <b className="block text-ink">{people[w].name}</b>
                <span className="text-xs text-muted">Answered all 4 questions</span>
              </span>
              <span className="text-xs text-muted">{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm font-semibold text-ink">0 calls booked. Nobody waited for a calendar slot.</p>
      </div>
    </div>
  );
}

function Visual2() {
  const rows: [PersonKey, string, number][] = [
    ["lian", "Video interview · scored automatically", 94],
    ["elena", "Assessment · scored automatically", 96],
    ["rupinder", "Resume · scored automatically", 92],
    ["ana", "Video interview · scored automatically", 34],
  ];
  return (
    <div className="rounded-[28px] border border-line bg-canvas-2 p-5 sm:p-8" aria-hidden="true">
      <div className="flex items-center justify-between rounded-xl bg-brand-wash px-3 py-2 text-sm">
        <b className="text-brand-strong">4 candidates in this view</b>
        <span className="flex items-center gap-1 rounded-lg bg-ink px-2 py-1 text-xs font-semibold text-white"><Download className="size-3" /> Export all</span>
      </div>
      <ul className="mt-3 space-y-2">
        {rows.map(([w, sub, s]) => (
          <li key={w} className="flex items-center gap-3 rounded-xl border border-l-2 border-line border-l-sky bg-white p-3 text-sm">
            <Avatar who={w} size={32} />
            <span className="min-w-0 flex-1">
              <b className="text-ink">{people[w].name}</b> <span className="ml-1 rounded-full bg-sky/50 px-2 py-0.5 text-[10px] font-semibold text-[#0b6b8a]">To Evaluate</span>
              <span className="block truncate text-xs text-muted">{sub}</span>
            </span>
            <ScoreRing value={s} size={40} />
            <span className="grid size-7 place-items-center rounded-lg bg-mint text-success"><Check className="size-3.5" /></span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-2 rounded-xl bg-white p-3 text-xs text-ink-2">
        <Sparkles className="size-4 text-brand" /> AI summary: clear, structured answers with directly relevant examples.
      </p>
    </div>
  );
}

function Visual3() {
  return (
    <div className="relative" aria-hidden="true">
      <HiringFlowMock compact />
      <div className="absolute -bottom-6 left-4 right-4 flex items-start gap-3 rounded-2xl border border-line bg-white p-3 text-sm shadow-xl sm:left-auto sm:w-80">
        <Avatar who="tom" size={30} />
        <div>
          <p className="text-xs font-semibold text-muted">Tom · Hiring manager</p>
          <p className="mt-0.5 flex gap-1.5 text-ink">
            <MessageSquareText className="mt-0.5 size-3.5 shrink-0 text-brand" /> Lian’s Q2 answer was the best we’ve had. Shortlist.
          </p>
        </div>
      </div>
    </div>
  );
}

const steps = [
  { title: "One link, not a calendar", body: "Candidates record their interview or sit their assessment whenever suits them — on their phone or laptop, with time to think and a retake.", visual: <Visual1 /> },
  { title: "Every response scored automatically", body: "Interviews, assessments and resumes all get an AI-generated score and a plain-language reason, the moment they arrive.", visual: <Visual2 /> },
  { title: "Your team makes the call", body: "Review the ranking, comment, shortlist, and push strong candidates into your talent pool. Nothing moves without you.", visual: <Visual3 /> },
];

export function HowItWorksSteps() {
  return (
    <div className="mt-16 space-y-24">
      {steps.map((s, i) => (
        <div key={s.title} className="grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className={`grid size-11 shrink-0 place-items-center rounded-full font-bold ${i === 0 ? "bg-brand text-white" : "border border-line bg-white text-ink"}`}>{i + 1}</span>
              <span className="h-px flex-1 bg-brand/50" />
              <span className="text-sm font-semibold text-brand">Step {i + 1} of 3</span>
            </div>
            <h3 className="display mt-7 text-4xl text-ink">{s.title}</h3>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted">{s.body}</p>
          </Reveal>
          <Reveal delay={120}>{s.visual}</Reveal>
        </div>
      ))}
    </div>
  );
}
