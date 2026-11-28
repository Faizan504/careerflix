"use client";

import {
  AlignLeft, Calendar, Check, CheckSquare, ChevronDown, Clock, Download, FileSpreadsheet, FileText, Filter, GripVertical,
  Hash, Link2, Mail, MessageSquareText, Palette, Phone, Plus, RefreshCcw, Share2, Sparkles, Star, Timer, Type, Upload, Video, X,
} from "lucide-react";
import { useStage } from "@/components/motion/Stage";
import { useClock } from "@/components/motion/hooks";
import { countTo, seg, typed } from "@/components/motion/timeline";
import { people, type PersonKey } from "@/components/ui/Avatar";
import { AppShell, Chip, Face, Ring, Toast } from "./kit";

export const MODULE_LOOP = 10000;

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-white ${className}`}>{children}</div>;
}
function Title({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mt-3 flex items-center justify-between">
      <h3 className="text-[26px] font-extrabold tracking-[-0.03em]">{children}</h3>
      {right}
    </div>
  );
}
const Btn = ({ children, ghost }: { children: React.ReactNode; ghost?: boolean }) => (
  <span className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13.5px] font-semibold ${ghost ? "border border-line bg-white text-ink-2" : "bg-brand text-white"}`}>{children}</span>
);

/* ------------------------------------------------------------ Interviews */
export function InterviewsScene() {
  const { playing } = useStage();
  const t = useClock(MODULE_LOOP, playing);
  const qs = [
    ["Introduce yourself", "0:30", "1:00"],
    ["Tell us about a product decision you’d make differently", "0:30", "2:00"],
    ["Why this role, and why now?", "0:30", "1:30"],
  ];
  const csv = seg(t, 3200, 5200);
  const tiles: [PersonKey, number][] = [
    ["lian", 5],
    ["elena", 4],
    ["rupinder", 4],
    ["theo", 3],
    ["maya", 5],
    ["dami", 3],
  ];
  return (
    <AppShell active="All Interviews" crumbs={["Interviews", "Create interview"]}>
      <Title right={<Btn><Plus className="size-4" /> Publish</Btn>}>Product Designer interview</Title>
      <div className="mt-5 grid grid-cols-[1fr_1.05fr] gap-5">
        <div className="space-y-4">
          <Card className="p-5">
            <p className="flex items-center justify-between text-[15px] font-bold">Questions <span className="text-[13px] font-semibold text-muted">{qs.filter((_, i) => t > 300 + i * 700).length} of 50</span></p>
            <ul className="mt-3 space-y-2.5">
              {qs.map(([q, think, ans], i) =>
                t > 300 + i * 700 ? (
                  <li key={q} className="anim-row-in flex items-start gap-3 rounded-xl border border-line p-3">
                    <GripVertical className="mt-1 size-4 text-muted-2" />
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-wash text-[13px] font-bold text-brand-strong">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold">{q}</span>
                      <span className="mt-2 flex flex-wrap gap-1.5">
                        <Chip tone="gray"><Timer className="size-3" /> Think {think}</Chip>
                        <Chip tone="gray"><Clock className="size-3" /> Answer {ans}</Chip>
                        <Chip tone="gray"><RefreshCcw className="size-3" /> 1 retake</Chip>
                      </span>
                    </span>
                  </li>
                ) : null,
              )}
            </ul>
            <div className="mt-3 flex gap-2 text-[12.5px] font-semibold">
              <Chip tone="orange"><Video className="size-3" /> Intro video · Sara</Chip>
              <Chip tone="orange"><Video className="size-3" /> Farewell video</Chip>
              <Chip tone="green">Acme branding</Chip>
            </div>
          </Card>
          <Card className={`p-5 transition-colors ${csv > 0 && csv < 1 ? "border-brand bg-brand-wash/40" : ""}`}>
            <p className="text-[15px] font-bold">Invite candidates</p>
            <div className="mt-3 flex items-center gap-3 rounded-xl border-2 border-dashed border-line-2 p-4">
              <FileSpreadsheet className="size-8 text-success" />
              <div className="flex-1">
                <b className="text-[14px]">{csv > 0 ? "candidates.csv" : "Drop a CSV or Excel file"}</b>
                <p className="text-[12.5px] text-muted">{csv > 0 ? `${Math.round(csv * 100)} of 100 invites sent · reminders after 18h` : "Up to 1,000 candidates per list"}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-canvas-2"><div className="h-full rounded-full bg-success" style={{ width: `${csv * 100}%` }} /></div>
              </div>
            </div>
          </Card>
        </div>
        <Card className="p-5">
          <p className="flex items-center justify-between text-[15px] font-bold">
            Recorded answers <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-success"><span className="size-2 animate-ping rounded-full bg-success" /> Live · {countTo(t, 5200, 9000, 18, 12)} in</span>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {tiles.map(([w, stars], i) => {
              const arrived = t > 5400 + i * 450;
              return (
                <div key={w} className={`overflow-hidden rounded-xl border border-line ${arrived ? "anim-row-in" : "opacity-40"}`}>
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-[#4b433e] to-[#a59a90]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/people/${w}.jpg`} alt="" className="absolute inset-0 size-full object-cover opacity-90" />
                    <span className="absolute bottom-1.5 left-1.5 rounded bg-black/60 px-1.5 text-[10.5px] font-semibold text-white">Q2 · 1:4{i}</span>
                  </div>
                  <div className="p-2">
                    <p className="truncate text-[12.5px] font-bold">{people[w].name}</p>
                    <p className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className={`size-3 ${arrived && t > 6800 + i * 300 && k < stars ? "fill-[#f59e0b] text-[#f59e0b]" : "text-line-2"}`} />
                      ))}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          {t > 8000 && (
            <div className="anim-toast-in mt-3 flex items-start gap-2.5 rounded-xl bg-canvas-2 p-3">
              <Face who="tom" size={28} />
              <p className="text-[13px]"><b>Tom:</b> {typed("Lian and Maya to the final round — both strong on Q2.", t, 8100, 40)}</p>
            </div>
          )}
        </Card>
      </div>
      <Toast show={t > 5300 && t < 7600} className="left-1/2 top-[84px] -translate-x-1/2">100 invites sent · automatic reminders on</Toast>
    </AppShell>
  );
}

/* ----------------------------------------------------------- Assessments */
export function AssessmentsScene() {
  const { playing } = useStage();
  const t = useClock(MODULE_LOOP, playing);
  const opts = ["WHERE", "HAVING", "GROUP BY", "ORDER BY"];
  const picked = t > 1800 ? 1 : -1;
  const secs = Math.max(0, 1872 - Math.floor(t / 1000) * 7);
  const results: [PersonKey, number][] = [
    ["elena", 96],
    ["dami", 88],
    ["jo", 81],
    ["theo", 74],
    ["ana", 52],
  ];
  return (
    <AppShell active="Assessments" crumbs={["Assessments", "Data Analyst test"]}>
      <Title right={<Chip tone="orange" className="!text-[14px] !py-1.5"><Clock className="size-4" /> {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")} left</Chip>}>Data Analyst test</Title>
      <div className="mt-5 grid grid-cols-[1.15fr_1fr] gap-5">
        <Card className="p-6">
          <div className="flex items-center justify-between text-[13px] font-semibold text-muted">
            <span>Section 2 · SQL · Question 6 of 20</span>
            <span>Multiple choice · auto-graded</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-canvas-2"><div className="h-full rounded-full bg-brand" style={{ width: "30%" }} /></div>
          <p className="mt-6 text-[22px] font-bold leading-snug">Which SQL clause filters rows <u className="decoration-brand decoration-2 underline-offset-4">after</u> an aggregation has been applied?</p>
          <div className="mt-6 space-y-3">
            {opts.map((o, i) => (
              <div key={o} className={`flex items-center gap-3 rounded-2xl border-2 px-5 py-4 text-[16px] font-semibold transition-colors duration-300 ${picked === i ? "border-brand bg-brand-wash" : "border-line"}`}>
                <span className={`grid size-6 place-items-center rounded-full border-2 ${picked === i ? "border-brand bg-brand" : "border-line-2"}`}>{picked === i && <Check className="size-3.5 text-white" strokeWidth={4} />}</span>
                {o}
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between text-[13px] text-muted">
            <span className="flex items-center gap-1.5"><Video className="size-4 text-brand" /> Webcam & screen recorded with consent</span>
            <span className={`rounded-xl px-4 py-2 font-semibold text-white ${t > 2600 ? "bg-ink" : "bg-ink/40"}`}>Next question →</span>
          </div>
        </Card>
        <Card className="p-6">
          <p className="flex items-center justify-between text-[15px] font-bold">Results <span className="text-[13px] font-semibold text-muted">Pass mark 70%</span></p>
          <ul className="relative mt-4 space-y-3">
            {results.map(([w, s], i) => {
              const v = countTo(t, 3200 + i * 650, 4400 + i * 650, s);
              const done = t > 4400 + i * 650;
              return (
                <li key={w} className="flex items-center gap-3">
                  <Face who={w} size={36} />
                  <div className="flex-1">
                    <p className="flex justify-between text-[14px] font-bold">{people[w].name} <span className="tabular-nums">{v}%</span></p>
                    <div className="relative mt-1.5 h-2.5 rounded-full bg-canvas-2">
                      <div className={`h-full rounded-full ${s >= 70 ? "bg-success" : "bg-[#ef4444]"}`} style={{ width: `${v}%` }} />
                      <span className="absolute -top-1 bottom-[-4px] w-[2px] bg-ink/40" style={{ left: "70%" }} />
                    </div>
                  </div>
                  <span className="w-[76px] text-right">{done && (s >= 70 ? <Chip tone="green">Passed</Chip> : <Chip tone="red">Below</Chip>)}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {[["Invited", countTo(t, 0, 9000, 120, 96)], ["Completed", countTo(t, 2000, 9500, 64, 41)], ["Passed", countTo(t, 4000, 9500, 38, 22)]].map(([l, v]) => (
              <div key={l as string} className="rounded-xl bg-canvas-2 p-3">
                <p className="text-[12px] text-muted">{l}</p>
                <p className="text-[24px] font-extrabold tabular-nums">{v}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

/* --------------------------------------------------------------- Job forms */
export function JobFormsScene() {
  const { playing } = useStage();
  const t = useClock(MODULE_LOOP, playing);
  const palette = [
    { i: Type, l: "Short text" },
    { i: AlignLeft, l: "Long text" },
    { i: Mail, l: "Email" },
    { i: Phone, l: "Phone" },
    { i: Hash, l: "Number" },
    { i: Calendar, l: "Date" },
    { i: ChevronDown, l: "Dropdown" },
    { i: CheckSquare, l: "Checkbox" },
    { i: Upload, l: "File upload" },
    { i: Link2, l: "Link" },
  ];
  const fields = [
    { l: "Full name", k: "Short text" },
    { l: "Email address", k: "Email" },
    { l: "Do you have the right to work in the UK?", k: "Knock-out", ko: true },
    { l: "Years managing a store", k: "Number" },
    { l: "Upload your CV", k: "File upload" },
  ];
  const applicants: [PersonKey, boolean][] = [
    ["jo", true],
    ["sam", false],
    ["maya", true],
    ["theo", true],
    ["ana", false],
  ];
  return (
    <AppShell active="Job Forms" crumbs={["Job Forms", "Store Manager application"]}>
      <Title right={<div className="flex gap-2"><Btn ghost><Share2 className="size-4" /> Link · QR · Embed</Btn><Btn>Publish</Btn></div>}>Store Manager application</Title>
      <div className="mt-5 grid grid-cols-[210px_1fr_1fr] gap-5">
        <Card className="p-4">
          <p className="text-[13px] font-bold text-muted">Fields</p>
          <div className="mt-2 space-y-1.5">
            {palette.map(({ i: I, l }) => (
              <span key={l} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2 text-[13px] font-medium"><I className="size-4 text-muted" /> {l}</span>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-brand-wash p-2 text-[12.5px] font-semibold text-brand-strong"><Sparkles className="size-4" /> Draft with AI</p>
        </Card>
        <Card className="p-5">
          <p className="text-[13px] font-semibold text-muted">Step 1 of 2 · About you</p>
          <div className="mt-1.5 h-1.5 rounded-full bg-canvas-2"><div className="h-full w-1/2 rounded-full bg-brand" /></div>
          <div className="mt-4 space-y-3">
            {fields.map((f, i) =>
              t > 300 + i * 800 ? (
                <div key={f.l} className={`anim-row-in rounded-xl border p-3 ${f.ko ? "border-brand/50 bg-brand-wash/50" : "border-line"}`}>
                  <p className="flex items-center justify-between text-[13.5px] font-semibold">
                    {f.l} <span className="text-[11.5px] font-semibold text-muted">{f.k}</span>
                  </p>
                  {f.ko ? (
                    <div className="mt-2 flex gap-2 text-[12.5px] font-semibold">
                      <span className="rounded-lg bg-white px-3 py-1.5 ring-1 ring-line">Yes</span>
                      <span className="rounded-lg bg-white px-3 py-1.5 ring-1 ring-line">No → <span className="text-[#dc2626]">auto-reject</span></span>
                    </div>
                  ) : f.k === "File upload" ? (
                    <div className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-line-2 py-3 text-[12px] text-muted"><Upload className="size-3.5" /> PDF, JPG or PNG</div>
                  ) : (
                    <div className="mt-2 h-9 rounded-lg border border-line bg-canvas/60" />
                  )}
                </div>
              ) : null,
            )}
          </div>
        </Card>
        <Card className="p-5">
          <p className="flex items-center justify-between text-[15px] font-bold">
            Applicants <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-success"><span className="size-2 animate-ping rounded-full bg-success" /> {countTo(t, 4400, 9600, 128, 96)} received</span>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted"><Filter className="size-3.5" /> Knock-out filter on · {countTo(t, 4400, 9600, 31, 22)} filtered out</p>
          <ul className="mt-3 space-y-2">
            {applicants.map(([w, ok], i) =>
              t > 4600 + i * 800 ? (
                <li key={w} className="anim-row-in flex items-center gap-3 rounded-xl border border-line p-2.5">
                  <Face who={w} size={32} />
                  <span className="flex-1">
                    <b className="block text-[13.5px]">{people[w].name}</b>
                    <span className="text-[11.5px] text-muted">Applied just now · CV attached</span>
                  </span>
                  {ok ? <Chip tone="blue">Application received</Chip> : <Chip tone="red"><X className="size-3" /> Knocked out</Chip>}
                </li>
              ) : null,
            )}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

/* ---------------------------------------------------------- Resume analyser */
export function ResumeAnalyserScene() {
  const { playing } = useStage();
  const t = useClock(MODULE_LOOP, playing);
  const done = countTo(t, 600, 5200, 50);
  const ranked: { w: PersonKey; s: number; rec: string; tone: "green" | "blue" | "orange" | "red"; why: string }[] = [
    { w: "lian", s: 94, rec: "Strongly Recommend", tone: "green", why: "8 of 8 required skills · 6 yrs design systems" },
    { w: "elena", s: 92, rec: "Strongly Recommend", tone: "green", why: "Led a 40-screen redesign · strong metrics" },
    { w: "rupinder", s: 86, rec: "Recommend", tone: "blue", why: "Research-heavy, lighter on visual design" },
    { w: "dami", s: 71, rec: "Consider", tone: "orange", why: "Missing: Figma, usability testing — ask in interview" },
    { w: "ana", s: 34, rec: "Not Recommended", tone: "red", why: "Missing 4 required skills" },
  ];
  return (
    <AppShell active="Bulk Resume Analyser" crumbs={["Bulk Resume Analyser", "Product Designer"]}>
      <Title right={<div className="flex gap-2"><Btn ghost><Filter className="size-4" /> Strongly Recommend</Btn><Btn><Download className="size-4" /> Export CSV</Btn></div>}>Product Designer · batch of 50</Title>
      <Card className="mt-5 p-5">
        <div className="flex items-center gap-4">
          <span className="grid size-11 place-items-center rounded-xl bg-brand-wash text-brand"><FileText className="size-5" /></span>
          <div className="flex-1">
            <p className="flex justify-between text-[14px] font-bold">{done < 50 ? "Analysing resumes against your job description…" : "Batch complete — ranked best to worst"} <span className="tabular-nums">{done} / 50</span></p>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-canvas-2"><div className={`h-full rounded-full ${done < 50 ? "bg-brand" : "bg-success"}`} style={{ width: `${(done / 50) * 100}%` }} /></div>
          </div>
        </div>
      </Card>
      <ul className="mt-4 space-y-2.5">
        {ranked.map((r, i) =>
          t > 1400 + i * 800 ? (
            <li key={r.w} className="anim-row-in flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-3.5">
              <span className="w-6 text-center text-[15px] font-extrabold text-muted-2">{i + 1}</span>
              <Face who={r.w} size={44} className="rounded-xl" />
              <div className="flex-1">
                <p className="flex items-center gap-2 text-[15px] font-bold">{people[r.w].name} <Chip tone={r.tone}>{r.rec}</Chip></p>
                <p className="mt-0.5 text-[13px] text-ink-2">{r.why}</p>
              </div>
              <div className="flex gap-4 text-center text-[12px] text-muted">
                {["Skills", "Experience", "Education"].map((k, j) => (
                  <span key={k}><b className="block text-[15px] text-ink">{Math.min(100, r.s + (j - 1) * 4)}%</b>{k}</span>
                ))}
              </div>
              <Ring value={countTo(t, 1400 + i * 800, 2400 + i * 800, r.s)} size={54} sub="/100" />
            </li>
          ) : null,
        )}
      </ul>
      <Toast show={t > 5300 && t < 8000} className="right-8 top-[84px]">Batch done — we emailed you the ranking</Toast>
    </AppShell>
  );
}

/* ------------------------------------------------------------ Resume editor */
export function ResumeEditorScene() {
  const { playing } = useStage();
  const t = useClock(MODULE_LOOP, playing);
  const accents = ["#fe4d0e", "#2563eb", "#15803d", "#7c3aed", "#0f161e"];
  const accent = accents[Math.floor(seg(t, 5200, 8600) * 4.999)];
  const sections = [
    { h: "Summary", body: "Product designer with 6 years building design systems and B2B workflows. Turns research into shipped decisions." },
    { h: "Experience", body: "Senior Product Designer · Northwind (2022–now) — led the 40-screen checkout redesign; conversion +12%." },
    { h: "Skills", tags: ["Figma", "Design systems", "User research", "Prototyping", "Accessibility"] },
    { h: "Education", body: "BA Interaction Design · University of the Arts London" },
  ];
  return (
    <AppShell active="Bulk Resume Editor" crumbs={["Bulk Resume Editor", "Batch 14", "Lian Chen"]}>
      <Title right={<div className="flex gap-2"><Btn ghost><Share2 className="size-4" /> Secure link</Btn><Btn><Download className="size-4" /> Export PDF</Btn></div>}>Lian Chen · Ready to edit</Title>
      <div className="mt-5 grid grid-cols-[300px_1fr_250px] gap-5">
        <Card className="relative overflow-hidden p-5">
          <p className="text-[13px] font-bold text-muted">Original upload · lian_cv_final(2).pdf</p>
          <div className="mt-3 space-y-2 opacity-70">
            {[92, 70, 84, 40, 96, 66, 88, 52, 75, 90, 60, 80, 45, 85].map((w, i) => (
              <div key={i} className="h-2 rounded bg-line" style={{ width: `${w}%`, marginLeft: i % 4 === 0 ? 0 : `${(i * 7) % 18}%` }} />
            ))}
          </div>
          <div className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-brand/25 to-transparent" style={{ top: `${(t / 40) % 110}%` }} />
          <p className="absolute bottom-4 left-5 right-5 flex items-center gap-2 rounded-lg bg-brand-wash p-2 text-[12.5px] font-semibold text-brand-strong">
            <Sparkles className="size-4" /> {t < 4200 ? "Extracting sections…" : "9 sections extracted · 96% complete"}
          </p>
        </Card>
        <Card className="relative p-7" >
          <span className="absolute right-6 top-6 grid size-9 place-items-center rounded-lg text-[13px] font-extrabold text-white transition-colors duration-500" style={{ background: accent }}>A</span>
          <div className="flex items-center gap-4">
            <Face who="lian" size={60} />
            <div>
              <p className="text-[24px] font-extrabold">Lian Chen</p>
              <p className="text-[14px] font-semibold transition-colors duration-500" style={{ color: accent }}>Product Designer · London</p>
            </div>
          </div>
          {sections.map((s, i) =>
            t > 700 + i * 850 ? (
              <div key={s.h} className="anim-row-in mt-5">
                <p className="flex items-center gap-2 border-b pb-1 text-[12px] font-extrabold uppercase tracking-[0.14em] transition-colors duration-500" style={{ color: accent, borderColor: accent + "55" }}>
                  <GripVertical className="size-3.5 text-muted-2" /> {s.h}
                </p>
                {s.tags ? (
                  <p className="mt-2 flex flex-wrap gap-1.5">
                    {s.tags.map((g) => (
                      <span key={g} className="rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors duration-500" style={{ background: accent + "18", color: accent }}>{g}</span>
                    ))}
                  </p>
                ) : (
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{typed(s.body!, t, 700 + i * 850, 90)}</p>
                )}
              </div>
            ) : null,
          )}
        </Card>
        <div className="space-y-4">
          <Card className="p-4">
            <p className="flex items-center gap-1.5 text-[13px] font-bold"><Palette className="size-4" /> Template</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`h-14 rounded-lg border bg-canvas ${i === 1 ? "border-brand ring-2 ring-brand/20" : "border-line"}`} />
              ))}
            </div>
            <p className="mt-3 text-[13px] font-bold">Accent colour</p>
            <div className="mt-2 flex gap-1.5">
              {accents.map((c) => (
                <span key={c} className={`size-6 rounded-full transition-shadow ${c === accent ? "ring-2 ring-ink ring-offset-2" : ""}`} style={{ background: c }} />
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <p className="text-[13px] font-bold">Completeness</p>
            <div className="mt-2 h-2 rounded-full bg-canvas-2"><div className="h-full rounded-full bg-success" style={{ width: `${countTo(t, 600, 4200, 96)}%` }} /></div>
            <p className="mt-1.5 text-[12px] text-muted">{countTo(t, 600, 4200, 96)}% · add a certification to finish</p>
          </Card>
          <Card className="p-4 text-[12.5px]">
            <p className="flex items-center gap-1.5 font-bold"><MessageSquareText className="size-4 text-brand" /> AI suggestions</p>
            <p className="mt-1.5 text-ink-2">Add “Accessibility audits” to skills — mentioned twice in experience.</p>
          </Card>
        </div>
      </div>
      <Toast show={t > 8800} className="right-8 top-[84px]">PDF exported with Acme branding</Toast>
    </AppShell>
  );
}
