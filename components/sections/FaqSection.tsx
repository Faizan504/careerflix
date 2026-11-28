import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd, faqJsonLd } from "@/lib/seo";

export function FaqSection({
  id = "faq",
  title = "Questions,",
  accent = "answered",
  lead = "Still unsure? Book a demo and we’ll walk through your hiring process with you.",
  items,
  schema = true,
}: {
  id?: string;
  title?: string;
  accent?: string;
  lead?: string;
  items: AccordionItem[];
  schema?: boolean;
}) {
  return (
    <section id={id} className="py-24 sm:py-28">
      {schema && <JsonLd data={faqJsonLd(items)} />}
      <div className="container-x grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="display mt-5 text-5xl text-ink sm:text-6xl">
            {title}
            <span className="block text-brand">{accent}</span>
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted">{lead}</p>
          <ButtonLink href="/request-demo/" variant="ink" className="mt-8">
            Book a demo
          </ButtonLink>
        </Reveal>
        <Reveal delay={100}>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
