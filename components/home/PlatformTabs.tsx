"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Module } from "@/lib/content/modules";
import { Icon } from "@/components/ui/Icon";
import { CheckList } from "@/components/ui/CheckList";

/** Tabs across every module; the mock for each module is rendered on the server and passed in. */
export function PlatformTabs({ items, mocks }: { items: Pick<Module, "slug" | "name" | "summary" | "icon" | "features" | "stats">[]; mocks: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const m = items[active];
  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Modules" className="mx-auto flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/5 p-1.5 sm:w-fit">
        {items.map((it, i) => (
          <button
            key={it.slug}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              i === active ? "bg-brand text-white" : "text-white/70 hover:text-white"
            }`}
          >
            <Icon name={it.icon} className="size-4" />
            {it.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-10">
        <div key={active} className="motion-safe:animate-[fadeUp_.5s_var(--ease-brand)]">
          <div className="mx-auto max-w-5xl">{mocks[active]}</div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[1.1fr_0.6fr_1fr]">
            <div>
              <h3 className="display text-3xl text-white">{m.name}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{m.summary}</p>
              <Link href={`/${m.slug}/`} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand-lift hover:text-white">
                Explore {m.name} <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div>
              <p className="display text-6xl text-white">{m.stats[0].value}</p>
              <p className="mt-2 text-sm text-white/65">{m.stats[0].label}</p>
            </div>
            <CheckList tone="dark" items={m.features.slice(0, 6).map((f) => f.title)} className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 sm:space-y-0 sm:gap-y-2.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
