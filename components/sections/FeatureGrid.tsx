import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeatureGrid({
  eyebrow,
  title,
  accent,
  lead,
  items,
  cols = 3,
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  lead?: string;
  items: { title: string; body: string; icon: IconName }[];
  cols?: 2 | 3;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={`py-24 sm:py-28 ${dark ? "bg-night-glow text-white" : ""}`}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} lead={lead} tone={tone} />
        <div className={`mt-14 grid gap-4 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
          {items.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 3) * 90}
              className={`group rounded-3xl border p-7 transition-[border-color,transform,box-shadow] duration-500 ease-(--ease-brand) hover:-translate-y-1 ${
                dark
                  ? "border-white/10 bg-white/[0.04] hover:border-brand/50"
                  : "border-line bg-white hover:border-brand/40 hover:shadow-[0_24px_50px_-30px_rgb(254_77_14/0.45)]"
              }`}
            >
              <span className={`grid size-11 place-items-center rounded-2xl transition-colors ${dark ? "bg-brand/15 text-brand-lift" : "bg-brand-wash text-brand group-hover:bg-brand group-hover:text-white"}`}>
                <Icon name={f.icon} className="size-5" />
              </span>
              <h3 className={`mt-6 text-xl font-bold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{f.title}</h3>
              <p className={`mt-2.5 leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
