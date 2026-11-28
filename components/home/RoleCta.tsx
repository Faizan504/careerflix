"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

const roles = ["Sales Executive", "Nurse", "Data Analyst", "Store Manager"];
const reel = [
  ["Now hiring", "Product Designer"],
  ["Directed by", "Your hiring team"],
  ["Interviews", "On the candidate’s schedule"],
  ["Scoring", "CareerFlix AI"],
  ["Assessments", "Graded automatically"],
  ["Applications", "Filtered by knock-outs"],
  ["Resumes", "50 per batch, ranked"],
  ["Messaging", "WhatsApp, built in"],
  ["Branding", "Yours, on every screen"],
  ["Final cut", "Your next Product Designer"],
];

/** "Try it on your next open role" band with a film-credits reel, as in the New UI. */
export function RoleCta() {
  const [role, setRole] = useState("");
  const shown = role.trim() || "Product Designer";
  const href = `${site.links.signup}${role.trim() ? `?role=${encodeURIComponent(role.trim())}` : ""}`;
  const credits = reel.map(([k, v], i) => [k, i === 0 ? shown : i === reel.length - 1 ? `Your next ${shown}` : v]);
  return (
    <section className="px-3 pb-24 sm:px-5">
      <div className="relative mx-auto grid max-w-[1320px] overflow-hidden rounded-[40px] bg-brand text-white lg:grid-cols-2">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-brand-lift/50 blur-3xl" />
        <div className="relative px-6 py-16 sm:px-16 sm:py-20">
          <h2 className="display text-5xl text-ink sm:text-6xl">
            Try it on your
            <br />
            next open role.
          </h2>
          <label htmlFor="role" className="mt-8 block text-sm font-semibold text-white/90">
            What are you hiring for?
          </label>
          <input
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Product Designer"
            maxLength={60}
            className="mt-2 w-full max-w-md rounded-xl border border-white/40 bg-white/15 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {roles.map((r) => (
              <button key={r} type="button" onClick={() => setRole(r)} className="rounded-full border border-white/40 px-3 py-1 text-xs font-semibold hover:bg-white/15">
                {r}
              </button>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={href} variant="ink" size="lg" play>
              Start a free trial
            </ButtonLink>
            <ButtonLink href={site.links.demo} variant="ghost-light" size="lg">
              Book a demo
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-white/85">14-day trial · No card needed · Cancel any time</p>
        </div>
        <div aria-hidden="true" className="mask-fade-y relative hidden h-[520px] overflow-hidden lg:block">
          <div className="animate-marquee-y space-y-8 py-8 text-center">
            {[...credits, ...credits].map(([k, v], i) => (
              <div key={i}>
                <p className="text-sm text-white/70">{k}</p>
                <p className="display text-2xl text-white">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
