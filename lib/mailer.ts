import nodemailer, { type Transporter } from "nodemailer";
import type { Inquiry } from "./forms";

/**
 * Emails form submissions to your team over SMTP (works with Google Workspace/Gmail,
 * Microsoft 365/Outlook, Zoho, cPanel/host mail, SendGrid/Mailgun/SES SMTP, …).
 *
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS   – your mail server login
 *   FORMS_TO_EMAIL     – where submissions go (comma-separate several addresses)
 *   FORMS_FROM_EMAIL   – the sender, e.g. "CareerFlix Website <no-reply@careerflix.com>"
 *   FORMS_SEND_CONFIRMATION=true – also send the visitor a "we got your message" email
 */

let transporter: Transporter | null = null;

export function emailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.FORMS_TO_EMAIL);
}

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465, // 465 = TLS from the start; 587/25 = STARTTLS
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 15_000,
      socketTimeout: 20_000,
    });
  }
  return transporter;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(i: Inquiry): [string, string][] {
  const common: [string, string][] = [
    ["Name", i.name],
    ["Email", i.email],
    ["Phone", i.phone || "—"],
    ["Company", i.company || "—"],
  ];
  if (i.type === "demo") {
    return [
      ...common,
      ["Role", i.role || "—"],
      ["Team size", i.teamSize || "—"],
      ["Preferred date", i.date || "—"],
      ["Preferred time", i.time || "—"],
      ["Interested in", i.modules.length ? i.modules.join(", ") : "—"],
      ["Time zone", i.timezone || "—"],
    ];
  }
  return [...common, ["Interested in", i.interest || "—"], ["Time zone", i.timezone || "—"]];
}

function subject(i: Inquiry) {
  return i.type === "demo" ? `New demo request — ${i.name} (${i.company})` : `New website message — ${i.name}${i.interest ? ` · ${i.interest}` : ""}`;
}

export async function emailInquiry(i: Inquiry, meta: { ip: string; userAgent: string }) {
  const r = rows(i);
  const title = i.type === "demo" ? "New demo request" : "New contact message";
  const html = `
  <div style="font-family:Segoe UI,Arial,sans-serif;max-width:620px;margin:auto;color:#0f161e">
    <div style="background:#fe4d0e;color:#fff;padding:18px 24px;border-radius:14px 14px 0 0;font-size:18px;font-weight:700">${title}</div>
    <div style="border:1px solid #e5e4e1;border-top:0;border-radius:0 0 14px 14px;padding:20px 24px">
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${r.map(([k, v]) => `<tr><td style="padding:7px 0;color:#5f6873;width:150px;vertical-align:top">${esc(k)}</td><td style="padding:7px 0;font-weight:600">${k === "Email" ? `<a href="mailto:${esc(v)}" style="color:#c2410c">${esc(v)}</a>` : esc(v)}</td></tr>`).join("")}
      </table>
      <p style="margin:18px 0 6px;color:#5f6873;font-size:13px">${i.type === "demo" ? "What they are trying to solve" : "Message"}</p>
      <div style="background:#f7f5f1;border-radius:10px;padding:14px 16px;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(i.message)}</div>
      <p style="margin-top:18px;color:#8b9199;font-size:12px">Reply to this email to answer ${esc(i.name)} directly. · Sent from the careerflix.com ${i.type === "demo" ? "demo" : "contact"} form · IP ${esc(meta.ip)}</p>
    </div>
  </div>`;
  const text = `${title}\n\n${r.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${i.type === "demo" ? "What they are trying to solve" : "Message"}:\n${i.message}\n\nIP: ${meta.ip}\nBrowser: ${meta.userAgent}`;

  const from = process.env.FORMS_FROM_EMAIL || process.env.SMTP_USER!;
  const t = getTransporter();
  await t.sendMail({
    from,
    to: process.env.FORMS_TO_EMAIL,
    replyTo: `"${i.name.replace(/"/g, "")}" <${i.email}>`,
    subject: subject(i),
    text,
    html,
  });

  if (process.env.FORMS_SEND_CONFIRMATION === "true") {
    const first = i.name.split(" ")[0];
    const body =
      i.type === "demo"
        ? `Hi ${first},\n\nThanks for requesting a CareerFlix demo. We'll reply within one working day to confirm a time.\n\nIn the meantime you can start free at careerflix.com.\n\n— The CareerFlix team`
        : `Hi ${first},\n\nThanks for getting in touch with CareerFlix — we've received your message and will reply by email soon.\n\n— The CareerFlix team`;
    // A failed confirmation should never fail the submission itself.
    await t
      .sendMail({ from, to: i.email, replyTo: process.env.FORMS_TO_EMAIL?.split(",")[0], subject: i.type === "demo" ? "We got your demo request" : "We got your message", text: body })
      .catch((e) => console.error("[forms] confirmation email failed", e));
  }
}
