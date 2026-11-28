import { useId } from "react";

export function LogoMark({ className = "size-[1.9em]" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="8" y1="40" x2="40" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fe4d0e" />
          <stop offset="1" stopColor="#ff8a5c" />
        </linearGradient>
      </defs>
      <path d="M37.02 34.93 A17 17 0 1 1 37.02 13.07" fill="none" stroke={`url(#${id})`} strokeWidth="9" strokeLinecap="round" />
      <path d="M22.5 17.6 L33.6 24 L22.5 30.4 Z" fill="#fe4d0e" stroke="#fe4d0e" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ tone = "dark", withTagline = false, className = "text-[15px]" }: { tone?: "dark" | "light"; withTagline?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.32em] font-bold tracking-[-0.045em] ${tone === "dark" ? "text-ink" : "text-white"}`}>
          career<span className="text-brand">Flix</span>
        </span>
        {withTagline && (
          <span className={`mt-[0.3em] text-[0.42em] font-bold uppercase tracking-[0.18em] ${tone === "dark" ? "text-muted" : "text-white/60"}`}>
            Hiring, powered by AI
          </span>
        )}
      </span>
    </span>
  );
}
