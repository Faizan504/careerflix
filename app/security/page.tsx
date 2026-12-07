import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { Photo } from "@/components/sections/Photo";
import { StatsRow } from "@/components/sections/StatsRow";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { RelatedModules } from "@/components/sections/RelatedModules";
import { CtaBand } from "@/components/sections/CtaBand";
import { retention, securityFeatures, securityHandling, securityStats } from "@/lib/content/pages";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "CareerFlix Security and Candidate Data",
  description: "How CareerFlix protects hiring data — encryption, access controls, retention and responsible handling of candidate files and interviews.",
  path: "/security/",
};

export const metadata = pageMetadata(seo);

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <PageHero
        eyebrow="Security and data"
        title={["Built to protect", "candidate data"]}
        lead="Access control, protected sign-in, expiring links and clear retention, across every module."
        actions={
          <ButtonLink href={site.links.contact} size="lg" play>
            Contact us
          </ButtonLink>
        }
      >
        <Photo src="/images/laptop-point.jpg" alt="Two people reviewing information on a laptop" priority />
      </PageHero>
      <StatsRow stats={securityStats} />
      <FeatureGrid eyebrow="Protection" title="How we protect" accent="your data" items={securityFeatures} />
      <FeatureGrid eyebrow="Handling" title="Safe handling of" accent="files and data" items={securityHandling} tone="dark" />
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="display text-5xl text-ink">
              Data <span className="text-brand">retention</span>
            </h2>
            <dl className="mt-8 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
              {retention.map((r) => (
                <div key={r.label} className="grid gap-1 px-6 py-5 sm:grid-cols-2">
                  <dt className="font-semibold text-ink">{r.label}</dt>
                  <dd className="text-muted">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={100} className="rounded-[32px] bg-brand-wash p-8 sm:p-10">
            <h2 className="display text-4xl text-ink">Your responsibilities</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">
              As the employer you decide what candidate data to collect and you are responsible for having the right consent. CareerFlix acts as a processor of
              that data on your behalf.
            </p>
          </Reveal>
        </div>
      </section>
      <RelatedModules slugs={["talent-pool-software", "whatsapp-recruitment", "ai-recruitment-software"]} />
      <CtaBand title="Questions about security?" body="Talk to us about your data protection requirements." primary={{ label: "Contact us", href: site.links.contact }} secondary="demo" />
    </>
  );
}
