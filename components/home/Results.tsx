import { CountUp } from "@/components/motion/CountUp";
import { Words } from "@/components/motion/Words";
import { Pill } from "./Bits";

const stats = [
  { v: "62%", l: "faster time-to-hire", s: "Video interviews" },
  { v: "3×", l: "fewer unqualified interviews", s: "Skills assessments" },
  { v: "40%", l: "less manual screening", s: "Job forms" },
  { v: "50", l: "resumes ranked in one batch", s: "Resume analyser" },
];

export function Results() {
  return (
    <section aria-labelledby="results-title" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Pill>Results</Pill>
        <h2 id="results-title" className="mt-5 max-w-xl text-display-m text-ink">
          <Words parts={[{ text: "What teams" }, { text: "get back", accent: true }]} />
        </h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.l} data-reveal="up" style={{ "--i": i, "--stagger": "100ms" } as React.CSSProperties}>
              <dt className="sr-only">{s.l}</dt>
              <dd>
                <span className="block text-[clamp(3rem,6vw,5rem)] font-extrabold leading-none tracking-[-0.05em] text-ink">
                  <CountUp value={s.v} />
                </span>
                <span className="mt-3 block max-w-[14rem] text-[1rem] font-semibold leading-snug text-ink">{s.l}</span>
                <span className="mt-1 block text-[14px] text-muted">{s.s}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
