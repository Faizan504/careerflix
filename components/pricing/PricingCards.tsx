"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { plans, formatPrice } from "@/lib/content/plans";
import { buttonClass } from "@/components/ui/Button";
import { site } from "@/lib/site";

function ctaHref(kind: "signup" | "demo" | "contact", plan: string) {
  if (kind === "signup") return `${site.links.signup}?plan=${plan}`;
  if (kind === "demo") return site.links.demo;
  return `${site.links.contact}?topic=enterprise`;
}

export function PricingCards() {
  const [yearly, setYearly] = useState(false);
  const tiers = plans.filter((p) => p.id !== "enterprise");
  const enterprise = plans.find((p) => p.id === "enterprise")!;
  return (
    <div>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full border border-line bg-white p-1.5">
          {[false, true].map((y) => (
            <button
              key={String(y)}
              role="radio"
              aria-checked={yearly === y}
              onClick={() => setYearly(y)}
              className={`rounded-full px-7 py-2.5 text-sm font-semibold transition-colors ${yearly === y ? "bg-ink text-white" : "text-ink-2 hover:text-ink"}`}
            >
              {y ? (
                <>
                  Yearly <span className={`ml-1 text-xs ${yearly ? "text-brand-lift" : "text-brand"}`}>2 months free</span>
                </>
              ) : (
                "Monthly"
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {tiers.map((p) => {
          const pop = p.popular;
          const price = yearly ? p.yearly : p.monthly;
          return (
            <div
              key={p.id}
              className={`relative flex flex-col overflow-hidden rounded-[28px] border p-7 ${pop ? "border-brand bg-brand text-white shadow-[0_30px_60px_-25px_rgb(254_77_14/0.7)]" : "border-line bg-white"}`}
            >
              {pop && <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-16 size-56 rounded-full border-[30px] border-white/10" />}
              <h3 className={`text-xl font-bold ${pop ? "text-white" : "text-ink"}`}>{p.name}</h3>
              {pop && <span className="mt-2 w-fit rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">Most popular</span>}
              <p className={`mt-3 min-h-[4.5rem] text-sm leading-relaxed ${pop ? "text-white/85" : "text-muted"}`}>{p.blurb}</p>
              <p className="mt-4 flex items-baseline gap-1.5">
                <span className={`display text-5xl ${pop ? "text-white" : "text-ink"}`}>{formatPrice(price)}</span>
                <span className={`text-sm ${pop ? "text-white/80" : "text-muted"}`}>{p.monthly === 0 ? "forever" : yearly ? "/year" : "/month"}</span>
              </p>
              <p className={`mt-1 text-xs ${pop ? "text-white/75" : "text-muted"}`}>
                {p.monthly === 0 ? "No credit card required" : yearly ? `Billed yearly · equals ${formatPrice(Math.round((p.yearly ?? 0) / 12))}/month` : "Billed monthly · cancel anytime"}
              </p>
              <a href={ctaHref(p.cta.kind, p.id)} className={buttonClass(pop ? "ink" : "outline", "md", "mt-6 w-full")}>
                {p.cta.label}
              </a>
              <ul className={`mt-6 space-y-2.5 border-t pt-6 text-sm ${pop ? "border-white/20" : "border-line"}`}>
                {p.highlights.map((h) => (
                  <li key={h} className={`flex gap-2 ${pop ? "text-white" : "text-ink-2"}`}>
                    <Check className={`mt-0.5 size-4 shrink-0 ${pop ? "text-white" : "text-brand"}`} strokeWidth={3} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col items-start justify-between gap-5 rounded-[28px] border border-line bg-canvas-2 p-7 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xl font-bold text-ink">{enterprise.name}</h3>
          <p className="mt-1 max-w-xl text-muted">{enterprise.blurb} Talk to our team.</p>
        </div>
        <a href={ctaHref("contact", "enterprise")} className={buttonClass("ink", "md")}>
          Contact sales
        </a>
      </div>
    </div>
  );
}
