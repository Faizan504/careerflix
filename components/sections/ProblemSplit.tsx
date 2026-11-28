import { Reveal } from "@/components/ui/Reveal";

export function ProblemSplit({ title, body, aside }: { title: string; body: string[]; aside?: React.ReactNode }) {
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="display text-balance text-4xl text-ink sm:text-5xl">{title}</h2>
        </Reveal>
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
