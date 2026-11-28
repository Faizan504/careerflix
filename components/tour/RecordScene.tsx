"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, BadgeCheck, Ban, ChevronRight, FileText, Maximize2, Play, Share2, Sparkles, Star } from "lucide-react";
import { useStage } from "@/components/motion/Stage";
import { useClock } from "@/components/motion/hooks";
import { countTo, easeInOut, fmtClock, seg, typed } from "@/components/motion/timeline";
import { AppShell, Camera, Chip, Face, Ring, Toast } from "./kit";
import { useTargets, type Point } from "./useTargets";

const W = 1440;
const H = 900;
export const RECORD_STEP = 5500;

/** Focus target + zoom for each tab: AI score, Answers, Analysis, Team notes, Key info, Shortlist. */
const focus: [string, number][] = [
  ["score", 1.6],
  ["video", 1.45],
  ["analysis", 1.6],
  ["notes", 1.55],
  ["keyinfo", 1.6],
  ["header", 1.5],
];

export function RecordScene({ active }: { active: number }) {
  const { playing } = useStage();
  const t = useClock(RECORD_STEP, playing, active, false);
  const root = useRef<HTMLDivElement>(null);
  const targets = useTargets(root, []);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  const [name, z] = focus[active];
  const target: Point = targets[name] ?? { x: W / 2, y: H / 2 };
  // ease in from the overview, hold on the panel, ease back out at the end of the step
  const inP = easeInOut(seg(t, 300, 1300));
  const outP = easeInOut(seg(t, RECORD_STEP - 700, RECORD_STEP));
  const k = inP * (1 - outP);
  const cam = { x: W / 2 + (target.x - W / 2) * k, y: H / 2 + (target.y - H / 2) * k, z: 1 + (z - 1) * k };

  const score = active === 0 ? countTo(t, 600, 2200, 94) : 94;
  const answer = active === 2 ? countTo(t, 900, 2200, 92) : 92;
  const shortlisted = active === 5 && t > 1900;
  const rating = active === 3 ? Math.min(5, Math.floor(seg(t, 900, 2400) * 5.99)) : 5;
  const hl = (i: number) => (i === active ? "ring-2 ring-brand ring-offset-2 transition-shadow duration-500" : "transition-shadow duration-500");
  const summary = "Clear, structured answers with directly relevant experience. Strong ownership of trade-offs and a habit of testing with real users.";
  const videoSecs = 60 + (active === 1 ? t / 1000 : 12);

  return (
    <div className="relative size-full overflow-hidden bg-white">
      <Camera x={cam.x} y={cam.y} z={cam.z} w={W} h={H}>
        <div ref={root} className="relative" style={{ width: W, height: H }}>
          <AppShell active="All Interviews" crumbs={["Interviews", "Product Designer interview", "Lian Chen"]}>
            <div data-t="header" className="mt-3 flex items-start gap-4">
              <Face who="lian" size={64} className="rounded-2xl" />
              <div className="flex-1">
                <p className="flex items-center gap-2.5 text-[24px] font-extrabold tracking-[-0.02em]">Lian Chen <Chip tone="green"><BadgeCheck className="size-3.5" /> Verified</Chip></p>
                <p className="mt-1 flex items-center gap-2">
                  {shortlisted ? <Chip tone="purple" className="anim-row-in"><Star className="size-3" /> Shortlisted</Chip> : <Chip>To Evaluate</Chip>}
                  <Chip tone="orange">Score 94%</Chip>
                  <Chip tone="gray">In talent pool · Design</Chip>
                </p>
                <p className="mt-1.5 text-[13px] text-muted">Product Designer · lian.chen@mail.com · London</p>
              </div>
              <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                <span className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2"><ArrowLeft className="size-4" /> Back</span>
                <span className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2"><Share2 className="size-4" /> Share</span>
                <span className="flex items-center gap-1.5 rounded-xl border border-[#fca5a5] bg-white px-3 py-2 text-[#dc2626]"><Ban className="size-4" /> Reject</span>
                <span className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 transition-colors ${shortlisted ? "border-[#6d28d9] bg-[#6d28d9] text-white" : "border-brand/40 bg-brand-wash text-brand-strong"} ${hl(5)}`}>
                  <Star className="size-4" /> {shortlisted ? "Shortlisted" : "Shortlist"}
                </span>
                <span className="flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-white">Move to Next <ChevronRight className="size-4" /></span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-[290px_1fr_300px] gap-4">
              <div className="space-y-4">
                <div data-t="score" className={`rounded-2xl border border-line bg-white p-5 ${hl(0)}`}>
                  <p className="flex items-center gap-2 text-[14px] font-bold"><Sparkles className="size-4 text-brand" /> AI Evaluation</p>
                  <div className="mt-3 flex flex-col items-center">
                    <Ring value={score} size={120} stroke={10} sub="/100" />
                    <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-2">Overall score</p>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-ink-2">{active === 0 ? typed(summary, t, 1600, 70) : summary}</p>
                </div>
                <div data-t="keyinfo" className={`rounded-2xl border border-line bg-white p-5 ${hl(4)}`}>
                  <p className="text-[14px] font-bold">Key Information</p>
                  <p className="text-[11.5px] text-muted">AI-extracted from the interview and CV</p>
                  <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 text-[12.5px]">
                    {[["Expected salary", "£68–72k"], ["Availability", "4 weeks"], ["Experience", "6 years"], ["Location", "London"], ["Work preference", "Remote / hybrid"], ["Notice period", "1 month"]].map(([k2, v], i) => (
                      <div key={k2}>
                        <dt className="text-muted">{k2}</dt>
                        <dd className="font-bold">{active === 4 && t < 900 + i * 280 ? "—" : v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-canvas-2 px-2.5 py-1.5 text-[12px] font-semibold"><FileText className="size-3.5 text-brand" /> lian-chen-cv.pdf</p>
                </div>
              </div>
              <div className="space-y-4">
                <div data-t="video" className={`relative overflow-hidden rounded-2xl bg-ink ${hl(1)}`}>
                  <video ref={vid} src="/media/lian-answer.mp4" poster="/media/lian-answer.jpg" muted loop playsInline autoPlay className="aspect-video w-full object-cover" />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/60 to-transparent p-4 text-white">
                    <p className="max-w-[70%] text-[14px] font-semibold leading-snug">Q2 of 4 — Tell us about a product decision you’d make differently</p>
                    <span className="flex items-center gap-1 rounded-lg bg-white/15 px-2 py-1 text-[12px]"><Maximize2 className="size-3" /> Full screen</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-white">
                    <div className="h-1 rounded-full bg-white/30"><div className="h-full rounded-full bg-brand" style={{ width: `${(videoSecs / 114) * 100}%` }} /></div>
                    <p className="mt-2 flex items-center gap-2 text-[12.5px]"><Play className="size-4 fill-white" /> {fmtClock(videoSecs)} / 1:54 <span className="ml-auto">1x</span></p>
                  </div>
                </div>
                <div data-t="analysis" className={`rounded-2xl border border-line bg-white p-5 ${hl(2)}`}>
                  <p className="text-[14px] font-bold">Question & AI Analysis</p>
                  <div className="mt-3 flex gap-4">
                    <Ring value={answer} size={64} sub="/100" />
                    <div>
                      <p className="text-[13.5px] leading-relaxed text-ink-2">Names the decision, the cost and what she’d change, and cites the user test that proved it.</p>
                      <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-bold tracking-wider text-muted-2">
                        COVERED {["Trade-offs", "User testing", "Ownership"].map((x) => <Chip key={x} tone="green">{x}</Chip>)}
                        <span className="ml-2">MISSING</span> <Chip tone="red">Metrics</Chip>
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 rounded-xl bg-canvas-2 p-3 text-[12.5px] italic leading-relaxed text-ink-2">
                    “{active === 2 ? typed("We launched a guided checkout that tested well internally, but real users ignored it. I’d have run the usability test before the build, not after…", t, 1200, 55) : "We launched a guided checkout that tested well internally, but real users ignored it…"}”
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div data-t="notes" className={`rounded-2xl border border-line bg-white p-5 ${hl(3)}`}>
                  <p className="text-[14px] font-bold">Notes & Feedback</p>
                  <p className="text-[11.5px] text-muted">Only you and your team see this.</p>
                  <p className="mt-3 text-[11px] font-bold tracking-wider text-muted-2">YOUR RATING</p>
                  <p className="mt-1 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`size-6 ${i < rating ? "fill-[#f59e0b] text-[#f59e0b]" : "text-line-2"}`} />
                    ))}
                  </p>
                  <p className="mt-3 flex flex-wrap gap-1.5">
                    {["Good communication", "Strong technical skills", "Relevant experience"].map((x, i) => (
                      <Chip key={x} tone={active !== 3 || t > 2400 + i * 400 ? "orange" : "gray"}>✓ {x}</Chip>
                    ))}
                  </p>
                  <div className="mt-3 flex items-start gap-2 rounded-xl bg-canvas-2 p-2.5 text-[12.5px]">
                    <Face who="tom" size={24} />
                    <p><b>Tom:</b> {active === 3 ? typed("Best Q2 answer we’ve had. Let’s move fast.", t, 3200, 34) : "Best Q2 answer we’ve had. Let’s move fast."}</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-white p-5">
                  <p className="text-[14px] font-bold">Questions</p>
                  <ol className="mt-2 space-y-1.5 text-[12.5px]">
                    {["Introduce yourself", "A product decision you’d make differently", "Walk us through a recent project", "Why this role, and why now?"].map((q, i) => (
                      <li key={q} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${i === 1 ? "bg-brand-wash font-semibold" : ""}`}>
                        {i + 1}. {q} <span className="text-success">✓</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </AppShell>
        </div>
      </Camera>
      <Toast show={shortlisted} className="right-8 top-[84px]">Shortlisted · WhatsApp update sent to Lian</Toast>
    </div>
  );
}
