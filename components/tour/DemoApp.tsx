"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, ArrowUpRight, BadgeCheck, Ban, Check, ChevronRight, Download, FileSpreadsheet, FileText, Mail, MessageCircle, Pencil,
  Plus, Search, Share2, Sparkles, Star, UserPlus, Users, Video, X, Activity, Briefcase, Clock, Lock, Unlock,
} from "lucide-react";
import type { PersonKey } from "@/components/ui/Avatar";
import { AppShell, Chip, Face, Ring, type NavItem } from "./kit";

/* ------------------------------------------------------------------ data */
/* Everything here is dummy data that lives in the visitor's browser only. */

type Stage = "invited" | "evaluate" | "shortlisted" | "hired" | "discarded" | "pool";
type Candidate = {
  id: string;
  interviewId: string;
  first: string;
  last: string;
  email: string;
  phone: string;
  role: string;
  who?: PersonKey;
  stage: Stage;
  score: number; // 0 until answers are in
  status: "sending" | "sent";
  invitedAt: number;
  answeredAt?: number;
  rating: number;
  tags: string[];
  notes: string;
  source: "Individual invite" | "Excel upload" | "CV upload";
};
type Interview = { id: string; title: string; open: boolean };
type Event = { id: string; at: number; text: string };

const TABS: { k: Stage; label: string; icon: typeof Mail }[] = [
  { k: "invited", label: "Invites", icon: Mail },
  { k: "evaluate", label: "To Evaluate", icon: Pencil },
  { k: "shortlisted", label: "Shortlisted", icon: Star },
  { k: "hired", label: "Hired", icon: Check },
  { k: "discarded", label: "Discarded", icon: X },
  { k: "pool", label: "Talent Pool", icon: Users },
];

const QUESTIONS = ["Introduce yourself", "Tell us about a product decision you’d make differently", "Walk us through a recent project", "Why this role, and why now?"];
const ANALYSIS = [
  ["Concise intro that ties past roles to this one.", ["Relevance", "Clarity"]],
  ["Names the decision, the cost and what they’d change. Cites a real user test and the metric it moved.", ["Trade-offs", "User testing", "Ownership"]],
  ["Walks through problem, constraints and outcome with numbers.", ["Structure", "Impact"]],
  ["Specific reasons tied to the company’s product and stage.", ["Motivation", "Research"]],
] as const;
const TAGS = ["Good communication", "Strong technical skills", "Relevant experience"];

const SAMPLE_NAMES = [
  "Amara Obi", "Ben Carter", "Chloé Martin", "Diego Ruiz", "Esra Yılmaz", "Farah Khan", "Gemma Ross", "Hugo Silva", "Isla Murray", "Jakob Holm",
  "Kavya Rao", "Luca Ferri", "Mia Novak", "Nadia Haddad", "Omar Haidari", "Pooja Iyer", "Quinn Walsh", "Rosa Diaz", "Sami Laine", "Tara Singh",
  "Uma Patel", "Victor Hugo", "Wen Zhou", "Xena Park", "Yusuf Aziz", "Zoe Adams", "Aditi Shah", "Bruno Costa", "Cara Doyle", "Dev Malhotra",
  "Elif Demir", "Felix Wagner", "Gia Romano", "Hana Sato", "Ivan Petrov", "Jade Wong", "Karim Saleh", "Lina Ahmed", "Marco Bianchi", "Nora Lind",
  "Oscar Lund", "Paula Gomez",
];

let seq = 0;
const uid = (p: string) => `${p}-${Date.now().toString(36)}-${(seq++).toString(36)}`;
const scoreFor = (s: string) => 48 + ([...s].reduce((a, c) => a + c.charCodeAt(0), 0) % 50);
const emailFor = (first: string, last: string) =>
  `${first}.${last}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z.]/g, "") + "@mail.com";

function seed(): { interviews: Interview[]; candidates: Candidate[]; events: Event[] } {
  const now = Date.now();
  const interviews: Interview[] = [
    { id: "pd", title: "Product Designer interview", open: true },
    { id: "be", title: "Backend Engineer interview", open: true },
    { id: "cs", title: "Customer Success Lead interview", open: true },
    { id: "da", title: "Data Analyst interview", open: false },
  ];
  const mk = (interviewId: string, name: string, stage: Stage, score: number, who?: PersonKey, role = "Product Designer", ago = 0): Candidate => {
    const [first, ...rest] = name.split(" ");
    const last = rest.join(" ");
    return {
      id: uid("c"), interviewId, first, last, email: emailFor(first, last), phone: "+44 7700 900 " + String(100 + (scoreFor(name) * 7) % 900),
      role, who, stage, score, status: "sent", invitedAt: now - ago - 86_400_000, answeredAt: score ? now - ago : undefined,
      rating: 0, tags: [], notes: "", source: "Individual invite",
    };
  };
  const candidates = [
    mk("pd", "Lian Chen", "evaluate", 94, "lian", "Product Designer", 3_600_000),
    mk("pd", "Elena Vargas", "evaluate", 92, "elena", "Senior Designer", 7_200_000),
    mk("pd", "Théo Moreau", "evaluate", 88, "theo", "Product Designer", 9_000_000),
    mk("pd", "Dami Nwosu", "evaluate", 71, "dami", "Product Designer", 12_000_000),
    mk("pd", "Ana Silva", "evaluate", 34, "ana", "Designer II", 15_000_000),
    mk("pd", "Maya Haddad", "shortlisted", 91, "maya", "UI Designer", 20_000_000),
    mk("pd", "Rupinder Kaur", "invited", 0, "rupinder"),
    mk("pd", "Jo Okafor", "invited", 0, "jo"),
    mk("be", "Priya Nair", "evaluate", 89, undefined, "Backend Engineer", 5_000_000),
    mk("be", "Jonas Berg", "evaluate", 76, undefined, "Backend Engineer", 8_000_000),
    mk("be", "Omar Farouk", "invited", 0, undefined, "Backend Engineer"),
    mk("cs", "Grace Lee", "hired", 90, undefined, "Customer Success Lead", 40_000_000),
    mk("cs", "Leo Rossi", "pool", 82, undefined, "Customer Success Lead", 50_000_000),
  ];
  const events: Event[] = [
    { id: uid("e"), at: now - 3_600_000, text: "Lian Chen recorded 4 answers · scored 94" },
    { id: uid("e"), at: now - 7_200_000, text: "Elena Vargas recorded 4 answers · scored 92" },
    { id: uid("e"), at: now - 20_000_000, text: "Maya Haddad was shortlisted for Product Designer" },
  ];
  return { interviews, candidates, events };
}

/* ------------------------------------------------------------------ helpers */

const ago = (t: number) => {
  const s = Math.max(1, Math.round((Date.now() - t) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.round(s / 60)}m ago`;
  if (s < 86400) return `${Math.round(s / 3600)}h ago`;
  return `${Math.round(s / 86400)}d ago`;
};

function Person({ c, size = 40, className = "" }: { c: Candidate; size?: number; className?: string }) {
  if (c.who) return <Face who={c.who} size={size} className={className} />;
  const hue = scoreFor(c.first + c.last) * 7;
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-bold text-white ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36, background: `hsl(${hue} 55% 52%)` }}
    >
      {c.first[0]}
      {c.last[0] ?? ""}
    </span>
  );
}

function downloadCsv(name: string, rows: Candidate[]) {
  const safe = (v: string | number) => {
    let s = String(v);
    if (/^[=+\-@]/.test(s)) s = "'" + s; // neutralise spreadsheet formulas
    return `"${s.replace(/"/g, '""')}"`;
  };
  const head = ["First name", "Last name", "Email", "WhatsApp", "Position", "Stage", "AI score", "Rating", "Source"];
  const body = rows.map((c) => [c.first, c.last, c.email, c.phone, c.role, c.stage, c.score || "", c.rating || "", c.source].map(safe).join(","));
  const blob = new Blob([[head.join(","), ...body].join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function parseCsv(text: string) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const rows = lines.map((l) => l.split(/[,;\t]/).map((c) => c.replace(/^"|"$/g, "").trim()));
  const hasHeader = rows[0]?.some((c) => /name|email/i.test(c));
  return (hasHeader ? rows.slice(1) : rows)
    .map((r) => {
      const email = r.find((c) => /@/.test(c)) ?? "";
      const names = r.filter((c) => c && !/@/.test(c) && !/^\+?[\d\s()-]{6,}$/.test(c));
      const [first = "", last = ""] = names.length >= 2 ? names : (names[0] ?? "").split(" ");
      return { first, last, email };
    })
    .filter((r) => r.first)
    .slice(0, 1000);
}

/* ------------------------------------------------------------------ app */

type View = { kind: "dashboard" } | { kind: "interviews" } | { kind: "interview"; id: string } | { kind: "candidate"; id: string } | { kind: "module"; item: NavItem };

const MODULE_LINKS: Partial<Record<NavItem, { href: string; text: string }>> = {
  Assessments: { href: "/skills-assessment-software/", text: "Timed, auto-graded skills tests with webcam and screen recording." },
  "Job Forms": { href: "/job-application-form-software/", text: "Drag-and-drop branded application forms with 15 hiring statuses." },
  "Talent Pool": { href: "/talent-pool-software/", text: "Share shortlists with clients and approve interview requests." },
  WhatsApp: { href: "/whatsapp-recruitment/", text: "Shared inbox, approved templates, broadcasts and an AI agent." },
  "LinkedIn Automation": { href: "/platform/", text: "Outreach campaigns with AI-assisted replies, enabled per account." },
  "AI Hiring Flow": { href: "/ai-recruitment-software/", text: "Requirements, approval gates, pipeline, offers and joining." },
  Reports: { href: "/platform/", text: "Interview and assessment reports, exports and webhooks." },
  "Bulk Resume Analyser": { href: "/ai-resume-screening-software/", text: "Score and rank up to 50 CVs per batch against your job description." },
  "Bulk Resume Editor": { href: "/recruitment-resume-editor/", text: "Turn messy CVs into clean, branded resumes." },
};

export function DemoApp() {
  const [data, setData] = useState(seed);
  const [view, setView] = useState<View>({ kind: "interview", id: "pd" });
  const [tab, setTab] = useState<Stage>("invited");
  const [toast, setToast] = useState<string | null>(null);
  const [, force] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  const log = (text: string) => ({ id: uid("e"), at: Date.now(), text });

  const update = (id: string, patch: Partial<Candidate>) =>
    setData((d) => ({ ...d, candidates: d.candidates.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));

  const move = (c: Candidate, stage: Stage) => {
    const label = TABS.find((t) => t.k === stage)!.label;
    setData((d) => ({
      ...d,
      candidates: d.candidates.map((x) => (x.id === c.id ? { ...x, stage } : x)),
      events: [log(`${c.first} ${c.last} moved to ${label}`), ...d.events].slice(0, 30),
    }));
    say(stage === "shortlisted" ? `Moved to Shortlisted · WhatsApp update sent to ${c.first}` : `${c.first} moved to ${label}`);
  };

  /* Live simulation: invites finish sending, and invited candidates record their answers over time. */
  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now();
      setData((d) => {
        let events = d.events;
        let changed = false;
        let answered = false;
        const candidates = d.candidates.map((c) => {
          if (c.status === "sending" && now - c.invitedAt > 1400) {
            changed = true;
            return { ...c, status: "sent" as const };
          }
          if (!answered && c.stage === "invited" && c.status === "sent" && now - c.invitedAt > 9000 && Math.random() < 0.35) {
            answered = changed = true;
            const score = scoreFor(c.first + c.last + c.email);
            events = [log(`${c.first} ${c.last} recorded 4 answers · scored ${score}`), ...events].slice(0, 30);
            return { ...c, stage: "evaluate" as const, score, answeredAt: now };
          }
          return c;
        });
        return changed ? { ...d, candidates, events } : d;
      });
      force((n) => n + 1); // refresh "x ago" labels
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const byInterview = useMemo(() => {
    const m: Record<string, Record<Stage, number>> = {};
    for (const i of data.interviews) m[i.id] = { invited: 0, evaluate: 0, shortlisted: 0, hired: 0, discarded: 0, pool: 0 };
    for (const c of data.candidates) m[c.interviewId][c.stage]++;
    return m;
  }, [data]);

  /* invites counter shows everyone ever invited (as the product does) */
  const invitedTotal = (id: string) => data.candidates.filter((c) => c.interviewId === id).length;

  const nav = (item: NavItem) => {
    if (item === "Dashboard") setView({ kind: "dashboard" });
    else if (item === "All Interviews") setView({ kind: "interviews" });
    else setView({ kind: "module", item });
  };

  const active: NavItem = view.kind === "dashboard" ? "Dashboard" : view.kind === "module" ? view.item : "All Interviews";
  const interview = view.kind === "interview" ? data.interviews.find((i) => i.id === view.id) : undefined;
  const cand = view.kind === "candidate" ? data.candidates.find((c) => c.id === view.id) : undefined;
  const crumbs =
    view.kind === "dashboard" ? ["Dashboard"]
    : view.kind === "interviews" ? ["Interviews"]
    : view.kind === "interview" ? ["Interviews", interview?.title ?? ""]
    : view.kind === "candidate" ? ["Interviews", data.interviews.find((i) => i.id === cand?.interviewId)?.title ?? "", `${cand?.first} ${cand?.last}`]
    : [view.item];

  return (
    <div className="relative size-full">
      <AppShell
        active={active}
        crumbs={crumbs}
        onNavigate={nav}
        bellCount={data.candidates.filter((c) => c.stage === "evaluate").length}
        searchSlot={<SearchBox data={data} onPick={(v) => setView(v)} />}
      >
        <div key={JSON.stringify(view)} className="anim-row-in no-scrollbar mt-1 h-[778px] overflow-y-auto pb-6 pr-1">
          {view.kind === "dashboard" && <Dashboard data={data} counts={byInterview} open={(id) => setView({ kind: "interview", id })} openC={(id) => setView({ kind: "candidate", id })} />}
          {view.kind === "interviews" && (
            <Interviews
              data={data}
              counts={byInterview}
              invitedTotal={invitedTotal}
              open={(id) => {
                setTab("invited");
                setView({ kind: "interview", id });
              }}
              create={(title) => {
                const id = uid("i");
                setData((d) => ({ ...d, interviews: [{ id, title, open: true }, ...d.interviews], events: [log(`Interview “${title}” created`), ...d.events] }));
                say(`“${title}” created`);
              }}
              toggle={(id) => setData((d) => ({ ...d, interviews: d.interviews.map((i) => (i.id === id ? { ...i, open: !i.open } : i)) }))}
            />
          )}
          {view.kind === "interview" && interview && (
            <InterviewView
              interview={interview}
              candidates={data.candidates.filter((c) => c.interviewId === interview.id)}
              counts={byInterview[interview.id]}
              invitedTotal={invitedTotal(interview.id)}
              tab={tab}
              setTab={setTab}
              openCandidate={(id) => setView({ kind: "candidate", id })}
              move={move}
              say={say}
              add={(list) => {
                const now = Date.now();
                const fresh: Candidate[] = list.map((p, i) => ({
                  id: uid("c"), interviewId: interview.id, first: p.first, last: p.last, email: p.email || emailFor(p.first, p.last), phone: p.phone ?? "",
                  role: p.role ?? interview.title.replace(/ interview$/, ""), stage: "invited", score: 0, status: "sending", invitedAt: now + i * 40,
                  rating: 0, tags: [], notes: "", source: p.source,
                }));
                setData((d) => ({
                  ...d,
                  candidates: [...fresh, ...d.candidates],
                  events: [log(fresh.length === 1 ? `Invitation sent to ${fresh[0].first} ${fresh[0].last}` : `${fresh.length} invitations sent`), ...d.events],
                }));
              }}
            />
          )}
          {view.kind === "candidate" && cand && (
            <CandidateView
              c={cand}
              back={() => {
                setTab(cand.stage);
                setView({ kind: "interview", id: cand.interviewId });
              }}
              move={move}
              update={(p) => update(cand.id, p)}
              say={say}
            />
          )}
          {view.kind === "module" && <ModuleView item={view.item} />}
        </div>
      </AppShell>
      {toast && (
        <div role="status" className="anim-toast-in absolute left-1/2 top-[84px] z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white shadow-2xl">
          <span className="grid size-5 place-items-center rounded-full bg-success text-[11px]">✓</span>
          {toast}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ search */

function SearchBox({ data, onPick }: { data: ReturnType<typeof seed>; onPick: (v: View) => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const term = q.trim().toLowerCase();
  const results = term
    ? [
        ...data.interviews.filter((i) => i.title.toLowerCase().includes(term)).map((i) => ({ key: i.id, label: i.title, sub: "Interview", v: { kind: "interview", id: i.id } as View })),
        ...data.candidates
          .filter((c) => `${c.first} ${c.last} ${c.email}`.toLowerCase().includes(term))
          .map((c) => ({ key: c.id, label: `${c.first} ${c.last}`, sub: `${c.role} · ${TABS.find((t) => t.k === c.stage)!.label}`, v: { kind: "candidate", id: c.id } as View })),
      ].slice(0, 7)
    : [];
  return (
    <div className="relative w-[340px]">
      <label className="flex items-center gap-2.5 rounded-xl border border-line px-3.5 py-2.5 text-muted-2 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10">
        <Search className="size-4" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Search candidates or interviews…"
          aria-label="Search candidates or interviews"
          className="w-full bg-transparent text-[14px] text-ink outline-none placeholder:text-muted-2"
        />
      </label>
      {open && term && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-line bg-white py-1 shadow-xl">
          {results.length === 0 && <li className="px-4 py-3 text-[13px] text-muted">No matches for “{q}”</li>}
          {results.map((r) => (
            <li key={r.key}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onPick(r.v);
                  setQ("");
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-brand-wash"
              >
                <b className="text-[13.5px] text-ink">{r.label}</b>
                <span className="text-[12px] text-muted">{r.sub}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ dashboard */

function Dashboard({ data, counts, open, openC }: { data: ReturnType<typeof seed>; counts: Record<string, Record<Stage, number>>; open: (id: string) => void; openC: (id: string) => void }) {
  const sum = (k: Stage) => Object.values(counts).reduce((a, c) => a + c[k], 0);
  const stats = [
    { label: "Open interviews", value: data.interviews.filter((i) => i.open).length, icon: Briefcase },
    { label: "Invites sent", value: data.candidates.length, icon: Mail },
    { label: "To evaluate", value: sum("evaluate"), icon: Pencil },
    { label: "Shortlisted", value: sum("shortlisted"), icon: Star },
    { label: "Hired", value: sum("hired"), icon: Check },
  ];
  const top = [...data.candidates].filter((c) => c.score > 0 && c.stage !== "discarded").sort((a, b) => b.score - a.score).slice(0, 5);
  return (
    <>
      <h3 className="mt-3 text-[26px] font-extrabold tracking-[-0.03em]">Good afternoon, Sara</h3>
      <p className="text-[13.5px] text-muted">Here’s what’s happening across your hiring right now.</p>
      <div className="mt-5 grid grid-cols-5 gap-3">
        {stats.map(({ label, value, icon: I }) => (
          <div key={label} className="rounded-2xl border border-line bg-white p-4">
            <p className="flex items-center justify-between text-[12.5px] text-muted">{label} <I className="size-4 text-brand" /></p>
            <p className="mt-2 text-[30px] font-extrabold tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-[1.2fr_1fr] gap-4">
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="flex items-center gap-2 text-[15px] font-bold"><Sparkles className="size-4 text-brand" /> Top candidates</p>
          <ul className="mt-3 divide-y divide-line">
            {top.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => openC(c.id)} className="flex w-full items-center gap-3 py-2.5 text-left hover:bg-canvas/70">
                  <Person c={c} size={36} />
                  <span className="flex-1">
                    <b className="block text-[14px]">{c.first} {c.last}</b>
                    <span className="text-[12px] text-muted">{c.role}</span>
                  </span>
                  <Chip tone={c.stage === "shortlisted" ? "purple" : c.stage === "hired" ? "green" : "blue"}>{TABS.find((t) => t.k === c.stage)!.label}</Chip>
                  <Ring value={c.score} size={42} />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="flex items-center gap-2 text-[15px] font-bold">
            <Activity className="size-4 text-brand" /> Live activity
            <span className="ml-auto flex items-center gap-1.5 text-[11.5px] font-semibold text-success"><span className="size-2 animate-pulse rounded-full bg-success" /> Live</span>
          </p>
          <ul className="mt-3 space-y-2.5">
            {data.events.slice(0, 8).map((e) => (
              <li key={e.id} className="anim-row-in flex items-start gap-2.5 text-[13px]">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                <span className="flex-1 text-ink-2">{e.text}</span>
                <span className="shrink-0 text-[11.5px] text-muted-2">{ago(e.at)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-line bg-white p-5">
        <p className="text-[15px] font-bold">Interviews</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {data.interviews.map((i) => (
            <button key={i.id} type="button" onClick={() => open(i.id)} className="flex items-center justify-between rounded-xl border border-line px-4 py-3 text-left hover:border-brand/50">
              <b className="text-[14px]">{i.title}</b>
              <span className="text-[12.5px] text-muted">{counts[i.id].evaluate} to evaluate · {counts[i.id].shortlisted} shortlisted</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ interviews list */

function Interviews({
  data, counts, invitedTotal, open, create, toggle,
}: {
  data: ReturnType<typeof seed>;
  counts: Record<string, Record<Stage, number>>;
  invitedTotal: (id: string) => number;
  open: (id: string) => void;
  create: (title: string) => void;
  toggle: (id: string) => void;
}) {
  const [filter, setFilter] = useState<"open" | "closed">("open");
  const [q, setQ] = useState("");
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const list = data.interviews.filter((i) => (filter === "open" ? i.open : !i.open) && i.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <h3 className="text-[26px] font-extrabold tracking-[-0.03em]">All Interviews</h3>
          <p className="text-[13.5px] text-muted">Every position you’re hiring for, and where each candidate stands.</p>
        </div>
        <button type="button" onClick={() => setCreating((v) => !v)} className="flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-deep">
          <Plus className="size-4" /> Create interview
        </button>
      </div>
      {creating && (
        <form
          className="anim-row-in mt-4 flex gap-2 rounded-2xl border border-brand/40 bg-brand-wash/50 p-4"
          onSubmit={(e) => {
            e.preventDefault();
            const t = title.trim();
            if (t.length < 3) return;
            create(/interview$/i.test(t) ? t : `${t} interview`);
            setTitle("");
            setCreating(false);
            setFilter("open");
          }}
        >
          <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Role, e.g. Store Manager" aria-label="Interview title" className="h-11 flex-1 rounded-xl border border-line bg-white px-3.5 text-[14px] outline-none focus:border-brand" />
          <button type="submit" disabled={title.trim().length < 3} className="rounded-xl bg-ink px-5 text-[14px] font-semibold text-white disabled:opacity-40">Create</button>
        </form>
      )}
      <div className="mt-4 flex items-center justify-between">
        <label className="flex w-[300px] items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5">
          <Search className="size-4 text-muted-2" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by interview title" aria-label="Search by interview title" className="w-full bg-transparent text-[14px] outline-none" />
        </label>
        <div className="flex gap-1.5">
          {(["open", "closed"] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={`rounded-xl px-4 py-2 text-[13.5px] font-semibold capitalize ${filter === f ? "bg-ink text-white" : "border border-line bg-white text-ink-2"}`}>
              {f} <span className="ml-1 opacity-70">{data.interviews.filter((i) => (f === "open" ? i.open : !i.open)).length}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-4 space-y-3">
        {list.length === 0 && <li className="rounded-2xl border border-dashed border-line-2 p-8 text-center text-muted">No {filter} interviews{q && ` matching “${q}”`}.</li>}
        {list.map((i) => {
          const n = counts[i.id];
          return (
            <li key={i.id} className="anim-row-in rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between">
                <button type="button" onClick={() => open(i.id)} className="text-left text-[17px] font-bold hover:text-brand">{i.title}</button>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => toggle(i.id)} className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[12.5px] font-semibold text-ink-2 hover:border-ink/30">
                    {i.open ? <><Lock className="size-3.5" /> Close</> : <><Unlock className="size-3.5" /> Reopen</>}
                  </button>
                  <button type="button" onClick={() => open(i.id)} className="flex items-center gap-1 rounded-lg bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white">Open <ChevronRight className="size-3.5" /></button>
                </div>
              </div>
              <p className="mt-1 flex items-center gap-3 text-[12.5px]">
                {i.open ? <Chip tone="green">● Open</Chip> : <Chip tone="gray">Closed</Chip>}
                <span className="flex items-center gap-1 text-muted"><Video className="size-3.5" /> Online Interview</span>
              </p>
              <div className="mt-3 flex gap-6 text-[13px] text-muted">
                <span><b className="text-ink">{invitedTotal(i.id)}</b> Invited</span>
                <span><b className="text-ink">{n.evaluate}</b> To evaluate</span>
                <span><b className="text-ink">{n.shortlisted}</b> Shortlisted</span>
                <span><b className="text-ink">{n.hired}</b> Hired</span>
                <span><b className="text-ink">{n.discarded}</b> Discarded</span>
                <span><b className="text-ink">{n.pool}</b> Talent pool</span>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/* ------------------------------------------------------------------ interview detail */

type NewPerson = { first: string; last: string; email?: string; phone?: string; role?: string; source: Candidate["source"] };

function InterviewView({
  interview, candidates, counts, invitedTotal, tab, setTab, openCandidate, move, add, say,
}: {
  interview: Interview;
  candidates: Candidate[];
  counts: Record<Stage, number>;
  invitedTotal: number;
  tab: Stage;
  setTab: (s: Stage) => void;
  openCandidate: (id: string) => void;
  move: (c: Candidate, s: Stage) => void;
  add: (p: NewPerson[]) => void;
  say: (m: string) => void;
}) {
  const rows = candidates.filter((c) => c.stage === tab).sort((a, b) => (tab === "invited" ? b.invitedAt - a.invitedAt : b.score - a.score));
  return (
    <>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <h3 className="text-[26px] font-extrabold tracking-[-0.03em]">{interview.title}</h3>
          <p className="mt-1 flex items-center gap-3 text-[13px]">
            {interview.open ? (
              <span className="flex items-center gap-1.5 font-semibold text-success"><span className="size-2 rounded-full bg-success" /> Open</span>
            ) : (
              <span className="font-semibold text-muted">Closed</span>
            )}
            <span className="flex items-center gap-1.5 text-muted"><Video className="size-4" /> Online Interview</span>
          </p>
        </div>
        <button type="button" onClick={() => say("Interview editor opens in your CareerFlix account")} className="flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink-2 hover:border-ink/30">
          <Pencil className="size-3.5" /> Edit interview
        </button>
      </div>
      <div role="tablist" aria-label="Candidate stages" className="mt-5 flex gap-1.5 rounded-2xl bg-canvas-2 p-1.5">
        {TABS.map(({ k, label, icon: I }) => {
          const on = k === tab;
          const n = k === "invited" ? invitedTotal : counts[k];
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(k)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-[14px] font-semibold transition-colors duration-300 ${on ? "bg-ink text-white shadow" : "text-muted hover:text-ink"}`}
            >
              <I className="size-4" /> {label}
              <span className={`min-w-6 rounded-md px-1.5 text-center text-[12px] tabular-nums ${on ? "bg-white/20" : "bg-white text-ink-2"}`}>{n}</span>
            </button>
          );
        })}
      </div>

      {tab === "invited" && <InviteForm interview={interview} add={add} say={say} />}

      <div className="mt-5 flex items-center justify-between rounded-xl bg-brand-wash px-4 py-3">
        <b className="text-[14px] text-brand-strong">
          {rows.length} candidate{rows.length === 1 ? "" : "s"} in this view
        </b>
        <button
          type="button"
          disabled={rows.length === 0}
          onClick={() => {
            downloadCsv(`${interview.title.toLowerCase().replace(/\W+/g, "-")}-${tab}.csv`, rows);
            say(`Exported ${rows.length} candidate${rows.length === 1 ? "" : "s"} to CSV`);
          }}
          className="flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white disabled:opacity-40"
        >
          <Download className="size-3.5" /> Export all
        </button>
      </div>

      <ul className="mt-3 space-y-2.5">
        {rows.length === 0 && (
          <li className="rounded-2xl border border-dashed border-line-2 p-8 text-center text-[14px] text-muted">
            {tab === "evaluate" ? "Recorded interviews land here as candidates finish — invite someone and watch." : "No candidates here yet."}
          </li>
        )}
        {rows.map((c) => (
          <li key={c.id} className="anim-row-in">
            {tab === "invited" ? <InvitedRow c={c} /> : <ScoredRow c={c} tab={tab} open={() => openCandidate(c.id)} move={(s) => move(c, s)} />}
          </li>
        ))}
      </ul>
    </>
  );
}

function InviteForm({ interview, add, say }: { interview: Interview; add: (p: NewPerson[]) => void; say: (m: string) => void }) {
  const empty = { first: "", last: "", email: "", role: interview.title.replace(/ interview$/, ""), phone: "" };
  const [f, setF] = useState(empty);
  const [err, setErr] = useState<Record<string, string>>({});
  const [bulk, setBulk] = useState<{ name: string; total: number; done: number } | null>(null);
  const csvRef = useRef<HTMLInputElement>(null);
  const cvRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.first.trim().length < 1) er.first = "Required";
    if (f.last.trim().length < 1) er.last = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = "Enter a valid email";
    if (f.role.trim().length < 2) er.role = "Required";
    if (!/^\+?[\d\s()-]{7,}$/.test(f.phone.trim())) er.phone = "Enter a valid number";
    setErr(er);
    if (Object.keys(er).length) return;
    add([{ first: f.first.trim(), last: f.last.trim(), email: f.email.trim().toLowerCase(), phone: f.phone.trim(), role: f.role.trim(), source: "Individual invite" }]);
    say(`Invitation sent to ${f.first.trim()} by email and WhatsApp`);
    setF(empty);
  };

  const runBulk = (name: string, people: NewPerson[]) => {
    if (people.length === 0) {
      say("No candidates found in that file");
      return;
    }
    setBulk({ name, total: people.length, done: 0 });
    let done = 0;
    const step = Math.max(1, Math.ceil(people.length / 14));
    const t = setInterval(() => {
      done = Math.min(people.length, done + step);
      setBulk({ name, total: people.length, done });
      if (done >= people.length) {
        clearInterval(t);
        add(people);
        say(`${people.length} invitations sent · reminders scheduled`);
        setTimeout(() => setBulk(null), 1200);
      }
    }, 90);
  };

  const sample = () => runBulk("candidates.xlsx", SAMPLE_NAMES.map((n) => ({ first: n.split(" ")[0], last: n.split(" ").slice(1).join(" "), source: "Excel upload" as const })));

  const field = (k: keyof typeof f, label: string, type = "text") => (
    <label className="block text-[12.5px] font-semibold text-ink-2">
      {label}*
      <input
        type={type}
        value={f[k]}
        onChange={(e) => setF({ ...f, [k]: e.target.value })}
        aria-invalid={!!err[k] || undefined}
        className={`mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-[14px] font-medium text-ink outline-none transition-colors focus:border-brand focus:ring-4 focus:ring-brand/10 ${err[k] ? "border-[#dc2626]" : "border-line"}`}
      />
      {err[k] && <span className="mt-1 block text-[11.5px] font-medium text-[#dc2626]">{err[k]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="mt-5 rounded-2xl border border-line bg-white p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-wash text-brand"><UserPlus className="size-5" /></span>
          <div>
            <p className="text-[16px] font-bold">Invite a candidate</p>
            <p className="text-[13px] text-muted">Send one invitation, or upload a spreadsheet to invite a whole list at once.</p>
          </div>
        </div>
        <div className="flex gap-2 text-[13px] font-semibold">
          <input
            ref={cvRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.png,.jpg"
            className="hidden"
            onChange={(e) => {
              const files = [...(e.target.files ?? [])].slice(0, 50);
              e.target.value = "";
              runBulk(
                `${files.length} CV${files.length === 1 ? "" : "s"}`,
                files.map((file) => {
                  const base = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\b(cv|resume)\b/gi, "").trim() || "New candidate";
                  const [first, ...rest] = base.split(/\s+/).map((w) => w[0].toUpperCase() + w.slice(1));
                  return { first, last: rest.join(" ") || "Candidate", source: "CV upload" as const };
                }),
              );
            }}
          />
          <button type="button" onClick={() => cvRef.current?.click()} className="flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-white hover:bg-brand-deep">
            <FileText className="size-4" /> Bulk invite by CV
          </button>
          <input
            ref={csvRef}
            type="file"
            accept=".csv,.txt,.xlsx,.xls"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              if (/\.(csv|txt)$/i.test(file.name)) runBulk(file.name, parseCsv(await file.text()).map((r) => ({ ...r, source: "Excel upload" as const })));
              else sample(); // .xlsx parsing happens in the real product; the demo uses sample rows
            }}
          />
          <button type="button" onClick={() => csvRef.current?.click()} className="flex items-center gap-1.5 rounded-xl border border-line px-3.5 py-2 hover:border-ink/30">
            <FileSpreadsheet className="size-4" /> Bulk upload by Excel
          </button>
          <button type="button" onClick={sample} className="rounded-xl px-2 py-2 text-brand underline-offset-2 hover:underline">Try sample file</button>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-6 items-start gap-3">
        {field("first", "First name")}
        {field("last", "Last name")}
        {field("email", "Email address", "email")}
        {field("role", "Position")}
        {field("phone", "WhatsApp number", "tel")}
        <button type="submit" className="mt-[22px] h-11 rounded-xl bg-brand text-[14px] font-bold text-white hover:bg-brand-deep">Send invitation</button>
      </div>
      {bulk && (
        <div className="anim-row-in mt-4 flex items-center gap-3 rounded-xl bg-canvas-2 px-4 py-3 text-[13px]">
          <FileSpreadsheet className="size-5 text-success" />
          <b>{bulk.name}</b>
          <span className="text-muted">{bulk.total} rows · invites by email and WhatsApp</span>
          <span className="ml-auto h-2 w-64 overflow-hidden rounded-full bg-white"><span className="block h-full rounded-full bg-success transition-[width]" style={{ width: `${(bulk.done / bulk.total) * 100}%` }} /></span>
          <b className="w-12 text-right tabular-nums">{bulk.done}</b>
        </div>
      )}
    </form>
  );
}

function InvitedRow({ c }: { c: Candidate }) {
  const sending = c.status === "sending";
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-2.5">
      <Person c={c} size={32} />
      <span className="flex-1">
        <b className="block text-[14px]">{c.first} {c.last}</b>
        <span className="text-[12px] text-muted">{c.email} · {c.source} · {ago(c.invitedAt)}</span>
      </span>
      <Chip tone={sending ? "gray" : "blue"}>{sending ? "Sending…" : "Invited"}</Chip>
      <span className={`flex items-center gap-1.5 text-[12.5px] ${sending ? "text-muted-2" : "text-muted"}`}><Mail className="size-3.5" /> {sending ? "Queued" : "Email sent"}</span>
      <span className={`flex items-center gap-1.5 text-[12.5px] font-semibold ${sending ? "text-muted-2" : "text-success"}`}><MessageCircle className="size-3.5" /> {sending ? "Queued" : "WhatsApp sent"}</span>
      <span className="flex items-center gap-1 text-[12px] text-muted-2"><Clock className="size-3.5" /> Awaiting answers</span>
    </div>
  );
}

function ScoredRow({ c, tab, open, move }: { c: Candidate; tab: Stage; open: () => void; move: (s: Stage) => void }) {
  const btn = "grid size-9 place-items-center rounded-lg transition-transform hover:scale-110";
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-l-[3px] border-line border-l-sky bg-white px-5 py-3.5 transition-shadow hover:shadow-md">
      <button type="button" onClick={open} className="flex min-w-0 flex-1 items-center gap-4 text-left">
        <Person c={c} size={46} className="rounded-xl" />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[15px] font-bold">
            {c.first} {c.last}
            <Chip tone={tab === "shortlisted" ? "purple" : tab === "hired" ? "green" : tab === "discarded" ? "red" : tab === "pool" ? "orange" : "blue"}>{TABS.find((t) => t.k === tab)!.label}</Chip>
            <Chip tone="gray">{c.source}</Chip>
            {c.rating > 0 && <span className="flex items-center gap-0.5 text-[12px] text-[#d97706]"><Star className="size-3 fill-current" /> {c.rating}</span>}
          </span>
          <span className="mt-0.5 block text-[12.5px] text-muted">{c.email} · {c.role} · answered {c.answeredAt ? ago(c.answeredAt) : "—"}</span>
        </span>
        <Ring value={c.score} size={54} sub="/100" />
      </button>
      <span className="flex gap-1.5">
        {tab !== "pool" && <button type="button" title="Add to talent pool" aria-label={`Add ${c.first} to talent pool`} onClick={() => move("pool")} className={`${btn} bg-[#efe7fb] text-[#6d28d9]`}><Users className="size-4" /></button>}
        {tab !== "shortlisted" && tab !== "hired" && <button type="button" title="Shortlist" aria-label={`Shortlist ${c.first}`} onClick={() => move("shortlisted")} className={`${btn} bg-[#e3f6ec] text-success`}><Check className="size-4" /></button>}
        {tab === "shortlisted" && <button type="button" title="Mark hired" aria-label={`Mark ${c.first} hired`} onClick={() => move("hired")} className={`${btn} bg-success text-white`}><BadgeCheck className="size-4" /></button>}
        {tab !== "discarded" && <button type="button" title="Discard" aria-label={`Discard ${c.first}`} onClick={() => move("discarded")} className={`${btn} bg-[#fde8e8] text-[#dc2626]`}><X className="size-4" /></button>}
        {tab === "discarded" && <button type="button" title="Restore" aria-label={`Restore ${c.first}`} onClick={() => move("evaluate")} className={`${btn} bg-canvas-2 text-ink`}><ArrowLeft className="size-4" /></button>}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ candidate */

function CandidateView({ c, back, move, update, say }: { c: Candidate; back: () => void; move: (c: Candidate, s: Stage) => void; update: (p: Partial<Candidate>) => void; say: (m: string) => void }) {
  const [q, setQ] = useState(1);
  const [notes, setNotes] = useState(c.notes);
  const answered = c.score > 0;
  const qScore = (i: number) => Math.max(20, Math.min(99, c.score + [-3, -2, 2, 1][i]));
  const next: Partial<Record<Stage, Stage>> = { invited: "evaluate", evaluate: "shortlisted", shortlisted: "hired", pool: "shortlisted", discarded: "evaluate" };
  const summary = c.score >= 85
    ? "Clear, structured answers with directly relevant experience. Strong ownership of trade-offs and a habit of testing with real users. Recommended for the next round."
    : c.score >= 65
      ? "Solid answers with some relevant experience. Examples are less specific on outcomes; probe for measurable impact in the next round."
      : "Answers are short and general, with few concrete examples. Key skills for the role were not demonstrated.";
  const stageLabel = TABS.find((t) => t.k === c.stage)!.label;
  return (
    <>
      <div className="mt-3 flex items-start gap-4">
        <Person c={c} size={64} className="rounded-2xl" />
        <div className="flex-1">
          <p className="flex items-center gap-2.5 text-[24px] font-extrabold tracking-[-0.02em]">
            {c.first} {c.last} <Chip tone="green"><BadgeCheck className="size-3.5" /> Verified</Chip>
          </p>
          <p className="mt-1 flex items-center gap-2">
            <Chip tone={c.stage === "shortlisted" ? "purple" : c.stage === "hired" ? "green" : c.stage === "discarded" ? "red" : "blue"}>{stageLabel}</Chip>
            {answered && <Chip tone="orange">Score {c.score}%</Chip>}
          </p>
          <p className="mt-1.5 text-[13px] text-muted">{c.role} · {c.email}{c.phone && ` · ${c.phone}`}</p>
        </div>
        <div className="flex items-center gap-2 text-[13.5px] font-semibold">
          <button type="button" onClick={back} className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 hover:border-ink/30"><ArrowLeft className="size-4" /> Back</button>
          <button
            type="button"
            onClick={() => {
              const url = `${location.origin}/share/${c.id}`;
              navigator.clipboard?.writeText(url).catch(() => {});
              say("Secure share link copied · expires in 30 days");
            }}
            className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 hover:border-ink/30"
          >
            <Share2 className="size-4" /> Share
          </button>
          {c.stage !== "discarded" && (
            <button type="button" onClick={() => move(c, "discarded")} className="flex items-center gap-1.5 rounded-xl border border-[#fca5a5] bg-white px-3 py-2 text-[#dc2626] hover:bg-[#fde8e8]"><Ban className="size-4" /> Reject</button>
          )}
          {c.stage !== "shortlisted" && c.stage !== "hired" && (
            <button type="button" onClick={() => move(c, "shortlisted")} className="flex items-center gap-1.5 rounded-xl border border-brand/40 bg-brand-wash px-3 py-2 text-brand-strong hover:bg-brand hover:text-white"><Star className="size-4" /> Shortlist</button>
          )}
          {next[c.stage] && (
            <button type="button" onClick={() => move(c, next[c.stage]!)} className="flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-white hover:bg-brand-deep">Move to Next <ChevronRight className="size-4" /></button>
          )}
        </div>
      </div>

      {!answered ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line-2 p-12 text-center">
          <Clock className="mx-auto size-8 text-muted-2" />
          <p className="mt-3 text-[16px] font-bold">Waiting for {c.first} to record answers</p>
          <p className="mt-1 text-[13.5px] text-muted">Invited {ago(c.invitedAt)} by email and WhatsApp. A reminder goes out automatically after 24 hours.</p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-[290px_1fr_290px] gap-4">
          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="flex items-center gap-2 text-[14px] font-bold"><Sparkles className="size-4 text-brand" /> AI Evaluation</p>
              <p className="text-[12px] text-muted">Overall interview score</p>
              <div className="mt-4 flex flex-col items-center">
                <Ring value={c.score} size={124} stroke={10} sub="/100" />
                <Chip tone={c.score >= 85 ? "green" : c.score >= 65 ? "orange" : "red"} className="mt-3">{c.score >= 85 ? "Shortlist" : c.score >= 65 ? "Consider" : "Not recommended"}</Chip>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[14px] font-bold">AI Summary</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{summary}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl bg-ink">
              <video key={q} src="/media/lian-answer.mp4" poster="/media/lian-answer.jpg" muted loop playsInline autoPlay controls className="aspect-video w-full object-cover" />
              <p className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/60 to-transparent p-4 text-[14px] font-semibold text-white">
                Q{q + 1} of 4 — {QUESTIONS[q]}
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-2.5 text-[13px]">
              <button type="button" disabled={q === 0} onClick={() => setQ(q - 1)} className="font-semibold text-muted disabled:opacity-30">← Previous</button>
              <b>Answer {q + 1} of 4</b>
              <button type="button" disabled={q === 3} onClick={() => setQ(q + 1)} className="rounded-lg bg-brand px-3 py-1 font-semibold text-white disabled:opacity-30">Next →</button>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[14px] font-bold">AI analysis · this answer</p>
              <div className="mt-3 flex gap-4">
                <Ring value={qScore(q)} size={64} sub="/100" />
                <div>
                  <p className="text-[13.5px] leading-relaxed text-ink-2">{ANALYSIS[q][0]}</p>
                  <p className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-bold tracking-wider text-muted-2">
                    COVERED {ANALYSIS[q][1].map((tag) => <Chip key={tag} tone="green">{tag}</Chip>)}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[14px] font-bold">Questions</p>
              <ol className="mt-3 space-y-1.5">
                {QUESTIONS.map((text, i) => (
                  <li key={text}>
                    <button type="button" onClick={() => setQ(i)} className={`flex w-full gap-3 rounded-xl p-2.5 text-left ${i === q ? "border border-brand/40 bg-brand-wash" : "hover:bg-canvas"}`}>
                      <span className={`grid size-6 shrink-0 place-items-center rounded-lg text-[12px] font-bold ${i === q ? "bg-brand text-white" : "bg-canvas-2"}`}>{i + 1}</span>
                      <span className="text-[12.5px] font-semibold leading-snug">{text}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[14px] font-bold">Notes & Feedback</p>
              <p className="text-[11.5px] text-muted">Only you and your team see this.</p>
              <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Your rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={c.rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => update({ rating: n })}>
                    <Star className={`size-5 transition-colors ${n <= c.rating ? "fill-[#f59e0b] text-[#f59e0b]" : "text-line-2 hover:text-[#f59e0b]"}`} />
                  </button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {TAGS.map((t) => {
                  const on = c.tags.includes(t);
                  return (
                    <button key={t} type="button" aria-pressed={on} onClick={() => update({ tags: on ? c.tags.filter((x) => x !== t) : [...c.tags, t] })} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${on ? "bg-brand text-white" : "bg-canvas-2 text-ink-2"}`}>
                      {on ? "✓" : "+"} {t}
                    </button>
                  );
                })}
              </div>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Add a private note…" aria-label="Private note" className="mt-2 w-full resize-none rounded-lg border border-line p-2 text-[12.5px] outline-none focus:border-brand" />
              <button
                type="button"
                onClick={() => {
                  update({ notes });
                  say("Feedback saved");
                }}
                className="mt-1 w-full rounded-lg bg-ink py-1.5 text-[12.5px] font-semibold text-white"
              >
                Save feedback
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ other modules */

function ModuleView({ item }: { item: NavItem }) {
  const m = MODULE_LINKS[item];
  return (
    <div className="mt-6 grid place-items-center rounded-3xl border border-line bg-white p-14 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-brand-wash text-brand"><Sparkles className="size-7" /></span>
      <h3 className="mt-5 text-[26px] font-extrabold tracking-[-0.03em]">{item}</h3>
      <p className="mt-2 max-w-md text-[15px] text-muted">{m?.text}</p>
      <p className="mt-1 text-[13px] text-muted-2">This demo covers interviews end to end. {item} is part of the full product.</p>
      {m && (
        <a href={m.href} className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-brand px-5 py-3 text-[14px] font-semibold text-white hover:bg-brand-deep">
          Explore {item} <ArrowUpRight className="size-4" />
        </a>
      )}
    </div>
  );
}
