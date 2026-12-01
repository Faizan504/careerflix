"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Database, Download, Eye, EyeOff, KeyRound, Palette, Pause, Play, Send, Trash2, Upload, UserPlus, Users, Webhook } from "lucide-react";
import { Words } from "@/components/motion/Words";
import { Pill } from "./Bits";

const colours = [
  { name: "Ember", hex: "#fe4d0e", soft: "#fff3ee" },
  { name: "Harbour", hex: "#2563eb", soft: "#eef3ff" },
  { name: "Fern", hex: "#15803d", soft: "#ecf8f0" },
  { name: "Plum", hex: "#7c3aed", soft: "#f4effe" },
  { name: "Ink", hex: "#0f161e", soft: "#f1f2f3" },
];

function Switch({ on, onChange, label, color }: { on: boolean; onChange: (v: boolean) => void; label: string; color: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className="relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300"
      style={{ background: on ? color : "#d5d4d0" }}
    >
      <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-[left] duration-300 ease-(--ease-cut) ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}

/* ---------------------------------------------------------------- Branding */
function Branding() {
  const [c, setC] = useState(colours[0]);
  const [intro, setIntro] = useState(true);
  const [emails, setEmails] = useState(true);
  const [logo, setLogo] = useState<{ url: string; name: string } | null>(null);
  const [playing, setPlaying] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => () => (logo ? URL.revokeObjectURL(logo.url) : undefined), [logo]);

  const toggleVideo = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const Mark = ({ size }: { size: string }) =>
    logo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={logo.url} alt="" className={`${size} rounded-xl bg-white object-contain ring-1 ring-line`} />
    ) : (
      <span className={`grid ${size} place-items-center rounded-xl font-extrabold text-white transition-colors duration-500`} style={{ background: "var(--accent)" }}>
        A
      </span>
    );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]" style={{ "--accent": c.hex, "--accent-soft": c.soft } as React.CSSProperties}>
      <div className="space-y-6">
        <div>
          <div className="text-[14px] font-bold">Logo</div>
          <div className="mt-2.5 flex items-center gap-3">
            <Mark size="size-11 text-[18px]" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-semibold">{logo?.name ?? "acme-logo.svg"}</div>
              <div className="text-[12.5px] text-muted">Shown on every candidate screen</div>
            </div>
            <input
              ref={file}
              type="file"
              accept="image/png,image/jpeg,image/svg+xml,image/webp"
              className="sr-only"
              aria-label="Upload a logo"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f && f.size < 2_000_000) setLogo({ url: URL.createObjectURL(f), name: f.name });
              }}
            />
            <button type="button" onClick={() => file.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[13px] font-semibold text-ink-2 hover:border-ink/40">
              <Upload className="size-3.5" /> Replace
            </button>
            {logo && (
              <button type="button" onClick={() => setLogo(null)} aria-label="Remove uploaded logo" className="grid size-8 place-items-center rounded-lg text-muted hover:bg-canvas-2">
                <Trash2 className="size-3.5" />
              </button>
            )}
          </div>
        </div>
        <fieldset>
          <legend className="text-[14px] font-bold">Brand colour</legend>
          <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Brand colour">
            {colours.map((x) => (
              <button
                key={x.name}
                type="button"
                role="radio"
                aria-checked={x.name === c.name}
                aria-label={x.name}
                onClick={() => setC(x)}
                className={`grid size-10 place-items-center rounded-full text-white ring-offset-2 transition-transform duration-300 hover:scale-110 ${x.name === c.name ? "ring-2 ring-ink" : ""}`}
                style={{ background: x.hex }}
              >
                {x.name === c.name && <Check className="size-4" strokeWidth={3} />}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="divide-y divide-line border-y border-line">
          <div className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] font-medium">
            Intro and farewell videos <Switch on={intro} onChange={setIntro} label="Intro and farewell videos" color={c.hex} />
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] font-medium">
            Branded email templates <Switch on={emails} onChange={setEmails} label="Branded email templates" color={c.hex} />
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] font-medium">
            Branded CVs <span className="text-[13px] font-semibold text-muted">On every export</span>
          </div>
        </div>
      </div>
      <div>
        <div className="pb-3 text-[13px] font-semibold text-muted">What candidates see — pick a colour to try it</div>
        <div className="overflow-hidden rounded-2xl bg-canvas">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <span className="flex items-center gap-2.5">
              <Mark size="size-7 text-[12px] !rounded-lg" />
              <span className="text-[16px] font-extrabold tracking-[-0.02em]">Acme Studio</span>
            </span>
            <span className="text-[12.5px] text-muted">Product Designer</span>
          </div>
          <div className="p-5">
            <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-cut) ${intro ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <div className="relative mb-5 aspect-[16/8] overflow-hidden rounded-xl transition-colors duration-500" style={{ background: "var(--accent-soft)" }}>
                  <video ref={vid} src="/media/sara-welcome.mp4" poster="/media/sara-welcome.jpg" muted loop playsInline preload="metadata" onEnded={() => setPlaying(false)} className="absolute inset-0 size-full object-cover opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <button
                    type="button"
                    onClick={toggleVideo}
                    aria-label={playing ? "Pause the welcome video" : "Play the welcome video"}
                    className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white transition-[background-color,transform] duration-500 hover:scale-110"
                    style={{ background: "var(--accent)" }}
                  >
                    {playing ? <Pause className="size-5 fill-current" /> : <Play className="ml-0.5 size-5 fill-current" />}
                  </button>
                  <span className="absolute bottom-2.5 left-3 text-[12.5px] font-semibold text-white">A welcome from Sara · 0:45</span>
                </div>
              </div>
            </div>
            <p className="text-[12.5px] font-bold transition-colors duration-500" style={{ color: "var(--accent)" }}>Welcome, Lian</p>
            <p className="mt-1 text-[19px] font-extrabold leading-tight tracking-[-0.02em]">4 questions · about 8 minutes</p>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-2">Record whenever suits you. You’ll have 30 seconds to think before each answer.</p>
            <span className="mt-5 flex w-full items-center justify-center rounded-full py-3 text-[14px] font-bold text-white transition-colors duration-500" style={{ background: "var(--accent)" }}>
              Start interview
            </span>
            <p className="mt-3 text-center text-[12px] text-muted">{emails ? "Your invite email used the Acme template" : "Your invite email used the default CareerFlix template"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- Team & permissions */
type Role = "Owner" | "Admin" | "Recruiter" | "Hiring manager" | "Viewer";
const modulesList = ["Interviews", "Assessments", "Job Forms", "Talent Pool", "WhatsApp", "Reports"];
const actions = ["Create", "Read", "Update", "Delete"] as const;
const presets: Record<Role, boolean[][]> = {
  Owner: modulesList.map(() => [true, true, true, true]),
  Admin: modulesList.map(() => [true, true, true, true]),
  Recruiter: modulesList.map((m) => (m === "Reports" ? [false, true, false, false] : [true, true, true, false])),
  "Hiring manager": modulesList.map((m) => (m === "Interviews" || m === "Talent Pool" ? [false, true, true, false] : [false, true, false, false])),
  Viewer: modulesList.map(() => [false, true, false, false]),
};
type Member = { name: string; email: string; role: Role; img?: string; status: "Active" | "Invite sent" };

function Team() {
  const [members, setMembers] = useState<Member[]>([
    { name: "Sara Ahmed", email: "sara@acme.studio", role: "Owner", img: "sara", status: "Active" },
    { name: "Tom Becker", email: "tom@acme.studio", role: "Hiring manager", img: "tom", status: "Active" },
    { name: "Sam Patel", email: "sam@acme.studio", role: "Viewer", img: "sam", status: "Active" },
  ]);
  const [selected, setSelected] = useState(1);
  const [matrix, setMatrix] = useState(presets["Hiring manager"]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Recruiter");
  const [error, setError] = useState("");
  const seats = 5; // Professional: owner + 4

  const pick = (i: number) => {
    setSelected(i);
    setMatrix(presets[members[i].role]);
  };
  const changeRole = (i: number, r: Role) => {
    setMembers((m) => m.map((x, k) => (k === i ? { ...x, role: r } : x)));
    if (i === selected) setMatrix(presets[r]);
  };
  const invite = (e: React.FormEvent) => {
    e.preventDefault();
    const v = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return setError("Enter a valid work email");
    if (members.some((m) => m.email === v)) return setError("That person is already on the team");
    if (members.length >= seats) return setError("All 5 seats are used — upgrade to add more");
    setMembers((m) => [...m, { name: v.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (s) => s.toUpperCase()), email: v, role, status: "Invite sent" }]);
    setEmail("");
    setError("");
  };
  const sel = members[selected];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <div className="flex items-center justify-between">
          <div className="text-[14px] font-bold">Team members</div>
          <span className="text-[12.5px] font-semibold text-muted">{members.length} of {seats} seats used</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-canvas-2">
          <div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${(members.length / seats) * 100}%` }} />
        </div>
        <ul className="mt-4 divide-y divide-line rounded-2xl ring-1 ring-line">
          {members.map((m, i) => (
            <li key={m.email} className={`anim-row-in flex items-center gap-3 px-3.5 py-3 ${i === selected ? "bg-brand-wash/60" : ""}`}>
              <button type="button" onClick={() => pick(i)} className="flex min-w-0 flex-1 items-center gap-3 text-left" aria-label={`Show permissions for ${m.name}`}>
                {m.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/people/${m.img}.jpg`} alt="" className="size-9 rounded-full object-cover" />
                ) : (
                  <span className="grid size-9 place-items-center rounded-full bg-canvas-2 text-[13px] font-bold">{m.name[0]}</span>
                )}
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold">{m.name}</span>
                  <span className="block truncate text-[12px] text-muted">
                    {m.email} {m.status === "Invite sent" && <b className="text-brand">· Invite sent</b>}
                  </span>
                </span>
              </button>
              {m.role === "Owner" ? (
                <span className="rounded-lg bg-ink px-2.5 py-1.5 text-[12px] font-semibold text-white">Owner</span>
              ) : (
                <select
                  aria-label={`Role for ${m.name}`}
                  value={m.role}
                  onChange={(e) => changeRole(i, e.target.value as Role)}
                  className="rounded-lg border border-line bg-white px-2 py-1.5 text-[12.5px] font-semibold"
                >
                  {(["Admin", "Recruiter", "Hiring manager", "Viewer"] as Role[]).map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              )}
            </li>
          ))}
        </ul>
        <form onSubmit={invite} className="mt-4 flex flex-wrap gap-2" noValidate>
          <label className="sr-only" htmlFor="team-email">Invite by email</label>
          <input
            id="team-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="h-10 min-w-0 flex-1 rounded-xl border border-line px-3 text-[14px] focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
          />
          <select aria-label="Role for the invite" value={role} onChange={(e) => setRole(e.target.value as Role)} className="h-10 rounded-xl border border-line bg-white px-2 text-[13px] font-semibold">
            {(["Admin", "Recruiter", "Hiring manager", "Viewer"] as Role[]).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <button type="submit" className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-ink px-4 text-[13.5px] font-semibold text-white hover:bg-black">
            <UserPlus className="size-4" /> Invite
          </button>
          {error && <p role="alert" className="w-full text-[13px] text-[#dc2626]">{error}</p>}
        </form>
      </div>
      <div>
        <div className="text-[14px] font-bold">
          Permissions · <span className="text-brand">{sel.name}</span> <span className="font-medium text-muted">({sel.role})</span>
        </div>
        <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-line">
          <table className="w-full text-[13px]">
            <thead className="bg-canvas text-muted">
              <tr>
                <th scope="col" className="px-3.5 py-2.5 text-left font-semibold">Module</th>
                {actions.map((a) => (
                  <th key={a} scope="col" className="px-2 py-2.5 font-semibold">{a}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modulesList.map((m, r) => (
                <tr key={m} className="border-t border-line">
                  <th scope="row" className="px-3.5 py-2.5 text-left font-semibold">{m}</th>
                  {actions.map((a, k) => (
                    <td key={a} className="px-2 py-2.5 text-center">
                      <input
                        type="checkbox"
                        aria-label={`${a} ${m}`}
                        checked={matrix[r][k]}
                        disabled={sel.role === "Owner"}
                        onChange={() => setMatrix((mx) => mx.map((row, ri) => (ri === r ? row.map((v, ki) => (ki === k ? !v : v)) : row)))}
                        className="size-4 accent-[#fe4d0e]"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12.5px] leading-relaxed text-muted">Team management, API keys and billing always stay with the account owner. Restrict people to specific interviews, assessments or forms.</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------- Data & integrations */
type Delivery = { id: string; event: string; status: number; ms: number; at: string; sig: string; body: string };

async function hmac(secret: string, msg: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(msg));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

function randomKey() {
  const a = new Uint8Array(18);
  crypto.getRandomValues(a);
  return "cfx_live_" + Array.from(a, (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 32);
}

function download(name: string, mime: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const sampleCandidates = [
  ["Lian Chen", "lian.chen@mail.com", "Product Designer", "94", "Shortlisted"],
  ["Elena Vargas", "elena.vargas@mail.com", "Senior Designer", "92", "To Evaluate"],
  ["Théo Moreau", "theo.moreau@mail.com", "Product Designer", "88", "To Evaluate"],
  ["Dami Nwosu", "dami.nwosu@mail.com", "Product Designer", "71", "To Evaluate"],
  ["Ana Silva", "ana.silva@mail.com", "Designer II", "34", "Discarded"],
];

function Data() {
  const [url, setUrl] = useState("https://hooks.acme.studio/careerflix");
  const [event, setEvent] = useState("interview.completed");
  const [log, setLog] = useState<Delivery[]>([]);
  const [busy, setBusy] = useState(false);
  const [urlErr, setUrlErr] = useState("");
  const [key, setKey] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const secret = useMemo(() => "whsec_demo_acme_7f3a", []);

  const sendTest = async () => {
    try {
      const u = new URL(url);
      if (u.protocol !== "https:") throw new Error();
    } catch {
      return setUrlErr("Webhooks are only sent to https:// endpoints");
    }
    setUrlErr("");
    setBusy(true);
    const ts = Math.floor(Date.now() / 1000);
    const body = JSON.stringify(
      event === "interview.completed"
        ? { event, sent_at: new Date().toISOString(), interview: "Product Designer interview", candidate: { name: "Lian Chen", email: "lian.chen@mail.com" }, score: 94 }
        : { event, sent_at: new Date().toISOString(), assessment: "Data Analyst test", candidate: { name: "Elena Vargas", email: "elena.vargas@mail.com" }, score: 96, passed: true },
    );
    const sig = await hmac(secret, `${ts}.${body}`);
    const ms = 80 + Math.round(Math.random() * 160);
    await new Promise((r) => setTimeout(r, ms));
    setLog((l) => [{ id: crypto.randomUUID().slice(0, 8), event, status: 200, ms, at: new Date().toLocaleTimeString(), sig: `t=${ts},v1=${sig}`, body }, ...l].slice(0, 4));
    setBusy(false);
  };

  const csv = () =>
    download(
      "careerflix-candidates.csv",
      "text/csv",
      ["Name,Email,Position,AI score,Status", ...sampleCandidates.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(","))].join("\n"),
    );
  const json = () =>
    download(
      "careerflix-candidates.json",
      "application/json",
      JSON.stringify(sampleCandidates.map(([name, email, position, score, status]) => ({ name, email, position, score: Number(score), status })), null, 2),
    );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div>
        <div className="flex items-center gap-2 text-[14px] font-bold"><Webhook className="size-4 text-brand" /> Webhooks</div>
        <div className="mt-3 flex flex-wrap gap-2">
          <label className="sr-only" htmlFor="wh-url">Endpoint URL</label>
          <input id="wh-url" value={url} onChange={(e) => setUrl(e.target.value)} className="h-10 w-full min-w-0 basis-full rounded-xl border border-line px-3 font-mono text-[12.5px] focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10" />
          <label className="sr-only" htmlFor="wh-event">Event</label>
          <select id="wh-event" value={event} onChange={(e) => setEvent(e.target.value)} className="h-10 flex-1 rounded-xl border border-line bg-white px-2 text-[13px] font-semibold">
            <option value="interview.completed">interview.completed</option>
            <option value="assessment.completed">assessment.completed</option>
          </select>
          <button type="button" onClick={sendTest} disabled={busy} className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-ink px-4 text-[13.5px] font-semibold text-white hover:bg-black disabled:opacity-60">
            <Send className="size-4" /> {busy ? "Sending…" : "Send test event"}
          </button>
        </div>
        {urlErr && <p role="alert" className="mt-2 text-[13px] text-[#dc2626]">{urlErr}</p>}
        <p className="mt-2 text-[12px] text-muted">Each delivery is signed with HMAC-SHA256 over <code className="rounded bg-canvas-2 px-1">timestamp.body</code> so you can verify it came from CareerFlix.</p>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {log.length === 0 && <li className="rounded-xl border border-dashed border-line-2 p-4 text-center text-[13px] text-muted">No deliveries yet — send a test event.</li>}
          {log.map((d) => (
            <li key={d.id} className="anim-row-in rounded-xl ring-1 ring-line">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center gap-3 px-3.5 py-2.5 text-[13px] [&::-webkit-details-marker]:hidden">
                  <span className="rounded-md bg-[#e3f6ec] px-1.5 py-0.5 font-mono text-[12px] font-bold text-[#0f7a4a]">{d.status}</span>
                  <b className="font-mono text-[12.5px]">{d.event}</b>
                  <span className="ml-auto text-muted">{d.ms} ms · {d.at}</span>
                </summary>
                <div className="border-t border-line bg-canvas px-3.5 py-3 font-mono text-[11.5px] leading-relaxed text-ink-2">
                  <p className="break-all"><b>X-CareerFlix-Signature:</b> {d.sig}</p>
                  <pre className="mt-2 whitespace-pre-wrap break-all">{JSON.stringify(JSON.parse(d.body), null, 2)}</pre>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-[14px] font-bold"><KeyRound className="size-4 text-brand" /> API key</div>
          {key ? (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-canvas p-2.5 ring-1 ring-line">
              <code className="min-w-0 flex-1 truncate text-[12.5px]">{key}</code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(key);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[12.5px] font-semibold ring-1 ring-line"
              >
                {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />} {copied ? "Copied" : "Copy"}
              </button>
              <button type="button" onClick={() => setKey(null)} aria-label="Hide key" className="grid size-8 place-items-center rounded-lg text-muted hover:bg-white">
                <EyeOff className="size-4" />
              </button>
            </div>
          ) : (
            <form
              className="mt-3 flex flex-wrap items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (/^\d{6}$/.test(code)) {
                  setKey(randomKey());
                  setCode("");
                }
              }}
            >
              <code className="rounded-xl bg-canvas px-3 py-2.5 text-[12.5px] ring-1 ring-line">cfx_live_••••••••••••7f3a</code>
              <label className="sr-only" htmlFor="otp">One-time code</label>
              <input id="otp" inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="6-digit code" className="h-10 w-36 rounded-xl border border-line px-3 text-[13px] tracking-wider focus:border-brand focus:outline-none" />
              <button type="submit" disabled={code.length !== 6} className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-ink px-3.5 text-[13px] font-semibold text-white disabled:opacity-40">
                <Eye className="size-4" /> Reveal
              </button>
              <p className="w-full text-[12px] text-muted">We email the account owner a one-time code before showing a key. (Demo: any 6 digits.)</p>
            </form>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2 text-[14px] font-bold"><Database className="size-4 text-brand" /> Export your data</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={csv} className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3.5 py-2 text-[13px] font-semibold hover:border-ink/40">
              <Download className="size-4" /> Candidates (CSV)
            </button>
            <button type="button" onClick={json} className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3.5 py-2 text-[13px] font-semibold hover:border-ink/40">
              <Download className="size-4" /> Candidates (JSON)
            </button>
          </div>
          <p className="mt-2 text-[12px] text-muted">Spreadsheet formulas are neutralised on export.</p>
        </div>
      </div>
    </div>
  );
}

const tabs = [
  { id: "brand", label: "Branding", icon: Palette, Panel: Branding },
  { id: "team", label: "Team & permissions", icon: Users, Panel: Team },
  { id: "data", label: "Data & integrations", icon: Database, Panel: Data },
];

export function Studio() {
  const [active, setActive] = useState(0);
  const T = tabs[active];
  return (
    <section aria-labelledby="studio-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Pill>Make it yours</Pill>
          <h2 id="studio-title" className="mt-5 text-display-l text-ink">
            <Words parts={[{ text: "Set it up the way" }, { text: "your company works", accent: true, br: true }]} />
          </h2>
          <p data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className="text-lede mx-auto mt-5 max-w-2xl text-ink-2">
            Every candidate-facing screen carries your branding, every event can be exported or pushed to your own systems, and you decide who on your team sees
            what.
          </p>
        </div>
        <div data-reveal="develop" className="mt-14 overflow-hidden rounded-[28px] bg-white ring-1 ring-line lg:mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]">
            <div
              role="tablist"
              aria-label="Settings"
              className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line bg-canvas p-3 lg:flex-col lg:border-b-0 lg:border-r"
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowRight") setActive((a) => (a + 1) % tabs.length);
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") setActive((a) => (a + tabs.length - 1) % tabs.length);
              }}
            >
              <div className="hidden px-3 pb-3 pt-1 text-[13px] font-semibold text-muted lg:block">Settings</div>
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  id={`studio-tab-${t.id}`}
                  aria-selected={i === active}
                  aria-controls={`studio-panel-${t.id}`}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-[14.5px] font-semibold transition-colors duration-300 ${
                    i === active ? "bg-white text-ink shadow-[0_6px_20px_-12px_rgb(15_22_30/0.35)] ring-1 ring-line" : "text-ink-2 hover:bg-white/70"
                  }`}
                >
                  <t.icon className={`size-[18px] ${i === active ? "text-brand" : "text-muted"}`} />
                  {t.label}
                </button>
              ))}
            </div>
            <div id={`studio-panel-${T.id}`} role="tabpanel" aria-labelledby={`studio-tab-${T.id}`} className="min-w-0 p-5 sm:p-8 lg:p-10">
              <div key={T.id} style={{ animation: "row-in .5s var(--ease-cut) both" }}>
                <T.Panel />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
