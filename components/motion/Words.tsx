import { Fragment } from "react";

export type WordPart = { text: string; accent?: boolean; br?: boolean; className?: string };

/**
 * Splits a headline into word spans for the New UI "words rise in" animation.
 * Pass a plain string, or parts with `accent` (brand colour) and `br` (line break before, desktop only).
 */
export function Words({ parts, delay, className = "" }: { parts: string | WordPart[]; delay?: string; className?: string }) {
  const list: WordPart[] = typeof parts === "string" ? [{ text: parts }] : parts;
  let i = 0;
  return (
    <span className={`cf-words ${className}`} style={delay ? ({ "--d": delay } as React.CSSProperties) : undefined}>
      {list.map((p, pi) => (
        <Fragment key={pi}>
          {p.br && <br className="max-sm:hidden" />}
          {p.text
            .split(/\s+/)
            .filter(Boolean)
            .map((w) => {
              const idx = i++;
              return (
                <Fragment key={idx}>
                  <span className="w">
                    <span className={`wi ${p.accent ? "text-brand" : ""} ${p.className ?? ""}`} style={{ "--wi": idx } as React.CSSProperties}>
                      {w}
                    </span>
                  </span>{" "}
                </Fragment>
              );
            })}
        </Fragment>
      ))}
    </span>
  );
}
