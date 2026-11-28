"use client";

import { useSearchParams } from "next/navigation";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { CONTACT_INTERESTS } from "@/lib/forms";
import { buttonClass } from "@/components/ui/Button";
import { Field, Honeypot, inputClass } from "./Field";
import { useInquiry } from "./useInquiry";

export function ContactForm() {
  const { status, errors, submit } = useInquiry();
  const params = useSearchParams();
  const preset = params.get("topic") === "enterprise" ? "Enterprise plan" : "";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await submit({
      type: "contact",
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      company: fd.get("company"),
      interest: fd.get("interest"),
      message: fd.get("message"),
      website: fd.get("website"),
    });
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-[28px] border border-line bg-white p-10 text-center">
        <CircleCheck className="mx-auto size-12 text-success" />
        <h3 className="display mt-5 text-3xl text-ink">Message sent.</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">Thanks for getting in touch — the team will reply by email.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k];
  const aria = (k: string) => ({ "aria-invalid": !!err(k) || undefined, "aria-describedby": err(k) ? `${k}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-[28px] border border-line bg-white p-6 sm:p-10">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required error={err("name")}>
          <input id="name" name="name" autoComplete="name" required className={inputClass} {...aria("name")} />
        </Field>
        <Field label="Work email" name="email" required error={err("email")}>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} {...aria("email")} />
        </Field>
        <Field label="Phone" name="phone" error={err("phone")}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} {...aria("phone")} />
        </Field>
        <Field label="Company" name="company" error={err("company")}>
          <input id="company" name="company" autoComplete="organization" className={inputClass} />
        </Field>
        <Field label="I am interested in" name="interest" error={err("interest")} className="sm:col-span-2">
          <select id="interest" name="interest" defaultValue={preset} className={inputClass}>
            <option value="">Choose one…</option>
            {CONTACT_INTERESTS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Message" name="message" required error={err("message")} className="mt-5">
        <textarea id="message" name="message" rows={5} required className={inputClass} {...aria("message")} />
      </Field>
      {err("form") && (
        <p role="alert" className="mt-5 rounded-xl bg-[#fde2e2] px-4 py-3 text-sm text-[#b42318]">
          {err("form")}
        </p>
      )}
      <button type="submit" disabled={status === "busy"} className={buttonClass("brand", "lg", "mt-7 w-full sm:w-auto")}>
        {status === "busy" ? (
          <>
            <LoaderCircle className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}
