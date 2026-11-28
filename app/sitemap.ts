import type { MetadataRoute } from "next";
import { modules } from "@/lib/content/modules";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    ["/", 1],
    ...modules.map((m) => [`/${m.slug}/`, 0.9] as const),
    ["/platform/", 0.8],
    ["/hiring-solutions/", 0.8],
    ["/plans-and-pricing/", 0.9],
    ["/request-demo/", 0.8],
    ["/faq/", 0.6],
    ["/security/", 0.6],
    ["/recruitment-integrations-webhooks/", 0.6],
    ["/about-careerflix/", 0.6],
    ["/contact/", 0.6],
    ["/privacy-policy/", 0.3],
    ["/terms-and-conditions/", 0.3],
  ] as const;
  return paths.map(([p, priority]) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly", priority }));
}
