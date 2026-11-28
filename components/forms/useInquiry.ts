"use client";

import { useState } from "react";

type Status = "idle" | "busy" | "done" | "error";

export function useInquiry() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(payload: Record<string, unknown>) {
    setStatus("busy");
    setErrors({});
    try {
      const res = await fetch("/api/forms/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...payload, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "" }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string> };
      if (res.ok && data.ok) {
        setStatus("done");
        return true;
      }
      setErrors(data.errors ?? { form: "Could not send. Please try again." });
      setStatus("error");
    } catch {
      setErrors({ form: "Network error. Please check your connection and try again." });
      setStatus("error");
    }
    return false;
  }

  return { status, errors, submit };
}
