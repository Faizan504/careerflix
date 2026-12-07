import type { Metadata } from "next";
import type { Module } from "./content/modules";
import { plans } from "./content/plans";
import { SITE_URL, site } from "./site";

/** Date the site content was last reviewed. Bump it when copy or prices change (used in sitemap + structured data). */
export const CONTENT_UPDATED = "2026-12-07";

/** Stable identifiers that tie the structured data on every page into one knowledge graph. */
export const IDS = {
  org: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  app: `${SITE_URL}/#software`,
};

export type PageSeo = { title: string; description: string; path: string };

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/* ------------------------------------------------------------ site graph */

export function siteGraph() {
  const paid = plans.filter((p) => p.monthly !== null);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": IDS.org,
        name: site.name,
        url: `${SITE_URL}/`,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
        email: site.supportEmail,
        description:
          "CareerFlix makes hiring software: one-way video interviews, skills assessments, job forms, a talent pool, WhatsApp messaging, AI resume screening, a resume editor and an AI hiring workflow.",
        contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail, availableLanguage: ["English"] }],
      },
      {
        "@type": "WebSite",
        "@id": IDS.website,
        url: `${SITE_URL}/`,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": IDS.org },
      },
      {
        "@type": "SoftwareApplication",
        "@id": IDS.app,
        name: site.name,
        url: `${SITE_URL}/`,
        description:
          "Hiring software that scores every video interview, skills assessment and resume automatically and keeps them on one candidate record, with job forms, a talent pool, WhatsApp messaging and an AI hiring workflow.",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Recruitment and candidate screening software",
        operatingSystem: "Web browser",
        publisher: { "@id": IDS.org },
        image: `${SITE_URL}/opengraph-image`,
        featureList: [
          "One-way video interviews with AI transcription and scoring",
          "Timed, auto-graded skills assessments",
          "Drag-and-drop job application forms",
          "Talent pool sharing with clients",
          "WhatsApp inbox, broadcasts and AI agent",
          "Bulk AI resume screening (50 CVs per batch)",
          "Bulk resume editor with branded templates",
          "AI hiring flow: requirements, approvals, offers and joining",
          "REST API and signed webhooks",
        ],
        offers: paid.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: String(p.monthly),
          priceCurrency: "USD",
          description: p.blurb,
          url: `${SITE_URL}/plans-and-pricing/`,
          ...(p.monthly ? { priceSpecification: { "@type": "UnitPriceSpecification", price: String(p.monthly), priceCurrency: "USD", unitCode: "MON", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } } : {}),
        })),
      },
    ],
  };
}

/* ------------------------------------------------------------ per page */

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage";

export function webPageJsonLd({ title, description, path }: PageSeo, type: PageType = "WebPage", extra: Record<string, unknown> = {}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type === "FAQPage" ? "WebPage" : type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": IDS.website },
    about: { "@id": IDS.app },
    publisher: { "@id": IDS.org },
    dateModified: CONTENT_UPDATED,
    primaryImageOfPage: { "@type": "ImageObject", url: `${url}opengraph-image` },
    ...extra,
  };
}

/** A product module (e.g. Video Interviews) described as part of the CareerFlix application, plus its how-it-works steps. */
export function moduleJsonLd(m: Module) {
  const url = `${SITE_URL}/${m.slug}/`;
  // Which plans include this module. Tables are either plan-per-row, or feature-per-row with one column per plan.
  const planNames = plans.map((p) => p.name);
  const byColumn = m.planTable.columns[0] === planNames[0];
  const includedPlans = plans.filter((p, i) =>
    byColumn ? m.planTable.rows.some((r) => r.values[i] !== false) : m.planTable.rows.some((r) => r.label === p.name && r.values[0] !== false),
  );
  const prices = includedPlans.filter((p) => p.monthly !== null).map((p) => p.monthly!);
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${url}#software`,
      name: `CareerFlix ${m.name}`,
      url,
      description: m.summary,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: m.meta.title.split("|")[0].trim(),
      operatingSystem: "Web browser",
      isPartOf: { "@id": IDS.app },
      publisher: { "@id": IDS.org },
      featureList: m.features.map((f) => `${f.title}: ${f.body}`),
      image: `${url}opengraph-image`,
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: String(prices.length ? Math.min(...prices) : 199),
        highPrice: String(prices.length ? Math.max(...prices) : 199),
        offerCount: includedPlans.length,
        url: `${SITE_URL}/plans-and-pricing/`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: `How ${m.name} works in CareerFlix`,
      description: m.lead,
      step: m.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body, url: `${url}#how-it-works` })),
    },
  ];
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: `${SITE_URL}${t.path}` })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
