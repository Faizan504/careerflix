import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/motion/CountUp";

export function StatsRow({ stats, tone = "light" }: { stats: { value: string; label: string; sub?: string }[]; tone?: "light" | "dark" }) {
  return (
    <div className={`container-x border-t ${tone === "light" ? "border-line" : "border-white/10"}`}>
      <dl className={`grid gap-10 py-14 sm:grid-cols-2 ${stats.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <dt className="sr-only">{s.label}</dt>
            <dd className={`display text-6xl sm:text-7xl ${tone === "light" ? "text-ink" : "text-white"}`}><CountUp value={s.value} /></dd>
            <dd className={`mt-3 max-w-[16rem] font-semibold leading-snug ${tone === "light" ? "text-ink" : "text-white"}`}>{s.label}</dd>
            {s.sub && <dd className="mt-1 text-sm text-muted">{s.sub}</dd>}
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
