import { ButtonLink } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ModuleCard, RelatedModules } from "@/components/sections/RelatedModules";
import { CtaBand } from "@/components/sections/CtaBand";
import { Photo } from "@/components/sections/Photo";
import { solutions } from "@/lib/content/pages";
import type { ModuleSlug } from "@/lib/content/modules";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "CareerFlix Solutions | Hiring Workflows by Team",
  description: "See how recruitment agencies, HR teams, hiring managers and high-volume recruiters run structured hiring with CareerFlix.",
  path: "/hiring-solutions/",
};

export const metadata = pageMetadata(seo);

const photos: Record<string, { src: string; alt: string }> = {
  "recruitment-agencies": { src: "/images/interview-desk.jpg", alt: "A recruiter interviewing a candidate across a desk" },
  "hr-teams": { src: "/images/team-meeting.jpg", alt: "An HR team meeting around a conference table" },
  "hiring-managers": { src: "/images/hiring-win.jpg", alt: "A hiring manager and colleague high-fiving at a desk" },
  "high-volume-hiring": { src: "/images/open-office.jpg", alt: "A busy open-plan office with people working at laptops" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <PageHero
        eyebrow="Solutions"
        title={["Hiring workflows", "for every team"]}
        lead="Whether you recruit for clients or hire for your own company, CareerFlix adapts to your process."
        actions={
          <>
            <ButtonLink href={site.links.demo} size="lg" play>
              Request a demo
            </ButtonLink>
            <ButtonLink href={site.links.pricing} variant="outline" size="lg">
              See pricing
            </ButtonLink>
          </>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="group rounded-3xl border border-line bg-white p-6 text-left transition-colors hover:border-brand/40">
              <span className="grid size-10 place-items-center rounded-2xl bg-brand-wash text-brand group-hover:bg-brand group-hover:text-white">
                <Icon name={s.icon} className="size-5" />
              </span>
              <p className="mt-4 font-bold text-ink">{s.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.short}</p>
            </a>
          ))}
        </div>
      </PageHero>

      {solutions.map((s, i) => (
        <section key={s.id} id={s.id} className={`scroll-mt-24 py-24 ${i % 2 ? "bg-canvas-2" : ""}`}>
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <p className="text-sm font-semibold text-brand">By team · {String(i + 1).padStart(2, "0")}</p>
              <h2 className="display mt-3 text-5xl text-ink">{s.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{s.text}</p>
              <CheckList items={s.bullets} className="mt-7" />
            </Reveal>
            <div className="space-y-4">
              <Photo src={photos[s.id].src} alt={photos[s.id].alt} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 640px, 100vw" />
              <div className="grid gap-4 sm:grid-cols-2">
                {s.modules.slice(0, 2).map((m, j) => (
                  <Reveal key={m} delay={j * 80}>
                    <ModuleCard slug={m as ModuleSlug} compact />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <RelatedModules slugs={["ai-resume-screening-software", "recruitment-resume-editor", "talent-pool-software"]} />
      <CtaBand title="Find the right workflow for your team" body="Tell us how you hire and we will map it to CareerFlix." secondary="contact" />
    </>
  );
}
