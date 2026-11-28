import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Play } from "lucide-react";

type Variant = "brand" | "ink" | "outline" | "ghost-light" | "white";
type Size = "md" | "lg";

const base =
  "group/btn relative items-center justify-center gap-3 whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition-[background-color,border-color,transform,box-shadow,color] duration-300 ease-(--ease-brand) active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  brand: "bg-brand text-white hover:bg-brand-deep shadow-[0_10px_30px_-12px_rgb(254_77_14/0.7)]",
  ink: "bg-ink text-white hover:bg-black",
  outline: "border border-line-2 bg-white/70 text-ink backdrop-blur hover:border-ink/40 hover:bg-white",
  "ghost-light": "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20",
  white: "bg-white text-ink hover:bg-canvas-2",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

export function buttonClass(variant: Variant = "brand", size: Size = "md", extra = "") {
  // Callers may pass responsive display utilities (e.g. "hidden sm:inline-flex"); only default to inline-flex when they don't.
  const display = /(^|\s)hidden(\s|$)/.test(extra) ? "" : "inline-flex";
  return `${base} ${display} ${variants[variant]} ${sizes[size]} ${extra}`;
}

/** The round play badge used on primary CTAs in the design. */
export function PlayBadge({ tone = "white" }: { tone?: "white" | "brand" }) {
  return (
    <span
      className={`-mr-3 grid size-9 place-items-center rounded-full transition-transform duration-300 ease-(--ease-brand) group-hover/btn:translate-x-0.5 ${
        tone === "white" ? "bg-white text-brand" : "bg-brand text-white"
      }`}
    >
      <Play className="size-3.5 fill-current" aria-hidden="true" />
    </span>
  );
}

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  play?: boolean;
  children: ReactNode;
};

export function ButtonLink({ variant = "brand", size = "md", className = "", play, children, href, ...rest }: LinkProps) {
  const external = typeof href === "string" && /^(https?:|mailto:)/.test(href);
  const content = (
    <>
      <span>{children}</span>
      {play && <PlayBadge tone={variant === "brand" || variant === "ink" ? "white" : "brand"} />}
    </>
  );
  if (external) {
    return (
      <a href={href as string} className={buttonClass(variant, size, className)} {...(rest as ComponentProps<"a">)}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {content}
    </Link>
  );
}
