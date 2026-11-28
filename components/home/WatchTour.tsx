"use client";

import { useRef } from "react";
import { Play, X } from "lucide-react";

/** Opens the product-tour video in a modal dialog. */
export function WatchTour({ label = "Watch the tour", className = "" }: { label?: string; className?: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const open = () => {
    dlg.current?.showModal();
    vid.current?.play().catch(() => {});
  };
  const close = () => {
    vid.current?.pause();
    dlg.current?.close();
  };
  return (
    <>
      <button
        type="button"
        onClick={open}
        className={`group inline-flex h-14 items-center gap-2.5 rounded-full px-4 text-[1.02rem] font-semibold text-ink-2 transition-colors hover:text-ink ${className}`}
      >
        <span className="grid size-9 place-items-center rounded-full bg-white ring-1 ring-line transition-transform duration-300 group-hover:scale-110">
          <Play className="ml-0.5 size-3.5 fill-brand text-brand" aria-hidden="true" />
        </span>
        {label}
      </button>
      <dialog
        ref={dlg}
        onClose={() => vid.current?.pause()}
        onClick={(e) => e.target === dlg.current && close()}
        aria-label="CareerFlix product tour video"
        className="m-auto w-[min(1100px,94vw)] overflow-visible rounded-[28px] bg-transparent p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        <div className="relative overflow-hidden rounded-[28px] bg-ink shadow-2xl ring-1 ring-white/10">
          <video ref={vid} controls playsInline preload="none" poster="/media/careerflix-tour.jpg" className="aspect-[16/10] w-full bg-ink">
            <source src="/media/careerflix-tour.webm" type="video/webm" />
            <source src="/media/careerflix-tour.mp4" type="video/mp4" />
          </video>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close video"
          className="absolute -right-3 -top-3 grid size-10 place-items-center rounded-full bg-white text-ink shadow-lg hover:bg-canvas-2"
        >
          <X className="size-5" />
        </button>
      </dialog>
    </>
  );
}
