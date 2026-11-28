"use client";

import { useEffect, useState } from "react";
import type { PersonKey } from "@/components/ui/Avatar";

/**
 * Simulated live activity for the marketing demos ("Happening now", module counters).
 * Starts after mount so server and client HTML match, then emits a new event every few seconds.
 * Swap `nextEvent` for a real feed (SSE / websocket from the CareerFlix API) when one exists.
 */
export type LiveEvent = { id: number; who: PersonKey; name: string; text: string; at: number };

const POOL: Omit<LiveEvent, "id" | "at">[] = [
  { who: "rupinder", name: "Rupinder", text: "finished her interview · scored 84" },
  { who: "dami", name: "Dami", text: "passed the assessment with 88%" },
  { who: "lian", name: "Lian", text: "was shortlisted for Product Designer" },
  { who: "theo", name: "Théo", text: "applied through the job form" },
  { who: "maya", name: "Maya", text: "got a WhatsApp invite to the final round" },
  { who: "elena", name: "Elena", text: "ranked #2 of 50 resumes" },
  { who: "ana", name: "Ana", text: "started her assessment" },
  { who: "jo", name: "Jo", text: "uploaded a CV to the Store Manager form" },
  { who: "sam", name: "Sam", text: "recorded 3 of 4 answers" },
  { who: "maya", name: "Maya", text: "scored 91 on the Product Designer interview" },
  { who: "theo", name: "Théo", text: "confirmed his details by secure link" },
  { who: "elena", name: "Elena", text: "accepted the interview slot on Thursday" },
];

export function seedEvents(n = 6): LiveEvent[] {
  return POOL.slice(0, n).map((e, i) => ({ ...e, id: i, at: 0 }));
}

export function useLiveFeed(intervalMs = 4000, size = 6) {
  const [events, setEvents] = useState<LiveEvent[]>(() => seedEvents(size));
  const [now, setNow] = useState(0);
  useEffect(() => {
    let i = size;
    const start = Date.now();
    setNow(start);
    setEvents((ev) => ev.map((e, k) => ({ ...e, at: start - (k + 1) * 47_000 })));
    const id = setInterval(() => {
      const base = POOL[i % POOL.length];
      i += 1;
      const at = Date.now();
      setNow(at);
      setEvents((ev) => [{ ...base, id: i, at }, ...ev].slice(0, size));
    }, intervalMs);
    const clock = setInterval(() => setNow(Date.now()), 15_000);
    return () => {
      clearInterval(id);
      clearInterval(clock);
    };
  }, [intervalMs, size]);
  return { events, now };
}

export function ago(at: number, now: number) {
  if (!at || !now) return "";
  const s = Math.max(0, Math.round((now - at) / 1000));
  if (s < 10) return "just now";
  if (s < 60) return `${s}s ago`;
  return `${Math.round(s / 60)}m ago`;
}

/** A number that drifts upward over time, for live counters. */
export function useLiveCount(base: number, everyMs = 2500, maxStep = 2) {
  const [n, setN] = useState(base);
  useEffect(() => {
    const id = setInterval(() => setN((x) => x + 1 + Math.floor(Math.random() * maxStep)), everyMs);
    return () => clearInterval(id);
  }, [everyMs, maxStep]);
  return n;
}
