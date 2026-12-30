/* Search and AI-answer-engine metadata: titles, descriptions, canonical addresses, robots rules, Open Graph,
   and schema.org structured data. Example content (ex: true) is never indexed or described as real. */
import 'server-only';
import type { Metadata } from 'next';
import { env } from './server/env';
import { pageInfo } from './pages/registry';
import { PRIVATE_PATHS, to } from './routes';
import { D } from './data/data';
import { AG } from './data/agency';
import { publicItems, publicProfiles } from './server/api';

export const SITE_NAME = 'BIM Professionals Community';
export const TAGLINE = 'Connect. Learn. Build. Grow.';
export const SITE_DESC = 'BIM modelling, coordination, Scan to BIM and ISO 19650 services delivered by assessed community members, and a free community for BIM knowledge sharing, learning and careers.';
export const abs = (p: string) => env.siteUrl + (p.startsWith('/') ? p : '/' + p);
const isPrivate = (p: string | null) => !!p && PRIVATE_PATHS.some(x => p === x || p.startsWith(x + '/'));

function build(title: string, description: string, path: string, opts: { index?: boolean; type?: 'website' | 'article' | 'profile' } = {}): Metadata {
  const index = opts.index !== false && !env.noindex;
  return {
    title: { absolute: title },
    description,
    alternates: index ? { canonical: path } : undefined,
    robots: index ? { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } : { index: false, follow: !env.noindex, noarchive: true },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: opts.type || 'website', locale: 'en_GB' },
    twitter: { card: 'summary_large_image', title, description }
  };
}

/* a page with a fixed address */
export function pageMetadata(name: string): Metadata {
  const p = pageInfo(name);
  if (!p) throw new Error('Unknown page ' + name);
  return build(p.title, p.desc, p.path || '/', { index: !isPrivate(p.path) });
}

/* what a detail page is about: its title, summary, whether it is real content, and the record itself */
type Found = { title: string; desc: string; real: boolean; rec?: any };
const clip = (s: unknown, n = 158) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; };
const live = async (kind: string, id: string) => (await safe(() => publicItems(kind), [])).find(x => x.id === id);
async function safe<T>(fn: () => Promise<T>, d: T): Promise<T> { try { return await fn(); } catch (e) { console.error('SEO data unavailable:', (e as Error).message); return d; } }

export async function findDetail(name: string, id: string): Promise<Found | null> {
  const ex = (list: any[], f: (x: any) => Found) => { const x = (list || []).find(y => y.id === id); return x ? { ...f(x), real: !x.ex, rec: x } : null; };
  switch (name) {
    case 'service': return ex(AG.services, s => ({ title: s.name + ': BIM service | ' + SITE_NAME, desc: clip(s.short + ' ' + (s.intro || '')), real: true }));
    case 'case': {
      const db = await live('cases', id);
      if (db) return { title: db.d.title + ' | BIM project | ' + SITE_NAME, desc: clip(db.d.summary), real: true, rec: { ...db.d, id } };
      return ex(AG.cases, c => ({ title: c.title + ' | BIM project | ' + SITE_NAME, desc: clip(c.summary), real: false }));
    }
    case 'job': {
      const db = await live('jobs', id);
      if (db) {
        const co = db.d.co ? await live('companies', String(db.d.co)) : undefined;
        return { title: db.d.title + ' | BIM job | ' + SITE_NAME, desc: clip((db.d.city ? db.d.city + '. ' : '') + (db.d.about || db.d.desc || '')), real: !db.d.closed && db.d.status !== 'Closed', rec: { ...db.d, id, created: db.created, coName: co?.d.name } };
      }
      return ex(D.jobs, j => ({ title: j.title + ' | BIM job | ' + SITE_NAME, desc: clip(j.city + '. ' + (j.about || '')), real: false }));
    }
    case 'question': {
      const db = await live('questions', id);
      if (db) return { title: db.d.title + ' | BIM Q&A | ' + SITE_NAME, desc: clip(db.d.body), real: true, rec: { ...db.d, id, created: db.created } };
      return ex(D.questions, q => ({ title: q.title + ' | BIM Q&A | ' + SITE_NAME, desc: clip(q.body), real: false }));
    }
    case 'member': {
      if (id === 'me') return { title: 'Your public profile | ' + SITE_NAME, desc: 'How other members see your BIM profile.', real: false };
      const m = (await safe(publicProfiles, [])).find(x => x.id === id);
      if (m) return { title: (m.profile.name || m.name) + ' | BIM professional | ' + SITE_NAME, desc: clip(m.profile.headline || m.profile.bio || 'BIM professional on ' + SITE_NAME), real: true, rec: { ...m.profile, id, name: m.profile.name || m.name } };
      const p = D.LIVE.publicProfiles.concat(D.people).find((x: any) => x.id === id);
      return p ? { title: p.name + ' | BIM professional | ' + SITE_NAME, desc: clip(p.headline || p.bio || ''), real: !p.ex, rec: p } : null;
    }
    case 'group': {
      const db = await live('groups', id);
      if (db) return { title: db.d.name + ' | BIM community group | ' + SITE_NAME, desc: clip(db.d.desc), real: true, rec: { ...db.d, id } };
      return ex(D.groups, g => ({ title: g.name + ' | BIM community group | ' + SITE_NAME, desc: clip(g.desc), real: true }));
    }
    case 'company': {
      const db = await live('companies', id);
      if (db) return { title: db.d.name + ' | BIM employer | ' + SITE_NAME, desc: clip(db.d.about || db.d.type), real: !!db.d.verified, rec: { ...db.d, id } };
      return ex(D.companies, c => ({ title: c.name + ' | BIM employer | ' + SITE_NAME, desc: clip(c.about || c.type), real: false }));
    }
    case 'path': return ex(D.paths, p => ({ title: p.title + ' | BIM course | ' + SITE_NAME, desc: clip(p.desc || p.lessons?.join(', ')), real: false }));
    case 'track': return ex(D.tracks, t => ({ title: t.title + ' | BIM learning path | ' + SITE_NAME, desc: clip(t.desc || t.why || ''), real: true }));
    case 'tutorial': return ex(D.tutorials, t => ({ title: t.title + ' | ' + t.software + ' tutorial | ' + SITE_NAME, desc: clip(t.why || ''), real: true }));
    case 'assessment': return ex(D.assessments, a => ({ title: a.title + ' | BIM assessment | ' + SITE_NAME, desc: clip(a.desc || a.about || ''), real: false }));
  }
  return null;
}

/* metadata for a detail page; unknown or example items are not indexed */
export async function detailMetadata(name: string, id: string): Promise<Metadata> {
  const p = pageInfo(name)!;
  const f = await findDetail(name, id);
  const path = route(name, id);
  if (!f) return build(p.title, p.desc, path, { index: false });
  return build(f.title, f.desc || p.desc, path, { index: f.real && !isPrivate(p.path), type: name === 'member' ? 'profile' : name === 'case' || name === 'question' ? 'article' : 'website' });
}
export function route(name: string, id: string): string {
  const m: Record<string, (x: string) => string> = { service: to.service, case: to.project, job: to.job, question: to.question, member: to.member, group: to.group, company: to.company, path: to.course, track: to.track, tutorial: to.tutorial, assessment: to.assessment };
  return m[name] ? m[name](id) : '/';
}

/* ---------- schema.org ---------- */
export const ORG_ID = () => abs('/#organization');
export function orgLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': ORG_ID(), name: SITE_NAME, url: abs('/'), slogan: TAGLINE, description: SITE_DESC, logo: abs('/icon.svg'),
        knowsAbout: ['Building Information Modelling', 'BIM coordination', 'Clash detection', 'Scan to BIM', 'ISO 19650', 'IFC', 'Revit', 'Navisworks', 'BIM execution plans', '4D construction sequencing'],
        areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman', 'Egypt', 'Pakistan', 'India', 'United Kingdom', 'Worldwide'],
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: abs('/get-a-quote'), availableLanguage: ['English'] }
      },
      {
        '@type': 'WebSite', '@id': abs('/#website'), name: SITE_NAME, url: abs('/'), publisher: { '@id': ORG_ID() }, inLanguage: 'en',
        potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: abs('/tools?q={search_term_string}') }, 'query-input': 'required name=search_term_string' }
      }
    ]
  };
}
export function breadcrumbLd(trail: [string, string][]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) };
}
export function faqLd(faq: [string, string][]) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}
export function serviceLd(s: any) {
  return {
    '@context': 'https://schema.org', '@type': 'Service', '@id': abs(to.service(s.id)) + '#service', name: s.name, serviceType: s.name, description: s.intro || s.short, url: abs(to.service(s.id)),
    provider: { '@id': ORG_ID() }, areaServed: 'Worldwide',
    hasOfferCatalog: s.deliverables?.length ? { '@type': 'OfferCatalog', name: s.name + ' deliverables', itemListElement: s.deliverables.map((d: any) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: Array.isArray(d) ? d[0] : String(d) } })) } : undefined
  };
}
export function catalogLd() {
  return {
    '@context': 'https://schema.org', '@type': 'OfferCatalog', name: 'BIM services', url: abs('/bim-services'), provider: { '@id': ORG_ID() },
    itemListElement: AG.services.map((s: any, i: number) => ({ '@type': 'Offer', position: i + 1, itemOffered: { '@type': 'Service', name: s.name, description: s.short, url: abs(to.service(s.id)) } }))
  };
}
export function toolLd(name: string, title: string, desc: string, path: string) {
  return { '@context': 'https://schema.org', '@type': 'WebApplication', name: title.split(' | ')[0], description: desc, url: abs(path), applicationCategory: 'BusinessApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': ORG_ID() }, identifier: name };
}
