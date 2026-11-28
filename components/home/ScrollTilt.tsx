"use client";

import { useEffect, useRef, useState } from "react";

/** The hero frame starts tilted back (rotateX 18°, 90%) and flattens as it scrolls up — as in the New UI. */
export function ScrollTilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75))));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  const e = 1 - Math.pow(1 - p, 3);
  return (
    <div ref={ref} className="will-change-transform" style={{ transformOrigin: "50% 0%", transform: `scale(${0.9 + 0.1 * e}) rotateX(${18 * (1 - e)}deg)` }}>
      {children}
    </div>
  );
}
