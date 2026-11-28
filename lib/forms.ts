import { z } from "zod";

export const TEAM_SIZES = ["1–10", "11–50", "51–200", "201–1000", "1000+"] as const;
export const DEMO_TIMES = ["09:00 – 10:00", "10:00 – 11:00", "11:00 – 12:00", "13:00 – 14:00", "14:00 – 15:00", "15:00 – 16:00", "16:00 – 17:00"] as const;
export const DEMO_MODULES = ["Video Interviews", "Assessments", "Job Forms", "Talent Pool", "Resume Analyser", "Bulk Resume Editor", "API / Integrations"] as const;
export const CONTACT_INTERESTS = [
  "Video Interviews",
  "Assessments",
  "Talent Pool",
  "WhatsApp",
  "LinkedIn Automation",
  "Bulk Resume Analyzer",
  "Bulk Resume Editor",
  "AI Hiring Flow",
  "Enterprise plan",
  "Not sure",
] as const;

const name = z.string().trim().min(2, "Please enter your name").max(100);
const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(160);
const phone = z
  .string()
  .trim()
  .max(30)
  .regex(/^[+()\d\s-]{6,}$/, "Please enter a valid phone number");
const optional = (s: z.ZodString) => s.optional().or(z.literal(""));

export const demoSchema = z.object({
  type: z.literal("demo"),
  name,
  phone,
  email,
  company: z.string().trim().min(1, "Please enter your company").max(120),
  role: optional(z.string().trim().max(100)),
  teamSize: z.enum(TEAM_SIZES).optional().or(z.literal("")),
  date: optional(z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date")),
  time: z.enum(DEMO_TIMES).optional().or(z.literal("")),
  modules: z.array(z.enum(DEMO_MODULES)).max(DEMO_MODULES.length).default([]),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
  timezone: optional(z.string().max(64)),
  website: z.string().max(500).optional(), // honeypot — real users leave it empty; filled → silently dropped by the API
});

export const contactSchema = z.object({
  type: z.literal("contact"),
  name,
  email,
  phone: optional(phone),
  company: optional(z.string().trim().max(120)),
  interest: z.enum(CONTACT_INTERESTS).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
  timezone: optional(z.string().max(64)),
  website: z.string().max(500).optional(),
});

export const inquirySchema = z.discriminatedUnion("type", [demoSchema, contactSchema]);
export type Inquiry = z.infer<typeof inquirySchema>;

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
