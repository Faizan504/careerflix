"use client";

import { CalendarCheck, Check, Eye, Lock, Play, Search, Share2, Star } from "lucide-react";
import { useStage } from "@/components/motion/Stage";
import { useClock } from "@/components/motion/hooks";
import { typed } from "@/components/motion/timeline";
import { people, type PersonKey } from "@/components/ui/Avatar";
import { AppShell, Face, Ring, Toast } from "./kit";

export const POOL_LOOP = 10000;

/** 1440×900: a client browses the shared pool, requests an interview with Lian, the recruiter approves it. */
export function TalentPoolScene() {
  const { playing } = useStage();
  const t = useClock(POOL_LOOP, playing);
  const pool: [PersonKey, string, number][] = [
    ["lian", "Product Designer · London", 94],
    ["maya", "UI Designer · Dubai", 91],
    ["elena", "Senior Designer · Madrid", 88],
    ["rupinder", "UX Researcher · Toronto", 84],
    ["theo", "Product Designer · Paris", 82],
    ["jo", "Design Lead · Lagos", 80],
  ];
  const requested = t > 3600;
  const approved = t > 6800;
  return (
    <AppShell active="Talent Pool" crumbs={["Talent Pool", "Design"]}>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <h3 className="text-[26px] font-extrabold tracking-[-0.03em]">Talent Pool · Design</h3>
          <p className="mt-1 flex items-center gap-2 text-[13px] text-muted"><Lock className="size-3.5" /> Shared with 3 client emails · signed, expiring access</p>
        </div>
        <div className="flex gap-2 text-[13.5px] font-semibold">
          <span className="flex w-64 items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-muted"><Search className="size-4" /> {typed("product designer", t, 400, 14) || "Search the pool"}</span>
          <span className="flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-white"><Share2 className="size-4" /> Share pool</span>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_360px] gap-5">
        <div className="grid grid-cols-3 gap-3">
          {pool.map(([w, role, s], i) => {
            const focus = w === "lian" && t > 1800 && t < 3800;
            return (
              <div key={w} className={`anim-row-in rounded-2xl border bg-white p-4 transition-shadow ${focus ? "border-brand shadow-[0_16px_40px_-20px_rgb(254_77_14/0.7)]" : "border-line"}`} style={{ animationDelay: `${i * 90}ms` }}>
                <div className="flex items-center gap-3">
                  <Face who={w} size={46} className="rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-bold">{people[w].name}</p>
                    <p className="truncate text-[12px] text-muted">{role}</p>
                  </div>
                  <Ring value={s} size={44} />
                </div>
                <div className="relative mt-3 aspect-video overflow-hidden rounded-xl bg-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/people/${w}.jpg`} alt="" className="size-full object-cover opacity-80 blur-[0.5px]" />
                  <span className="absolute inset-0 grid place-items-center"><span className="grid size-9 place-items-center rounded-full bg-white/90"><Play className="ml-0.5 size-4 fill-ink" /></span></span>
                  <span className="absolute bottom-1.5 left-2 text-[11px] font-semibold text-white">4 answers · 7:12</span>
                </div>
                <div className="mt-3 flex gap-2 text-[12.5px] font-semibold">
                  <span className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-canvas-2 py-2"><Eye className="size-3.5" /> Profile</span>
                  <span className={`flex flex-1 items-center justify-center gap-1 rounded-lg py-2 ${w === "lian" && requested ? "bg-success text-white" : "bg-brand-wash text-brand-strong"}`}>
                    {w === "lian" && requested ? <><Check className="size-3.5" /> Requested</> : <><CalendarCheck className="size-3.5" /> Request</>}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[15px] font-bold">Scheduling requests</p>
            {requested ? (
              <div className="anim-row-in mt-3 rounded-xl bg-canvas p-3.5">
                <div className="flex items-center gap-2.5">
                  <Face who="tom" size={34} />
                  <p className="text-[13px] leading-snug"><b>Tom · Northwind</b> wants to interview <b>Lian Chen</b></p>
                </div>
                <p className="mt-2 text-[12.5px] text-muted">Thu 14:00–14:45 · Google Meet</p>
                <div className="mt-3 flex gap-2 text-[13px] font-semibold">
                  <span className={`flex-1 rounded-lg py-2 text-center text-white transition-colors ${approved ? "bg-success" : "bg-ink"}`}>{approved ? "✓ Approved" : "Approve"}</span>
                  <span className="flex-1 rounded-lg py-2 text-center ring-1 ring-line">Reject</span>
                </div>
              </div>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-line-2 p-4 text-center text-[13px] text-muted">No requests waiting</p>
            )}
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[15px] font-bold">Who can view</p>
            {[["tom", "tom@northwind.com", "Viewed 3m ago"], ["sam", "sam@contoso.com", "Viewed yesterday"]].map(([w, e, v]) => (
              <div key={e} className="mt-3 flex items-center gap-2.5 text-[13px]">
                <Face who={w as PersonKey} size={28} />
                <span className="flex-1 font-semibold">{e}</span>
                <span className="text-muted">{v}</span>
              </div>
            ))}
            <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-muted"><Star className="size-3.5 text-[#f59e0b]" /> Tom shortlisted 2 candidates</p>
          </div>
        </div>
      </div>
      <Toast show={approved && t < 9600} className="right-8 top-[84px]">Approved · Lian and Tom notified by email</Toast>
    </AppShell>
  );
}
