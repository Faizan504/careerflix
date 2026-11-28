import type { ElementType, ReactNode } from "react";

type Mode = "up" | "fade" | "left" | "right" | "scale" | "develop" | "shutter";

/**
 * Scroll-reveal wrapper using the New UI motion system (see app/motion.css + MotionProvider).
 * Server-renderable: it only sets data attributes; the provider toggles `data-inview`.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  mode = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  mode?: Mode;
}) {
  return (
    <Tag data-reveal={mode} className={className} style={delay ? ({ "--d": `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
