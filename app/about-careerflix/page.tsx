import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ModuleCard } from "@/components/sections/RelatedModules";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/sections/Photo";
import { modules } from "@/lib/content/modules";
import { howWeWork, values } from "@/lib/content/pages";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "About CareerFlix | Clear, Fair and Fast Hiring Software",
  description: "CareerFlix helps hiring teams find, assess and hire people faster with video interviews, assessments, resume screening and an AI hiring workflow.",
  path: "/about-careerflix/",
};

export const metadata = pageMetadata(seo);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo, "AboutPage")} />
      <PageHero
        eyebrow="About CareerFlix"
        title={["Hiring should feel", "clear, fair and fast"]}
        lead="CareerFlix helps teams find, assess and hire people with less manual work and better decisions."
        actions={
          <>
            <ButtonLink href={site.links.demo} size="lg" play>
              Request a demo
            </ButtonLink>
            <ButtonLink href={site.links.contact} variant="outline" size="lg">
              Contact us
            </ButtonLink>
          </>
        }
      >
        <Photo src="/images/team-laptops.jpg" alt="The team working together around a shared table" priority focus="50% 80%" />
      </PageHero>
      <section className="pb-24">
        <div className="container-x">
          <Reveal className="rounded-[40px] bg-ink px-8 py-14 text-center sm:px-16">
            <p className="display mx-auto max-w-4xl text-balance text-3xl text-white sm:text-5xl">
              Everyone knows where a candidate stands. <span className="text-brand-lift">Every candidate gets the same chance</span> and people make the decisions.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="py-16">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display text-5xl text-ink">
              Our <span className="text-brand">story</span>
            </h2>
            <Photo src="/images/planning-wall.jpg" alt="A team planning a hiring process with sticky notes on a wall" className="mt-8" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
          <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Hiring is one of the most important things a company does, and one of the most time-consuming. Recruiters juggle spreadsheets, inboxes, phone
              screens and chat messages, while candidates wait for answers.
            </p>
            <p>
              CareerFlix brings the pieces together: applications, resume screening, assessments, video interviews, messaging and an end-to-end hiring
              workflow, so teams can spend their time on people, not admin.
            </p>
          </Reveal>
        </div>
      </section>
      <FeatureGrid eyebrow="What we believe" title="Three principles" accent="behind every feature" items={values} />
      <section className="bg-canvas-2 py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="What we build" title="Eight modules," accent="one candidate record" />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {modules.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 4) * 60}>
                <ModuleCard slug={m.slug} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FeatureGrid eyebrow="How we work" title="Practical AI," accent="people in charge" items={howWeWork} tone="dark" />
      <div className="h-24" />
      <CtaBand title="Let us help you hire better" body="Talk to the team or book a demo." secondary="contact" />
    </>
  );
}
