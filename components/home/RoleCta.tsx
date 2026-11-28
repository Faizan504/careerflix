"use client";

import { useState } from "react";
import { Words } from "@/components/motion/Words";
import { site } from "@/lib/site";
import { BrandButton } from "./BrandButton";

const roles = ["Sales Executive", "Nurse", "Data Analyst", "Store Manager"];
const reel = [
  ["Now hiring", null],
  ["Directed by", "Your hiring team"],
  ["Interviews", "On the candidate’s schedule"],
  ["Scoring", "CareerFlix AI"],
  ["Assessments", "Graded automatically"],
  ["Applications", "Filtered by knock-outs"],
  ["Resumes", "50 per batch, ranked"],
  ["Messaging", "WhatsApp, built in"],
  ["Branding", "Yours, on every screen"],
  ["Final cut", "next"],
] as const;

/** "Try it on your next open role" — with the film-credits reel that rewrites itself as you type. */
export function RoleCta() {
  const [role, setRole] = useState("");
  const shown = role.trim() || "Product Designer";
  const href = `${site.links.signup}${role.trim() ? `?role=${encodeURIComponent(role.trim())}` : ""}`;
  const credits = (
    <dl className="space-y-7 pb-7 text-center">
      {reel.map(([k, v]) => (
        <div key={k}>
          <dt className="text-[13px] font-semibold text-ink/75">{k}</dt>
          <dd className={`mt-1 text-[1.6rem] font-bold leading-tight tracking-[-0.02em] ${v === null ? "text-ink" : "text-white"}`}>
            {v === null ? shown : v === "next" ? `Your next ${shown}` : v}
          </dd>
        </div>
      ))}
    </dl>
  );
  return (
    <section aria-labelledby="cta-title" className="px-3 py-10 sm:px-5 sm:py-16">
      <div data-reveal="shutter" className="mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[36px] bg-brand text-white sm:rounded-[48px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -bottom-40 -left-24 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(194_65_12/0.75),transparent)]" />
            <div className="absolute -right-24 -top-24 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.22),transparent)]" style={{ animation: "float-y 8s ease-in-out infinite" }} />
          </div>
          <div className="relative grid items-center gap-10 px-6 py-12 sm:px-12 sm:py-14 lg:grid-cols-12 lg:px-16 lg:py-16">
            <div className="lg:col-span-7">
              <h2 id="cta-title" className="text-display-l">
                <Words parts="Try it on your next open role." />
              </h2>
              <div data-reveal="up" style={{ "--d": "200ms" } as React.CSSProperties} className="mt-7 max-w-md">
                <label htmlFor="cta-role" className="text-[14px] font-semibold text-white/90">
                  What are you hiring for?
                </label>
                <div className="mt-2 flex items-center gap-2 rounded-2xl bg-white/15 p-1.5 ring-1 ring-white/25 backdrop-blur focus-within:bg-white/20 focus-within:ring-white/60">
                  <input
                    id="cta-role"
                    value={role}
                    maxLength={60}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Product Designer"
                    className="h-11 min-w-0 flex-1 bg-transparent px-3 text-[1.05rem] font-semibold text-white outline-none placeholder:text-white/60"
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {roles.map((r) => (
                    <button key={r} type="button" onClick={() => setRole(r)} className={`rounded-full border px-3 py-1 text-[13px] font-medium transition-colors hover:border-white hover:bg-white/10 ${role === r ? "border-white bg-white/20 text-white" : "border-white/30 text-white/90"}`}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div data-reveal="up" style={{ "--d": "250ms" } as React.CSSProperties} className="mt-7 flex flex-wrap gap-3">
                <BrandButton href={href} variant="ink" size="lg" play>
                  Start a free trial
                </BrandButton>
                <BrandButton href={site.links.demo} variant="ghost-light" size="lg">
                  Book a demo
                </BrandButton>
              </div>
              <p className="mt-5 text-[14px] font-medium text-white/90">14-day trial · No card needed · Cancel any time</p>
            </div>
            <div aria-hidden="true" className="mask-fade-y relative h-[240px] overflow-hidden lg:col-span-5 lg:h-[360px]">
              <div className="absolute inset-x-0 top-0 hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ animation: "credits 30s linear infinite" }}>
                {credits}
                {credits}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
