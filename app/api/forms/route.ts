import { NextResponse } from "next/server";
import { fieldErrors, inquirySchema, type Inquiry } from "@/lib/forms";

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

  const api = process.env.CAREERFLIX_API_URL?.replace(/\/$/, "");
  if (!api) {
    // No backend configured (local development): accept and log so the flow can be tested end to end.
    console.info("[forms] CAREERFLIX_API_URL not set — inquiry accepted but not forwarded:", parsed.data.type, parsed.data.email);
    return NextResponse.json({ ok: true, forwarded: false });
  }

  try {
    const res = await fetch(`${api}/ContactUsInqueries/`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(toBackendPayload(parsed.data)),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("[forms] backend responded", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ ok: false, errors: { form: "We could not send your message. Please try again or email support@careerflix.com." } }, { status: 502 });
    }
    return NextResponse.json({ ok: true, forwarded: true });
  } catch (err) {
    console.error("[forms] backend unreachable", err);
    return NextResponse.json({ ok: false, errors: { form: "We could not send your message. Please try again or email support@careerflix.com." } }, { status: 502 });
  }
}
