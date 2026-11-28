import {
  CalendarCheck, Check, CircleCheck, Clock, Copy, Download, Eye, Grip, Megaphone, Plus, Send, Share2,
  Sparkles, Trash2, Upload, Video,
} from "lucide-react";
import type { MockKind } from "@/lib/content/modules";
import { Avatar, type PersonKey } from "@/components/ui/Avatar";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { AppFrame } from "./AppFrame";

function Pill({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "green" | "orange" | "gray" | "red" }) {
  const t = {
    blue: "bg-sky/50 text-[#0b6b8a]",
    green: "bg-mint text-[#0f7a5f]",
    orange: "bg-brand-wash text-brand-strong",
    gray: "bg-canvas-2 text-muted",
    red: "bg-[#fde2e2] text-[#b42318]",
  }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold ${t}`}>{children}</span>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-white ${className}`}>{children}</div>;
}

function Title({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mt-2 flex items-center justify-between gap-3">
      <p className="text-base font-bold tracking-tight sm:text-lg">{children}</p>
      {action}
    </div>
  );
}

const BrandBtn = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1 rounded-lg bg-brand px-2.5 py-1.5 text-[10px] font-semibold text-white">{children}</span>
);

/* ------------------------------------------------------------------ panels */

function Interviews({ compact = false }: { compact?: boolean }) {
  const rows = [
    { t: "Product Designer interview", n: [42, 18, 6, 1, 9, 4] },
    { t: "Backend Engineer interview", n: [67, 25, 8, 2, 14, 6] },
    { t: "Customer Success Lead interview", n: [31, 12, 5, 1, 3, 2] },
  ];
  const labels = ["Invited", "To evaluate", "Shortlisted", "Hired", "Discarded", "Talent pool"];
  return (
    <AppFrame compact={compact} active="All Interviews" crumbs={["Interviews"]}>
      <Title action={<BrandBtn><Plus className="size-3" /> Create interview</BrandBtn>}>All Interviews</Title>
      <p className="text-[10px] text-muted">Every position you’re hiring for, and where each candidate stands.</p>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
        {[["Created today", 2], ["Invites sent today", 64], ["Pending today", 23], ["Completed today", 41], ["Shortlisted today", 7]].map(([l, v], i) => (
          <Card key={l} className={`p-2.5 ${i > 2 ? "hidden sm:block" : ""}`}>
            <p className="text-[9px] text-muted">{l}</p>
            <p className="mt-1 text-lg font-bold">{v}</p>
          </Card>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {rows.map((r) => (
          <Card key={r.t} className="p-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{r.t}</p>
              <span className="flex gap-1.5 text-muted-2"><Copy className="size-3" /><Trash2 className="size-3" /></span>
            </div>
            <p className="mt-1 flex items-center gap-2 text-[9px]"><Pill tone="green">● Open</Pill><span className="text-muted">Online Interview</span></p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted">
              {r.n.map((v, i) => (
                <span key={labels[i]}><b className="text-ink">{v}</b> {labels[i]}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </AppFrame>
  );
}

function ResumeAnalyzer({ compact = false }: { compact?: boolean }) {
  const rows: { who: PersonKey; name: string; sub: string; score: number; rec: string; tone: "green" | "blue" | "orange" | "red" }[] = [
    { who: "lian", name: "Lian Chen", sub: "lian-chen-cv.pdf · Skills 96% · Experience 90%", score: 94, rec: "Strongly Recommend", tone: "green" },
    { who: "elena", name: "Elena Vargas", sub: "elena_vargas.pdf · Skills 90% · Experience 88%", score: 92, rec: "Strongly Recommend", tone: "green" },
    { who: "rupinder", name: "Rupinder Kaur", sub: "rkaur-resume.png · Skills 84% · Education 92%", score: 86, rec: "Recommend", tone: "blue" },
    { who: "dami", name: "Dami Nwosu", sub: "dami_nwosu_cv.pdf · Missing: Figma, user research", score: 71, rec: "Consider", tone: "orange" },
    { who: "ana", name: "Ana Silva", sub: "ana-silva.jpg · Missing: 4 required skills", score: 34, rec: "Not Recommended", tone: "red" },
  ];
  return (
    <AppFrame compact={compact} active="Bulk Resume Analyser" crumbs={["Bulk Resume Analyser", "Product Designer"]}>
      <Title action={<span className="inline-flex items-center gap-1 rounded-lg bg-ink px-2.5 py-1.5 text-[10px] font-semibold text-white"><Download className="size-3" /> Export CSV</span>}>
        Product Designer · 50 resumes
      </Title>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-canvas-2"><div className="h-full w-full rounded-full bg-success" /></div>
      <p className="mt-1 text-[9px] text-muted">50 of 50 analysed · ranked best to worst</p>
      <div className="mt-3 space-y-2">
        {rows.map((r, i) => (
          <Card key={r.name} className="flex items-center gap-3 p-2.5">
            <span className="w-4 text-center text-[10px] font-bold text-muted-2">{i + 1}</span>
            <Avatar who={r.who} size={30} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 font-semibold">{r.name} <Pill tone={r.tone}>{r.rec}</Pill></p>
              <p className="truncate text-[10px] text-muted">{r.sub}</p>
            </div>
            <ScoreRing value={r.score} size={34} />
          </Card>
        ))}
      </div>
    </AppFrame>
  );
}

function Assessments({ compact = false }: { compact?: boolean }) {
  return (
    <AppFrame compact={compact} active="Assessments" crumbs={["Assessments", "Data Analyst test"]}>
      <Title action={<Pill tone="orange"><Clock className="size-2.5" /> 31:12 left</Pill>}>Data Analyst test</Title>
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-3">
          <p className="text-[10px] font-semibold text-muted">Question 6 of 20 · Multiple choice</p>
          <p className="mt-1.5 text-[13px] font-semibold leading-snug">Which SQL clause filters rows after an aggregation has been applied?</p>
          <div className="mt-3 space-y-1.5">
            {["WHERE", "HAVING", "GROUP BY", "ORDER BY"].map((o) => (
              <div key={o} className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 font-medium ${o === "HAVING" ? "border-brand bg-brand-wash" : "border-line"}`}>
                <span className={`grid size-3.5 place-items-center rounded-full border ${o === "HAVING" ? "border-brand bg-brand" : "border-line-2"}`}>
                  {o === "HAVING" && <Check className="size-2 text-white" strokeWidth={4} />}
                </span>
                {o}
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-2">
          {([["dami", "Dami Nwosu", 88, "Passed"], ["elena", "Elena Vargas", 96, "Passed"], ["ana", "Ana Silva", 52, "Below pass mark"]] as const).map(([w, n, s, r]) => (
            <Card key={n} className="flex items-center gap-2.5 p-2.5">
              <Avatar who={w} size={28} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{n}</p>
                <Pill tone={s >= 70 ? "green" : "red"}>{r}</Pill>
              </div>
              <span className="text-base font-bold">{s}%</span>
            </Card>
          ))}
          <Card className="flex items-center gap-2 p-2.5 text-[10px] text-muted"><Video className="size-3.5 text-brand" /> Webcam & screen recording kept with each attempt</Card>
        </div>
      </div>
    </AppFrame>
  );
}

function TalentPool({ compact = false }: { compact?: boolean }) {
  const people: { who: PersonKey; name: string; role: string; score: number }[] = [
    { who: "lian", name: "Lian Chen", role: "Product Designer · London", score: 94 },
    { who: "maya", name: "Maya Haddad", role: "UI Designer · Dubai", score: 91 },
    { who: "elena", name: "Elena Vargas", role: "Senior Designer · Madrid", score: 88 },
    { who: "rupinder", name: "Rupinder Kaur", role: "UX Researcher · Toronto", score: 84 },
  ];
  return (
    <AppFrame compact={compact} active="Talent Pool" crumbs={["Talent Pool", "Design"]}>
      <Title action={<BrandBtn><Share2 className="size-3" /> Share pool</BrandBtn>}>Talent Pool · Design</Title>
      <p className="text-[10px] text-muted">Shared with 3 client emails · 2 scheduling requests waiting</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {people.map((p) => (
          <Card key={p.name} className="p-2.5">
            <div className="flex items-center gap-2">
              <Avatar who={p.who} size={30} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{p.name}</p>
                <p className="truncate text-[9px] text-muted">{p.role}</p>
              </div>
              <ScoreRing value={p.score} size={30} />
            </div>
            <div className="mt-2 flex gap-1.5">
              <span className="flex flex-1 items-center justify-center gap-1 rounded-md bg-canvas-2 py-1 text-[9px] font-semibold"><Eye className="size-2.5" /> Answers</span>
              <span className="flex flex-1 items-center justify-center gap-1 rounded-md bg-brand-wash py-1 text-[9px] font-semibold text-brand-strong"><CalendarCheck className="size-2.5" /> Request</span>
            </div>
          </Card>
        ))}
      </div>
      <Card className="mt-2 flex items-center gap-2.5 p-2.5">
        <Avatar who="tom" size={26} />
        <p className="flex-1 text-[10px]"><b>Tom (client)</b> requested an interview with Lian · Thu 14:00, Google Meet</p>
        <span className="rounded-md bg-success px-2 py-1 text-[9px] font-semibold text-white">Approve</span>
      </Card>
    </AppFrame>
  );
}

function WhatsApp({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid items-center gap-4 ${compact ? "sm:grid-cols-[1.4fr_1fr]" : "sm:grid-cols-[1.5fr_1fr]"}`}>
      <AppFrame compact={compact} active="WhatsApp" crumbs={["WhatsApp", "Broadcasts"]}>
        <div className="flex gap-3 border-b border-line pb-2 text-[10px] text-muted">
          {["Inbox", "Broadcasts", "Campaigns", "Templates", "Audiences"].map((t) => (
            <span key={t} className={t === "Broadcasts" ? "border-b-2 border-brand pb-1.5 font-semibold text-ink" : ""}>{t}</span>
          ))}
        </div>
        <Title action={<BrandBtn><Send className="size-3" /> Send</BrandBtn>}>Broadcasts</Title>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {([["Sent", 38, "bg-peach"], ["Delivered", 37, "bg-mint"], ["Read", 31, "bg-sky/60"], ["Replied", 16, "bg-lav"]] as const).map(([l, v, c]) => (
            <div key={l} className={`rounded-lg p-2 ${c}`}>
              <p className="text-[9px] text-ink-2">{l}</p>
              <p className="text-base font-bold">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 space-y-1.5">
          {[["Product Designer · interview invite", "Shortlisted · 38"], ["Data Analyst · assessment reminder", "To evaluate · 54"], ["Graduate scheme · open day", "Talent pool · 212"]].map(([t, a]) => (
            <Card key={t} className="flex items-center gap-2 p-2">
              <Megaphone className="size-3.5 text-success" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{t}</p>
                <div className="mt-1 h-1 rounded-full bg-success" />
              </div>
              <span className="text-[9px] text-muted">{a}</span>
              <Pill tone="green">Completed</Pill>
            </Card>
          ))}
        </div>
      </AppFrame>
      <div className="mx-auto w-full max-w-[230px] rounded-[30px] border-[6px] border-ink bg-[#efe7dd] p-2.5 text-[10px] shadow-2xl" aria-hidden="true">
        <div className="flex items-center gap-2 rounded-xl bg-white px-2 py-1.5">
          <span className="grid size-6 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">A</span>
          <div><p className="font-semibold">Acme Studio</p><p className="text-[8px] text-muted">Business account</p></div>
        </div>
        <p className="mx-auto mt-2 w-fit rounded bg-white/80 px-2 text-[8px] text-muted">Today</p>
        <div className="mt-2 max-w-[85%] rounded-xl rounded-tl-none bg-white p-2">
          Hi Lian, thanks for applying to Product Designer at Acme. Your video interview is ready — record it whenever suits you before Friday.
          <p className="mt-1.5 border-t border-line pt-1.5 text-center font-semibold text-[#0b84c6]">Record interview</p>
        </div>
        <div className="ml-auto mt-2 max-w-[80%] rounded-xl rounded-tr-none bg-[#d9fdd3] p-2">Done — just recorded it. Thank you!</div>
        <div className="mt-2 max-w-[85%] rounded-xl rounded-tl-none bg-white p-2">
          <span className="mb-0.5 flex items-center gap-1 text-[8px] font-semibold text-brand"><Sparkles className="size-2.5" /> AI agent</span>
          Thanks Lian — your answers are in. The team will be in touch next week.
        </div>
      </div>
    </div>
  );
}

function ResumeEditor({ compact = false }: { compact?: boolean }) {
  const swatches = ["#fe4d0e", "#2563eb", "#16a34a", "#7c3aed", "#0f161e", "#0891b2", "#db2777", "#ca8a04", "#475569"];
  return (
    <AppFrame compact={compact} active="Bulk Resume Editor" crumbs={["Bulk Resume Editor", "Batch 14"]}>
      <Title action={<BrandBtn><Download className="size-3" /> Download PDF</BrandBtn>}>Lian Chen · Ready to edit</Title>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1.3fr]">
        <div className="space-y-2">
          <Card className="p-2.5">
            <p className="text-[10px] font-semibold">Completeness</p>
            <div className="mt-1.5 h-1.5 rounded-full bg-canvas-2"><div className="h-full w-[92%] rounded-full bg-success" /></div>
            <p className="mt-1 text-[9px] text-muted">92% · add a certification to finish</p>
          </Card>
          <Card className="p-2.5">
            <p className="text-[10px] font-semibold">Template</p>
            <div className="mt-1.5 grid grid-cols-3 gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`h-10 rounded-md border ${i === 1 ? "border-brand ring-2 ring-brand/20" : "border-line"} bg-canvas`} />
              ))}
            </div>
            <p className="mt-2 text-[10px] font-semibold">Accent colour</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {swatches.map((c, i) => (
                <span key={c} className={`size-4 rounded-full ${i === 0 ? "ring-2 ring-offset-1 ring-ink" : ""}`} style={{ background: c }} />
              ))}
            </div>
          </Card>
          <Card className="flex items-center gap-2 p-2.5 text-[10px]"><Sparkles className="size-3.5 text-brand" /> AI suggested 6 skills</Card>
        </div>
        <Card className="relative overflow-hidden p-4">
          <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-md bg-brand text-[9px] font-bold text-white">A</span>
          <div className="flex items-center gap-2.5">
            <Avatar who="lian" size={36} />
            <div>
              <p className="text-sm font-bold">Lian Chen</p>
              <p className="text-[10px] font-semibold text-brand">Product Designer</p>
            </div>
          </div>
          {["Summary", "Experience", "Skills"].map((s, i) => (
            <div key={s} className="mt-3">
              <p className="border-b border-brand/30 pb-0.5 text-[9px] font-bold uppercase tracking-wider text-brand">{s}</p>
              <div className="mt-1.5 space-y-1">
                {Array.from({ length: i === 2 ? 1 : 3 }).map((_, j) => (
                  <div key={j} className="h-1.5 rounded-full bg-canvas-2" style={{ width: `${95 - j * 14}%` }} />
                ))}
                {i === 2 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {["Figma", "Design systems", "User research", "Prototyping"].map((k) => <Pill key={k} tone="orange">{k}</Pill>)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </AppFrame>
  );
}

function HiringFlow({ compact = false }: { compact?: boolean }) {
  const cols: { t: string; n: number; cards: { who: PersonKey; name: string; role: string; m: number; owner: string }[] }[] = [
    { t: "AI Match", n: 3, cards: [{ who: "ana", name: "Ana Silva", role: "Designer II", m: 34, owner: "Unassigned" }] },
    { t: "Screening", n: 2, cards: [{ who: "dami", name: "Dami Nwosu", role: "Product Designer", m: 71, owner: "Sara" }] },
    { t: "Video Interview", n: 2, cards: [{ who: "elena", name: "Elena Vargas", role: "Senior Designer", m: 92, owner: "Tom" }] },
    { t: "Shortlisted", n: 1, cards: [{ who: "lian", name: "Lian Chen", role: "Product Designer", m: 94, owner: "Sara" }] },
  ];
  return (
    <AppFrame compact={compact} active="AI Hiring Flow" crumbs={["AI Hiring Flow", "Pipeline Tracker"]}>
      <Title action={<BrandBtn><Plus className="size-3" /> Add Candidates</BrandBtn>}>Pipeline Tracker</Title>
      <p className="text-[10px] text-muted">Move candidates through your hiring stages.</p>
      <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {cols.map((c) => (
          <div key={c.t} className="rounded-xl bg-canvas-2 p-2">
            <p className="flex items-center justify-between px-1 text-[10px] font-semibold">{c.t}<span className="rounded-full bg-white px-1.5 text-muted">{c.n}</span></p>
            {c.cards.map((k) => (
              <Card key={k.name} className="mt-2 p-2">
                <div className="flex items-center gap-2">
                  <Avatar who={k.who} size={24} />
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{k.name}</p>
                    <p className="truncate text-[9px] text-muted">{k.role}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[9px]">
                  <span className="text-muted">Owner · {k.owner}</span>
                  <span className={`font-bold ${k.m >= 85 ? "text-success" : k.m >= 60 ? "text-[#d97706]" : "text-[#dc2626]"}`}>{k.m}%</span>
                </div>
              </Card>
            ))}
          </div>
        ))}
      </div>
      <Card className="mt-2 flex items-center gap-2 p-2.5 text-[10px]">
        <CircleCheck className="size-3.5 text-success" /> Gate 2 of 6 · Hiring manager review approved by Tom
      </Card>
    </AppFrame>
  );
}

function JobForms({ compact = false }: { compact?: boolean }) {
  return (
    <AppFrame compact={compact} active="Job Forms" crumbs={["Job Forms", "Store Manager application"]}>
      <Title action={<BrandBtn><Share2 className="size-3" /> Publish</BrandBtn>}>Store Manager application</Title>
      <div className="mt-3 grid gap-3 sm:grid-cols-[0.8fr_1.4fr]">
        <Card className="p-2.5">
          <p className="text-[10px] font-semibold">Fields</p>
          <div className="mt-2 grid grid-cols-2 gap-1">
            {["Text", "Email", "Phone", "Date", "Dropdown", "Rating", "Checkbox", "File upload"].map((f) => (
              <span key={f} className="flex items-center gap-1 rounded-md border border-line px-1.5 py-1 text-[9px]"><Grip className="size-2.5 text-muted-2" />{f}</span>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1 rounded-md bg-brand-wash p-1.5 text-[9px] font-semibold text-brand-strong"><Sparkles className="size-3" /> Draft with AI</p>
        </Card>
        <Card className="p-3">
          <p className="text-[9px] font-semibold text-muted">Step 2 of 3 · Experience</p>
          <div className="mt-1 h-1 rounded-full bg-canvas-2"><div className="h-full w-2/3 rounded-full bg-brand" /></div>
          {["Years in retail management *", "Current notice period"].map((l) => (
            <div key={l} className="mt-2.5">
              <p className="text-[10px] font-medium">{l}</p>
              <div className="mt-1 h-6 rounded-md border border-line bg-canvas/50" />
            </div>
          ))}
          <div className="mt-2.5">
            <p className="text-[10px] font-medium">Upload your CV *</p>
            <div className="mt-1 flex items-center justify-center gap-1.5 rounded-md border border-dashed border-line-2 py-2.5 text-[9px] text-muted"><Upload className="size-3" /> PDF, JPG or PNG</div>
          </div>
          <div className="mt-3 flex justify-end"><BrandBtn>Next step</BrandBtn></div>
        </Card>
      </div>
    </AppFrame>
  );
}

export function ModuleMock({ kind, compact = false }: { kind: MockKind; compact?: boolean }) {
  switch (kind) {
    case "interviews":
      return <Interviews compact={compact} />;
    case "assessments":
      return <Assessments compact={compact} />;
    case "talent-pool":
      return <TalentPool compact={compact} />;
    case "whatsapp":
      return <WhatsApp compact={compact} />;
    case "resume-analyzer":
      return <ResumeAnalyzer compact={compact} />;
    case "resume-editor":
      return <ResumeEditor compact={compact} />;
    case "hiring-flow":
      return <HiringFlow compact={compact} />;
    case "job-forms":
      return <JobForms compact={compact} />;
  }
}

/* Small re-exports used by the home page */
export { Interviews as InterviewsMock, ResumeAnalyzer as ResumeAnalyzerMock, HiringFlow as HiringFlowMock };
export { Pill, Card };
