"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { DEMO_MODULES, DEMO_TIMES, TEAM_SIZES } from "@/lib/forms";
import { buttonClass } from "@/components/ui/Button";
import { Field, Honeypot, inputClass } from "./Field";
import { useInquiry } from "./useInquiry";

export function DemoForm() {
  const { status, errors, submit } = useInquiry();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await submit({
      type: "demo",
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email"),
      company: fd.get("company"),
      role: fd.get("role"),
      teamSize: fd.get("teamSize"),
      date: fd.get("date"),
      time: fd.get("time"),
      modules: fd.getAll("modules"),
      message: fd.get("message"),
      website: fd.get("website"),
    });
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-[28px] border border-line bg-white p-10 text-center">
        <CircleCheck className="mx-auto size-12 text-success" />
        <h3 className="display mt-5 text-3xl text-ink">Thanks — your demo request is in.</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">We will reply within one working day to confirm a time. Check your inbox (and spam folder) for our email.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k];
  const aria = (k: string) => ({ "aria-invalid": !!err(k) || undefined, "aria-describedby": err(k) ? `${k}-error` : undefined });
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-[28px] border border-line bg-white p-6 sm:p-10">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required error={err("name")}>
          <input id="name" name="name" autoComplete="name" required className={inputClass} {...aria("name")} />
        </Field>
        <Field label="Phone" name="phone" required error={err("phone")}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required className={inputClass} {...aria("phone")} />
        </Field>
        <Field label="Work email" name="email" required error={err("email")}>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} {...aria("email")} />
        </Field>
        <Field label="Company" name="company" required error={err("company")}>
          <input id="company" name="company" autoComplete="organization" required className={inputClass} {...aria("company")} />
        </Field>
        <Field label="Your role" name="role" error={err("role")}>
          <input id="role" name="role" autoComplete="organization-title" className={inputClass} />
        </Field>
        <Field label="Team size" name="teamSize" error={err("teamSize")}>
          <select id="teamSize" name="teamSize" defaultValue="" className={inputClass}>
            <option value="">Select team size…</option>
            {TEAM_SIZES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred date" name="date" error={err("date")}>
          <input id="date" name="date" type="date" min={today} className={inputClass} />
        </Field>
        <Field label="Preferred time" name="time" error={err("time")}>
          <select id="time" name="time" defaultValue="" className={inputClass}>
            <option value="">Any time…</option>
            {DEMO_TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-ink">
          What would you like to see? <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {DEMO_MODULES.map((m) => (
            <label key={m} className="cursor-pointer">
              <input type="checkbox" name="modules" value={m} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-2 transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand">
                {m}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="What are you trying to solve?" name="message" required error={err("message")} className="mt-6">
        <textarea id="message" name="message" rows={4} required className={inputClass} {...aria("message")} />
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
          "Book my demo"
        )}
      </button>
      <p className="mt-4 text-sm text-muted">We only use your details to arrange the demo. No spam, ever.</p>
    </form>
  );
}
