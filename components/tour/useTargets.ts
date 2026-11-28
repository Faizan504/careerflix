"use client";

import { useLayoutEffect, useRef, useState, type RefObject } from "react";

export type Point = { x: number; y: number };

/**
 * Measures the centre of every `[data-t="name"]` element inside `root`, in the canvas's own
 * (unscaled) pixel space, using offset geometry — so it is unaffected by the Stage scale and
 * the Camera transform. Re-measures whenever `deps` change (e.g. the scene switches view).
 */
export function useTargets(root: RefObject<HTMLElement | null>, deps: unknown[]) {
  const [map, setMap] = useState<Record<string, Point>>({});
  const prev = useRef("");
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const next: Record<string, Point> = {};
    el.querySelectorAll<HTMLElement>("[data-t]").forEach((n) => {
      let x = n.offsetWidth / 2;
      let y = n.offsetHeight / 2;
      let cur: HTMLElement | null = n;
      while (cur && cur !== el) {
        x += cur.offsetLeft;
        y += cur.offsetTop;
        cur = cur.offsetParent as HTMLElement | null;
      }
      next[n.dataset.t!] = { x, y };
    });
    const key = JSON.stringify(next);
    if (key !== prev.current) {
      prev.current = key;
      setMap((m) => ({ ...m, ...next }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return map;
}

export type CursorKey = { at: number; to: string | Point; click?: boolean };

/** Cursor position at time t from a list of target keyframes (ease-in-out between them). */
export function cursorAt(t: number, keys: CursorKey[], targets: Record<string, Point>, fallback: Point = { x: 1200, y: 760 }) {
  const pos = (k: CursorKey) => (typeof k.to === "string" ? targets[k.to] ?? fallback : k.to);
  let clicking = false;
  for (const k of keys) if (k.click && t >= k.at && t < k.at + 260) clicking = true;
  if (t <= keys[0].at) return { ...pos(keys[0]), clicking };
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i].at) {
      const a = pos(keys[i - 1]);
      const b = pos(keys[i]);
      const span = keys[i].at - keys[i - 1].at;
      // travel during the last 700ms before the next key, rest otherwise
      const travel = Math.min(700, span);
      const p = Math.min(1, Math.max(0, (t - (keys[i].at - travel)) / travel));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      return { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, clicking };
    }
  }
  return { ...pos(keys[keys.length - 1]), clicking };
}
