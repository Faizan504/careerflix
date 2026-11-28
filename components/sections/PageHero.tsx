import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/motion/Words";

export type Crumb = { name: string; path: string };

export function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  crumbs,
  children,
  align = "center",
}: {
  eyebrow: string;
  title: [string, string] | [string];
  lead?: string;
  actions?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[700px] bg-[radial-gradient(55%_50%_at_50%_0%,rgb(255_237_224),transparent)]" />
        {[0, 1].map((side) => (
          <div key={side} className={`absolute top-0 flex h-[620px] w-[30vw] max-w-[420px] gap-[3vw] px-[2vw] opacity-60 ${side ? "right-0 flex-row-reverse" : "left-0"}`}>
            {[5, 6.4, 7.8, 9.2].map((d, i) => (
              <span key={d} className="w-[3vw] max-w-[40px] origin-top rounded-full bg-gradient-to-b from-brand/20 via-brand/8 to-transparent blur-2xl motion-reduce:animate-none" style={{ animation: `beam ${d}s ${-i * 1.4}s ease-in-out infinite`, height: `${100 - i * 12}%` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="container-x">
        {crumbs && (
          <nav aria-label="Breadcrumb" className={`mb-6 text-sm text-muted ${center ? "text-center" : ""}`}>
            {crumbs.map((c, i) => (
              <span key={c.path}>
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="hover:text-ink">
                    {c.name}
                  </Link>
                ) : (
                  <span className="font-semibold text-ink-2" aria-current="page">
                    {c.name}
                  </span>
                )}
                {i < crumbs.length - 1 && <span className="mx-2 text-muted-2">/</span>}
              </span>
            ))}
          </nav>
        )}
        <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
          <Reveal mode="fade">
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <h1 className="display mt-6 text-balance text-[2.6rem] text-ink sm:text-6xl lg:text-[4.6rem]">
            <Words parts={title[0]} delay="60ms" />
            {title[1] && (
              <span className="block">
                <Words parts={[{ text: title[1], accent: true }]} delay="200ms" />
              </span>
            )}
          </h1>
          {lead && <p data-reveal="up" style={{ "--d": "280ms" } as React.CSSProperties} className={`mt-7 text-pretty text-lg leading-relaxed text-muted sm:text-xl ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{lead}</p>}
          {actions && (
            <div data-reveal="up" style={{ "--d": "360ms" } as React.CSSProperties} className={`mt-9 flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
              {actions}
            </div>
          )}
        </div>
        {children && (
          <Reveal mode="develop" className="mx-auto mt-16 max-w-5xl" delay={150}>
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
