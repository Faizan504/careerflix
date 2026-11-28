import { Words } from "@/components/motion/Words";
import { Stage } from "@/components/motion/Stage";
import { MessagingScene } from "@/components/tour/MessagingScene";
import { Pill, Tick } from "./Bits";

export function Messaging() {
  return (
    <section aria-labelledby="messaging-title" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <Pill>WhatsApp, built in</Pill>
          <h2 id="messaging-title" className="mt-5 text-display-l text-ink lg:text-[3.1rem]">
            <Words parts={[{ text: "Message candidates" }, { text: "where they already are", accent: true }]} />
          </h2>
          <p data-reveal="up" style={{ "--d": "120ms" } as React.CSSProperties} className="text-lede mt-5 text-ink-2">
            WhatsApp is built into CareerFlix. Invite, remind and follow up without copying numbers into your phone — and every message stays on the candidate’s
            record.
          </p>
          <ul data-reveal="up" style={{ "--d": "200ms" } as React.CSSProperties} className="mt-7 space-y-3.5">
            {["One-to-one messages from the candidate’s record", "Broadcasts to a whole stage, from your templates", "AI agents that answer the routine questions (Premium AI)"].map((x) => (
              <li key={x} className="flex gap-3 text-[1rem] font-medium text-ink">
                <Tick tone="wa" /> {x}
              </li>
            ))}
          </ul>
          <a data-reveal="up" style={{ "--d": "260ms" } as React.CSSProperties} href="/whatsapp-recruitment/" className="mt-7 inline-block font-semibold text-brand underline-offset-4 hover:underline">
            Explore WhatsApp recruitment →
          </a>
        </div>
        <div data-reveal="develop" className="lg:col-span-7">
          <Stage
            width={1000}
            height={680}
            label="WhatsApp broadcast from CareerFlix"
            description="On CareerFlix's WhatsApp Broadcasts page a recruiter sends the interview_invite template to 38 shortlisted candidates and watches sent, delivered, read and replied counts climb. On a candidate's phone the message arrives with a Record interview button, is read, and she replies that she has recorded it; CareerFlix's AI agent replies to thank her."
          >
            <MessagingScene />
          </Stage>
        </div>
      </div>
    </section>
  );
}
