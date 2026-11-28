"use client";

import { useState } from "react";
import { BadgeCheck, FileText, Play, Star } from "lucide-react";
import { AppFrame } from "@/components/mocks/AppFrame";
import { Avatar } from "@/components/ui/Avatar";
import { ScoreRing } from "@/components/ui/ScoreRing";

const items = [
  { k: "AI score", t: "AI score and summary", b: "An overall score out of 100 and a plain-language summary of why, the moment the interview is in." },
  { k: "Answers", t: "Every recorded answer", b: "Watch each answer at your own pace, with the question list beside it." },
  { k: "Analysis", t: "Per-answer analysis", b: "A score for each answer, the transcript, and the points the candidate covered or missed." },
  { k: "Team notes", t: "Team notes and ratings", b: "Star ratings, quick tags and private feedback your whole hiring team can see." },
  { k: "Key info", t: "Key information, extracted", b: "Salary, notice period, location and experience pulled from the interview and CV." },
  { k: "Shortlist", t: "Shortlist, and they hear on WhatsApp", b: "Move a candidate on and the update reaches them automatically." },
];

export function CandidateRecord() {
  const [a, setA] = useState(0);
  const hl = (i: number) => (a === i ? "ring-2 ring-brand ring-offset-2" : "");
  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="space-y-2">
        {items.map((it, i) => (
          <button
            key={it.k}
            onClick={() => setA(i)}
            aria-pressed={a === i}
            className={`block w-full rounded-2xl border p-5 text-left transition-colors ${a === i ? "border-brand bg-white shadow-[0_20px_40px_-30px_rgb(254_77_14/0.6)]" : "border-transparent hover:bg-white/60"}`}
          >
            <p className={`font-bold ${a === i ? "text-ink" : "text-ink-2"}`}>{it.t}</p>
            {a === i && <p className="mt-1.5 leading-relaxed text-muted">{it.b}</p>}
          </button>
        ))}
      </div>
      <AppFrame compact active="All Interviews" crumbs={["Interviews", "Product Designer interview", "Lian Chen"]}>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Avatar who="lian" size={40} />
          <div className="flex-1">
            <p className="flex items-center gap-1.5 text-base font-bold">Lian Chen <BadgeCheck className="size-4 fill-success text-white" /></p>
            <p className="text-[10px] text-muted">Product Designer · lian.chen@mail.com · London</p>
          </div>
          <span className={`rounded-lg bg-success px-2.5 py-1.5 text-[10px] font-semibold text-white transition ${hl(5)}`}>Shortlist</span>
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <div className={`rounded-xl border border-line bg-white p-3 transition ${hl(0)}`}>
            <p className="text-[10px] font-semibold text-muted">AI Evaluation · Overall interview score</p>
            <div className="mt-2 flex items-center gap-3">
              <ScoreRing value={94} size={52} />
              <p className="text-[10px] leading-snug text-ink-2">Clear, structured answers. Names trade-offs, cites user tests and owns decisions.</p>
            </div>
          </div>
          <div className={`rounded-xl border border-line bg-white p-3 transition ${hl(4)}`}>
            <p className="text-[10px] font-semibold text-muted">Key Information · AI-extracted</p>
            <dl className="mt-1.5 grid grid-cols-2 gap-x-2 gap-y-1 text-[10px]">
              {[["Expected salary", "£68–72k"], ["Availability", "4 weeks"], ["Experience", "6 years"], ["Notice period", "1 month"]].map(([k, v]) => (
                <div key={k}><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
          <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br from-[#3a3330] to-[#8f857c] p-3 text-white transition ${hl(1)}`}>
            <p className="text-[10px] text-white/80">Q2 of 4 — Tell us about a product decision you’d make differently</p>
            <span className="mx-auto my-4 grid size-10 place-items-center rounded-full bg-brand"><Play className="size-4 fill-white" /></span>
            <div className="h-1 rounded-full bg-white/30"><div className="h-full w-3/5 rounded-full bg-white" /></div>
            <p className="mt-1 text-[9px] text-white/70">1:12 / 1:54</p>
          </div>
          <div className={`rounded-xl border border-line bg-white p-3 transition ${hl(2)}`}>
            <p className="flex items-center justify-between text-[10px] font-semibold text-muted">Question & AI Analysis <ScoreRing value={92} size={28} /></p>
            <p className="mt-1 text-[10px] leading-snug">Names the decision, the cost and what she’d change, and cites the user test that proved it.</p>
            <p className="mt-1.5 flex flex-wrap gap-1 text-[9px]">
              {["Trade-offs", "User testing", "Ownership"].map((t) => <span key={t} className="rounded-full bg-mint px-1.5 py-0.5 font-semibold text-[#0f7a5f]">✓ {t}</span>)}
              <span className="rounded-full bg-[#fde2e2] px-1.5 py-0.5 font-semibold text-[#b42318]">Metrics</span>
            </p>
          </div>
          <div className={`rounded-xl border border-line bg-white p-3 transition sm:col-span-2 ${hl(3)}`}>
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold text-muted">Notes & Feedback · only your team sees this</p>
              <span className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-3 fill-[#f59e0b] text-[#f59e0b]" />)}</span>
            </div>
            <p className="mt-1.5 flex flex-wrap gap-1 text-[9px]">
              {["Good communication", "Strong technical skills", "Relevant experience"].map((t) => <span key={t} className="rounded-full bg-brand-wash px-2 py-0.5 font-semibold text-brand-strong">✓ {t}</span>)}
              <span className="ml-auto flex items-center gap-1 text-muted"><FileText className="size-3" /> lian-chen-cv.pdf</span>
            </p>
          </div>
        </div>
      </AppFrame>
    </div>
  );
}
