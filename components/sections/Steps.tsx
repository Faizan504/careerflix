import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Steps({ eyebrow = "How it works", title, accent, steps }: { eyebrow?: string; title: string; accent?: string; steps: { title: string; body: string }[] }) {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-canvas-2 py-24 sm:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={eyebrow} title={title} accent={accent} align="left" />
        </div>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="rounded-3xl border border-line bg-white p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-base font-bold text-white">{i + 1}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-brand/60 to-transparent" />
                <span className="text-sm font-semibold text-brand">
                  Step {i + 1} of {steps.length}
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
