import type { MetadataRoute } from "next";
import { modules } from "@/lib/content/modules";
import { privacyPolicy, termsOfService } from "@/lib/content/pages";
import { CONTENT_UPDATED } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const legalDate = (d: string) => new Date(d).toISOString().slice(0, 10);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: [string, number, string?][] = [
    ["/", 1],
    ...modules.map((m) => [`/${m.slug}/`, 0.9] as [string, number]),
    ["/platform/", 0.8],
    ["/plans-and-pricing/", 0.9],
    ["/hiring-solutions/", 0.8],
    ["/request-demo/", 0.8],
    ["/faq/", 0.7],
    ["/security/", 0.6],
    ["/recruitment-integrations-webhooks/", 0.6],
    ["/about-careerflix/", 0.6],
    ["/contact/", 0.6],
    ["/privacy-policy/", 0.3, legalDate(privacyPolicy.effective)],
    ["/terms-and-conditions/", 0.3, legalDate(termsOfService.effective)],
  ];
  return entries.map(([path, priority, date]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: date ?? CONTENT_UPDATED,
    changeFrequency: priority >= 0.8 ? "weekly" : "monthly",
    priority,
    images: [`${SITE_URL}${path}opengraph-image`],
  }));
}
