"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type AccordionItem = { q: string; a: string };

export function Accordion({ items, defaultOpen = 0, tone = "light" }: { items: AccordionItem[]; defaultOpen?: number | null; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className={`divide-y ${tone === "light" ? "divide-line border-y border-line" : "divide-white/10 border-y border-white/10"}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-start justify-between gap-6 py-5 text-left text-lg font-semibold tracking-[-0.02em] sm:text-xl ${
                  tone === "light" ? "text-ink" : "text-white"
                }`}
              >
                <span>{item.q}</span>
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,color] duration-300 ease-(--ease-brand) ${
                    isOpen ? "rotate-45 border-brand bg-brand text-white" : tone === "light" ? "border-line-2 text-ink" : "border-white/25 text-white"
                  }`}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={id}
              role="region"
              className={`grid transition-[grid-template-rows] duration-400 ease-(--ease-brand) ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className={`max-w-2xl pb-6 leading-relaxed ${tone === "light" ? "text-muted" : "text-white/65"}`}>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
