"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePrefersReducedMotion } from "./hooks";

type StageCtx = { playing: boolean; inView: boolean; reduced: boolean };
const Ctx = createContext<StageCtx>({ playing: true, inView: true, reduced: false });
export const useStage = () => useContext(Ctx);

/**
 * The New UI "product tour" frame: a fixed-size canvas (e.g. 1440×900) scaled to fit
 * its container, inside the glass frame with a pointer-tracking glare. Scenes inside
 * read `useStage().playing` — it pauses off-screen, on hover, and with the Space key.
 */
export function Stage({
  width,
  height,
  label,
  description,
  children,
  tone = "light",
  showControl = true,
  interactive = false,
  className = "",
}: {
  width: number;
  height: number;
  label: string;
  description: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  showControl?: boolean;
  /** Children are a usable app: keep them in the accessibility tree and don't hijack Space or pause on hover. */
  interactive?: boolean;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 0 });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [width]);

  const onKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setPaused((p) => !p);
    }
  }, []);

  const playing = inView && !paused && (interactive || !hover) && !reduced;
  const dark = tone === "dark";

  return (
    <div style={{ perspective: "1800px" }} className={className}>
      <div className={`relative rounded-[22px] p-1.5 sm:rounded-[32px] sm:p-2.5 ${dark ? "border border-white/12 bg-white/[0.04]" : "border border-line bg-white/55 backdrop-blur-sm"}`}>
        <span aria-hidden="true" className={`pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent ${dark ? "via-brand-lift/70" : "via-brand/50"} to-transparent`} />
        <div className={`relative overflow-hidden rounded-[16px] sm:rounded-[24px] ring-1 ${dark ? "ring-white/10" : "ring-line"}`}>
          <figure
            tabIndex={interactive ? undefined : 0}
            aria-label={interactive ? label : `${label}. Press Space to ${paused ? "play" : "pause"}.`}
            onKeyDown={interactive ? undefined : onKey}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setGlare({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            className="group/stage relative overflow-hidden bg-white text-left outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <div ref={wrap} className="relative w-full overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
              <div
                aria-hidden={interactive ? undefined : true}
                className="absolute left-0 top-0 origin-top-left transition-opacity duration-500"
                style={{ width, height, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
              >
                <Ctx.Provider value={{ playing, inView, reduced }}>{children}</Ctx.Provider>
              </div>
            </div>
            <figcaption className="sr-only">
              {label}. {description}
            </figcaption>
            {showControl && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? `Play: ${label}` : `Pause: ${label}`}
                className="absolute bottom-3 right-3 z-20 grid size-9 place-items-center rounded-full bg-ink/80 text-white opacity-0 backdrop-blur transition-opacity focus-visible:opacity-100 group-hover/stage:opacity-100"
              >
                {paused ? <Play className="size-3.5 fill-current" /> : <Pause className="size-3.5 fill-current" />}
              </button>
            )}
          </figure>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light"
            style={{ background: `radial-gradient(600px circle at ${glare.x}% ${glare.y}%, rgb(255 255 255 / ${hover ? 0.55 : 0}), transparent 40%)`, transition: "background .2s" }}
          />
        </div>
      </div>
    </div>
  );
}
