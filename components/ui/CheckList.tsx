import { Check } from "lucide-react";

export function CheckList({ items, tone = "light", className = "" }: { items: string[]; tone?: "light" | "dark" | "brand"; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className={`flex gap-2.5 text-[0.95rem] leading-snug ${tone === "light" ? "text-ink-2" : "text-white/90"}`}>
          <Check className={`mt-0.5 size-4 shrink-0 ${tone === "brand" ? "text-white" : "text-brand"}`} strokeWidth={3} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
