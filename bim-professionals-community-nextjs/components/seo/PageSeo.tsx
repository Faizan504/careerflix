/* schema.org structured data for each page: breadcrumbs everywhere, plus the type that fits the page
   (services and offer catalogue, FAQ, free web tools, defined terms, how-to tutorials, and for members' real
   content: job postings, Q&A pages and profiles). Example records never produce structured data. */
import { pageInfo } from '@/lib/pages/registry';
import { PRIVATE_PATHS } from '@/lib/routes';
import { AG } from '@/lib/data/agency';
import { D } from '@/lib/data/data';
import { abs, breadcrumbLd, catalogLd, faqLd, findDetail, route, serviceLd, toolLd, ORG_ID, SITE_NAME } from '@/lib/seo';
import { publicItems } from '@/lib/server/api';

export function JsonLd({ data }: { data: object }) {
  /* "<" is escaped so text from members can never close the script tag */
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

const PARENT: Record<string, string> = { service: 'services', case: 'projects', job: 'jobs', question: 'questions', member: 'professionals', group: 'groups', company: 'companies', path: 'learning', track: 'learning', tutorial: 'learning', assessment: 'assessments' };
const short = (t: string) => t.split(' | ')[0].split(': ')[0];
const iso = (secs?: number) => (secs ? new Date(secs * 1000).toISOString() : undefined);
const CAREER_TOOLS = ['resume-builder', 'cv-score', 'interview-prep', 'ats-checker', 'job-matcher', 'skill-gap', 'salary-explorer', 'career-roadmap', 'cover-letter', 'bio-generator', 'portfolio-builder', 'profile-checker'];

export async function PageSeo({ name, id }: { name: string; id?: string }) {
  const p = pageInfo(name);
  if (!p || !p.path || PRIVATE_PATHS.some(x => p.path === x || p.path!.startsWith(x + '/'))) return null;
  const path = p.path;
  const blocks: object[] = [];
  if (id !== undefined) {
    const parent = pageInfo(PARENT[name])!;
    const f = await findDetail(name, id);
    blocks.push(breadcrumbLd([['Home', '/'], [short(parent.title), parent.path!], [f ? short(f.title) : short(p.title), route(name, id)]]));
    if (f?.real) {
      const rec = name === 'question' ? { ...f.rec, answers: (await publicItems('answers').catch(() => [])).filter(a => a.d.q === id) } : f.rec;
      blocks.push(...detailLd(name, id, rec));
    }
  } else if (name !== 'index') {
    blocks.push(breadcrumbLd([['Home', '/'], [short(p.title), path]]));
  }
  if (name === 'index' || name === 'services') { blocks.push(catalogLd()); blocks.push(faqLd(AG.faq)); }
  if (p.tool || CAREER_TOOLS.includes(name)) blocks.push(toolLd(name, p.title, p.desc, path));
  if (name === 'tool-dictionary') blocks.push({ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'BIM dictionary', url: abs(path), hasDefinedTerm: D.terms.map((t: any) => ({ '@type': 'DefinedTerm', name: t.name, alternateName: t.abbr !== t.name ? t.abbr : undefined, description: t.def, url: abs(path + '#' + encodeURIComponent(t.id)), inDefinedTermSet: abs(path) })) });
  if (name === 'learning') blocks.push({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'BIM tutorials', itemListElement: D.tutorials.map((t: any, i: number) => ({ '@type': 'ListItem', position: i + 1, name: t.title, url: abs(route('tutorial', t.id)) })) });
  if (name === 'jobs' || name === 'questions') {
    const kind = name === 'jobs' ? 'jobs' : 'questions';
    const rows = (await publicItems(kind).catch(() => [])).slice(0, 50);
    if (rows.length) blocks.push({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: String(r.d.title || ''), url: abs(route(name === 'jobs' ? 'job' : 'question', r.id)) })) });
  }
  return <>{blocks.map((b, i) => <JsonLd key={i} data={b} />)}</>;
}

function detailLd(name: string, id: string, r: any): object[] {
  const url = abs(route(name, id));
  switch (name) {
    case 'service': return [serviceLd(r), faqLd(r.faq || [])];
    case 'tutorial': return [{ '@context': 'https://schema.org', '@type': 'HowTo', name: r.title, description: r.why, totalTime: 'PT' + (r.mins || 10) + 'M', tool: [{ '@type': 'HowToTool', name: r.software }], step: r.steps.map((s: string, i: number) => ({ '@type': 'HowToStep', position: i + 1, text: s })), url }];
    case 'track': return [{ '@context': 'https://schema.org', '@type': 'Course', name: r.title, description: r.desc || r.why || r.title, provider: { '@id': ORG_ID() }, isAccessibleForFree: true, url }];
    case 'group': return [{ '@context': 'https://schema.org', '@type': 'Organization', name: r.name, description: r.desc, url, parentOrganization: { '@id': ORG_ID() } }];
    case 'case': return [{ '@context': 'https://schema.org', '@type': 'Article', headline: r.title, description: r.summary, url, publisher: { '@id': ORG_ID() }, about: (r.services || []).map((s: string) => AG.services.find((x: any) => x.id === s)?.name).filter(Boolean) }];
    case 'job': {
      const sal = r.salary && r.salary.min ? { '@type': 'MonetaryAmount', currency: r.salary.cur || 'USD', value: { '@type': 'QuantitativeValue', minValue: Number(r.salary.min) || undefined, maxValue: Number(r.salary.max) || undefined, unitText: ({ month: 'MONTH', year: 'YEAR', hour: 'HOUR', day: 'DAY' } as Record<string, string>)[r.salary.per] || 'MONTH' } } : undefined;
      return [{
        '@context': 'https://schema.org', '@type': 'JobPosting', title: r.title, description: String(r.about || r.desc || r.title), datePosted: iso(r.created), url,
        employmentType: ({ 'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', Contract: 'CONTRACTOR', Freelance: 'CONTRACTOR', Internship: 'INTERN', Temporary: 'TEMPORARY' } as Record<string, string>)[r.type] || undefined,
        jobLocationType: r.mode === 'Remote' ? 'TELECOMMUTE' : undefined,
        jobLocation: r.city || r.country ? { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: r.city || undefined, addressCountry: r.country || undefined } } : undefined,
        applicantLocationRequirements: r.mode === 'Remote' && r.country ? { '@type': 'Country', name: r.country } : undefined,
        hiringOrganization: { '@type': 'Organization', name: r.coName || r.company || SITE_NAME },
        skills: Array.isArray(r.skills) ? r.skills.join(', ') : undefined, baseSalary: sal
      }];
    }
    case 'question': {
      const ans = (r.answers || []).map((a: any) => ({ '@type': 'Answer', text: String(a.d.body || ''), dateCreated: iso(a.created), upvoteCount: Number(a.d.votes) || 0, url: url + '#' + a.id }));
      const acc = (r.answers || []).findIndex((a: any) => a.d.accepted);
      return [{ '@context': 'https://schema.org', '@type': 'QAPage', url, mainEntity: { '@type': 'Question', name: r.title, text: r.body || r.title, dateCreated: iso(r.created), answerCount: ans.length, acceptedAnswer: acc > -1 ? ans[acc] : undefined, suggestedAnswer: ans.filter((_: any, i: number) => i !== acc) } }];
    }
    case 'member': return [{ '@context': 'https://schema.org', '@type': 'ProfilePage', url, mainEntity: { '@type': 'Person', name: r.name, description: r.headline || r.bio || undefined, jobTitle: r.role || undefined, knowsAbout: [...(r.skills || []), ...(r.software || [])].slice(0, 20) } }];
    case 'company': return [{ '@context': 'https://schema.org', '@type': 'Organization', name: r.name, description: r.about || r.type, url }];
  }
  return [];
}
