import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const font = (w: 500 | 800) => readFile(join(process.cwd(), `node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${w}-normal.woff`));

/** Branded 1200×630 share card used for Open Graph / social previews on every page. */
export async function ogImage({ eyebrow, title, accent, footer = "careerflix.com" }: { eyebrow: string; title: string; accent?: string; footer?: string }) {
  const [regular, bold] = await Promise.all([font(500), font(800)]);
  const long = (title + (accent ?? "")).length > 46;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(circle at 85% 0%, #ffe1d2 0%, #fbfaf8 55%)",
          fontFamily: "Jakarta",
          color: "#0f161e",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="56" height="56" viewBox="0 0 48 48">
            <path d="M37.02 34.93 A17 17 0 1 1 37.02 13.07" fill="none" stroke="#fe4d0e" strokeWidth="9" strokeLinecap="round" />
            <path d="M22.5 17.6 L33.6 24 L22.5 30.4 Z" fill="#fe4d0e" stroke="#fe4d0e" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: "-0.045em" }}>
            career<span style={{ color: "#fe4d0e" }}>Flix</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 18px", borderRadius: 999, border: "2px solid #e5e4e1", background: "#fff", fontSize: 24, fontWeight: 500, color: "#3a444e" }}>
              <div style={{ width: 10, height: 10, borderRadius: 99, background: "#fe4d0e" }} />
              {eyebrow}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: long ? 64 : 78, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.02 }}>
            <span>{title}</span>
            {accent && <span style={{ color: "#fe4d0e" }}>{accent}</span>}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 500, color: "#5f6873" }}>
          <span>{footer}</span>
          <span>Hiring, powered by AI</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Jakarta", data: regular, weight: 500 }, { name: "Jakarta", data: bold, weight: 800 }] },
  );
}
