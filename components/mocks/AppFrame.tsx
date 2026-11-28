import {
  Bell, Bot, ChartColumn, ClipboardCheck, ClipboardList, FilePen, House, LogOut, MessageCircle, ScanSearch, Search,
  Settings, Users, Video, Workflow,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";


const nav = [
  { label: "Dashboard", icon: House },
  { label: "All Interviews", icon: Video },
  { label: "Assessments", icon: ClipboardCheck },
  { label: "Job Forms", icon: ClipboardList },
  { label: "Talent Pool", icon: Users },
  { label: "WhatsApp", icon: MessageCircle },
  { label: "LinkedIn Automation", icon: Bot },
  { label: "AI Hiring Flow", icon: Workflow },
  { label: "Reports", icon: ChartColumn },
  { label: "Bulk Resume Analyser", icon: ScanSearch },
  { label: "Bulk Resume Editor", icon: FilePen },
] as const;

export type NavLabel = (typeof nav)[number]["label"];

/** The CareerFlix client-portal chrome used in every product screenshot of the design. */
export function AppFrame({ active, crumbs, children, className = "", compact = false }: { active: NavLabel; crumbs: string[]; children: React.ReactNode; className?: string; compact?: boolean }) {
  return (
    <div className={`rounded-[28px] border border-line bg-white/60 p-2 shadow-[0_40px_80px_-40px_rgb(15_22_30/0.35)] backdrop-blur sm:p-3 ${className}`}>
      <div className="flex overflow-hidden rounded-[20px] border border-line bg-white text-[11px] text-ink sm:text-xs" aria-hidden="true">
        <aside className={`hidden w-48 shrink-0 flex-col border-r border-line bg-white p-3 ${compact ? "" : "md:flex"}`}>
          <div className="px-1 text-[12px]">
            <Logo withTagline />
          </div>
          <p className="mt-5 px-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-2">Navigation</p>
          <ul className="mt-2 space-y-0.5">
            {nav.map(({ label, icon: I }) => (
              <li
                key={label}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 font-medium ${
                  label === active ? "bg-brand text-white shadow-[0_6px_16px_-8px_rgb(254_77_14/0.9)]" : "text-ink-2"
                }`}
              >
                <I className="size-3.5" />
                <span className="truncate">{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-xl border border-line bg-canvas p-2.5">
            <p className="font-semibold">Professional</p>
            <p className="text-[10px] text-muted">4 seats · renews monthly</p>
          </div>
          <p className="mt-2 flex items-center justify-center gap-1 rounded-lg bg-canvas-2 py-1.5 text-muted">
            Logout <LogOut className="size-3" />
          </p>
        </aside>
        <div className="min-w-0 flex-1 bg-canvas/60">
          <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-2.5">
            <div className="flex w-full max-w-56 items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-muted-2">
              <Search className="size-3.5" /> Search pages…
              <span className="ml-auto rounded border border-line px-1 text-[9px]">⌘K</span>
            </div>
            <div className="flex items-center gap-3 text-muted">
              <Settings className="hidden size-3.5 sm:block" />
              <span className="relative">
                <Bell className="size-3.5" />
                <span className="absolute -right-1.5 -top-1.5 grid size-3 place-items-center rounded-full bg-brand text-[7px] font-bold text-white">3</span>
              </span>
              <span className="hidden font-semibold text-ink sm:inline">Acme Studio</span>
              <span className="hidden rounded-lg bg-brand-wash px-2 py-1 text-[10px] lg:block">
                <b className="block text-ink">Client</b>sara@acme.studio
              </span>
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-[10px] text-muted">
              {["Home", ...crumbs].map((c, i, a) => (
                <span key={c}>
                  <span className={i === a.length - 1 ? "font-semibold text-ink" : ""}>{c}</span>
                  {i < a.length - 1 && <span className="mx-1.5">›</span>}
                </span>
              ))}
            </p>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
