import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/motion/Words";
import type { Media } from "@/lib/content/modules";

export function ProblemSplit({ title, body, media, aside }: { title: string; body: string[]; media?: Media; aside?: React.ReactNode }) {
  if (!media) {
    return (
      <section className="py-24 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <h2 className="display text-balance text-4xl text-ink sm:text-5xl">
            <Words parts={title} />
          </h2>
          <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-muted">
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {aside}
          </Reveal>
        </div>
      </section>
    );
  }
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal mode="develop" className="group relative overflow-hidden rounded-[32px] bg-canvas-2 shadow-[0_40px_80px_-50px_rgb(15_22_30/0.5)]">
          {media.kind === "video" ? (
            <video src={media.src} poster={media.poster} autoPlay muted loop playsInline aria-label={media.alt} className="aspect-[4/3] w-full object-cover" />
          ) : (
            <Image src={media.src} alt={media.alt} width={1600} height={1067} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-(--ease-cut) group-hover:scale-[1.04]" />
          )}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-black/5" />
        </Reveal>
        <div>
          <h2 className="display text-balance text-4xl text-ink sm:text-5xl">
            <Words parts={title} />
          </h2>
          <Reveal delay={120} className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {aside}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
