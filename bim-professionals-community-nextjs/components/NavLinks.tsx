'use client';
/* Main navigation; marks the section you are in. */
import { usePathname } from 'next/navigation';
import { NAV, MORE, navKeyFor } from '@/lib/nav';
import { PAGES } from '@/lib/pages/registry';

export function NavLinks() {
  const current = navKeyFor(usePathname() || '/', PAGES);
  const link = ([k, h, t]: [string, string, string]) => <a key={k} href={h} aria-current={current === k ? 'page' : undefined}>{t}</a>;
  return (
    <nav className="nav__links" aria-label="Main">
      {NAV.map(link)}
      <details className="more"><summary>More</summary><div className="dropdown">{MORE.map(link)}</div></details>
    </nav>
  );
}
