"use client";

import { CheckCheck, Megaphone, Send, Sparkles } from "lucide-react";
import { useStage } from "@/components/motion/Stage";
import { useClock } from "@/components/motion/hooks";
import { countTo, seg } from "@/components/motion/timeline";
import { Chip } from "./kit";

/** 1000×680: a broadcast goes out and the counters climb, while the candidate's phone receives, reads and replies. */
export const MESSAGING_LOOP = 12000;

export function MessagingScene() {
  const { playing } = useStage();
  const t = useClock(MESSAGING_LOOP, playing);
  const sending = t > 1200;
  const sent = countTo(t, 1400, 3400, 38);
  const delivered = countTo(t, 2000, 4400, 37);
  const read = countTo(t, 3000, 6400, 31);
  const replied = countTo(t, 4200, 9000, 16);
  const campaigns = [
    { t: "Product Designer · interview invite", a: "Shortlisted · 38", p: seg(t, 1400, 4400), live: true },
    { t: "Data Analyst · assessment reminder", a: "To evaluate · 54", p: 1 },
    { t: "Graduate scheme · open day", a: "Talent pool · 212", p: 1 },
  ];
  const typing = t > 7600 && t < 8800;
  return (
    <div className="grid size-full grid-cols-[1fr_300px] items-center gap-8 bg-canvas-2 p-8 text-[14px] text-ink">
      <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgb(15_22_30/0.4)]">
        <div className="flex gap-5 border-b border-line pb-3 text-[13px] text-muted">
          {["Inbox", "Broadcasts", "Campaigns", "Templates", "Audiences", "Contacts"].map((x) => (
            <span key={x} className={x === "Broadcasts" ? "-mb-[13px] border-b-2 border-brand pb-3 font-bold text-ink" : ""}>{x}</span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-[20px] font-extrabold">Broadcasts</p>
            <p className="text-[12.5px] text-muted">Send approved templates to an audience</p>
          </div>
          <span className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-bold text-white transition-colors ${sending ? "bg-success" : "bg-brand"}`}>
            <Send className="size-4" /> {t < 1200 ? "Send broadcast" : t < 3400 ? "Sending…" : "Sent"}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2.5">
          {([["Sent", sent, "bg-peach"], ["Delivered", delivered, "bg-mint"], ["Read", read, "bg-sky/70"], ["Replied", replied, "bg-lav"]] as const).map(([l, v, c]) => (
            <div key={l} className={`rounded-2xl p-3.5 ${c}`}>
              <p className="text-[12px] font-semibold text-ink-2">{l}</p>
              <p className="text-[28px] font-extrabold tabular-nums leading-tight">{v}</p>
            </div>
          ))}
        </div>
        <ul className="mt-4 space-y-2.5">
          {campaigns.map((c) => (
            <li key={c.t} className="flex items-center gap-3 rounded-2xl border border-line p-3">
              <span className="grid size-9 place-items-center rounded-xl bg-[#e3f6ec] text-success"><Megaphone className="size-4" /></span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{c.t}</p>
                <div className="mt-1.5 h-1.5 rounded-full bg-canvas-2"><div className="h-full rounded-full bg-success" style={{ width: `${c.p * 100}%` }} /></div>
              </div>
              <span className="text-[12px] text-muted">{c.a}</span>
              {c.p < 1 ? <Chip tone="orange">{c.live && t < 1200 ? "Draft" : "Sending"}</Chip> : <Chip tone="green">Completed</Chip>}
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-xl bg-canvas-2 p-3 text-[12.5px] leading-relaxed text-ink-2">
          <b>Template · interview_invite</b> — Hi <span className="rounded bg-brand-wash px-1 font-semibold text-brand-strong">{"{{first_name}}"}</span>, your video interview for Product Designer at Acme is ready. Record it whenever suits you before Friday.
        </p>
      </div>
      <div className="mx-auto h-[600px] w-[290px] rounded-[44px] border-[10px] border-ink bg-[#efe7dd] p-3 shadow-2xl">
        <div className="flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2">
          <span className="grid size-8 place-items-center rounded-full bg-brand text-[13px] font-bold text-white">A</span>
          <div>
            <p className="text-[13px] font-bold">Acme Studio</p>
            <p className="text-[10.5px] text-muted">{typing ? "typing…" : "Business account"}</p>
          </div>
        </div>
        <p className="mx-auto mt-3 w-fit rounded-md bg-white/80 px-2 text-[10.5px] text-muted">Today</p>
        <div className="mt-3 space-y-2.5 text-[12.5px] leading-snug">
          {t > 2200 && (
            <div className="anim-row-in max-w-[88%] rounded-2xl rounded-tl-sm bg-white p-2.5 shadow-sm">
              Hi Lian, thanks for applying to Product Designer at Acme. Your video interview is ready — record it whenever suits you before Friday.
              <p className="mt-1 text-right text-[10px] text-muted">12:41</p>
              <p className="mt-1.5 border-t border-line pt-1.5 text-center font-semibold text-[#0b84c6]">Record interview</p>
            </div>
          )}
          {t > 5600 && (
            <div className="anim-row-in ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] p-2.5 shadow-sm">
              Done — just recorded it. Thank you!
              <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-muted">19:02 <CheckCheck className="size-3.5 text-[#53bdeb]" /></p>
            </div>
          )}
          {typing && (
            <div className="flex w-14 items-center justify-center gap-1 rounded-2xl bg-white p-3">
              {[0, 0.15, 0.3].map((d) => <span key={d} className="size-1.5 rounded-full bg-muted-2" style={{ animation: `typing 1.2s ${d}s infinite` }} />)}
            </div>
          )}
          {t > 8800 && (
            <div className="anim-row-in max-w-[88%] rounded-2xl rounded-tl-sm bg-white p-2.5 shadow-sm">
              <span className="mb-1 flex items-center gap-1 text-[10.5px] font-bold text-brand"><Sparkles className="size-3" /> AI agent</span>
              Thanks Lian — your answers are in. The team will be in touch next week.
              <p className="mt-1 text-right text-[10px] text-muted">19:02</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
