import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { StatsRow } from "@/components/sections/StatsRow";
import { ChipMarquee } from "@/components/sections/Marquee";
import { ProblemSplit } from "@/components/sections/ProblemSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { Steps } from "@/components/sections/Steps";
import { PlanTable } from "@/components/sections/PlanTable";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedModules } from "@/components/sections/RelatedModules";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductScene } from "@/components/tour/ProductScene";
import { WatchTour } from "@/components/home/WatchTour";
import { modules, moduleBySlug, type ModuleSlug } from "@/lib/content/modules";
import { JsonLd, breadcrumbJsonLd, moduleJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const m = moduleBySlug[slug as ModuleSlug];
  if (!m) return {};
  return pageMetadata({ ...m.meta, path: `/${m.slug}/` });
}

export default async function ModulePage({ params }: Props) {
  const { slug } = await params;
  const m = moduleBySlug[slug as ModuleSlug];
  if (!m) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Platform", path: "/platform/" },
    { name: m.name, path: `/${m.slug}/` },
  ];
  // The plan tables whose first column is the plan name vs. a feature name
  const featureFirst = m.planTable.columns[0] === "Free Starter";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webPageJsonLd({ ...m.meta, path: `/${m.slug}/` }, "WebPage", { breadcrumb: breadcrumbJsonLd(crumbs) })} />
      {moduleJsonLd(m).map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <PageHero
        eyebrow={m.eyebrow}
        title={m.title}
        lead={m.lead}
        crumbs={crumbs}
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
        <div className={m.mock === "hiring-flow" ? "mx-auto max-w-3xl" : ""}>
          <ProductScene kind={m.mock} label={`${m.name} in CareerFlix`} description={m.lead} />
        </div>
      </PageHero>

      <StatsRow stats={m.stats} />
      <ChipMarquee chips={m.features.map((f) => f.title)} />

      <ProblemSplit title={m.problem.title} body={m.problem.body} media={m.media} />

      <FeatureGrid eyebrow={m.name} title={m.featuresTitle} items={m.features} />

      <Steps title="From set-up" accent="to shortlist" steps={m.steps} />

      {m.extra && <FeatureGrid eyebrow="Built in" title={m.extra.title} items={m.extra.items} tone="dark" />}

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <PlanTable
            title={m.planTable.title}
            note={m.planTable.note}
            columns={m.planTable.columns}
            rows={m.planTable.rows}
            firstColLabel={featureFirst ? "Feature" : "Plan"}
            highlight={featureFirst ? 2 : undefined}
          />
          <p className="mt-5 text-sm text-muted">
            All prices in USD.{" "}
            <a href={site.links.pricing} className="font-semibold text-brand hover:underline">
              Compare every plan
            </a>
          </p>
        </div>
      </section>

      <FaqSection title={`${m.name}`} accent="questions" items={m.faq} />
      <RelatedModules slugs={m.related} />
      <CtaBand title={m.cta.title} body={m.cta.body} secondary={m.cta.secondary} />
    </>
  );
}
