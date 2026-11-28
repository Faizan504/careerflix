"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";
import { mainNav, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobile(false);
  }, [pathname]);

  // Close dropdown on outside click / Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobile(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const isActive = (href?: string, items?: { href: string }[]) => {
    const hrefs = href ? [href] : items?.map((i) => i.href.split("#")[0]) ?? [];
    return hrefs.some((h) => h !== "/" && pathname?.startsWith(h.replace(/\/$/, "")));
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <nav
        ref={navRef}
        aria-label="Main"
        className={`relative mx-auto flex h-16 max-w-[1320px] items-center justify-between rounded-full border pl-5 pr-2 transition-all duration-500 ease-(--ease-cut) ${
          scrolled || mobile ? "border-line bg-white/85 shadow-[0_8px_30px_-12px_rgb(15_22_30/0.18)] backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" aria-label="CareerFlix home" className="text-[15px]">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((group) =>
            group.items ? (
              <li key={group.label} className="relative">
                <button
                  type="button"
                  aria-expanded={openMenu === group.label}
                  onClick={() => setOpenMenu(openMenu === group.label ? null : group.label)}
                  onMouseEnter={() => setOpenMenu(group.label)}
                  className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors hover:bg-ink/5 hover:text-ink ${
                    isActive(undefined, group.items) ? "text-ink" : "text-ink-2"
                  }`}
                >
                  {group.label}
                  <ChevronDown className={`size-3.5 transition-transform ${openMenu === group.label ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {openMenu === group.label && (
                  <div
                    onMouseLeave={() => setOpenMenu(null)}
                    className={`absolute left-1/2 top-full z-50 mt-3 -translate-x-1/2 rounded-3xl border border-line bg-white p-2 shadow-[0_30px_60px_-20px_rgb(15_22_30/0.25)] ${
                      group.items.length > 5 ? "grid w-[560px] grid-cols-2 gap-0.5" : "w-64"
                    }`}
                  >
                    {group.items.map((item) => (
                      <Link key={item.href} href={item.href} className="block rounded-2xl px-4 py-3 transition-colors hover:bg-brand-wash">
                        <span className="block text-[0.92rem] font-semibold text-ink">{item.label}</span>
                        {item.description && <span className="mt-0.5 block text-[0.8rem] text-muted">{item.description}</span>}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={group.label}>
                <Link
                  href={group.href!}
                  className={`rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors hover:bg-ink/5 hover:text-ink ${
                    isActive(group.href) ? "text-ink" : "text-ink-2"
                  }`}
                >
                  {group.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-1.5">
          <a href={site.links.login} className="hidden rounded-full px-4 py-2 text-[0.92rem] font-semibold text-ink-2 hover:text-ink sm:block">
            Log in
          </a>
          <Link href={site.links.demo} className={buttonClass("outline", "md", "hidden md:inline-flex")}>
            Book a demo
          </Link>
          <a href={site.links.signup} className={buttonClass("brand", "md", "hidden sm:inline-flex")}>
            Start free trial
          </a>
          <button
            type="button"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
            className="grid size-11 place-items-center rounded-full bg-ink text-white lg:hidden"
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {mobile && (
        <div className="fixed inset-x-3 bottom-3 top-[5.25rem] z-40 overflow-y-auto rounded-3xl border border-line bg-white p-5 shadow-2xl sm:inset-x-5 lg:hidden">
          {mainNav.map((group) => (
            <div key={group.label} className="border-b border-line py-3 last:border-0">
              {group.items ? (
                <>
                  <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-2">{group.label}</p>
                  {group.items.map((item) => (
                    <Link key={item.href} href={item.href} className="block rounded-xl px-2 py-2.5 font-semibold text-ink hover:bg-brand-wash">
                      {item.label}
                    </Link>
                  ))}
                </>
              ) : (
                <Link href={group.href!} className="block rounded-xl px-2 py-2.5 font-semibold text-ink hover:bg-brand-wash">
                  {group.label}
                </Link>
              )}
            </div>
          ))}
          <div className="mt-4 grid gap-2">
            <a href={site.links.signup} className={buttonClass("brand", "md", "w-full")}>
              Start free trial
            </a>
            <Link href={site.links.demo} className={buttonClass("outline", "md", "w-full")}>
              Book a demo
            </Link>
            <a href={site.links.login} className={buttonClass("ink", "md", "w-full")}>
              Log in
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
