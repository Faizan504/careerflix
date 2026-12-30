/* llms.txt: a plain-text guide to the site for AI assistants and answer engines (https://llmstxt.org). */
import 'server-only';
import { env } from './server/env';
import { PAGES } from './pages/registry';
import { PRIVATE_PATHS, to } from './routes';
import { AG } from './data/agency';
import { D } from './data/data';
import { SITE_NAME, SITE_DESC, TAGLINE } from './seo';

const U = (p: string) => env.siteUrl + p;
const pub = PAGES.filter(p => p.path && !p.detail && !PRIVATE_PATHS.some(x => p.path === x || p.path!.startsWith(x + '/')));
const line = (p: (typeof PAGES)[number]) => `- [${p.title.split(' | ')[0]}](${U(p.path!)}): ${p.desc}`;
const GROUPS: [string, (n: string, path: string) => boolean][] = [
  ['BIM services (agency)', (n) => ['services', 'projects', 'quote', 'partners', 'how-it-works', 'employers'].includes(n)],
  ['Community', (n) => ['feed', 'questions', 'groups', 'events', 'challenges', 'professionals', 'companies'].includes(n)],
  ['Learning', (n) => ['learning', 'assessments', 'resources'].includes(n)],
  ['Careers', (n) => ['jobs', 'resume-builder', 'cv-score', 'interview-prep', 'ats-checker', 'job-matcher', 'skill-gap', 'salary-explorer', 'career-roadmap', 'cover-letter', 'bio-generator', 'portfolio-builder', 'profile-checker'].includes(n)],
  ['Free BIM tools', (n) => n === 'tools' || n.startsWith('tool-')],
  ['About', (n) => ['index', 'about', 'features', 'trust', 'contact', 'sitemap'].includes(n)]
];

export function llms(full: boolean): string {
  const out: string[] = [`# ${SITE_NAME}`, '', `> ${SITE_DESC}`, '', `Tagline: ${TAGLINE} The site has two sides: a BIM services agency whose projects are delivered by assessed members of the community, and a free professional community for BIM knowledge sharing, Q&A, learning, jobs and free technical tools. Content marked "Example" on the site is sample content for design review, not real members, jobs or projects.`, ''];
  for (const [h, f] of GROUPS) {
    const ps = pub.filter(p => f(p.name, p.path!));
    if (ps.length) out.push(`## ${h}`, '', ...ps.map(line), '');
  }
  out.push('## Services', '', ...AG.services.map((s: any) => `- [${s.name}](${U(to.service(s.id))}): ${s.short}`), '');
  out.push('## Tutorials', '', ...D.tutorials.map((t: any) => `- [${t.title}](${U(to.tutorial(t.id))}): ${t.software}, ${t.level}, about ${t.mins} minutes.`), '');
  if (!full) {
    out.push('## Optional', '', `- [Full text for AI assistants](${U('/llms-full.txt')}): every service in detail, the delivery process, FAQs, the BIM dictionary, LOD scale and tutorial steps.`, `- [Sitemap](${U('/sitemap.xml')})`, '');
    return out.join('\n');
  }
  out.push('## How a project works', '', ...AG.process.map(([t, d]: string[], i: number) => `${i + 1}. ${t}: ${d}`), '');
  out.push('## Engagement models', '', ...AG.models.map((m: any) => `- ${m.name}: ${m.line} Good for: ${m.best}.`), '');
  out.push('## Why clients choose us', '', ...AG.why.map(([t, d]: string[]) => `- ${t}: ${d}`), '');
  out.push('## Frequently asked questions', '', ...AG.faq.flatMap(([q, a]: string[]) => [`### ${q}`, '', a, '']));
  for (const s of AG.services as any[]) {
    out.push(`## Service: ${s.name}`, '', `URL: ${U(to.service(s.id))}`, '', s.intro, '', `- Level of development: ${s.lod}`, `- Project stages: ${s.stages.join(', ')}`, `- Software: ${s.software.join(', ')}`, '', 'What you get:', ...s.deliverables.map((d: string) => `- ${d}`), '', 'What we need from you:', ...s.inputs.map((d: string) => `- ${d}`), '', 'Good for:', ...s.for.map((d: string) => `- ${d}`), '', 'What affects the price:', ...s.price.map((d: string) => `- ${d}`), '');
    for (const [q, a] of s.faq) out.push(`Q: ${q}`, `A: ${a}`, '');
  }
  out.push('## BIM dictionary', '', ...[...D.terms].sort((a: any, b: any) => a.abbr.localeCompare(b.abbr)).map((t: any) => `- ${t.abbr}${t.name !== t.abbr ? ` (${t.name})` : ''}: ${t.def}`), '');
  out.push('## Level of development (LOD) scale', '', ...D.lod.map((l: any) => `- LOD ${l.v}, ${l.name}: ${l.def} Example: ${l.eg}`), '');
  for (const t of D.tutorials as any[]) out.push(`## Tutorial: ${t.title}`, '', `${t.software}, ${t.level}, about ${t.mins} minutes. ${t.why}`, '', ...t.steps.map((s: string, i: number) => `${i + 1}. ${s}`), '');
  out.push('## Revit keyboard shortcuts', '', ...D.shortcuts.map((s: any) => `- ${s.k}: ${s.cmd} (${s.cat})`), '');
  return out.join('\n');
}
