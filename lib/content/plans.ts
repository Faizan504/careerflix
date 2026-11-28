/**
 * Plans & limits — single source of truth for every pricing card, comparison
 * table and per-module "by plan" table on the site. Values mirror careerflix.com/plans-and-pricing.
 */
export type PlanId = "free" | "basic" | "professional" | "premium" | "enterprise";

export type Plan = {
  id: PlanId;
  name: string;
  monthly: number | null; // USD, null = contact sales
  yearly: number | null; // USD per year (10× monthly = two months free)
  blurb: string;
  highlights: string[];
  cta: { label: string; kind: "signup" | "demo" | "contact" };
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free Starter",
    monthly: 0,
    yearly: 0,
    blurb: "Try CareerFlix with a small allowance of interviews, assessments and job forms.",
    highlights: [
      "Interviews + invitations: 5 each (one-time)",
      "Assessments + invitations: 5 each (one-time)",
      "Active job forms: 3",
      "No card, never expires",
    ],
    cta: { label: "Start free", kind: "signup" },
  },
  {
    id: "basic",
    name: "Basic",
    monthly: 19,
    yearly: 190,
    blurb: "For a small team running its first structured process.",
    highlights: [
      "Interviews + invitations: 25 each / month",
      "Assessments + invitations: 25 each / month",
      "Active job forms: 20",
      "Team members (on top of the owner): 1",
    ],
    cta: { label: "Get started", kind: "signup" },
  },
  {
    id: "professional",
    name: "Professional",
    monthly: 79,
    yearly: 790,
    popular: true,
    blurb: "For growing teams: higher limits, resume tools, talent pool sharing, API keys and webhooks.",
    highlights: [
      "Interviews + invitations: 100 each / month",
      "Assessments + invitations: 100 each / month",
      "Active job forms: 100",
      "Team members (on top of the owner): 4",
      "Bulk Resume Analyzer: 500 batches / month",
      "Bulk Resume Editor: 100 batches / month",
      "Talent Pool sharing, API keys & webhooks",
    ],
    cta: { label: "Get started", kind: "signup" },
  },
  {
    id: "premium",
    name: "Premium AI",
    monthly: 199,
    yearly: 1990,
    blurb: "The full platform: AI Hiring Flow and the WhatsApp suite with generous limits.",
    highlights: [
      "Interviews + invitations: 250 each / month",
      "Assessments + invitations: 250 each / month",
      "Active job forms: Unlimited (fair use)",
      "Team members (on top of the owner): 9",
      "Bulk Resume Analyzer: 2,000 batches / month",
      "Bulk Resume Editor: Unlimited",
      "AI Hiring Flow",
      "WhatsApp broadcasts, AI agent & AI assist",
    ],
    cta: { label: "Get started", kind: "signup" },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: null,
    yearly: null,
    blurb: "Unlimited use, custom seats, quotas, integrations and support, agreed by contract.",
    highlights: [],
    cta: { label: "Contact sales", kind: "contact" },
  },
];

export const planColumns = plans.map((p) => p.name);

/** `true` → check, `false` → dash, string → shown as-is */
export type Cell = string | boolean;
export type CompareRow = { feature: string; values: [Cell, Cell, Cell, Cell, Cell] };

export const compareRows: CompareRow[] = [
  { feature: "Monthly price", values: ["$0", "$19", "$79", "$199", "Contact sales"] },
  { feature: "Yearly price", values: [false, "$190", "$790", "$1,990", "Contact sales"] },
  { feature: "Interviews + invitations", values: ["5 each (one-time)", "25 each / month", "100 each / month", "250 each / month", "Unlimited"] },
  { feature: "Assessments + invitations", values: ["5 each (one-time)", "25 each / month", "100 each / month", "250 each / month", "Unlimited"] },
  { feature: "Active job forms", values: ["3", "20", "100", "Unlimited (fair use)", "Unlimited"] },
  { feature: "Team members (on top of the owner)", values: [false, "1", "4", "9", "Unlimited"] },
  { feature: "Bulk Resume Analyzer", values: [false, false, "500 batches / month", "2,000 batches / month", "Unlimited"] },
  { feature: "Bulk Resume Editor", values: [false, false, "100 batches / month", "Unlimited", "Unlimited"] },
  { feature: "Talent Pool sharing", values: [false, false, true, true, true] },
  { feature: "API keys and webhooks", values: [false, false, true, true, true] },
  { feature: "WhatsApp broadcasts, AI agent, AI assist", values: [false, false, false, true, true] },
  { feature: "AI Hiring Flow", values: [false, false, false, true, true] },
];

export function formatPrice(n: number | null) {
  if (n === null) return "Custom";
  return `$${n.toLocaleString("en-US")}`;
}
