import { Hero } from "@/components/home/Hero";
import { HappeningNow } from "@/components/home/HappeningNow";
import { Audiences } from "@/components/home/Audiences";
import { HowItWorksSteps } from "@/components/home/HowItWorks";
import { PlatformTabs } from "@/components/home/PlatformTabs";
import { CandidateRecord } from "@/components/home/CandidateRecord";
import { BrandPicker } from "@/components/home/BrandPicker";
import { RoleCta } from "@/components/home/RoleCta";
import { PricingCards } from "@/components/pricing/PricingCards";
import { ModuleMock } from "@/components/mocks/ModuleMock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CheckList } from "@/components/ui/CheckList";
import { StatsRow } from "@/components/sections/StatsRow";
import { FaqSection } from "@/components/sections/FaqSection";
import { modules } from "@/lib/content/modules";
import { homeFaq } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata = pageMetadata({
  title: "CareerFlix | Candidate Screening & Hiring Software",
  description:
    "Video interviews, skills assessments, job forms, resume screening and AI-assisted scoring in one candidate workflow for hiring teams.",
  path: "/",
});

const results = [
  { value: "62%", label: "faster time-to-hire", sub: "Video interviews" },
  { value: "3×", label: "fewer unqualified interviews", sub: "Skills assessments" },
  { value: "40%", label: "less manual screening", sub: "Job forms" },
  { value: "50", label: "resumes ranked in one batch", sub: "Resume analyser" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <HappeningNow />

      <section aria-label="Results" className="pt-10">
        <p className="container-x text-sm font-semibold text-muted">Results · What teams get back</p>
        <StatsRow stats={results} />
      </section>

      <section id="solutions" className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Who it’s for"
            title="Built for everyone"
            accent="on both sides of the hire"
            lead="Founders hiring their first ten people, HR teams running hundreds of roles, agencies screening for clients — and the candidates they’re all trying to meet."
          />
          <Audiences />
        </div>
      </section>

      <section id="how-it-works" className="py-24 sm:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <Reveal>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="display mt-5 text-5xl text-ink sm:text-6xl">
                From open role to shortlist, <span className="text-brand">without the back-and-forth</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed text-muted">
                Build a structured interview, assessment or application form, send one link, and let CareerFlix score every response as it comes in. Your team
                reviews the ranked results and decides.
              </p>
            </Reveal>
          </div>
          <HowItWorksSteps />
        </div>
      </section>

      <section id="modules" className="bg-night-glow py-24 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading
            tone="dark"
            eyebrow="The platform"
            title="Eight tools your hiring team"
            accent="already needs"
            lead="Interviews, assessments, job forms, talent pool, WhatsApp, resume analysis, a resume editor and an AI hiring flow — one login, one candidate record, one bill."
          />
          <PlatformTabs
            items={modules.map(({ slug, name, summary, icon, features, stats }) => ({ slug, name, summary, icon, features, stats }))}
            mocks={modules.map((m) => (
              <ModuleMock key={m.slug} kind={m.mock} />
            ))}
          />
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="The candidate record"
            title="One candidate record."
            accent="Everything on it."
            lead="Scores, answers, team notes and the facts that matter sit on one page for every candidate, whether they came in through an interview, an assessment or a form."
          />
          <CandidateRecord />
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.35fr]">
          <Reveal>
            <Eyebrow>WhatsApp, built in</Eyebrow>
            <h2 className="display mt-5 text-5xl text-ink">
              Message candidates <span className="text-brand">where they already are</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              WhatsApp is built into CareerFlix. Invite, remind and follow up without copying numbers into your phone — and every message stays on the
              candidate’s record.
            </p>
            <ul className="mt-6 space-y-3">
              {["One-to-one messages from the candidate’s record", "Broadcasts to a whole stage, from your templates", "AI agents that answer the routine questions (Premium AI)"].map((t) => (
                <li key={t} className="flex gap-3 font-medium text-ink">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/whatsapp-recruitment/" className="mt-7 inline-block font-semibold text-brand hover:underline">
              Explore WhatsApp recruitment →
            </Link>
          </Reveal>
          <Reveal delay={120} className="rounded-[32px] border border-line bg-canvas-2 p-4 sm:p-6">
            <ModuleMock kind="whatsapp" compact />
          </Reveal>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Make it yours"
            title="Set it up the way"
            accent="your company works"
            lead="Every candidate-facing screen carries your branding, every event can be exported or pushed to your own systems, and you decide who on your team sees what."
          />
          <BrandPicker />
        </div>
      </section>

      <section id="pricing" className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Pricing"
            title="Start free."
            accent="Upgrade when you grow."
            lead="Create your account and you’re on the Free plan straight away — job forms, AI interviews and assessments to try. No card needed."
          />
          <div className="mt-12">
            <PricingCards />
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <p className="text-sm leading-relaxed text-muted">
              <b className="text-ink">How Free works:</b> the Free plan never expires. Its interviews and assessments are a one-time allowance; when they run out we
              simply stop new creations — your interviews, candidates and data stay untouched, and everything keeps working the moment you upgrade.
            </p>
            <CheckList items={["Custom branding & email templates on paid plans", "Analytics, exports & webhooks on paid plans"]} />
          </div>
          <Link
            href="/plans-and-pricing/#compare"
            className="mt-8 flex items-center justify-between rounded-[24px] border border-line bg-white px-7 py-6 font-semibold text-ink transition-colors hover:border-brand/40"
          >
            Compare every limit, plan by plan <span className="grid size-8 place-items-center rounded-full bg-canvas-2">+</span>
          </Link>
        </div>
      </section>

      <FaqSection items={homeFaq} />
      <RoleCta />
    </>
  );
}
