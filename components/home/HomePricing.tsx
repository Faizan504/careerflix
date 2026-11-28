"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { Words } from "@/components/motion/Words";
import { compareRows, planColumns, plans } from "@/lib/content/plans";
import { site } from "@/lib/site";
import { Pill } from "./Bits";

/** Card copy from the New UI design; prices come from lib/content/plans.ts. */
const cards: { id: string; seat: string; blurb: string; features: string[]; cta: string }[] = [
  { id: "free", seat: "Just you", blurb: "Everything you need to try CareerFlix: 3 active job forms and 5 AI interviews + 5 assessments to use whenever you like.", features: ["5 AI interviews, in total", "5 assessments, in total", "3 active job forms", "No card, never expires"], cta: "Start free" },
  { id: "basic", seat: "1 team member", blurb: "For small teams hiring regularly: 20 active job forms and 25 AI interviews + 25 assessments every month.", features: ["25 interviews / month", "25 assessments / month", "20 active job forms", "Branded emails & candidate screens"], cta: "Get started" },
  { id: "professional", seat: "4 team members", blurb: "For growing recruiting teams: 100 job forms, 100 interviews + 100 assessments a month, bulk CV analysis, full talent pool and API access.", features: ["100 interviews / month", "100 assessments / month", "500 resume analyses / month", "100 resume edits / month", "Talent pool & API keys"], cta: "Get started" },
  { id: "premium", seat: "9 team members", blurb: "Everything in Professional plus AI Hiring Flow, WhatsApp automation, 250 interviews + 250 assessments a month and 10 seats.", features: ["250 interviews / month", "250 assessments / month", "2,000 resume analyses / month", "AI Hiring flow", "WhatsApp campaigns & AI agents"], cta: "Get started" },
];

function Card({ c, yearly, i }: { c: (typeof cards)[number]; yearly: boolean; i: number }) {
  const plan = plans.find((p) => p.id === c.id)!;
  const pop = !!plan.popular;
  const [glow, setGlow] = useState({ x: -400, y: -400 });
  const price = plan.monthly === 0 ? 0 : yearly ? Math.round((plan.yearly ?? 0) / 12) : plan.monthly!;
  return (
    <div className="h-full" data-reveal="up" style={{ "--i": i, "--stagger": "80ms" } as React.CSSProperties}>
      <article
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setGlow({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        onMouseLeave={() => setGlow({ x: -400, y: -400 })}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 transition-[transform,border-color] duration-500 ease-(--ease-cut) hover:-translate-y-1 ${
          pop ? "bg-brand text-white" : "border border-line bg-white text-ink hover:border-brand/40"
        }`}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(360px circle at ${glow.x}px ${glow.y}px, ${pop ? "rgb(255 255 255 / 0.22)" : "rgb(254 77 14 / 0.08)"}, transparent 70%)` }} />
        {pop && (
          <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-none absolute -bottom-16 -right-16 size-64 opacity-[0.14] mix-blend-multiply">
            <path d="M37.02 34.93 A17 17 0 1 1 37.02 13.07" fill="none" stroke="#7c2d12" strokeWidth="9" strokeLinecap="round" />
          </svg>
        )}
        <div className="relative flex min-h-7 flex-wrap items-center justify-between gap-2">
          <h3 className="text-[1.3rem] font-extrabold tracking-[-0.02em]">{plan.name}</h3>
          {pop && <span className="rounded-full bg-ink px-2.5 py-1 text-[12px] font-bold text-white">Most popular</span>}
        </div>
        <p className={`relative mt-3 min-h-[66px] text-[0.93rem] leading-snug ${pop ? "text-white/90" : "text-ink-2"}`}>{c.blurb}</p>
        <div className="relative mt-6 flex h-[2.9rem] items-baseline gap-1.5 overflow-hidden">
          <span key={`${yearly}`} className="text-[2.9rem] font-extrabold leading-none tracking-[-0.045em]" style={{ animation: "row-in .45s var(--ease-cut) both" }}>
            ${price}
          </span>
          <span className={`text-sm font-medium ${pop ? "text-white/80" : "text-muted"}`}>{plan.monthly === 0 ? "forever" : "/month"}</span>
        </div>
        <p className={`relative mt-2 h-5 text-[13px] ${pop ? "text-white/85" : "text-muted"}`}>
          {plan.monthly === 0 ? "No credit card required" : yearly ? `Billed $${plan.yearly?.toLocaleString("en-US")} yearly · 2 months free` : "Billed monthly · cancel anytime"}
        </p>
        <a
          href={`${site.links.signup}?plan=${plan.id}&billing=${yearly ? "yearly" : "monthly"}`}
          className={`group/btn relative mt-6 inline-flex h-12 w-full items-center justify-center gap-3 whitespace-nowrap rounded-full text-[0.95rem] font-semibold tracking-[-0.01em] transition-[background-color,border-color,transform] duration-300 ease-(--ease-brand) active:scale-[0.97] ${
            pop ? "bg-ink text-white hover:bg-black" : "border border-line-2 bg-white text-ink hover:border-ink/40"
          }`}
        >
          {c.cta}
        </a>
        <ul className={`relative mt-7 space-y-3 border-t pt-6 ${pop ? "border-white/25" : "border-line"}`}>
          <li className={`text-[13px] font-semibold ${pop ? "text-white/85" : "text-muted"}`}>{c.seat}</li>
          {c.features.map((f) => (
            <li key={f} className="flex gap-3 text-[0.93rem] leading-snug">
              <Check className={`mt-0.5 size-4 shrink-0 ${pop ? "text-white" : "text-brand"}`} strokeWidth={3} aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export function HomePricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Pill>Pricing</Pill>
          <h2 id="pricing-title" className="mt-5 text-display-l text-ink">
            <Words parts={[{ text: "Start free." }, { text: "Upgrade when you grow.", accent: true }]} />
          </h2>
          <p data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className="text-lede mx-auto mt-5 max-w-2xl text-ink-2">
            Create your account and you’re on the Free plan straight away — job forms, AI interviews and assessments to try. No card needed.
          </p>
        </div>
        <div data-reveal="fade" className="mt-10 flex justify-center">
          <div role="group" aria-label="Billing period" className="relative grid grid-cols-2 rounded-full bg-white p-1 ring-1 ring-line">
            <span aria-hidden="true" className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-500 ease-(--ease-cut) ${yearly ? "translate-x-full" : ""}`} />
            <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)} className={`relative z-10 whitespace-nowrap rounded-full px-6 py-2.5 text-[14.5px] font-semibold transition-colors duration-300 ${!yearly ? "text-white" : "text-ink-2"}`}>
              Monthly
            </button>
            <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)} className={`relative z-10 whitespace-nowrap rounded-full px-6 py-2.5 text-[14.5px] font-semibold transition-colors duration-300 ${yearly ? "text-white" : "text-ink-2"}`}>
              Yearly <span className={`ml-2 hidden text-[12px] font-bold sm:inline ${yearly ? "text-brand-lift" : "text-brand"}`}>2 months free</span>
            </button>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((c, i) => (
            <Card key={c.id} c={c} yearly={yearly} i={i} />
          ))}
        </div>
        <div data-reveal="up" className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-canvas-2 p-7 ring-1 ring-line sm:flex-row sm:items-center sm:p-9">
          <div>
            <h3 className="text-[1.3rem] font-extrabold tracking-[-0.02em] text-ink">Enterprise</h3>
            <p className="mt-1.5 max-w-xl text-ink-2">Custom seats, quotas, integrations and support, agreed by contract. Talk to our team.</p>
          </div>
          <a href="/contact/?topic=enterprise" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-black">
            Contact sales
          </a>
        </div>
        <div data-reveal="up" className="mt-8 grid gap-4 text-[0.95rem] text-ink-2 lg:grid-cols-[1.3fr_1fr]">
          <p>
            <strong className="font-semibold text-ink">How Free works:</strong> the Free plan never expires. Its interviews and assessments are a one-time
            allowance; when they run out we simply stop new creations — your interviews, candidates and data stay untouched, and everything keeps working the
            moment you upgrade.
          </p>
          <p className="flex flex-col gap-2 text-sm font-medium">
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-brand" strokeWidth={3} /> Custom branding & email templates on paid plans</span>
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-brand" strokeWidth={3} /> Analytics, exports & webhooks on paid plans</span>
          </p>
        </div>
        <details className="group mt-10 overflow-hidden rounded-[26px] bg-white ring-1 ring-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-7 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
            Compare every limit, plan by plan
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-canvas-2 text-lg transition-transform duration-500 group-open:rotate-45">+</span>
          </summary>
          <div className="overflow-x-auto border-t border-line">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-canvas">
                  <th scope="col" className="px-7 py-4 font-semibold">Included</th>
                  {planColumns.map((c) => (
                    <th key={c} scope="col" className={`px-3 py-4 font-semibold ${c === "Professional" ? "text-brand" : ""}`}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.feature} className="border-b border-line last:border-0">
                    <th scope="row" className="px-7 py-3 font-medium text-ink">{r.feature}</th>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-3 py-3 text-ink-2">
                        {v === true ? <Check className="size-4 text-brand" strokeWidth={3} aria-label="Included" /> : v === false ? <Minus className="size-4 text-muted-2" aria-label="Not included" /> : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
