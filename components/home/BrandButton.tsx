import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "brand" | "outline" | "ink" | "white" | "ghost-light";
  size?: "md" | "lg";
  play?: boolean;
  className?: string;
};

const variants = {
  brand: "bg-brand text-white hover:bg-brand-deep",
  outline: "border border-line-2 bg-white/70 text-ink backdrop-blur hover:border-ink/40 hover:bg-white",
  ink: "bg-ink text-white hover:bg-black",
  white: "bg-white text-ink hover:bg-canvas-2",
  "ghost-light": "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20",
};

/** The New UI pill button, with the spinning play badge on primary CTAs. */
export function BrandButton({ href, children, variant = "brand", size = "md", play, className = "" }: Props) {
  const sizing = size === "lg" ? (play ? "h-14 text-[1.02rem] pl-7 pr-2" : "h-14 text-[1.02rem] px-8") : play ? "h-12 text-[0.95rem] pl-6 pr-1.5" : "h-12 text-[0.95rem] px-6";
  const cls = `group/btn relative inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition-[background-color,border-color,transform,box-shadow] duration-300 ease-(--ease-brand) active:scale-[0.97] ${sizing} ${variants[variant]} ${className}`;
  const badge = play ? (
    <span
      aria-hidden="true"
      className={`grid place-items-center rounded-full transition-transform duration-500 ease-(--ease-cut) group-hover/btn:translate-x-0.5 group-hover/btn:rotate-[360deg] ${size === "lg" ? "size-10" : "size-9"} ${
        variant === "brand" || variant === "ink" ? "bg-white text-brand" : "bg-brand text-white"
      }`}
    >
      <svg viewBox="0 0 16 16" className="ml-0.5 size-3.5" fill="currentColor">
        <path d="M4.5 2.8 L13 8 L4.5 13.2 Z" strokeLinejoin="round" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </span>
  ) : null;
  const inner = (
    <>
      <span>{children}</span>
      {badge}
    </>
  );
  return /^(https?:|mailto:)/.test(href) ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
