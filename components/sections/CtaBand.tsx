import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/motion/Words";
import { site } from "@/lib/site";

type Secondary = "signup" | "contact" | "pricing" | "demo";

const secondaryMap: Record<Secondary, { label: string; href: string }> = {
  signup: { label: "Start free", href: site.links.signup },
  contact: { label: "Contact us", href: site.links.contact },
  pricing: { label: "See pricing", href: site.links.pricing },
  demo: { label: "Book a demo", href: site.links.demo },
};

/** The orange "Try it on your next open role" band from the New UI. */
export function CtaBand({
  title,
  body,
  primary = { label: "Request a demo", href: site.links.demo },
  secondary = "signup",
}: {
  title: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: Secondary;
}) {
  const sec = secondaryMap[secondary];
  return (
    <section className="px-3 pb-24 sm:px-5">
      <Reveal mode="shutter" className="mx-auto max-w-[1320px]">
        <div className="relative overflow-hidden rounded-[40px] bg-brand px-6 py-16 text-white sm:px-16 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-brand-lift/50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-10 size-[22rem] rounded-full border-[40px] border-white/10" />
        <div className="relative max-w-2xl">
          <h2 className="display text-balance text-5xl text-ink sm:text-6xl">
            <Words parts={title} />
          </h2>
          {body && <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{body}</p>}
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={primary.href} variant="ink" size="lg" play>
              {primary.label}
            </ButtonLink>
            <ButtonLink href={sec.href} variant="ghost-light" size="lg">
              {sec.label}
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-white/85">14-day trial · No card needed · Cancel any time</p>
        </div>
        </div>
      </Reveal>
    </section>
  );
}
