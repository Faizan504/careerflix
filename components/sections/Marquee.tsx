/** Infinite horizontal ticker (content duplicated once so the loop is seamless). */
export function Marquee({ items, className = "" }: { items: React.ReactNode[]; className?: string }) {
  return (
    <div className={`mask-fade-x overflow-hidden ${className}`}>
      <div className="animate-marquee-x flex w-max gap-3 hover:[animation-play-state:paused]">
        {[...items, ...items].map((it, i) => (
          <div key={i} aria-hidden={i >= items.length} className="shrink-0">
            {it}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChipMarquee({ chips }: { chips: string[] }) {
  return (
    <Marquee
      className="py-2"
      items={chips.map((c) => (
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-[0.95rem] font-semibold text-ink-2">
          <span className="size-1.5 rounded-full bg-brand" />
          {c}
        </span>
      ))}
    />
  );
}
