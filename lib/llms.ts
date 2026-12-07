/**
 * llms.txt (https://llmstxt.org) — plain-markdown summaries of CareerFlix for AI assistants and answer engines.
 * Generated from the same content files as the website, so the facts never drift from the pages.
 */
import { linkedInModule, modules } from "./content/modules";
import { compareRows, planColumns, plans, formatPrice } from "./content/plans";
import {
  faqGroups, homeFaq, integrationAvailability, integrationFaq, integrations, pricingFaq, retention, securityFeatures, securityHandling, solutions,
  webhookSteps,
} from "./content/pages";
import { CONTENT_UPDATED } from "./seo";
import { SITE_URL, site } from "./site";

const u = (p: string) => `${SITE_URL}${p}`;
const cell = (v: string | boolean) => (v === true ? "Yes" : v === false ? "—" : v);
const table = (head: string[], rows: string[][]) =>
  [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

const SUMMARY =
  "CareerFlix is hiring software for recruitment agencies, HR teams and hiring managers. It combines one-way video interviews, skills assessments, job application forms, a shareable talent pool, WhatsApp messaging, AI resume screening, a bulk resume editor and an AI hiring workflow in one platform. Every interview, assessment and resume is scored automatically with the reasoning shown, and everything lands on one candidate record. People make the hiring decisions; the AI scores, summarises and explains. Plans start free and paid plans cost $19 to $199 per month (USD).";

export function llmsTxt() {
  return `# ${site.name}

> ${SUMMARY}

- Website: ${u("/")}
- Sign up (free plan, no card): ${site.links.signup}
- Contact: ${site.supportEmail}
- Last updated: ${CONTENT_UPDATED}

## Product
- [Platform overview](${u("/platform/")}): All eight modules, which goal each solves, and availability by plan.
${modules.map((m) => `- [${m.name}](${u(`/${m.slug}/`)}): ${m.summary}`).join("\n")}
- ${linkedInModule.name}: ${linkedInModule.short} Enabled per account by an administrator.

## Pricing
- [Plans and pricing](${u("/plans-and-pricing/")}): ${plans.map((p) => `${p.name} ${p.monthly === null ? "(custom)" : `${formatPrice(p.monthly)}/month`}`).join(", ")}. Yearly billing costs ten times the monthly price.

## Solutions
${solutions.map((s) => `- [${s.title}](${u(`/hiring-solutions/#${s.id}`)}): ${s.short}`).join("\n")}

## Trust and resources
- [Security and candidate data](${u("/security/")}): Role-based access, one-time-code sign-in, signed expiring links, encrypted secrets and data retention.
- [Integrations and API](${u("/recruitment-integrations-webhooks/")}): REST API keys and HMAC-signed webhooks for interview and assessment completion.
- [FAQ](${u("/faq/")}): Answers about candidates, plans, AI scoring, WhatsApp and data.
- [About](${u("/about-careerflix/")}) · [Request a demo](${u("/request-demo/")}) · [Contact](${u("/contact/")})
- [Privacy policy](${u("/privacy-policy/")}) · [Terms of service](${u("/terms-and-conditions/")})

## Optional
- [Full product details for AI assistants](${u("/llms-full.txt")}): every module's features, steps, limits and FAQs in one file.
`;
}

export function llmsFullTxt() {
  const out: string[] = [];
  out.push(`# ${site.name} — complete product information\n\n> ${SUMMARY}\n\nSource: ${u("/")} · Last updated: ${CONTENT_UPDATED} · Contact: ${site.supportEmail}`);

  out.push(`## Frequently asked questions\n\n${[...homeFaq].map((q) => `### ${q.q}\n${q.a}`).join("\n\n")}`);

  out.push(
    `## Plans and pricing\n\nURL: ${u("/plans-and-pricing/")}. All prices in US dollars. Yearly plans cost ten times the monthly price (two months free). Upgrades apply immediately and are prorated; downgrades apply at the next renewal.\n\n` +
      table(["Feature", ...planColumns], compareRows.map((r) => [r.feature, ...r.values.map(cell)])) +
      `\n\n${pricingFaq.map((q) => `**${q.q}** ${q.a}`).join("\n\n")}`,
  );

  for (const m of modules) {
    const parts = [
      `## ${m.name}\n\nURL: ${u(`/${m.slug}/`)}\n\n${m.summary}`,
      `Key numbers: ${m.stats.map((s) => `${s.value} — ${s.label}`).join("; ")}.`,
      m.problem.body.join("\n\n"),
      `### Features\n${m.features.map((f) => `- **${f.title}:** ${f.body}`).join("\n")}`,
      `### How it works\n${m.steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.body}`).join("\n")}`,
    ];
    if (m.extra) parts.push(`### ${m.extra.title}\n${m.extra.items.map((f) => `- **${f.title}:** ${f.body}`).join("\n")}`);
    parts.push(
      `### ${m.planTable.title}\n${m.planTable.note ? m.planTable.note + "\n\n" : ""}` +
        table(["", ...m.planTable.columns], m.planTable.rows.map((r) => [r.label, ...r.values.map(cell)])),
    );
    parts.push(`### Questions\n${m.faq.map((q) => `**${q.q}** ${q.a}`).join("\n\n")}`);
    out.push(parts.join("\n\n"));
  }

  out.push(`## ${linkedInModule.name}\n\n${linkedInModule.short} Enabled per account by an administrator.`);

  out.push(
    `## Solutions by team\n\nURL: ${u("/hiring-solutions/")}\n\n` +
      solutions.map((s) => `### ${s.title}\n${s.text}\n${s.bullets.map((b) => `- ${b}`).join("\n")}`).join("\n\n"),
  );

  out.push(
    `## Security and candidate data\n\nURL: ${u("/security/")}\n\n` +
      [...securityFeatures, ...securityHandling].map((f) => `- **${f.title}:** ${f.body}`).join("\n") +
      `\n\n### Data retention\n${retention.map((r) => `- ${r.label}: ${r.value}`).join("\n")}\n\nThe employer decides what candidate data to collect and is responsible for consent; CareerFlix acts as a processor on the employer's behalf.`,
  );

  out.push(
    `## Integrations and API\n\nURL: ${u("/recruitment-integrations-webhooks/")}\n\n` +
      integrations.map((f) => `- **${f.title}:** ${f.body}`).join("\n") +
      `\n\n### Setting up a webhook\n${webhookSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}` +
      `\n\n### Availability\n${integrationAvailability.map((r) => `- ${r.label}: ${r.value}`).join("\n")}` +
      `\n\n${integrationFaq.map((q) => `**${q.q}** ${q.a}`).join("\n\n")}`,
  );

  out.push(`## More answers\n\n${faqGroups.map((g) => `### ${g.title}\n${g.items.map((q) => `**${q.q}** ${q.a}`).join("\n\n")}`).join("\n\n")}`);

  out.push(`## Contact\n\n- Email: ${site.supportEmail}\n- Request a demo: ${u("/request-demo/")}\n- Start free: ${site.links.signup}`);
  return out.join("\n\n") + "\n";
}
