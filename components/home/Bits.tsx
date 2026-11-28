import { Check } from "lucide-react";

export function Pill({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div
      data-reveal="fade"
      className={`inline-flex items-center gap-2 rounded-full border py-1 pl-2 pr-3.5 text-[13.5px] font-semibold tracking-[-0.005em] ${
        tone === "light" ? "border-line bg-white/80 text-ink-2" : "border-white/15 bg-white/5 text-white/85"
      }`}
    >
      <span aria-hidden="true" className={`grid size-5 place-items-center rounded-full ${tone === "light" ? "bg-brand-wash text-brand" : "bg-brand/20 text-brand-lift"}`}>
        <svg viewBox="0 0 16 16" className="ml-px size-2.5" fill="currentColor">
          <path d="M4.5 2.8 L13 8 L4.5 13.2 Z" strokeLinejoin="round" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
      {children}
    </div>
  );
}

export function Tick({ tone = "brand" }: { tone?: "brand" | "dark" | "wa" }) {
  if (tone === "wa")
    return (
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#25d366] text-white">
        <Check className="size-3" strokeWidth={3.5} aria-hidden="true" />
      </span>
    );
  return <Check className={`mt-0.5 size-[18px] shrink-0 ${tone === "dark" ? "text-brand-lift" : "text-brand"}`} strokeWidth={3} aria-hidden="true" />;
}
