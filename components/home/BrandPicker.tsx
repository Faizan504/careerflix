"use client";

import { useState } from "react";
import { Check, Database, Palette, Play, Upload, Users } from "lucide-react";

const colours = ["#fe4d0e", "#2563eb", "#16a34a", "#7c3aed", "#0f161e"];

function Toggle({ on = true, color }: { on?: boolean; color: string }) {
  return (
    <span className="relative inline-flex h-5 w-9 rounded-full transition-colors" style={{ background: on ? color : "#d5d4d0" }}>
      <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : "translate-x-0.5"}`} />
    </span>
  );
}

export function BrandPicker() {
  const [c, setC] = useState(colours[0]);
  return (
    <div className="mt-14 grid overflow-hidden rounded-[32px] border border-line bg-white lg:grid-cols-[0.6fr_1.2fr_1.3fr]">
      <div className="border-b border-line bg-canvas p-5 lg:border-b-0 lg:border-r">
        <p className="text-sm font-semibold text-muted">Settings</p>
        <ul className="mt-3 space-y-1 text-sm">
          <li className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 font-semibold text-ink shadow-sm"><Palette className="size-4 text-brand" /> Branding</li>
          <li className="flex items-center gap-2 px-3 py-2 text-ink-2"><Users className="size-4" /> Team & permissions</li>
          <li className="flex items-center gap-2 px-3 py-2 text-ink-2"><Database className="size-4" /> Data & integrations</li>
        </ul>
      </div>
      <div className="border-b border-line p-6 lg:border-b-0 lg:border-r">
        <p className="text-sm font-semibold text-ink">Logo</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl text-lg font-bold text-white transition-colors" style={{ background: c }}>A</span>
          <div className="flex-1 text-sm"><b className="text-ink">acme-logo.svg</b><p className="text-xs text-muted">Shown on every candidate screen</p></div>
          <span className="flex items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold"><Upload className="size-3" /> Replace</span>
        </div>
        <p className="mt-6 text-sm font-semibold text-ink">Brand colour</p>
        <div className="mt-2 flex gap-2" role="radiogroup" aria-label="Brand colour">
          {colours.map((col) => (
            <button
              key={col}
              role="radio"
              aria-checked={c === col}
              aria-label={`Use colour ${col}`}
              onClick={() => setC(col)}
              className={`grid size-9 place-items-center rounded-full transition-transform hover:scale-110 ${c === col ? "ring-2 ring-ink ring-offset-2" : ""}`}
              style={{ background: col }}
            >
              {c === col && <Check className="size-4 text-white" strokeWidth={3} />}
            </button>
          ))}
        </div>
        <ul className="mt-6 divide-y divide-line text-sm">
          <li className="flex items-center justify-between py-3 text-ink">Intro and farewell videos <Toggle color={c} /></li>
          <li className="flex items-center justify-between py-3 text-ink">Branded email templates <Toggle color={c} /></li>
          <li className="flex items-center justify-between py-3 text-ink">Branded CVs <span className="text-xs text-muted">On every export</span></li>
        </ul>
      </div>
      <div className="bg-canvas-2 p-6">
        <p className="text-sm text-muted">What candidates see — pick a colour to try it</p>
        <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line px-4 py-3 text-sm">
            <span className="flex items-center gap-2 font-bold text-ink">
              <span className="grid size-6 place-items-center rounded-md text-xs text-white transition-colors" style={{ background: c }}>A</span> Acme Studio
            </span>
            <span className="text-xs text-muted">Product Designer</span>
          </div>
          <div className="p-4">
            <div className="relative grid aspect-video place-items-center rounded-xl bg-gradient-to-br from-[#4b433e] to-[#a59a90]">
              <span className="grid size-12 place-items-center rounded-full transition-colors" style={{ background: c }}><Play className="size-5 fill-white text-white" /></span>
              <span className="absolute bottom-2 left-3 text-xs font-semibold text-white">A welcome from Sara · 0:45</span>
            </div>
            <p className="mt-4 text-sm font-semibold transition-colors" style={{ color: c }}>Welcome, Lian</p>
            <p className="mt-1 text-lg font-bold text-ink">4 questions · about 8 minutes</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">Record whenever suits you. You’ll have 30 seconds to think before each answer.</p>
            <span className="mt-4 block rounded-full py-2.5 text-center text-sm font-semibold text-white transition-colors" style={{ background: c }}>Start interview</span>
            <p className="mt-3 text-center text-xs text-muted">Your invite email used the Acme template</p>
          </div>
        </div>
      </div>
    </div>
  );
}
