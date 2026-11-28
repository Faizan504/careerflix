import Link from "next/link";
import type { LegalDoc } from "@/lib/content/pages";
import { site } from "@/lib/site";

const anchor = (i: number) => `section-${i + 1}`;

export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <section className="bg-grain pb-24 pt-32 sm:pt-40">
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-2 text-muted-2">/</span>
          <span className="font-semibold text-ink-2">{doc.title}</span>
        </nav>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-brand">Legal document</p>
        <h1 className="display mt-3 text-5xl text-ink sm:text-6xl">{doc.title}</h1>
        <p className="mt-5 text-muted">
          Effective Date: <b className="text-ink">{doc.effective}</b> · Website: careerflix.com
        </p>
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.32fr_1fr]">
          <nav aria-label="Contents" className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm font-semibold text-ink">Contents</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {doc.sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#${anchor(i)}`} className="text-muted hover:text-brand">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="max-w-3xl rounded-[32px] border border-line bg-white p-7 sm:p-12">
            {doc.intro.map((p) => (
              <p key={p} className="text-lg leading-relaxed text-ink-2">
                {p}
              </p>
            ))}
            {doc.sections.map((s, i) => (
              <section key={s.title} id={anchor(i)} className="mt-10 scroll-mt-28 border-t border-line pt-8">
                <h2 className="flex items-baseline gap-3 text-2xl font-bold tracking-tight text-ink">
                  <span className="text-brand">{i + 1}</span> {s.title}
                </h2>
                {s.intro && <p className="mt-3 leading-relaxed text-ink-2">{s.intro}</p>}
                {s.groups?.map((g, gi) => (
                  <div key={gi} className="mt-4">
                    {g.label && (
                      <h3 className="font-semibold text-ink">
                        {String.fromCharCode(97 + gi)}. {g.label}
                      </h3>
                    )}
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-ink-2 marker:text-brand">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {s.outro?.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-ink-2">
                    {p.includes(site.supportEmail) ? (
                      <>
                        {p.replace(site.supportEmail, "")}
                        <a href={`mailto:${site.supportEmail}`} className="font-semibold text-brand hover:underline">
                          {site.supportEmail}
                        </a>
                      </>
                    ) : (
                      p
                    )}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
