import { Suspense } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { Photo } from "@/components/sections/Photo";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const seo = {
  title: "Contact CareerFlix | Talk to the Hiring Software Team",
  description: "Questions about CareerFlix, pricing or a demo? Send a message and the team will reply by email. Support is at support@careerflix.com.",
  path: "/contact/",
};

export const metadata = pageMetadata(seo);

const help = [
  { icon: "calendar-check" as const, title: "Book a demo", body: "See CareerFlix with your own hiring process in mind.", href: "/request-demo/" },
  { icon: "message-square-text" as const, title: "Product questions", body: "Ask about modules, plans or how something works.", href: "#send-message" },
  { icon: "users" as const, title: "Account support", body: "Help with your account, billing or a candidate issue.", href: `mailto:${site.supportEmail}` },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo, "ContactPage")} />
      <PageHero
        eyebrow="Contact"
        title={["We would love", "to hear from you"]}
        lead="Product questions, account support or a demo: tell us what you need and we will get back to you."
      >
        <div className="grid gap-3 md:grid-cols-3">
          {help.map((h) => (
            <Link key={h.title} href={h.href} className="group rounded-3xl border border-line bg-white p-6 text-left transition-colors hover:border-brand/40">
              <span className="grid size-10 place-items-center rounded-2xl bg-brand-wash text-brand group-hover:bg-brand group-hover:text-white">
                <Icon name={h.icon} className="size-5" />
              </span>
              <p className="mt-4 font-bold text-ink">{h.title}</p>
              <p className="mt-1.5 text-sm text-muted">{h.body}</p>
            </Link>
          ))}
        </div>
      </PageHero>
      <section id="send-message" className="scroll-mt-24 pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal>
            <h2 className="display mb-6 text-4xl text-ink">Send us a message</h2>
            <Suspense>
              <ContactForm />
            </Suspense>
          </Reveal>
          <Reveal delay={100} className="space-y-4 lg:pt-16">
            <Photo src="/images/colleagues.jpg" alt="Colleagues laughing together at a table" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 400px, 100vw" />
            <div className="rounded-[28px] border border-line bg-white p-7">
              <h2 className="font-bold text-ink">Contact details</h2>
              <a href={`mailto:${site.supportEmail}`} className="mt-3 flex items-center gap-2 font-semibold text-brand hover:underline">
                <Mail className="size-4" /> {site.supportEmail}
              </a>
            </div>
            <div className="rounded-[28px] bg-brand p-7 text-white">
              <h2 className="text-xl font-bold">Prefer a demo?</h2>
              <p className="mt-2 text-white/85">Pick a time that suits you.</p>
              <ButtonLink href={site.links.demo} variant="ink" className="mt-5" play>
                Request a demo
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
