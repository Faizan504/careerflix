import { Play } from "lucide-react";

export function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.8rem] font-semibold ${
        tone === "light" ? "border-line bg-white text-ink-2" : "border-white/15 bg-white/5 text-white/80"
      }`}
    >
      <Play className="size-2.5 fill-brand text-brand" aria-hidden="true" />
      {children}
    </span>
  );
}
