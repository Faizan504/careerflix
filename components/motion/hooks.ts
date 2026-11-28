"use client";

import { useEffect, useRef, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** True while the element is on screen. */
export function useInView<T extends Element>(opts: IntersectionObserverInit = { threshold: 0.2 }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), opts);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}

/**
 * A looping clock in milliseconds that only runs while `playing`.
 * `resetKey` restarts it from 0 (e.g. when a tab changes).
 */
export function useClock(duration: number, playing: boolean, resetKey: unknown = 0, loop = true, still = duration * 0.6) {
  const reduced = usePrefersReducedMotion();
  const [t, setT] = useState(0);
  const acc = useRef(0);
  useEffect(() => {
    acc.current = 0;
    setT(0);
  }, [resetKey]);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      acc.current += now - last;
      last = now;
      if (acc.current >= duration) acc.current = loop ? acc.current % duration : duration;
      setT(acc.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration, loop]);
  // With reduced motion the scenes don't play; show a representative still frame instead of frame 0.
  return reduced ? still : t;
}

/** Re-renders every `ms` while `active` — for "live" counters. */
export function useTicker(ms: number, active = true) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setN((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [ms, active]);
  return n;
}
