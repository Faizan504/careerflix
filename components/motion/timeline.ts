/** Small helpers for scripting the product-tour scenes as pure functions of time (ms). */

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** 0→1 progress of t across [start, end]. */
export const seg = (t: number, start: number, end: number) => clamp((t - start) / (end - start));

/** Text typed out from `start` at `cps` characters per second. */
export const typed = (text: string, t: number, start: number, cps = 16) => text.slice(0, Math.max(0, Math.floor(((t - start) / 1000) * cps)));

/** Animated integer from `from` to `to` across [start, end]. */
export const countTo = (t: number, start: number, end: number, to: number, from = 0) => Math.round(from + (to - from) * easeOut(seg(t, start, end)));

export type Key = { at: number; x: number; y: number; z?: number };

/** Interpolates keyframes (camera / cursor) with an ease-in-out between each pair. */
export function track(t: number, keys: Key[]) {
  if (t <= keys[0].at) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (t <= b.at) {
      const p = easeInOut(seg(t, a.at, b.at));
      return { at: t, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, z: (a.z ?? 1) + ((b.z ?? 1) - (a.z ?? 1)) * p };
    }
  }
  return keys[keys.length - 1];
}

export const fmtClock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
