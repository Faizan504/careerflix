import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { DemoForm } from "@/components/forms/DemoForm";
import { Photo } from "@/components/sections/Photo";
import { WatchTour } from "@/components/home/WatchTour";
import { demoFaq } from "@/lib/content/pages";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const seo = {
  title: "Request a Demo | CareerFlix",
  description: "See CareerFlix in action. Book a short demo tailored to how your team hires and get answers on modules, setup and pricing.",
  path: "/request-demo/",
};

export const metadata = pageMetadata(seo);

const expect = [
  { title: "Tell us about your hiring", body: "A few questions about your team, roles and volume." },
  { title: "We show what fits", body: "A walkthrough of the modules that match your process, using realistic data." },
  { title: "Questions and next steps", body: "Pricing, setup, and a free account to try." },
];

const inDemo = [
  { icon: "user-round-check" as const, title: "Your use case", body: "See the modules that fit how you hire." },
  { icon: "workflow" as const, title: "A real workflow", body: "Follow a candidate from application to offer." },
  { icon: "message-square-text" as const, title: "Straight answers", body: "Pricing, setup and data protection questions answered." },
];

export default function RequestDemoPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <PageHero eyebrow="Request a demo" title={["See CareerFlix", "in action"]} lead="A short walkthrough tailored to how your team hires. We will reply within one working day." />
      <section id="book" className="pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-10">
            <Reveal>
              <h2 className="display text-3xl text-ink">What to expect</h2>
              <ol className="mt-6 space-y-5">
                {expect.map((e, i) => (
                  <li key={e.title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-bold text-ink">{e.title}</p>
                      <p className="mt-1 text-muted">{e.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Photo src="/images/laptop-talk.jpg" alt="A team talking through a product demo on a laptop" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 480px, 100vw" />
            <Reveal className="flex items-center justify-between gap-4 rounded-[28px] bg-white p-5 ring-1 ring-line">
              <p className="text-[15px] font-semibold text-ink">Can’t wait? Watch the product tour.</p>
              <WatchTour label="Watch" className="h-12" />
            </Reveal>
            <Reveal className="rounded-[28px] bg-ink p-7 text-white">
              <h2 className="text-xl font-bold">In your demo</h2>
              <ul className="mt-5 space-y-4">
                {inDemo.map((d) => (
                  <li key={d.title} className="flex gap-3">
                    <Icon name={d.icon} className="mt-0.5 size-5 shrink-0 text-brand-lift" />
                    <span>
                      <b className="block">{d.title}</b>
                      <span className="text-white/65">{d.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <h2 className="sr-only">Tell us about your hiring</h2>
            <DemoForm />
          </Reveal>
        </div>
      </section>
      <FaqSection title="Demo" accent="questions" items={demoFaq} />
    </>
  );
}
