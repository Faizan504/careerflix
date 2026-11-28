"use client";

import { useEffect, useRef } from "react";
import {
  ArrowLeft, BadgeCheck, Ban, Check, ChevronRight, Download, FileSpreadsheet, FileText, Mail, Maximize2, MessageCircle,
  Pencil, Play, Share2, Sparkles, Star, UserPlus, Users, Video, X,
} from "lucide-react";
import { useStage } from "@/components/motion/Stage";
import { useClock } from "@/components/motion/hooks";
import { countTo, easeInOut, fmtClock, seg, typed } from "@/components/motion/timeline";
import type { PersonKey } from "@/components/ui/Avatar";
import { AppShell, Camera, Chip, Cursor, Face, Ring, Toast } from "./kit";
import { cursorAt, useTargets, type CursorKey, type Point } from "./useTargets";

const W = 1440;
const H = 900;
const LOOP = 36000;

const T = {
  type: 1400,
  send: 7000,
  bulk: 9400,
  evaluate: 12600,
  openLian: 20400,
  shortlist: 30200,
  end: 34600,
};

const sentBefore: [PersonKey, string][] = [
  ["elena", "Elena Vargas"],
  ["dami", "Dami Nwosu"],
  ["ana", "Ana Silva"],
  ["theo", "Théo Moreau"],
  ["rupinder", "Rupinder Kaur"],
];

const evalRows: { who: PersonKey; name: string; role: string; id: string; when: string; score: number }[] = [
  { who: "elena", name: "Elena Vargas", role: "Senior Designer", id: "CFX-PRD-004207", when: "14/11/26 · 7:40 am", score: 92 },
  { who: "lian", name: "Lian Chen", role: "Product Designer", id: "CFX-PRD-004218", when: "15/11/26 · 9:12 pm", score: 94 },
  { who: "dami", name: "Dami Nwosu", role: "Product Designer", id: "CFX-PRD-004221", when: "15/11/26 · 1:12 pm", score: 71 },
  { who: "theo", name: "Théo Moreau", role: "Product Designer", id: "CFX-PRD-004230", when: "16/11/26 · 10:21 am", score: 88 },
  { who: "ana", name: "Ana Silva", role: "Designer II", id: "CFX-PRD-004233", when: "16/11/26 · 6:55 pm", score: 34 },
];

const questions = ["Introduce yourself", "Tell us about a product decision you’d make differently", "Walk us through a recent project", "Why this role, and why now?"];

const cursorKeys: CursorKey[] = [
  { at: 0, to: { x: 1180, y: 780 } },
  { at: T.type, to: "f0", click: true },
  { at: T.type + 900, to: "f1", click: true },
  { at: T.type + 1700, to: "f2", click: true },
  { at: T.type + 3300, to: "f3", click: true },
  { at: T.type + 4500, to: "f4", click: true },
  { at: T.send, to: "send", click: true },
  { at: T.bulk, to: "bulk", click: true },
  { at: T.evaluate, to: "tab-evaluate", click: true },
  { at: T.openLian, to: "row-lian", click: true },
  { at: 25200, to: "video" },
  { at: 28000, to: "analysis" },
  { at: T.shortlist, to: "shortlist", click: true },
  { at: T.end, to: { x: 1180, y: 780 } },
];

type CamKey = { at: number; to: string | Point; z: number };
const camKeys: CamKey[] = [
  { at: 0, to: { x: W / 2, y: H / 2 }, z: 1 },
  { at: 1200, to: "form", z: 1.42 },
  { at: 7600, to: "form", z: 1.42 },
  { at: 8800, to: { x: W / 2, y: H / 2 }, z: 1 },
  { at: T.evaluate + 300, to: { x: W / 2, y: H / 2 }, z: 1 },
  { at: T.evaluate + 1300, to: "list", z: 1.2 },
  { at: T.openLian - 400, to: "list", z: 1.2 },
  { at: T.openLian + 300, to: { x: W / 2, y: H / 2 }, z: 1 },
  { at: 21600, to: "score", z: 1.55 },
  { at: 23600, to: "score", z: 1.55 },
  { at: 24600, to: "video", z: 1.4 },
  { at: 26800, to: "video", z: 1.4 },
  { at: 27800, to: "analysis", z: 1.5 },
  { at: 29200, to: "header", z: 1.45 },
  { at: 33200, to: "header", z: 1.45 },
  { at: T.end, to: { x: W / 2, y: H / 2 }, z: 1 },
];

function cameraAt(t: number, targets: Record<string, Point>) {
  const p = (k: CamKey) => (typeof k.to === "string" ? targets[k.to] ?? { x: W / 2, y: H / 2 } : k.to);
  if (t <= camKeys[0].at) return { ...p(camKeys[0]), z: camKeys[0].z };
  for (let i = 1; i < camKeys.length; i++) {
    const b = camKeys[i];
    if (t <= b.at) {
      const a = camKeys[i - 1];
      const e = easeInOut(seg(t, a.at, b.at));
      const pa = p(a);
      const pb = p(b);
      return { x: pa.x + (pb.x - pa.x) * e, y: pa.y + (pb.y - pa.y) * e, z: a.z + (b.z - a.z) * e };
    }
  }
  const last = camKeys[camKeys.length - 1];
  return { ...p(last), z: last.z };
}

function Tabs({ invites, evaluate, shortlisted, active }: { invites: number; evaluate: number; shortlisted: number; active: "invites" | "evaluate" }) {
  const tabs = [
    { k: "invites", label: "Invites", n: invites, icon: Mail },
    { k: "evaluate", label: "To Evaluate", n: evaluate, icon: Pencil },
    { k: "short", label: "Shortlisted", n: shortlisted, icon: Star },
    { k: "hired", label: "Hired", n: 0, icon: Check },
    { k: "disc", label: "Discarded", n: 0, icon: X },
    { k: "pool", label: "Talent Pool", n: 0, icon: Users },
  ];
  return (
    <div className="mt-5 flex gap-1.5 rounded-2xl bg-canvas-2 p-1.5">
      {tabs.map(({ k, label, n, icon: I }) => {
        const on = k === active;
        return (
          <span
            key={k}
            data-t={k === "evaluate" ? "tab-evaluate" : undefined}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-[14px] font-semibold transition-colors duration-300 ${on ? "bg-ink text-white shadow" : "text-muted"}`}
          >
            <I className="size-4" /> {label}
            <span className={`min-w-6 rounded-md px-1.5 text-center text-[12px] tabular-nums ${on ? "bg-white/20" : "bg-white text-ink-2"}`}>{n}</span>
          </span>
        );
      })}
    </div>
  );
}

function Header() {
  return (
    <div className="mt-3 flex items-start justify-between">
      <div>
        <h3 className="text-[26px] font-extrabold tracking-[-0.03em]">Product Designer interview</h3>
        <p className="mt-1 flex items-center gap-3 text-[13px]">
          <span className="flex items-center gap-1.5 font-semibold text-success"><span className="size-2 rounded-full bg-success" /> Open</span>
          <span className="flex items-center gap-1.5 text-muted"><Video className="size-4" /> Online Interview</span>
        </p>
      </div>
      <span className="flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink-2"><Pencil className="size-3.5" /> Edit interview</span>
    </div>
  );
}

function Field({ label, value, t, active }: { label: string; value: string; t: string; active: boolean }) {
  return (
    <label className="block text-[12.5px] font-semibold text-ink-2">
      {label}
      <span data-t={t} className={`mt-1.5 flex h-11 items-center rounded-xl border bg-white px-3.5 text-[14px] font-medium text-ink transition-colors ${active ? "border-brand ring-4 ring-brand/10" : "border-line"}`}>
        {value}
        {active && <span className="ml-px h-4 w-px animate-blink bg-ink" />}
      </span>
    </label>
  );
}

function InviteView({ t }: { t: number }) {
  const f = [
    { label: "First name*", value: "Lian", start: T.type + 150 },
    { label: "Last name*", value: "Chen", start: T.type + 1050 },
    { label: "Email address*", value: "lian.chen@mail.com", start: T.type + 1850 },
    { label: "Position*", value: "Product Designer", start: T.type + 3450 },
    { label: "WhatsApp number*", value: "+44 7700 900 412", start: T.type + 4650 },
  ];
  const sent = t >= T.send + 150;
  const bulkP = seg(t, T.bulk + 200, T.bulk + 2200);
  const invites = sent ? 1 + Math.round(42 * bulkP) : 0;
  const activeField = f.findIndex((x, i) => t >= x.start - 150 && (i === f.length - 1 ? t < T.send : t < f[i + 1].start - 150));
  return (
    <>
      <Header />
      <Tabs invites={invites} evaluate={18} shortlisted={0} active="invites" />
      <div data-t="form" className="mt-5 rounded-2xl border border-line bg-white p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-wash text-brand"><UserPlus className="size-5" /></span>
            <div>
              <p className="text-[16px] font-bold">Invite a candidate</p>
              <p className="text-[13px] text-muted">Send one invitation, or upload a spreadsheet to invite a whole list at once.</p>
            </div>
          </div>
          <div className="flex gap-2 text-[13px] font-semibold">
            <span className="flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-white"><FileText className="size-4" /> Bulk invite by CV</span>
            <span data-t="bulk" className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 transition-colors ${bulkP > 0 && bulkP < 1 ? "border-brand bg-brand-wash text-brand-strong" : "border-line"}`}>
              <FileSpreadsheet className="size-4" /> Bulk upload by Excel
            </span>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-6 gap-3">
          {f.map((x, i) => (
            <Field key={x.label} label={x.label} value={typed(x.value, t, x.start, 14)} t={`f${i}`} active={i === activeField} />
          ))}
          <span className="flex items-end">
            <span data-t="send" className={`flex h-11 w-full items-center justify-center gap-1.5 rounded-xl text-[14px] font-bold text-white transition-colors ${sent ? "bg-success" : "bg-brand"}`}>
              {sent ? (<><Check className="size-4" /> Sent</>) : "Send invitation"}
            </span>
          </span>
        </div>
        {bulkP > 0 && (
          <div className="anim-row-in mt-4 flex items-center gap-3 rounded-xl bg-canvas-2 px-4 py-3 text-[13px]">
            <FileSpreadsheet className="size-5 text-success" />
            <b>candidates.xlsx</b>
            <span className="text-muted">42 rows · invites by email and WhatsApp</span>
            <span className="ml-auto h-2 w-64 overflow-hidden rounded-full bg-white"><span className="block h-full rounded-full bg-success" style={{ width: `${bulkP * 100}%` }} /></span>
            <b className="w-10 text-right tabular-nums">{Math.round(bulkP * 42)}</b>
          </div>
        )}
      </div>
      <div className="mt-5 rounded-2xl border border-line bg-white p-5">
        <p className="text-[13px] font-bold uppercase tracking-wider text-muted-2">Sent</p>
        <ul className="mt-3 space-y-2">
          {sent && <SentRow who="lian" name="Lian Chen" fresh />}
          {sentBefore.slice(0, sent ? 4 : 5).map(([w, n]) => (
            <SentRow key={w} who={w} name={n} />
          ))}
        </ul>
      </div>
      <Toast show={t > T.send + 300 && t < T.bulk} className="left-1/2 top-[110px] -translate-x-1/2">Invitation sent to Lian by email and WhatsApp</Toast>
      <Toast show={t > T.bulk + 2300 && t < T.evaluate} className="left-1/2 top-[110px] -translate-x-1/2">42 invitations sent · reminders scheduled</Toast>
    </>
  );
}

function SentRow({ who, name, fresh }: { who: PersonKey; name: string; fresh?: boolean }) {
  return (
    <li className={`flex items-center gap-3 rounded-xl border border-line px-4 py-2.5 ${fresh ? "anim-row-in bg-brand-wash/60" : ""}`}>
      <Face who={who} size={30} />
      <b className="flex-1 text-[14px]">{name}</b>
      <Chip>Invited</Chip>
      <span className="flex items-center gap-1.5 text-[12.5px] text-muted"><Mail className="size-3.5" /> Email sent</span>
      <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-success"><MessageCircle className="size-3.5" /> WhatsApp sent</span>
    </li>
  );
}

function EvaluateView({ t }: { t: number }) {
  const local = t - T.evaluate;
  return (
    <>
      <Header />
      <Tabs invites={43} evaluate={18} shortlisted={0} active="evaluate" />
      <div data-t="list" className="mt-5">
        <div className="flex items-center justify-between rounded-xl bg-brand-wash px-4 py-3">
          <b className="text-[14px] text-brand-strong">18 candidates in this view</b>
          <span className="flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white"><Download className="size-3.5" /> Export all</span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {evalRows.map((r, i) => {
            const start = 600 + i * 700;
            const score = countTo(local, start, start + 1300, r.score);
            const hot = r.who === "lian" && t > T.openLian - 900;
            return (
              <li
                key={r.id}
                data-t={r.who === "lian" ? "row-lian" : undefined}
                className={`flex items-center gap-4 rounded-2xl border border-l-[3px] bg-white px-5 py-3.5 transition-shadow ${hot ? "border-brand shadow-[0_12px_30px_-14px_rgb(254_77_14/0.6)]" : "border-line border-l-sky"}`}
              >
                <Face who={r.who} size={46} className="rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-[15px] font-bold">{r.name} <Chip>To Evaluate</Chip> <Chip tone="gray">Individual invite</Chip></p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{r.name.toLowerCase().replace(/[^a-z]+/g, ".")}@mail.com</p>
                  <p className="mt-1 flex items-center gap-3 text-[12px] text-muted">
                    <span className="font-semibold text-ink-2">{r.role}</span> <span># {r.id}</span> <span>{r.when}</span>
                    <span className="flex items-center gap-1 text-[#0b84c6]"><Mail className="size-3" /> Email sent</span>
                    <span className="flex items-center gap-1 text-success"><MessageCircle className="size-3" /> WhatsApp sent</span>
                  </p>
                </div>
                <Ring value={score} size={54} sub="/100" />
                <span className="flex gap-1.5">
                  <span className="grid size-8 place-items-center rounded-lg bg-[#efe7fb] text-[#6d28d9]"><Users className="size-4" /></span>
                  <span className="grid size-8 place-items-center rounded-lg bg-[#e3f6ec] text-success"><Check className="size-4" /></span>
                  <span className="grid size-8 place-items-center rounded-lg bg-[#fde8e8] text-[#dc2626]"><X className="size-4" /></span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

function CandidateView({ t, playing }: { t: number; playing: boolean }) {
  const local = t - T.openLian;
  const shortlisted = t >= T.shortlist + 150;
  const score = countTo(local, 900, 2600, 94);
  const answerScore = countTo(local, 7400, 8800, 92);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);
  const videoSecs = 72 + Math.min(42, Math.max(0, local / 1000) * 1.0);
  const summary = "Clear, structured answers with directly relevant experience. Strong ownership of trade-offs and a habit of testing with real users. Recommended for the next round.";
  return (
    <>
      <div data-t="header" className="mt-3 flex items-start gap-4">
        <Face who="lian" size={64} className="rounded-2xl" />
        <div className="flex-1">
          <p className="flex items-center gap-2.5 text-[24px] font-extrabold tracking-[-0.02em]">
            Lian Chen <Chip tone="green"><BadgeCheck className="size-3.5" /> Verified</Chip>
          </p>
          <p className="mt-1 flex items-center gap-2">
            {shortlisted ? <Chip tone="purple" className="anim-row-in"><Star className="size-3" /> Shortlisted</Chip> : <Chip>To Evaluate</Chip>}
            <Chip tone="orange">Score 94%</Chip>
          </p>
          <p className="mt-1.5 text-[13px] text-muted">Product Designer · lian.chen@mail.com · London · CFX-PRD-004218</p>
        </div>
        <div className="flex items-center gap-2 text-[13.5px] font-semibold">
          <span className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2"><ArrowLeft className="size-4" /> Back to Interviews</span>
          <span className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2"><Share2 className="size-4" /> Share</span>
          <span className="flex items-center gap-1.5 rounded-xl border border-[#fca5a5] bg-white px-3 py-2 text-[#dc2626]"><Ban className="size-4" /> Reject</span>
          <span data-t="shortlist" className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 transition-colors ${shortlisted ? "border-[#6d28d9] bg-[#6d28d9] text-white" : "border-brand/40 bg-brand-wash text-brand-strong"}`}>
            <Star className="size-4" /> {shortlisted ? "Shortlisted" : "Shortlist"}
          </span>
          <span className="flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-white">Move to Next <ChevronRight className="size-4" /></span>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[300px_1fr_280px] gap-4">
        <div className="space-y-4">
          <div data-t="score" className="rounded-2xl border border-line bg-white p-5">
            <p className="flex items-center gap-2 text-[14px] font-bold"><Sparkles className="size-4 text-brand" /> AI Evaluation</p>
            <p className="text-[12px] text-muted">Overall interview score</p>
            <div className="mt-4 flex flex-col items-center">
              <Ring value={score} size={132} stroke={10} sub="/100" />
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-2">Overall score</p>
              <Chip tone="green" className="mt-2">Shortlist</Chip>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[14px] font-bold">AI Summary</p>
            <p className="mt-2 min-h-[88px] text-[13px] leading-relaxed text-ink-2">{typed(summary, local, 2600, 60)}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div data-t="video" className="relative overflow-hidden rounded-2xl bg-ink">
            <video ref={vid} src="/media/lian-answer.mp4" poster="/media/lian-answer.jpg" muted loop playsInline autoPlay className="aspect-video w-full object-cover" />
            <div className="absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/60 to-transparent p-4 text-white">
              <p className="max-w-[70%] text-[14px] font-semibold leading-snug">Q2 of 4 — Tell us about a product decision you’d make differently</p>
              <span className="flex items-center gap-1 rounded-lg bg-white/15 px-2 py-1 text-[12px] backdrop-blur"><Maximize2 className="size-3" /> Full screen</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-white">
              <div className="h-1 rounded-full bg-white/30"><div className="h-full rounded-full bg-brand" style={{ width: `${(videoSecs / 114) * 100}%` }} /></div>
              <div className="mt-2 flex items-center gap-3 text-[12.5px]">
                <Play className="size-4 fill-white" /> {fmtClock(videoSecs)} / 1:54
                <span className="ml-auto">Next →</span> <span>1x</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-2.5 text-[13px]">
            <span className="text-muted">← Previous</span>
            <b>Answer 2 of 4</b>
            <span className="rounded-lg bg-brand px-3 py-1 font-semibold text-white">Next →</span>
          </div>
          <div data-t="analysis" className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[14px] font-bold">AI analysis · this answer</p>
            <div className="mt-3 flex gap-4">
              <Ring value={answerScore} size={64} sub="/100" />
              <div>
                <p className="text-[13.5px] leading-relaxed text-ink-2">Names the decision, the cost and what she’d change. Cites a real user test and the metric it moved.</p>
                <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-muted-2">
                  COVERED
                  {["Trade-offs", "User testing", "Ownership"].map((tag, i) =>
                    local > 8600 + i * 350 ? <Chip key={tag} tone="green" className="anim-row-in">{tag}</Chip> : null,
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="flex items-center justify-between text-[14px] font-bold">Questions <span className="text-muted">4</span></p>
          <ol className="mt-3 space-y-2.5">
            {questions.map((q, i) => (
              <li key={q} className={`flex gap-3 rounded-xl p-3 ${i === 1 ? "border border-brand/40 bg-brand-wash" : ""}`}>
                <span className={`grid size-6 shrink-0 place-items-center rounded-lg text-[12px] font-bold ${i === 1 ? "bg-brand text-white" : "bg-canvas-2"}`}>{i + 1}</span>
                <span>
                  <span className="block text-[13px] font-semibold leading-snug">{q}</span>
                  <span className="text-[11.5px] font-semibold text-success">✓ Answered</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Toast show={t > T.shortlist + 300 && t < T.end + 600} className="right-8 top-[84px]">
        Moved to Shortlisted · WhatsApp update sent to Lian
      </Toast>
    </>
  );
}

export function HeroTour() {
  const { playing } = useStage();
  const t = useClock(LOOP, playing, 0, true, 24500);
  const root = useRef<HTMLDivElement>(null);
  const view = t < T.evaluate ? "invite" : t < T.openLian + 200 ? "evaluate" : "candidate";
  const targets = useTargets(root, [view]);
  const cam = cameraAt(t, targets);
  const cur = cursorAt(t, cursorKeys, targets);
  const fade = Math.max(seg(t, LOOP - 900, LOOP), 1 - seg(t, 0, 500));
  return (
    <div className="relative size-full overflow-hidden bg-white">
      <Camera x={cam.x} y={cam.y} z={cam.z} w={W} h={H}>
        <div ref={root} className="relative" style={{ width: W, height: H }}>
          <AppShell active="All Interviews" crumbs={view === "candidate" ? ["Interviews", "Product Designer interview", "Lian Chen"] : ["Interviews", "Product Designer interview"]}>
            <div key={view} className="anim-row-in">
              {view === "invite" && <InviteView t={t} />}
              {view === "evaluate" && <EvaluateView t={t} />}
              {view === "candidate" && <CandidateView t={t} playing={playing} />}
            </div>
          </AppShell>
          <Cursor x={cur.x} y={cur.y} clicking={cur.clicking} visible={t > 400 && t < LOOP - 600} />
        </div>
      </Camera>
      <div className="pointer-events-none absolute inset-0 bg-white" style={{ opacity: fade }} />
    </div>
  );
}
