import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { Steps } from "@/components/sections/Steps";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedModules } from "@/components/sections/RelatedModules";
import { CtaBand } from "@/components/sections/CtaBand";
import { integrationAvailability, integrationFaq, integrations, webhookSteps } from "@/lib/content/pages";
import { JsonLd, breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "Recruitment Integrations and Webhooks | CareerFlix",
  description: "Connect CareerFlix to your tools with API keys and signed webhooks, so interview and assessment results reach your own systems.",
  path: "/recruitment-integrations-webhooks/",
};

export const metadata = pageMetadata(seo);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Integrations and API", path: "/recruitment-integrations-webhooks/" },
];

const sample = `POST /your-endpoint  HTTP/1.1
Content-Type: application/json
X-CareerFlix-Signature: t=1764320000,v1=5f2b…
{
  "event": "interview.completed",
  "interview": "Product Designer interview",
  "candidate": { "name": "Lian Chen", "email": "lian.chen@mail.com" },
  "score": 94
}`;

export default function IntegrationsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        eyebrow="Integrations and API"
        title={["Connect CareerFlix", "to your tools"]}
        lead="API keys and signed webhooks so interview and assessment results reach your own systems."
        crumbs={crumbs}
        actions={
          <>
            <ButtonLink href={site.links.contact} size="lg" play>
              Contact us
            </ButtonLink>
            <ButtonLink href={site.links.demo} variant="outline" size="lg">
              Request a demo
            </ButtonLink>
          </>
        }
      >
        <div className="overflow-hidden rounded-[28px] border border-line bg-ink text-left shadow-2xl">
          <div className="flex gap-1.5 border-b border-white/10 px-5 py-3">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs text-white/50">Illustrative webhook delivery</span>
          </div>
          <pre className="overflow-x-auto p-6 text-[13px] leading-relaxed text-white/85">
            <code>{sample}</code>
          </pre>
        </div>
      </PageHero>
      <FeatureGrid eyebrow="What you can connect" title="APIs, webhooks" accent="and messaging" items={integrations} />
      <Steps eyebrow="Set up a webhook" title="Four steps to" accent="your first webhook" steps={webhookSteps} />
      <section className="py-24">
        <div className="container-x">
          <Reveal>
            <h2 className="display text-4xl text-ink sm:text-5xl">Availability</h2>
            <dl className="mt-8 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
              {integrationAvailability.map((r) => (
                <div key={r.label} className="grid gap-1 px-6 py-5 sm:grid-cols-[0.4fr_1fr]">
                  <dt className="font-semibold text-ink">{r.label}</dt>
                  <dd className="text-muted">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
      <FaqSection title="Integration" accent="questions" items={integrationFaq} />
      <RelatedModules slugs={["ai-recruitment-software", "ai-resume-screening-software", "job-application-form-software"]} />
      <CtaBand title="Need a specific integration?" body="Tell us what you want to connect." primary={{ label: "Contact us", href: site.links.contact }} secondary="demo" />
    </>
  );
}
