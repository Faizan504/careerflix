import { NextResponse } from "next/server";
import { fieldErrors, inquirySchema, type Inquiry } from "@/lib/forms";
import { emailConfigured, emailInquiry } from "@/lib/mailer";

export const runtime = "nodejs";

/* Very small in-memory rate limiter (per server instance). Use a shared store (e.g. Upstash/Redis) if you scale out. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = Number(process.env.FORMS_RATE_LIMIT || 5); // submissions per IP per window

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

/** Shape expected by the CareerFlix backend's ContactUsInqueries endpoint (same payload the live site sends). */
function toBackendPayload(i: Inquiry) {
  const base = {
    type: i.type,
    name: i.name,
    email: i.email,
    phone: i.phone || "",
    company: i.company || "",
    message: i.message,
    timezone: i.timezone || "",
    source: "website",
  };
  if (i.type === "demo") {
    return {
      ...base,
      subject: `Demo request — ${i.company}`,
      role: i.role || "",
      team_size: i.teamSize || "",
      preferred_date: i.date || "",
      preferred_time: i.time || "",
      modules: i.modules.join(", "),
    };
  }
  return { ...base, subject: `Website contact — ${i.interest || "General"}`, interest: i.interest || "" };
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, errors: { form: "Too many requests. Please try again in a few minutes." } }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Invalid request." } }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  // Honeypot filled → pretend success so bots learn nothing.
  if (parsed.data.website) return NextResponse.json({ ok: true });

  const inquiry = parsed.data;
  const api = process.env.CAREERFLIX_API_URL?.replace(/\/$/, "");
  const sendEmail = emailConfigured();

  if (!api && !sendEmail) {
    // Nothing configured (local development): accept and log so the flow can be tested end to end.
    console.info("[forms] no CAREERFLIX_API_URL or SMTP settings — inquiry accepted but not delivered:", inquiry.type, inquiry.email);
    return NextResponse.json({ ok: true, delivered: [] });
  }

  const tasks: Promise<string>[] = [];
  if (api) {
    tasks.push(
      fetch(`${api}/ContactUsInqueries/`, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(toBackendPayload(inquiry)),
        signal: AbortSignal.timeout(15000),
        cache: "no-store",
      }).then(async (res) => {
        if (!res.ok) throw new Error(`backend responded ${res.status}: ${await res.text().catch(() => "")}`);
        return "backend";
      }),
    );
  }
  if (sendEmail) {
    tasks.push(emailInquiry(inquiry, { ip, userAgent: req.headers.get("user-agent") || "" }).then(() => "email"));
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
  results.forEach((r) => r.status === "rejected" && console.error("[forms] delivery failed:", r.reason));

  // Succeed if at least one destination got it, so a visitor never loses their message.
  if (delivered.length) return NextResponse.json({ ok: true, delivered });
  return NextResponse.json({ ok: false, errors: { form: "We could not send your message. Please try again or email support@careerflix.com." } }, { status: 502 });
}
