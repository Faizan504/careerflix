"use client";

import { useState } from "react";
import { MousePointerClick, RotateCcw } from "lucide-react";
import { Stage } from "@/components/motion/Stage";
import { HeroTour } from "@/components/tour/HeroTour";
import { DemoApp } from "@/components/tour/DemoApp";

const TOUR_TEXT =
  "Inside the CareerFlix client portal, a recruiter invites a candidate to the Product Designer interview by email and WhatsApp, then bulk-uploads 42 more from a spreadsheet. Recorded answers land in To Evaluate, each with an AI score out of 100. Opening Lian Chen's evaluation shows an overall AI score of 94, her recorded answers, an AI summary and per-answer analysis. The recruiter shortlists her and a WhatsApp update goes out.";

/** Hero product frame: the scripted tour (as in the New UI), switchable to a working demo with dummy data. */
export function HeroDemo() {
  const [live, setLive] = useState(false);
  const wide = () => typeof window !== "undefined" && window.innerWidth >= 768;

  if (live) {
    return (
      <div className="relative">
        <Stage width={1440} height={900} label="CareerFlix demo dashboard (dummy data)" description="A working demo of the CareerFlix client portal with dummy data." interactive showControl={false}>
          <DemoApp />
        </Stage>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[13px] text-muted">
          <span>Demo data only — nothing you do here is saved or sent.</span>
          <button type="button" onClick={() => setLive(false)} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 font-semibold text-ink hover:border-ink/30">
            <RotateCcw className="size-3.5" /> Replay tour
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group/demo relative">
      <div onClick={() => wide() && setLive(true)} className="md:cursor-pointer">
        <Stage width={1440} height={900} label="CareerFlix product tour" description={TOUR_TEXT}>
          <HeroTour />
        </Stage>
      </div>
      <button
        type="button"
        onClick={() => setLive(true)}
        className="absolute left-1/2 top-5 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-full bg-ink/90 px-4 py-2 text-[13px] font-semibold text-white shadow-xl backdrop-blur transition-transform hover:scale-105 md:inline-flex"
      >
        <MousePointerClick className="size-4 text-brand-lift" /> Try it yourself
      </button>
    </div>
  );
}
