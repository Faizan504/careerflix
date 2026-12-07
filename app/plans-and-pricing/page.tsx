import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCards } from "@/components/pricing/PricingCards";
import { PlanTable } from "@/components/sections/PlanTable";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedModules } from "@/components/sections/RelatedModules";
import { CtaBand } from "@/components/sections/CtaBand";
import { compareRows, planColumns } from "@/lib/content/plans";
import { pricingFaq } from "@/lib/content/pages";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "CareerFlix Pricing | Hiring Software Plans",
  description: "CareerFlix pricing for hiring teams. Simple plans for video interviews, assessments, resume screening and AI hiring — start free, upgrade when ready.",
  path: "/plans-and-pricing/",
};

export const metadata = pageMetadata(seo);


export default function PricingPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <PageHero
        eyebrow="Pricing"
        title={["Simple plans that", "grow with your hiring"]}
        lead="Start free. Upgrade when you need more. Pay monthly or yearly. All prices in USD."
        actions={
          <>
            <ButtonLink href={site.links.signup} size="lg" play>
              Start free
            </ButtonLink>
            <ButtonLink href={site.links.demo} variant="outline" size="lg">
              Request a demo
            </ButtonLink>
          </>
        }
      />
      <section className="pb-24">
        <div className="container-x">
          <PricingCards />
        </div>
      </section>
      <section id="compare" className="scroll-mt-24 pb-24">
        <div className="container-x">
          <PlanTable title="Compare plans" columns={planColumns.map((c) => (c === "Professional" ? "Professional (most popular)" : c))} rows={compareRows.map((r) => ({ label: r.feature, values: r.values }))} firstColLabel="Feature" highlight={2} />
        </div>
      </section>
      <FeatureGrid
        eyebrow="Billing"
        title="Billing"
        accent="made easy"
        items={[
          { icon: "calendar-clock", title: "Monthly or yearly", body: "Choose monthly, or yearly for the equivalent of two months free." },
          { icon: "trending-up", title: "Upgrade any time", body: "Upgrades take effect immediately and are prorated. Downgrades take effect at your next renewal." },
          { icon: "credit-card", title: "Invoices and billing portal", body: "Download invoices and manage your payment details in a secure billing portal." },
        ]}
      />
      <FaqSection title="Pricing" accent="questions" items={pricingFaq} />
      <RelatedModules slugs={["one-way-video-interview-software", "skills-assessment-software", "ai-recruitment-software"]} />
      <CtaBand title="Start free today" body="Create an account in minutes, or talk to us about the right plan." primary={{ label: "Start free", href: site.links.signup }} secondary="contact" />
    </>
  );
}
