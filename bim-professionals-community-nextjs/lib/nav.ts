/* Navigation, footer columns and legal links. Public navigation follows the website scope. */
export const NAV: [key: string, href: string, label: string][] = [
  ['services', '/bim-services', 'Services'], ['projects', '/bim-projects', 'Projects'], ['feed', '/feed', 'Feed'], ['qa', '/bim-qa', 'Q&A'],
  ['jobs', '/bim-jobs', 'Jobs'], ['learning', '/bim-learning', 'Learning'], ['tools', '/tools', 'Free tools']
];
export const MORE: [string, string, string][] = [
  ['professionals', '/bim-professionals', 'Professionals'], ['events', '/events', 'Events'], ['partners', '/delivery-network', 'Delivery network'], ['quote', '/get-a-quote', 'Get a quote'],
  ['challenges', '/challenges', 'Challenges'], ['groups', '/bim-community-groups', 'Groups'], ['resources', '/resources', 'BIM resources'], ['companies', '/companies', 'Companies'],
  ['assessments', '/bim-assessments', 'Assessments'], ['how', '/how-it-works', 'How it works'], ['features', '/features', 'Features'], ['about', '/about', 'About us'],
  ['employers', '/employers', 'For employers'], ['contact', '/contact', 'Contact']
];
/* footer columns are the product pillars; data-k feeds extra words to site search */
export const FOOT: [string, [href: string, label: string, keywords: string][]][] = [
  ['BIM services', [['/bim-services', 'All services', 'agency hire'], ['/bim-services/bim-modelling', 'BIM modelling', 'revit'], ['/bim-services/coordination', 'Coordination and clashes', 'navisworks'], ['/bim-services/scan-to-bim', 'Scan to BIM', 'point cloud'], ['/bim-projects', 'Projects', 'case studies'], ['/get-a-quote', 'Get a quote', 'proposal'], ['/delivery-network', 'Delivery network', 'work with us']]],
  ['Identity', [['/profile', 'Your BIM profile', 'edit profile'], ['/bim-portfolio-builder', 'Portfolio builder', 'projects images'], ['/bim-professionals', 'Explore professionals', 'directory people'], ['/profile-checker', 'Profile checker', 'completeness'], ['/settings', 'Privacy settings', 'visibility consent']]],
  ['Community', [['/feed', 'Community feed', 'posts polls'], ['/bim-qa', 'BIM Q&A', 'questions answers'], ['/bim-community-groups', 'Groups', 'regional software discipline'], ['/events', 'Events', 'webinars workshops'], ['/challenges', 'Challenges', 'leaderboard'], ['/messages', 'Messages', 'inbox']]],
  ['Learning', [['/bim-learning', 'Learning hub', 'courses paths tutorials'], ['/bim-assessments', 'Assessments', 'tests results'], ['/resources', 'BIM resources', 'templates families'], ['/tools/dictionary', 'BIM dictionary', 'terms glossary'], ['/tools/standards', 'Standards comparison', 'iso 19650 pas 1192']]],
  ['Career', [['/bim-jobs', 'BIM jobs', 'vacancies'], ['/my-jobs', 'Applications and alerts', 'saved jobs'], ['/bim-resume-builder', 'Resume builder', 'cv'], ['/bim-resume-score', 'Resume score', 'cv analyzer'], ['/salary-explorer', 'Salary explorer', 'pay'], ['/employers', 'For employers', 'hiring']]],
  ['Tools', [['/tools', 'All free tools', 'utilities'], ['/bim-execution-plan-template', 'BEP template', 'execution plan'], ['/bim-coordination-checklist', 'Coordination checklist', 'clash meeting'], ['/revit-shortcuts', 'Revit shortcuts', 'keyboard'], ['/tools/quantity', 'Quantity calculator', 'concrete rebar']]]
];
export const LEGAL: [string, string][] = [['/about', 'About'], ['/how-it-works', 'How it works'], ['/contact', 'Contact'], ['/trust#guidelines', 'Community rules'], ['/trust#privacy', 'Privacy'], ['/trust#terms', 'Terms'], ['/trust#deletion', 'Data deletion'], ['/trust#copyright', 'Copyright'], ['/site-map', 'Site map'], ['/scope', 'Scope coverage']];
export const DISCIPLINES: [string, string][] = [['arc', 'Architecture'], ['str', 'Structural'], ['mep', 'MEP'], ['inf', 'Civil / Infrastructure'], ['crd', 'Coordination'], ['mgr', 'BIM Management'], ['vdc', 'Construction / VDC'], ['fm', 'Facilities / Operations'], ['cmp', 'Computational Design']];

/* which nav item is current for an address */
export function navKeyFor(pathname: string, pages: { path: string | null; nav: string | null }[]): string | null {
  const p = pathname.replace(/\/+$/, '') || '/';
  let best: { path: string | null; nav: string | null } | undefined;
  for (const pg of pages) if (pg.path && pg.nav && (p === pg.path || (pg.path !== '/' && p.startsWith(pg.path + '/'))) && (!best || pg.path.length > best.path!.length)) best = pg;
  return best?.nav ?? null;
}
