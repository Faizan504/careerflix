import { Accordion } from "@/components/ui/Accordion";
import { Words } from "@/components/motion/Words";
import { homeFaq } from "@/lib/content/pages";
import { JsonLd, faqJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { Pill } from "./Bits";
import { BrandButton } from "./BrandButton";

export function HomeFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-20 sm:py-28">
      <JsonLd data={faqJsonLd(homeFaq)} />
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Pill>FAQ</Pill>
            <h2 id="faq-title" className="mt-5 text-display-l text-ink">
              <Words parts={[{ text: "Questions," }, { text: "answered", accent: true }]} />
            </h2>
            <p data-reveal="up" style={{ "--d": "120ms" } as React.CSSProperties} className="text-lede mt-5 max-w-sm text-ink-2">
              Still unsure? Book a demo and we’ll walk through your hiring process with you.
            </p>
            <div data-reveal="up" style={{ "--d": "200ms" } as React.CSSProperties} className="mt-7">
              <BrandButton href={site.links.demo} variant="ink">
                Book a demo
              </BrandButton>
            </div>
          </div>
        </div>
        <div data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className="lg:col-span-8">
          <Accordion items={homeFaq} />
        </div>
      </div>
    </section>
  );
}
