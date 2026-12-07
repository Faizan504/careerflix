import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Assistants that fetch pages to answer a user's question or cite sources (GEO: these should reach the site). */
const AI_ANSWER_BOTS = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "DuckAssistBot", "MistralAI-User"];
/** Crawlers that collect content to train models. careerflix.com currently blocks these; set ALLOW_AI_TRAINING=true to allow them. */
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent", "Bytespider"];

const PRIVATE = ["/api/", "/portal/", "/admin"];

export default function robots(): MetadataRoute.Robots {
  const allowTraining = process.env.ALLOW_AI_TRAINING === "true";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_ANSWER_BOTS, allow: "/", disallow: PRIVATE },
      allowTraining ? { userAgent: AI_TRAINING_BOTS, allow: "/", disallow: PRIVATE } : { userAgent: AI_TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
