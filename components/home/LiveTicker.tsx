"use client";

import { ago, useLiveFeed } from "@/components/motion/live";

/** "Happening now" — a live feed of hiring events; new ones slide in at the front of the ticker. */
export function LiveTicker() {
  const { events, now } = useLiveFeed(4200, 8);
  const row = events.map((e) => (
    <span key={e.id} className="anim-row-in flex items-center gap-2 whitespace-nowrap text-ink-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/people/${e.who}.jpg`} alt="" className="size-5 rounded-full object-cover" />
      <b className="font-semibold text-ink">{e.name}</b> {e.text}
      {now > 0 && <span className="text-muted-2">· {ago(e.at, now)}</span>}
    </span>
  ));
  return (
    <div className="relative mx-auto mt-6 flex max-w-[1100px] items-center gap-4 overflow-hidden text-[13.5px]">
      <span className="flex shrink-0 items-center gap-2 font-semibold text-ink">
        <span className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-success/60 motion-reduce:hidden" />
          <span className="relative size-2 rounded-full bg-success" />
        </span>
        Happening now
      </span>
      <div className="mask-fade-x min-w-0 flex-1 overflow-hidden" aria-live="off">
        <div className="flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ animation: "marquee 46s linear infinite" }}>
          <div className="flex gap-8 pr-8">{row}</div>
          <div className="flex gap-8 pr-8" aria-hidden="true">
            {row}
          </div>
        </div>
      </div>
    </div>
  );
}
