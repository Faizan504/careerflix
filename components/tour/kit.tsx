import {
  Bell, Bot, ChartColumn, ChevronDown, ChevronLeft, ClipboardCheck, ClipboardList, FilePen, House, LogOut, MessageCircle,
  ScanSearch, Search, Settings, Sparkles, Users, Video, Workflow, CircleHelp,
} from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import type { PersonKey } from "@/components/ui/Avatar";

/* Everything here renders at the canvas's native pixel size (the Stage scales it). */

export const nav = [
  { label: "Dashboard", icon: House },
  { label: "All Interviews", icon: Video },
  { label: "Assessments", icon: ClipboardCheck },
  { label: "Job Forms", icon: ClipboardList },
  { label: "Talent Pool", icon: Users, caret: true },
  { label: "WhatsApp", icon: MessageCircle, caret: true },
  { label: "LinkedIn Automation", icon: Bot, caret: true },
  { label: "AI Hiring Flow", icon: Workflow, caret: true },
  { label: "Reports", icon: ChartColumn },
  { label: "Bulk Resume Analyser", icon: ScanSearch },
  { label: "Bulk Resume Editor", icon: FilePen },
] as const;
export type NavItem = (typeof nav)[number]["label"];

export function Face({ who, size = 36, className = "" }: { who: PersonKey; size?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/people/${who}.jpg`} alt="" width={size} height={size} className={`shrink-0 rounded-full object-cover ${className}`} style={{ width: size, height: size }} />;
}

/** CareerFlix client-portal chrome: sidebar + top bar + breadcrumb, at 1440×900. */
export function AppShell({
  active,
  crumbs,
  children,
  sidebar = true,
  onNavigate,
  searchSlot,
  bellCount = 3,
}: {
  active: NavItem;
  crumbs: string[];
  children: React.ReactNode;
  sidebar?: boolean;
  /** When set, sidebar items become real buttons (interactive demo). */
  onNavigate?: (item: NavItem) => void;
  /** Replaces the static "Search pages…" box (interactive demo). */
  searchSlot?: React.ReactNode;
  bellCount?: number;
}) {
  return (
    <div className="flex size-full bg-[#fbfbfa] text-[14px] text-ink">
      {sidebar && (
        <aside className="flex w-[248px] shrink-0 flex-col border-r border-line bg-white px-4 pb-4 pt-5">
          <div className="flex items-center justify-between px-1">
            <span className="flex items-center gap-2">
              <LogoMark className="size-8" />
              <span className="leading-none">
                <span className="block text-[19px] font-bold tracking-[-0.045em]">
                  career<span className="text-brand">Flix</span>
                </span>
                <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.2em] text-muted">Hiring, powered by AI</span>
              </span>
            </span>
            <span className="grid size-6 place-items-center rounded-md border border-line text-muted"><ChevronLeft className="size-3.5" /></span>
          </div>
          <p className="mt-7 px-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted-2">Navigation</p>
          <ul className="mt-2 space-y-1">
            {nav.map(({ label, icon: I, ...rest }) => {
              const cls = `flex w-full items-center gap-3 rounded-xl px-3 py-[9px] text-left text-[14px] font-semibold transition-colors ${
                label === active ? "bg-brand text-white shadow-[0_8px_20px_-10px_rgb(254_77_14/0.9)]" : `text-ink-2 ${onNavigate ? "hover:bg-canvas-2" : ""}`
              }`;
              const inner = (
                <>
                  <I className="size-[18px]" />
                  <span className="flex-1">{label}</span>
                  {"caret" in rest && <ChevronDown className="size-3.5 -rotate-90 opacity-50" />}
                </>
              );
              return (
                <li key={label}>
                  {onNavigate ? (
                    <button type="button" onClick={() => onNavigate(label)} aria-current={label === active ? "page" : undefined} className={cls}>
                      {inner}
                    </button>
                  ) : (
                    <span className={cls}>{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-auto rounded-2xl border border-line bg-canvas p-3.5">
            <p className="flex items-center gap-2 font-bold"><Sparkles className="size-4 text-brand" /> Professional</p>
            <p className="mt-0.5 text-[12px] text-muted">4 seats · renews monthly</p>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-canvas-2 py-2.5 font-semibold text-muted">Logout <LogOut className="size-4" /></p>
        </aside>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-line bg-white px-7">
          {searchSlot ?? (
            <div className="flex w-[340px] items-center gap-2.5 rounded-xl border border-line px-3.5 py-2.5 text-muted-2">
              <Search className="size-4" /> Search pages…
              <span className="ml-auto rounded-md border border-line px-1.5 text-[11px]">⌘K</span>
            </div>
          )}
          <div className="flex items-center gap-5 text-muted">
            <Settings className="size-[18px]" />
            <CircleHelp className="size-[18px]" />
            <span className="relative">
              <Bell className="size-[18px]" />
              {bellCount > 0 && <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-brand text-[9px] font-bold text-white">{bellCount}</span>}
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-ink">Acme Studio <ChevronDown className="size-3.5" /></span>
            <span className="flex items-center gap-2 rounded-xl bg-brand-wash px-3 py-1.5">
              <Face who="sara" size={28} />
              <span className="leading-tight">
                <b className="block text-[12.5px] text-ink">Client</b>
                <span className="text-[11.5px]">sara@acme.studio</span>
              </span>
            </span>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden px-8 py-6">
          <p className="flex items-center gap-2 text-[12.5px] text-muted">
            {["Home", ...crumbs].map((c, i, a) => (
              <span key={c} className="flex items-center gap-2">
                <span className={i === a.length - 1 ? "font-semibold text-ink" : ""}>{c}</span>
                {i < a.length - 1 && <span>›</span>}
              </span>
            ))}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Score ring at native size. `value` may be animated. */
export function Ring({ value, size = 56, stroke = 5, label = true, sub }: { value: number; size?: number; stroke?: number; label?: boolean; sub?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = value >= 85 ? "#16a34a" : value >= 65 ? "#f59e0b" : value > 0 ? "#ef4444" : "#e5e4e1";
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eeede9" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      {label && (
        <span className="relative text-center leading-none">
          <b className="block font-extrabold tabular-nums text-ink" style={{ fontSize: size * 0.3 }}>{value}</b>
          {sub && <span className="block text-muted" style={{ fontSize: size * 0.14 }}>{sub}</span>}
        </span>
      )}
    </span>
  );
}

/** Pointer with the "Sara · Recruiter" name tag and a ripple on click. */
export function Cursor({ x, y, clicking, label = "Sara · Recruiter", visible = true }: { x: number; y: number; clicking?: boolean; label?: string; visible?: boolean }) {
  return (
    <div className="pointer-events-none absolute left-0 top-0 z-50 transition-opacity duration-300" style={{ transform: `translate(${x}px, ${y}px)`, opacity: visible ? 1 : 0 }}>
      {clicking && <span className="absolute -left-4 -top-4 size-8 rounded-full bg-brand/30" style={{ animation: "ping .6s cubic-bezier(0,0,.2,1)" }} />}
      <svg width="26" height="26" viewBox="0 0 24 24" className="drop-shadow-[0_2px_4px_rgb(0_0_0/0.3)]" style={{ transform: clicking ? "scale(.88)" : "none", transition: "transform .15s" }}>
        <path d="M4 2.5 L19.5 12 L12 13.6 L8.6 20.5 Z" fill="#0f161e" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="absolute left-5 top-6 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[12px] font-semibold text-white shadow-lg">{label}</span>
    </div>
  );
}

export function Toast({ children, show, className = "" }: { children: React.ReactNode; show: boolean; className?: string }) {
  if (!show) return null;
  return (
    <div className={`anim-toast-in absolute z-40 flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white shadow-2xl ${className}`}>
      <span className="grid size-5 place-items-center rounded-full bg-success text-[11px]">✓</span>
      {children}
    </div>
  );
}

export function Chip({ children, tone = "blue", className = "" }: { children: React.ReactNode; tone?: "blue" | "green" | "orange" | "gray" | "red" | "purple"; className?: string }) {
  const t = {
    blue: "bg-[#e6f4fb] text-[#0b6b8a]",
    green: "bg-[#e3f6ec] text-[#0f7a4a]",
    orange: "bg-brand-wash text-brand-strong",
    gray: "bg-canvas-2 text-muted",
    red: "bg-[#fde8e8] text-[#b42318]",
    purple: "bg-[#efe7fb] text-[#6d28d9]",
  }[tone];
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${t} ${className}`}>{children}</span>;
}

/** Applies a camera transform (zoom/pan) to the whole canvas. x/y are the focal point in canvas px. */
export function Camera({ x, y, z, w, h, children }: { x: number; y: number; z: number; w: number; h: number; children: React.ReactNode }) {
  const tx = w / 2 - x * z;
  const ty = h / 2 - y * z;
  // keep the frame filled: never pan past the canvas edges
  const cx = Math.min(0, Math.max(w - w * z, tx));
  const cy = Math.min(0, Math.max(h - h * z, ty));
  return (
    <div className="absolute inset-0 origin-top-left will-change-transform" style={{ transform: `translate(${cx}px, ${cy}px) scale(${z})` }}>
      {children}
    </div>
  );
}
