import { ButtonLink } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedModules } from "@/components/sections/RelatedModules";
import { CtaBand } from "@/components/sections/CtaBand";
import { faqGroups } from "@/lib/content/pages";
import { JsonLd, faqJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "Frequently Asked Questions | CareerFlix",
  description: "Answers about CareerFlix hiring software — video interviews, skills assessments, AI scoring, WhatsApp outreach, plans, billing and security.",
  path: "/faq/",
};

export const metadata = pageMetadata(seo);

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default function FaqPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <JsonLd data={faqJsonLd(faqGroups.flatMap((g) => g.items))} />
      <PageHero
        eyebrow="FAQ"
        title={["Answers to", "common questions"]}
        lead="Everything you need to know about CareerFlix modules, plans and data protection."
        actions={
          <ButtonLink href={site.links.contact} variant="outline" size="lg">
            Contact us
          </ButtonLink>
        }
      />
      <section className="pb-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.35fr_1fr]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {faqGroups.map((g) => (
                <li key={g.title}>
                  <a href={`#${slug(g.title)}`} className="block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink-2 hover:border-brand hover:text-brand lg:rounded-2xl">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {faqGroups.map((g) => (
              <Reveal key={g.title} as="section" className="scroll-mt-28" >
                <h2 id={slug(g.title)} className="display scroll-mt-28 text-3xl text-ink">{g.title}</h2>
                <div className="mt-6">
                  <Accordion items={g.items} defaultOpen={null} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <RelatedModules slugs={["one-way-video-interview-software", "whatsapp-recruitment", "ai-resume-screening-software"]} />
      <CtaBand title="Still have questions?" body="Our team is happy to help." primary={{ label: "Contact us", href: site.links.contact }} secondary="demo" />
    </>
  );
}
