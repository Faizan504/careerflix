import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { footerNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-[1320px] px-4 pt-20 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="CareerFlix home" className="text-[17px]">
              <Logo tone="light" withTagline />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">{site.description}</p>
            <a href={`mailto:${site.supportEmail}`} className="mt-5 inline-block font-semibold text-brand-lift transition-colors hover:text-white">
              {site.supportEmail}
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerNav.map((col) => (
              <div key={col.title}>
                <p className="text-[14px] font-semibold text-white/45">{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-white/75 transition-colors hover:text-brand-lift">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  {col.title === "Company" && (
                    <li>
                      <a href={site.links.login} className="text-white/75 transition-colors hover:text-brand-lift">
                        Sign in
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CareerFlix. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
      <div data-reveal="up" aria-hidden="true" className="pointer-events-none select-none px-2">
        <p className="-mb-[0.22em] whitespace-nowrap text-center font-display text-[21.5vw] font-extrabold leading-[0.8] tracking-[-0.07em] text-white/[0.07]">
          career<span className="text-brand/45">Flix</span>
        </p>
      </div>
    </footer>
  );
}
