"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Avatar, type PersonKey } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { site } from "@/lib/site";

const tabs = [
  {
    title: "Growing teams",
    heading: "Hire without a hiring department",
    body: "Post a role, send one link and let CareerFlix run the first rounds. You only meet the people worth meeting.",
    points: ["One link replaces a week of scheduling", "Every applicant scored, with the reason shown", "Start on the Free plan — no card needed"],
    cta: { label: "Start free trial", href: site.links.signup },
    panel: { title: "This week · Product Designer", stats: [["42", "Candidates screened"], ["0", "Calls booked"], ["3", "Shortlisted"]] },
  },
  {
    title: "HR teams",
    heading: "The same fair process for every role",
    body: "Structured question sets, timed assessments and knock-out questions keep screening consistent, while roles and permissions keep each teammate to what they need.",
    points: ["Question templates and your own question bank", "Team roles, ratings and shared shortlists", "Reports, exports and webhooks into your HR stack"],
    cta: { label: "Book a demo", href: site.links.demo },
    panel: { title: "This month · 12 open roles", stats: [["318", "Candidates assessed"], ["100%", "Same questions"], ["24", "Shortlisted"]] },
  },
  {
    title: "Recruitment agencies",
    heading: "Screen for every client at once",
    body: "Bulk-invite by CSV, rank 50 resumes in one batch, and send clients a clean branded CV — or the candidate’s full record through a secure link.",
    points: ["Bulk CSV invites with automatic reminders", "Up to 50 resumes ranked per batch", "Branded CVs and secure share links"],
    cta: { label: "Book a demo", href: site.links.demo },
    panel: { title: "Client · Acme Studio", stats: [["50", "Resumes ranked"], ["8", "Branded CVs sent"], ["2", "Interviews requested"]] },
  },
  {
    title: "Candidates",
    heading: "Interview on your own schedule",
    body: "No calls to book and nothing to install. Open the link, take a moment to think, record when it suits you, and follow every application in one place.",
    points: ["Record on your phone or laptop", "Thinking time and a retake on each answer", "Track applications with your candidate login"],
    cta: { label: "Candidate login", href: site.links.candidateLogin },
    panel: { title: "Your applications", stats: [["3", "Applications"], ["2", "Interviews recorded"], ["1", "Shortlisted"]] },
  },
];

const worth: [PersonKey, string, number][] = [
  ["lian", "Lian Chen", 94],
  ["elena", "Elena Vargas", 92],
  ["rupinder", "Rupinder Kaur", 91],
];

export function Audiences() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
      <div role="tablist" aria-label="Who it’s for">
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <div key={t.title} className={`border-b border-line ${on ? "border-t-2 border-t-brand" : ""}`}>
              <button
                role="tab"
                id={`aud-tab-${i}`}
                aria-selected={on}
                aria-controls="aud-panel"
                onClick={() => setActive(i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className={`display text-3xl transition-colors sm:text-4xl ${on ? "text-ink" : "text-muted-2 hover:text-ink-2"}`}>{t.title}</span>
                <span className={`grid size-10 place-items-center rounded-full transition-colors ${on ? "bg-brand text-white" : "bg-canvas-2 text-muted"}`}>
                  {on ? <ArrowRight className="size-4" /> : <ArrowUpRight className="size-4" />}
                </span>
              </button>
              {on && (
                <div className="pb-7">
                  <p className="text-lg font-bold text-ink">{t.heading}</p>
                  <p className="mt-2 leading-relaxed text-muted">{t.body}</p>
                  <CheckList items={t.points} className="mt-5" />
                  <ButtonLink href={t.cta.href} variant="ink" className="mt-6">
                    {t.cta.label}
                  </ButtonLink>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div id="aud-panel" role="tabpanel" aria-labelledby={`aud-tab-${active}`} className="grid place-items-center rounded-[32px] border border-line bg-gradient-to-br from-brand-wash via-white to-canvas-2 p-6 sm:p-12">
        <div key={active} className="w-full max-w-md rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgb(15_22_30/0.3)] motion-safe:animate-[fadeUp_.5s_var(--ease-brand)]">
          <p className="font-bold text-ink">{tab.panel.title}</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {tab.panel.stats.map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-canvas-2 p-3">
                <p className="display text-3xl text-ink">{v}</p>
                <p className="mt-1 text-xs leading-tight text-muted">{l}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm font-semibold text-muted">Worth meeting</p>
          <ul className="mt-2 divide-y divide-line">
            {worth.map(([w, n, s]) => (
              <li key={w} className="flex items-center gap-3 py-2.5">
                <Avatar who={w} size={30} />
                <span className="flex-1 text-sm font-semibold text-ink">{n}</span>
                <span className="rounded-full bg-brand-wash px-2 py-0.5 text-xs font-bold text-brand-strong">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
