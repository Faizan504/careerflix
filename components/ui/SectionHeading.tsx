import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { Words } from "@/components/motion/Words";

type Props = {
  eyebrow?: string;
  title: string;
  accent?: string;
  lead?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
};

/** Two-tone display heading: ink first line, brand-orange second line — the signature of the design. */
export function SectionHeading({ eyebrow, title, accent, lead, align = "center", tone = "light", as = "h2", className = "" }: Props) {
  const H = as;
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal mode="fade">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <H
        className={`display mt-5 text-balance ${as === "h1" ? "text-[2.6rem] sm:text-6xl lg:text-[4.4rem]" : "text-4xl sm:text-5xl lg:text-[3.6rem]"} ${
          tone === "light" ? "text-ink" : "text-white"
        }`}
      >
        <Words parts={title} />
        {accent && (
          <span className={`${tone === "light" ? "text-brand" : "text-brand-lift"} ${center ? "block" : ""}`}>
            <Words parts={accent} delay="160ms" />
          </span>
        )}
      </H>
      {lead && (
        <p data-reveal="up" style={{ "--d": "150ms" } as React.CSSProperties} className={`mt-6 text-pretty text-lg leading-relaxed ${center ? "mx-auto max-w-2xl" : "max-w-xl"} ${tone === "light" ? "text-muted" : "text-white/65"}`}>
          {lead}
        </p>
      )}
    </div>
  );
}
