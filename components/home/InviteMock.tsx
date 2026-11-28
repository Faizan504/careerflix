import { CircleCheck, FileSpreadsheet, FileText, Mail, MessageCircle, Pencil, UserPlus, Video } from "lucide-react";
import { AppFrame } from "@/components/mocks/AppFrame";
import { Avatar, people, type PersonKey } from "@/components/ui/Avatar";

const tabs = [
  ["Invites", 43],
  ["To Evaluate", 18],
  ["Shortlisted", 6],
  ["Hired", 1],
  ["Discarded", 9],
  ["Talent Pool", 4],
] as const;

const sent: PersonKey[] = ["elena", "dami", "ana", "theo", "rupinder"];

/** Hero screenshot: inviting a candidate to the Product Designer interview. */
export function InviteMock() {
  return (
    <AppFrame active="All Interviews" crumbs={["Interviews", "Product Designer interview"]}>
      <div className="mt-2 flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-bold tracking-tight sm:text-lg">Product Designer interview</p>
          <p className="mt-0.5 flex items-center gap-2 text-[10px]">
            <span className="font-semibold text-success">● Open</span>
            <span className="flex items-center gap-1 text-muted"><Video className="size-3" /> Online Interview</span>
          </p>
        </div>
        <span className="flex items-center gap-1 rounded-lg border border-line px-2 py-1 text-[10px] text-muted"><Pencil className="size-3" /> Edit interview</span>
      </div>
      <div className="mt-3 flex gap-1 overflow-hidden rounded-xl bg-canvas-2 p-1 text-[10px]">
        {tabs.map(([t, n], i) => (
          <span key={t} className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium ${i === 0 ? "bg-ink text-white" : "text-muted"}`}>
            {t} <span className={`rounded px-1 ${i === 0 ? "bg-white/20" : "bg-white"}`}>{n}</span>
          </span>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-line bg-white p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-semibold">
            <span className="grid size-6 place-items-center rounded-md bg-brand-wash text-brand"><UserPlus className="size-3.5" /></span>
            Invite a candidate
          </p>
          <div className="flex gap-1.5 text-[10px] font-semibold">
            <span className="flex items-center gap-1 rounded-lg bg-brand px-2 py-1 text-white"><FileText className="size-3" /> Bulk invite by CV</span>
            <span className="flex items-center gap-1 rounded-lg border border-line px-2 py-1"><FileSpreadsheet className="size-3" /> Bulk upload by Excel</span>
          </div>
        </div>
        <p className="mt-1 text-[10px] text-muted">Send one invitation, or upload a spreadsheet to invite a whole list at once.</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-6">
          {[["First name*", "Lian"], ["Last name*", "Chen"], ["Email address*", "lian.chen@mail.com"], ["Position*", "Product Designer"], ["WhatsApp number*", "+44 7700 900123"]].map(([l, v], i) => (
            <label key={l} className={`text-[9px] font-medium text-ink-2 ${i === 2 || i === 4 ? "sm:col-span-1" : ""}`}>
              {l}
              <span className="mt-1 block truncate rounded-md border border-line bg-canvas/60 px-2 py-1.5 text-[10px] font-normal text-ink">{v}</span>
            </label>
          ))}
          <span className="col-span-2 flex items-end sm:col-span-1">
            <span className="w-full rounded-md bg-brand py-1.5 text-center text-[10px] font-semibold text-white">Send invitation</span>
          </span>
        </div>
      </div>
      <div className="mt-3 space-y-1.5">
        {sent.map((w) => (
          <div key={w} className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-2.5 py-1.5">
            <Avatar who={w} size={22} />
            <span className="flex-1 font-semibold">{people[w].name}</span>
            <span className="hidden items-center gap-1 text-[9px] text-muted sm:flex"><Mail className="size-3" /> Email sent</span>
            <span className="hidden items-center gap-1 text-[9px] text-success sm:flex"><MessageCircle className="size-3" /> WhatsApp sent</span>
            <span className="rounded-full bg-sky/50 px-2 py-0.5 text-[9px] font-semibold text-[#0b6b8a]">Invited</span>
          </div>
        ))}
      </div>
      <p className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-ink py-2 text-[10px] font-semibold text-white">
        <CircleCheck className="size-3.5 text-success" /> Invitation sent to Lian by email and WhatsApp
      </p>
    </AppFrame>
  );
}
