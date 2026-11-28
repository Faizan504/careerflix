"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CalendarCheck, Check, FileText, Mic, Send, Share2 } from "lucide-react";
import { Words } from "@/components/motion/Words";
import { useInView } from "@/components/motion/hooks";
import { useLiveCount } from "@/components/motion/live";
import type { PersonKey } from "@/components/ui/Avatar";
import { site } from "@/lib/site";
import { Pill, Tick } from "./Bits";
import { BrandButton } from "./BrandButton";

const AUTOPLAY = 8000;

const tabs = [
  {
    id: "teams",
    title: "Growing teams",
    heading: "Hire without a hiring department",
    body: "Post a role, send one link and let CareerFlix run the first rounds. You only meet the people worth meeting.",
    points: ["One link replaces a week of scheduling", "Every applicant scored, with the reason shown", "Start on the Free plan — no card needed"],
    cta: { label: "Start free trial", href: site.links.signup, play: true },
  },
  {
    id: "hr",
    title: "HR teams",
    heading: "The same fair process for every role",
    body: "Structured question sets, timed assessments and knock-out questions keep screening consistent, while roles and permissions keep each teammate to what they need.",
    points: ["Question templates and your own question bank", "Team roles, ratings and shared shortlists", "Reports, exports and webhooks into your HR stack"],
    cta: { label: "Book a demo", href: site.links.demo, play: false },
  },
  {
    id: "agencies",
    title: "Recruitment agencies",
    heading: "Screen for every client at once",
    body: "Bulk-invite by CSV, rank 50 resumes in one batch, and send clients a clean branded CV — or the candidate’s full record through a secure link.",
    points: ["Bulk CSV invites with automatic reminders", "Up to 50 resumes ranked per batch", "Branded CVs and secure share links"],
    cta: { label: "Book a demo", href: site.links.demo, play: false },
  },
  {
    id: "candidates",
    title: "Candidates",
    heading: "Interview on your own schedule",
    body: "No calls to book and nothing to install. Open the link, take a moment to think, record when it suits you, and follow every application in one place.",
    points: ["Record on your phone or laptop", "Thinking time and a retake on each answer", "Track applications with your candidate login"],
    cta: { label: "Candidate login", href: site.links.candidateLogin, play: false },
  },
];

function Face({ who, size = 36 }: { who: PersonKey; size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/people/${who}.jpg`} alt="" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />;
}

function Stat({ v, l, i }: { v: React.ReactNode; l: string; i: number }) {
  return (
    <div className="anim-row-in rounded-2xl bg-canvas p-4" style={{ animationDelay: `${120 + i * 90}ms` }}>
      <div className="text-[30px] font-extrabold tabular-nums tracking-[-0.04em]">{v}</div>
      <div className="text-[13px] leading-tight text-muted">{l}</div>
    </div>
  );
}

function Row({ who, name, right, i }: { who: PersonKey; name: string; right: React.ReactNode; i: number }) {
  return (
    <li className="anim-row-in flex items-center gap-3 py-3" style={{ animationDelay: `${380 + i * 110}ms` }}>
      <Face who={who} />
      <span className="flex-1 text-[15px] font-semibold">{name}</span>
      {right}
    </li>
  );
}

const score = (n: number) => <span className="rounded-lg bg-brand-wash px-2 py-1 text-[13px] font-bold text-brand-strong">{n}</span>;

function Panel({ id }: { id: string }) {
  const screened = useLiveCount(42, 3200, 1);
  const assessed = useLiveCount(318, 1800, 3);
  const ranked = useLiveCount(50, 999999, 0);
  if (id === "teams")
    return (
      <>
        <div className="text-[15px] font-bold">This week · Product Designer</div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Stat i={0} v={screened} l="Candidates screened" />
          <Stat i={1} v={0} l="Calls booked" />
          <Stat i={2} v={3} l="Shortlisted" />
        </div>
        <div className="mt-5 text-[13.5px] font-semibold text-muted">Worth meeting</div>
        <ul className="mt-2 divide-y divide-line">
          <Row i={0} who="lian" name="Lian Chen" right={score(94)} />
          <Row i={1} who="elena" name="Elena Vargas" right={score(92)} />
          <Row i={2} who="rupinder" name="Rupinder Kaur" right={score(91)} />
        </ul>
      </>
    );
  if (id === "hr")
    return (
      <>
        <div className="text-[15px] font-bold">This month · 12 open roles</div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Stat i={0} v={assessed} l="Candidates assessed" />
          <Stat i={1} v="100%" l="Same questions" />
          <Stat i={2} v={24} l="Shortlisted" />
        </div>
        <div className="mt-5 text-[13.5px] font-semibold text-muted">Team reviews</div>
        <ul className="mt-2 divide-y divide-line">
          <Row i={0} who="sara" name="Sara · Recruiter" right={<span className="text-[13px] font-semibold text-success">Rated 18</span>} />
          <Row i={1} who="tom" name="Tom · Hiring manager" right={<span className="text-[13px] font-semibold text-success">Approved 6</span>} />
          <Row i={2} who="sam" name="Sam · Finance" right={<span className="text-[13px] font-semibold text-muted">View only</span>} />
        </ul>
      </>
    );
  if (id === "agencies")
    return (
      <>
        <div className="text-[15px] font-bold">Client · Northwind Retail</div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Stat i={0} v={ranked} l="Resumes ranked" />
          <Stat i={1} v={8} l="Branded CVs sent" />
          <Stat i={2} v={2} l="Interviews requested" />
        </div>
        <div className="mt-5 text-[13.5px] font-semibold text-muted">Sent to the client</div>
        <ul className="mt-2 divide-y divide-line">
          <Row i={0} who="jo" name="Jo Okafor" right={<FileText className="size-4 text-brand" />} />
          <Row i={1} who="maya" name="Maya Haddad" right={<Share2 className="size-4 text-brand" />} />
          <Row i={2} who="theo" name="Théo Moreau" right={<CalendarCheck className="size-4 text-success" />} />
        </ul>
      </>
    );
  return (
    <>
      <div className="flex items-center gap-3">
        <Face who="lian" size={40} />
        <div>
          <div className="text-[15px] font-bold">Hi Lian</div>
          <div className="text-[13px] text-muted">Your applications</div>
        </div>
      </div>
      <ul className="mt-4 space-y-2.5">
        {[
          { role: "Product Designer · Acme Studio", s: "Shortlisted", tone: "bg-[#efe7fb] text-[#6d28d9]", icon: Check },
          { role: "UX Designer · Northwind", s: "Interview recorded", tone: "bg-[#e6f4fb] text-[#0b6b8a]", icon: Mic },
          { role: "Design Lead · Contoso", s: "Applied", tone: "bg-canvas-2 text-muted", icon: Send },
        ].map((a, i) => (
          <li key={a.role} className="anim-row-in flex items-center gap-3 rounded-2xl bg-canvas p-3.5" style={{ animationDelay: `${150 + i * 110}ms` }}>
            <span className={`grid size-9 place-items-center rounded-xl ${a.tone}`}>
              <a.icon className="size-4" />
            </span>
            <span className="flex-1 text-[14px] font-semibold">{a.role}</span>
            <span className={`rounded-full px-2.5 py-1 text-[12px] font-bold ${a.tone}`}>{a.s}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-2xl bg-brand-wash p-4 text-[13.5px] text-ink-2">
        <b className="text-ink">Next:</b> your Acme Studio final round is on WhatsApp — reply to pick a time.
      </div>
    </>
  );
}

export function Audiences() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  useEffect(() => {
    if (!auto || !inView) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % tabs.length), AUTOPLAY);
    return () => clearTimeout(id);
  }, [active, auto, inView]);

  const choose = (i: number) => {
    setActive(i);
    setAuto(false);
  };

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Pill>Who it’s for</Pill>
          <h2 id="solutions-title" className="mt-5 text-display-l text-ink">
            <Words parts={[{ text: "Built for everyone" }, { text: "on both sides of the hire", accent: true, br: true }]} />
          </h2>
          <p data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className="text-lede mx-auto mt-5 max-w-2xl text-ink-2">
            Founders hiring their first ten people, HR teams running hundreds of roles, agencies screening for clients — and the candidates they’re all trying to
            meet.
          </p>
        </div>
        <div ref={ref} className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <div data-reveal="left" className="lg:col-span-5" role="tablist" aria-label="Who CareerFlix is for">
            {tabs.map((t, i) => {
              const on = i === active;
              return (
                <div key={t.id} className="border-t border-line last:border-b">
                  <button
                    role="tab"
                    id={`aud-tab-${t.id}`}
                    aria-selected={on}
                    aria-controls={`aud-panel-${t.id}`}
                    onClick={() => choose(i)}
                    className="group relative flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className={`text-[clamp(1.6rem,2.6vw,2.25rem)] font-extrabold tracking-[-0.03em] transition-colors duration-500 ${on ? "text-ink" : "text-ink/25 group-hover:text-ink/60"}`}>
                      {t.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-full transition-all duration-500 ${on ? "rotate-0 bg-brand text-white" : "-rotate-45 bg-canvas-2 text-ink group-hover:bg-ink group-hover:text-white"}`}
                    >
                      <ArrowRight className="size-[18px]" />
                    </span>
                    {on && (
                      <span
                        key={`${active}-${auto}`}
                        aria-hidden="true"
                        className="absolute -top-px left-0 h-[2px] w-full origin-left bg-brand"
                        style={{ animation: auto && inView ? `record-progress ${AUTOPLAY}ms linear forwards` : "none" }}
                      />
                    )}
                  </button>
                  <div
                    id={`aud-panel-${t.id}`}
                    role="tabpanel"
                    aria-labelledby={`aud-tab-${t.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-cut) ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-7">
                        <h3 className="text-[1.15rem] font-bold text-ink">{t.heading}</h3>
                        <p className="mt-2 text-[1rem] leading-relaxed text-ink-2">{t.body}</p>
                        <ul className="mt-4 space-y-2">
                          {t.points.map((p) => (
                            <li key={p} className="flex gap-2.5 text-[0.95rem] font-medium text-ink">
                              <Tick /> {p}
                            </li>
                          ))}
                        </ul>
                        <BrandButton href={t.cta.href} variant="ink" play={t.cta.play} className="mt-6">
                          {t.cta.label}
                        </BrandButton>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div data-reveal="scale" className="lg:col-span-7">
            <div className="relative grid min-h-[460px] place-items-center overflow-hidden rounded-[36px] bg-[radial-gradient(120%_90%_at_100%_0%,rgb(255_222_204),transparent_60%),radial-gradient(90%_80%_at_0%_100%,rgb(253_232_206),transparent_60%)] bg-canvas-2 p-6 sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(15_22_30/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_22_30/0.04)_1px,transparent_1px)] bg-[size:44px_44px]" />
              <div key={active} className="relative w-full max-w-[460px] pb-10" style={{ animation: "toast-in .6s var(--ease-cut) both" }}>
                <div className="rounded-[22px] bg-white p-6 shadow-[0_40px_80px_-40px_rgb(15_22_30/0.35)] ring-1 ring-line">
                  <Panel id={tabs[active].id} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
