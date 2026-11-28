import { Avatar, type PersonKey } from "@/components/ui/Avatar";
import { Marquee } from "@/components/sections/Marquee";

const events: [PersonKey, string, string][] = [
  ["rupinder", "Rupinder", "finished her interview · scored 84"],
  ["dami", "Dami", "passed the assessment with 88%"],
  ["lian", "Lian", "was shortlisted for Product Designer"],
  ["theo", "Théo", "applied through the job form"],
  ["maya", "Maya", "got a WhatsApp invite to the final round"],
  ["elena", "Elena", "ranked #2 of 50 resumes"],
];

export function HappeningNow() {
  return (
    <div className="container-x mt-14 flex items-center gap-6 pb-6">
      <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-ink">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        Happening now
      </span>
      <Marquee
        className="min-w-0 flex-1"
        items={events.map(([w, n, t]) => (
          <span className="flex items-center gap-2 px-4 text-sm text-muted">
            <Avatar who={w} size={20} />
            <b className="font-semibold text-ink">{n}</b> {t}
          </span>
        ))}
      />
    </div>
  );
}
