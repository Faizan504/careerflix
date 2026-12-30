/* Old addresses keep working: links from the static site (jobs.html, job.html?id=x) and its short
   addresses (/services, /tool-lod) are permanently redirected to the new ones. On a SITE_NOINDEX copy every
   response also carries X-Robots-Tag, so nothing on a demo or staging server is indexed. */
import { NextResponse, type NextRequest } from 'next/server';
import { PAGE, route } from '@/lib/routes';

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  let dest: string | null = null;
  const html = pathname.match(/^\/([\w-]+)\.html$/);
  if (html && (html[1] in PAGE)) dest = route(html[1] + '.html' + search);
  const bare = !html && pathname.match(/^\/([\w-]+)$/);
  if (bare && PAGE[bare[1]] && PAGE[bare[1]] !== pathname) dest = PAGE[bare[1]] + search;
  const res = dest ? NextResponse.redirect(new URL(dest, req.url), 308) : NextResponse.next();
  if (process.env.SITE_NOINDEX === '1' || process.env.SITE_NOINDEX === 'true') res.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  return res;
}

export const config = { matcher: ['/((?!_next/|api/|img/|fonts/|favicon|icon|.*\\.(?:jpg|png|svg|webp|ico|txt|xml|webmanifest)$).*)'] };
