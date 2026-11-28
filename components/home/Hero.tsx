import { ArrowRight, BadgeCheck, Mic, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Avatar, people, type PersonKey } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { site } from "@/lib/site";
import { InviteMock } from "./InviteMock";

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

function SideColumn({ label, side, children }: { label: string; side: "left" | "right"; children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-24 hidden h-[560px] w-[290px] xl:block ${side === "left" ? "left-3 -rotate-2" : "right-3 rotate-2"}`}
    >
      <p className={`px-3 text-[13px] font-semibold text-muted ${side === "right" ? "text-right" : ""}`}>{label}</p>
      <div className="mask-fade-y mt-2 h-full overflow-hidden">{children}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="bg-grain relative overflow-hidden pt-28 sm:pt-32">
      <SideColumn label="Everyone who applied" side="left">
        <div className="animate-marquee-y space-y-3 p-2">
          {[...applied, ...applied].map(([who, sub], i) => (
            <div key={i} className="flex items-center gap-3 rounded-2xl border border-line bg-white/90 p-3 shadow-sm">
              <Avatar who={who} size={34} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{people[who].name}</p>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Mic className="size-3" /> {sub}
                </p>
              </div>
              <MoreHorizontal className="size-4 text-muted-2" />
            </div>
          ))}
        </div>
      </SideColumn>
      <SideColumn label="The best, shortlisted" side="right">
        <div className="space-y-3 p-2">
          {shortlisted.map(([who, sub, score]) => (
            <div key={who} className="flex items-center gap-3 rounded-2xl border border-line bg-white/90 p-3 shadow-sm">
              <Avatar who={who} size={34} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-sm font-semibold text-ink">
                  {people[who].name} <BadgeCheck className="size-4 fill-success text-white" />
                </p>
                <p className="truncate text-xs text-muted">{sub}</p>
              </div>
              <ScoreRing value={score} size={38} />
            </div>
          ))}
        </div>
      </SideColumn>

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Link
            href="/platform/"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3 text-[0.85rem] font-medium text-ink-2 shadow-sm transition-colors hover:border-brand/40"
          >
            <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-white">New</span>
            Every answer, assessment and resume scored automatically
            <ArrowRight className="size-3.5" />
          </Link>
          <h1 className="display mt-7 text-[3.2rem] text-ink sm:text-7xl lg:text-[5.6rem]">
            Screen everyone<span className="text-brand">.</span>
            <span className="block text-brand">
              Interview the best<span className="text-ink">.</span>
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted">
            Candidates record video answers, take assessments and apply through your forms on their own time. CareerFlix scores every one and shows its
            reasoning, so your team only meets the people worth meeting.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={site.links.signup} size="lg" play>
              Start free trial
            </ButtonLink>
            <ButtonLink href={site.links.demo} variant="outline" size="lg">
              Book a demo
            </ButtonLink>
          </div>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm text-muted">
            <span className="flex -space-x-2">
              {(["lian", "maya", "elena", "rupinder", "dami"] as PersonKey[]).map((w) => (
                <Avatar key={w} who={w} size={26} className="ring-2 ring-canvas" />
              ))}
            </span>
            14-day trial · No card needed · Cancel any time
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-5xl">
          <InviteMock />
        </div>
      </div>
    </section>
  );
}
