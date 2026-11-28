import { ArrowRight, Check, Mic } from "lucide-react";
import { Words } from "@/components/motion/Words";
import { Stage } from "@/components/motion/Stage";
import { HeroTour } from "@/components/tour/HeroTour";
import { people, type PersonKey } from "@/components/ui/Avatar";
import { site } from "@/lib/site";
import { BrandButton } from "./BrandButton";
import { ScrollTilt } from "./ScrollTilt";
import { LiveTicker } from "./LiveTicker";
import { WatchTour } from "./WatchTour";

const applied: [PersonKey, string][] = [
  ["theo", "Recorded 4 answers"],
  ["ana", "Assessment · 22 min"],
  ["jo", "Applied via job form"],
  ["dami", "Recorded 3 answers"],
  ["maya", "Uploaded CV"],
  ["rupinder", "Recorded 4 answers"],
  ["elena", "Assessment · 31 min"],
  ["lian", "Recorded 4 answers"],
];
const shortlisted: [PersonKey, string, number][] = [
  ["lian", "Strong trade-off reasoning", 94],
  ["maya", "Design systems depth", 91],
  ["elena", "Clear metrics", 88],
  ["rupinder", "Pragmatic, structured", 84],
  ["dami", "Owns decisions", 77],
];

function Img({ who, className }: { who: PersonKey; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/people/${who}.jpg`} alt="" className={className} />;
}

function Dots() {
  return (
    <span className="ml-auto flex gap-0.5" aria-hidden="true">
      {[0, 0.15, 0.3].map((d) => (
        <span key={d} className="size-1 rounded-full bg-muted-2" style={{ animation: `typing 1.2s ${d}s infinite` }} />
      ))}
    </span>
  );
}

function AppliedPill({ who, sub }: { who: PersonKey; sub: string }) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-line bg-white/85 py-2 pl-2 pr-4 backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03]">
      <Img who={who} className="size-9 rounded-full object-cover" />
      <div className="min-w-0 leading-tight">
        <div className="truncate text-[13.5px] font-bold text-ink">{people[who].name}</div>
        <div className="flex items-center gap-1 truncate text-[12px] text-muted">
          <Mic className="size-3" aria-hidden="true" /> {sub}
        </div>
      </div>
      <Dots />
    </div>
  );
}

function MiniRing({ value }: { value: number }) {
  const r = 15;
  const c = 2 * Math.PI * r;
  const color = value >= 85 ? "#16a34a" : value >= 80 ? "#fe4d0e" : "#f59e0b";
  return (
    <span className="relative ml-auto grid size-9 shrink-0 place-items-center">
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="#eeede9" strokeWidth="3" />
        <circle cx="18" cy="18" r={r} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      <span className="relative text-[11px] font-extrabold tabular-nums text-ink">{value}</span>
    </span>
  );
}

function ShortlistPill({ who, sub, score }: { who: PersonKey; sub: string; score: number }) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-line bg-white/85 py-2 pl-2 pr-2.5 backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03]">
      <Img who={who} className="size-9 rounded-full object-cover" />
      <div className="min-w-0 leading-tight">
        <div className="flex items-center gap-1.5 truncate text-[13.5px] font-bold text-ink">
          {people[who].name}
          <span className="grid size-3.5 place-items-center rounded-full bg-success text-white">
            <Check className="size-2.5" strokeWidth={4} />
          </span>
        </div>
        <div className="truncate text-[12px] text-muted">{sub}</div>
      </div>
      <MiniRing value={score} />
    </div>
  );
}

const beams = [
  [5, 0, 100],
  [5.9, -1.3, 91],
  [6.8, -2.6, 82],
  [7.7, -3.9, 73],
  [8.6, -5.2, 64],
  [9.5, -6.5, 55],
];

function Beams({ side }: { side: "left" | "right" }) {
  return (
    <div className={`absolute top-0 flex h-[760px] w-[34vw] max-w-[520px] gap-[3vw] px-[2vw] opacity-70 ${side === "left" ? "left-0" : "right-0 flex-row-reverse"}`}>
      {beams.map(([dur, delay, h]) => (
        <span
          key={dur}
          className="w-[3.2vw] max-w-[44px] origin-top rounded-full bg-gradient-to-b from-brand/25 via-brand/10 to-transparent blur-2xl motion-reduce:animate-none"
          style={{ animation: `beam ${dur}s ${delay}s ease-in-out infinite`, height: `${h}%` }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-x-clip pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1200px] overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(55%_50%_at_50%_0%,rgb(255_237_224),transparent)]" />
        <Beams side="left" />
        <Beams side="right" />
        <div className="absolute inset-x-0 top-[640px] h-[560px] bg-gradient-to-b from-transparent to-canvas" />
      </div>

      {/* 3D candidate lanes (desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-24 hidden h-[620px] xl:block" style={{ perspective: "1200px" }}>
        <div className="pointer-events-auto absolute left-[max(1.5rem,calc(50%-680px))] top-12 h-full w-[250px]" style={{ transformOrigin: "100% 50%", transform: "rotateY(16deg)" }}>
          <div className="mb-3 px-3 text-[12.5px] font-semibold text-muted">Everyone who applied</div>
          <div className="group mask-fade-y relative h-[540px] overflow-hidden">
            <div className="group-hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ animation: "lane-up 34s linear infinite" }}>
              {[0, 1].map((k) => (
                <div key={k} className="flex flex-col gap-3 pb-3">
                  {applied.map(([w, s]) => (
                    <AppliedPill key={w} who={w} sub={s} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pointer-events-auto absolute right-[max(1.5rem,calc(50%-680px))] top-12 h-full w-[250px]" style={{ transformOrigin: "0% 50%", transform: "rotateY(-16deg)" }}>
          <div className="mb-3 px-3 text-right text-[12.5px] font-semibold text-muted">The best, shortlisted</div>
          <div className="group mask-fade-y relative h-[540px] overflow-hidden">
            <div className="group-hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ animation: "lane-down 30s linear infinite" }}>
              {[0, 1].map((k) => (
                <div key={k} className="flex flex-col gap-3 pb-3">
                  {shortlisted.map(([w, s, n]) => (
                    <ShortlistPill key={w} who={w} sub={s} score={n} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 text-center sm:px-6 lg:px-10">
        <div data-reveal="fade">
          <a
            href="#how-it-works"
            className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-white/80 py-1.5 pl-1.5 pr-3.5 text-[13.5px] font-medium text-ink-2 backdrop-blur transition-colors hover:border-line-2 sm:text-sm"
          >
            <span className="shrink-0 rounded-full bg-brand px-2.5 py-0.5 text-[12px] font-bold text-white">New</span>
            <span className="truncate">Every answer, assessment and resume scored automatically</span>
            <ArrowRight className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
        <h1 id="hero-title" className="mx-auto mt-8 max-w-[16ch] text-[clamp(2.5rem,6.6vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink [text-wrap:balance]">
          <Words parts="Screen everyone." delay="80ms" /> <br className="max-sm:hidden" />
          <span className="relative inline-block sm:whitespace-nowrap">
            <Words parts={[{ text: "Interview the best.", accent: true }]} delay="240ms" />
            <svg aria-hidden="true" viewBox="0 0 420 24" preserveAspectRatio="none" className="cf-underline absolute -bottom-[0.12em] left-[38%] h-[0.22em] w-[60%] text-brand/70 max-sm:hidden">
              <path d="M3 17 C 90 6, 200 4, 417 12" pathLength={1} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p data-reveal="up" style={{ "--d": "320ms" } as React.CSSProperties} className="text-lede mx-auto mt-8 max-w-[38rem] text-ink-2">
          Candidates record video answers, take assessments and apply through your forms on their own time. CareerFlix scores every one and shows its
          reasoning, so your team only meets the people worth meeting.
        </p>
        <div data-reveal="up" style={{ "--d": "400ms" } as React.CSSProperties} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <BrandButton href={site.links.signup} size="lg" play>
            Start free trial
          </BrandButton>
          <BrandButton href={site.links.demo} variant="outline" size="lg">
            Book a demo
          </BrandButton>
          <WatchTour />
        </div>
        <div data-reveal="fade" style={{ "--d": "480ms" } as React.CSSProperties} className="mt-7 flex flex-wrap items-center justify-center gap-3 text-[13.5px] font-medium text-muted">
          <span className="flex -space-x-2">
            {(["sara", "tom", "sam", "maya", "jo"] as PersonKey[]).map((w) => (
              <Img key={w} who={w} className="size-7 rounded-full object-cover ring-2 ring-canvas" />
            ))}
          </span>
          <span>14-day trial · No card needed · Cancel any time</span>
        </div>

        {/* mobile/tablet lane */}
        <div aria-hidden="true" className="mask-fade-x relative -mx-4 mt-10 overflow-hidden text-left sm:-mx-6 xl:hidden">
          <div className="flex w-max motion-reduce:animate-none" style={{ animation: "marquee 40s linear infinite" }}>
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-3 pr-3">
                {applied.slice(0, 4).map(([w, s]) => (
                  <div key={w} className="w-[230px]">
                    <AppliedPill who={w} sub={s} />
                  </div>
                ))}
                {shortlisted.slice(0, 4).map(([w, s, n]) => (
                  <div key={w} className="w-[240px]">
                    <ShortlistPill who={w} sub={s} score={n} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-[1240px]" style={{ perspective: "2000px" }}>
            <ScrollTilt>
              <Stage
                width={1440}
                height={900}
                label="CareerFlix product tour"
                description="Inside the CareerFlix client portal, a recruiter invites a candidate to the Product Designer interview by email and WhatsApp, then bulk-uploads 42 more from a spreadsheet. Recorded answers land in To Evaluate, each with an AI score out of 100. Opening Lian Chen's evaluation shows an overall AI score of 94, her recorded answers, an AI summary and per-answer analysis. The recruiter shortlists her and a WhatsApp update goes out."
              >
                <HeroTour />
              </Stage>
            </ScrollTilt>
            <LiveTicker />
          </div>
        </div>
      </div>
    </section>
  );
}
