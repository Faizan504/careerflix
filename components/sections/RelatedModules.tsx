import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { moduleBySlug, type ModuleSlug } from "@/lib/content/modules";

export function ModuleCard({ slug, compact = false }: { slug: ModuleSlug; compact?: boolean }) {
  const m = moduleBySlug[slug];
  return (
    <Link
      href={`/${m.slug}/`}
      className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-[border-color,transform,box-shadow] duration-500 ease-(--ease-brand) hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-30px_rgb(254_77_14/0.45)]"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-2xl bg-brand-wash text-brand transition-colors group-hover:bg-brand group-hover:text-white">
          <Icon name={m.icon} className="size-5" />
        </span>
        <span className="grid size-9 place-items-center rounded-full border border-line text-ink transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-white">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
      <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-ink">{m.name}</h3>
      <p className="mt-2.5 flex-1 leading-relaxed text-muted">{compact ? m.short : m.summary}</p>
      <span className="mt-5 text-sm font-semibold text-brand">Learn more</span>
    </Link>
  );
}

export function RelatedModules({ slugs, title = "More of the CareerFlix platform" }: { slugs: ModuleSlug[]; title?: string }) {
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="The platform" title={title} lead="Every module shares the same candidate record." />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {slugs.map((s, i) => (
            <Reveal key={s} delay={i * 80}>
              <ModuleCard slug={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
