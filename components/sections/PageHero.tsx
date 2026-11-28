import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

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
    <section className="bg-grain relative overflow-hidden pb-16 pt-32 sm:pt-40">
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
        <Reveal className={center ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display mt-6 text-balance text-[2.6rem] text-ink sm:text-6xl lg:text-[4.6rem]">
            {title[0]}
            {title[1] && <span className="block text-brand">{title[1]}</span>}
          </h1>
          {lead && <p className={`mt-7 text-pretty text-lg leading-relaxed text-muted sm:text-xl ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{lead}</p>}
          {actions && <div className={`mt-9 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>{actions}</div>}
        </Reveal>
        {children && (
          <Reveal className="mx-auto mt-16 max-w-5xl" delay={150}>
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
