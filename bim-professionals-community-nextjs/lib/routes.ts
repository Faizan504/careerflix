/* Every page address in one place. Public pages use the SEO addresses from the website scope
   (/bim-jobs, /bim-qa ...); detail pages are /<section>/<id>. route() also converts the old static-site
   links (job.html?id=x) that may still sit in saved content, notifications or bookmarks. */

export const PAGE: Record<string, string> = {
  index: '/', about: '/about', contact: '/contact', features: '/features', 'how-it-works': '/how-it-works', trust: '/trust', scope: '/scope', sitemap: '/site-map',
  services: '/bim-services', service: '/bim-services', projects: '/bim-projects', case: '/bim-projects', quote: '/get-a-quote', partners: '/delivery-network',
  feed: '/feed', questions: '/bim-qa', question: '/bim-qa', groups: '/bim-community-groups', group: '/bim-community-groups', events: '/events', challenges: '/challenges', messages: '/messages',
  jobs: '/bim-jobs', job: '/bim-jobs', 'my-jobs': '/my-jobs', companies: '/companies', company: '/companies', employers: '/employers', workspace: '/workspace',
  professionals: '/bim-professionals', member: '/bim-professionals', profile: '/profile', 'portfolio-builder': '/bim-portfolio-builder', 'profile-checker': '/profile-checker',
  learning: '/bim-learning', track: '/bim-learning/paths', path: '/bim-learning/courses', tutorial: '/bim-learning/tutorials', assessments: '/bim-assessments', assessment: '/bim-assessments', resources: '/resources',
  tools: '/tools', 'tool-bep': '/bim-execution-plan-template', 'tool-coordination': '/bim-coordination-checklist', 'tool-shortcuts': '/revit-shortcuts',
  'resume-builder': '/bim-resume-builder', 'cv-score': '/bim-resume-score', 'interview-prep': '/bim-interview-questions', 'ats-checker': '/ats-checker', 'job-matcher': '/job-matcher',
  'skill-gap': '/skill-gap', 'salary-explorer': '/salary-explorer', 'career-roadmap': '/career-roadmap', 'cover-letter': '/cover-letter', 'bio-generator': '/bio-generator',
  dashboard: '/dashboard', notifications: '/notifications', saved: '/saved', settings: '/settings', join: '/join', admin: '/admin', setup: '/setup'
};
/* the remaining technical tools live under /tools/<name> */
for (const t of ['clash', 'deliverables', 'dictionary', 'families', 'ifc-export', 'lod', 'model-health', 'naming', 'qaqc', 'quantity', 'raci', 'standards']) PAGE['tool-' + t] = '/tools/' + t;

/* detail pages: which query parameter becomes the last part of the address */
export const DETAIL: Record<string, string> = { service: 'id', case: 'id', job: 'id', question: 'id', member: 'u', group: 'id', company: 'id', path: 'id', track: 'id', tutorial: 'id', assessment: 'id' };

/* old links (job.html?id=x#y) and new ones (/bim-jobs/x) both come out as the new address */
export function route(h: string | null | undefined): string {
  const s = String(h ?? '');
  if (!s || /^(https?:|mailto:|tel:|#|\/|data:)/i.test(s)) return s;
  const m = s.match(/^([\w-]+)\.html(\?[^#]*)?(#.*)?$/);
  if (!m) return s;
  const [, name, q = '', hash = ''] = m;
  const params = new URLSearchParams(q.slice(1));
  let base = PAGE[name] ?? '/' + name;
  const key = DETAIL[name];
  if (key && params.get(key)) { base += '/' + encodeURIComponent(params.get(key)!); params.delete(key); }
  if (name === 'profile') params.delete('id');
  const rest = params.toString();
  return base + (rest ? '?' + rest : '') + hash;
}

/* typed helpers for links written in code */
export const to = {
  service: (id: string) => '/bim-services/' + encodeURIComponent(id),
  project: (id: string) => '/bim-projects/' + encodeURIComponent(id),
  job: (id: string) => '/bim-jobs/' + encodeURIComponent(id),
  question: (id: string) => '/bim-qa/' + encodeURIComponent(id),
  member: (id: string) => '/bim-professionals/' + encodeURIComponent(id),
  group: (id: string) => '/bim-community-groups/' + encodeURIComponent(id),
  company: (id: string) => '/companies/' + encodeURIComponent(id),
  course: (id: string) => '/bim-learning/courses/' + encodeURIComponent(id),
  track: (id: string) => '/bim-learning/paths/' + encodeURIComponent(id),
  tutorial: (id: string) => '/bim-learning/tutorials/' + encodeURIComponent(id),
  assessment: (id: string) => '/bim-assessments/' + encodeURIComponent(id)
};

/* pages that need an account or are private: never indexed */
export const PRIVATE_PATHS = ['/setup', '/dashboard', '/messages', '/settings', '/admin', '/workspace', '/profile', '/my-jobs', '/saved', '/notifications', '/join', '/scope'];
