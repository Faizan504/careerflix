import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { Stage } from "@/components/motion/Stage";
import { HeroTour } from "@/components/tour/HeroTour";
import { WatchTour } from "@/components/home/WatchTour";
import { ModuleCard } from "@/components/sections/RelatedModules";
import { PlanTable } from "@/components/sections/PlanTable";
import { CtaBand } from "@/components/sections/CtaBand";
import { linkedInModule, modules, type ModuleSlug } from "@/lib/content/modules";
import { planColumns } from "@/lib/content/plans";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "CareerFlix Products | Hiring & Candidate Screening Tools",
  description: "Explore CareerFlix product modules for applications, resume screening, skills assessments, one-way video interviews and candidate review.",
  path: "/platform/",
};

export const metadata = pageMetadata(seo);

const goals: [string, string, ModuleSlug | null][] = [
  ["Collect applications", "Job Forms", "job-application-form-software"],
  ["Rank a pile of CVs quickly", "Bulk Resume Analyzer", "ai-resume-screening-software"],
  ["Send clients consistent CVs", "Bulk Resume Editor", "recruitment-resume-editor"],
  ["Test skills before interviews", "Assessments", "skills-assessment-software"],
  ["Interview without scheduling", "Video Interviews", "one-way-video-interview-software"],
  ["Message candidates on WhatsApp", "WhatsApp", "whatsapp-recruitment"],
  ["Find passive candidates", "LinkedIn Automation", null],
  ["Share a shortlist with a client", "Talent Pool", "talent-pool-software"],
  ["Run requirements, approvals, offers and joining", "AI Hiring Flow", "ai-recruitment-software"],
];

const availability = [
  { label: "Video Interviews", values: ["5 (one-time)", "25 / mo", "100 / mo", "250 / mo", "Unlimited"] },
  { label: "Assessments", values: ["5 (one-time)", "25 / mo", "100 / mo", "250 / mo", "Unlimited"] },
  { label: "Job Forms (active)", values: ["3", "20", "100", "Unlimited", "Unlimited"] },
  { label: "Talent Pool sharing", values: [false, false, true, true, true] },
  { label: "Bulk Resume Analyzer", values: [false, false, "500 batches / mo", "2,000 / mo", "Unlimited"] },
  { label: "Bulk Resume Editor", values: [false, false, "100 / mo", "Unlimited", "Unlimited"] },
  { label: "WhatsApp broadcasts, AI agent", values: [false, false, false, true, true] },
  { label: "AI Hiring Flow", values: [false, false, false, true, true] },
];

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo, "CollectionPage")} />
      <PageHero
        eyebrow="The platform"
        title={["The CareerFlix", "hiring platform"]}
        lead="Eight modules that work together, so every candidate moves through one workflow."
        actions={
          <>
            <ButtonLink href={site.links.demo} size="lg" play>
              Request a demo
            </ButtonLink>
            <ButtonLink href={site.links.pricing} variant="outline" size="lg">
              See pricing
            </ButtonLink>
            <WatchTour />
          </>
        }
      >
        <Stage width={1440} height={900} label="CareerFlix product tour" description="A recruiter invites a candidate, bulk-uploads 42 more, reviews AI-scored answers and shortlists the best candidate with a WhatsApp update.">
          <HeroTour />
        </Stage>
      </PageHero>
      <section className="pb-24">
        <div className="container-x">
          <h2 className="sr-only">Explore the modules</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 3) * 70}>
                <ModuleCard slug={m.slug} compact />
              </Reveal>
            ))}
            <Reveal className="flex h-full flex-col rounded-3xl border border-dashed border-line-2 bg-canvas-2 p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-white text-brand">
                <Icon name={linkedInModule.icon} className="size-5" />
              </span>
              <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-ink">{linkedInModule.name}</h3>
              <p className="mt-2.5 flex-1 leading-relaxed text-muted">{linkedInModule.short}</p>
              <span className="mt-5 text-sm font-semibold text-muted">Enabled per account by an administrator</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-canvas-2 py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Choose by goal" title="Start with" accent="what you need today" lead="Pick the modules you need today and add more as you grow." />
          <ul className="mx-auto mt-12 max-w-4xl divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
            {goals.map(([goal, mod, slug]) => (
              <li key={goal}>
                {slug ? (
                  <Link href={`/${slug}/`} className="group flex items-center justify-between gap-4 px-7 py-5 transition-colors hover:bg-brand-wash">
                    <span className="text-lg font-semibold text-ink">{goal}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold text-brand">
                      {mod} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ) : (
                  <div className="flex items-center justify-between gap-4 px-7 py-5">
                    <span className="text-lg font-semibold text-ink">{goal}</span>
                    <span className="text-sm font-semibold text-muted">{mod}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <PlanTable title="Module availability by plan" columns={planColumns} rows={availability} firstColLabel="Feature" highlight={2} />
          <p className="mt-5 text-sm text-muted">LinkedIn Automation: enabled per account by an administrator.</p>
        </div>
      </section>

      <CtaBand title="Not sure where to start?" body="Tell us how you hire today and we will suggest the right modules." secondary="contact" />
    </>
  );
}
