import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { footerNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="container-x relative z-10 pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div className="max-w-xs">
            <Link href="/" aria-label="CareerFlix home" className="text-[17px]">
              <Logo tone="light" withTagline />
            </Link>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-white/60">{site.description}</p>
            <a href={`mailto:${site.supportEmail}`} className="mt-5 inline-block text-[0.95rem] font-semibold text-brand-lift hover:text-white">
              {site.supportEmail}
            </a>
          </div>
          {footerNav.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-medium text-white/45">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[0.95rem] text-white/85 transition-colors hover:text-brand-lift">
                      {l.label}
                    </Link>
                  </li>
                ))}
                {col.title === "Company" && (
                  <li>
                    <a href={site.links.login} className="text-[0.95rem] text-white/85 transition-colors hover:text-brand-lift">
                      Sign in
                    </a>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} CareerFlix. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
      {/* Giant wordmark, as in the New UI footer */}
      <div aria-hidden="true" className="pointer-events-none relative -mb-[4vw] select-none text-center font-display text-[21vw] font-extrabold leading-[0.8] tracking-[-0.06em]">
        <span className="text-white/[0.06]">career</span>
        <span className="text-brand-strong/60">Flix</span>
      </div>
    </footer>
  );
}
