import type { MetadataRoute } from 'next';
import { env } from '@/lib/server/env';
import { PAGES } from '@/lib/pages/registry';
import { PRIVATE_PATHS, to } from '@/lib/routes';
import { AG } from '@/lib/data/agency';
import { D } from '@/lib/data/data';
import { publicItems, publicProfiles } from '@/lib/server/api';

export const revalidate = 3600;

/* every public page, every service and tutorial, and members' public jobs, questions, profiles and projects */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (env.noindex) return [];
  const u = (p: string, priority = 0.6, lastModified?: Date): MetadataRoute.Sitemap[number] => ({ url: env.siteUrl + p, priority, lastModified });
  const isPrivate = (p: string) => PRIVATE_PATHS.some(x => p === x || p.startsWith(x + '/'));
  const out = PAGES.filter(p => p.path && !p.detail && !isPrivate(p.path)).map(p => u(p.path!, p.path === '/' ? 1 : p.path === '/bim-services' || p.path === '/get-a-quote' ? 0.9 : 0.6));
  out.push(...AG.services.map((s: any) => u(to.service(s.id), 0.8)));
  out.push(...D.tutorials.map((t: any) => u(to.tutorial(t.id), 0.5)));
  out.push(...D.tracks.map((t: any) => u(to.track(t.id), 0.5)));
  out.push(...D.groups.filter((g: any) => !g.ex).map((g: any) => u(to.group(g.id), 0.4)));
  const when = (s: number) => (s ? new Date(s * 1000) : undefined);
  try {
    for (const j of await publicItems('jobs')) if (j.d.status !== 'Closed' && !j.d.closed) out.push(u(to.job(j.id), 0.7, when(j.updated)));
    for (const q of await publicItems('questions')) out.push(u(to.question(q.id), 0.6, when(q.updated)));
    for (const c of await publicItems('cases')) if (c.d.status !== 'Draft') out.push(u(to.project(c.id), 0.7, when(c.updated)));
    for (const g of await publicItems('groups')) out.push(u(to.group(g.id), 0.4, when(g.updated)));
    for (const c of await publicItems('companies')) if (c.d.verified) out.push(u(to.company(c.id), 0.4, when(c.updated)));
    for (const m of await publicProfiles()) out.push(u(to.member(m.id), 0.4, when(m.updated)));
  } catch (e) { console.error('Sitemap: database unavailable', (e as Error).message); }
  return out;
}
