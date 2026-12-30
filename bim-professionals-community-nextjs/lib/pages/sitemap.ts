// @ts-nocheck
/* Behaviour of the /site-map page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC;
  const SEO = { index: '/', services: '/bim-services/', projects: '/bim-projects/', quote: '/get-a-quote/', jobs: '/bim-jobs/', 'resume-builder': '/bim-resume-builder/', 'cv-score': '/bim-resume-score/', 'portfolio-builder': '/bim-portfolio-builder/', 'interview-prep': '/bim-interview-questions/', 'tool-shortcuts': '/revit-shortcuts/', learning: '/bim-learning/', assessments: '/bim-assessments/', questions: '/bim-qa/', 'tool-bep': '/bim-execution-plan-template/', 'tool-coordination': '/bim-coordination-checklist/', professionals: '/bim-professionals/', groups: '/bim-community-groups/' };
  const PRIV = ['dashboard', 'messages', 'settings', 'admin', 'workspace', 'profile', 'my-jobs', 'saved', 'notifications', 'join'];
  const MODS = [
    ['BIM services', [['services', 'All services, how a project runs, ways to work'], ['service', 'A service: deliverables, inputs, team, price factors', '/bim-services/coordination'], ['projects', 'Projects and case studies'], ['case', 'A case study', '/bim-projects/cs-hospital'], ['quote', 'Get a quote'], ['partners', 'Delivery network for members']]],
    ['Public', [['index', 'Home'], ['about', 'About'], ['how-it-works', 'How it works'], ['features', 'Features and access'], ['trust', 'Community guidelines, privacy and terms'], ['contact', 'Contact']]],
    ['Directory', [['professionals', 'Explore professionals'], ['member', 'Public profile and portfolio', '/bim-professionals/ex-arc-london'], ['companies', 'Companies'], ['company', 'Company profile', '/companies/sample-engineering']]],
    ['Profile', [['profile', 'Edit profile: about, experience, skills, software, projects, certifications, education, portfolio, privacy'], ['portfolio-builder', 'Portfolio builder'], ['profile-checker', 'Profile completeness']]],
    ['Resume and career tools', [['resume-builder', 'Resume builder'], ['cv-score', 'Resume score'], ['ats-checker', 'ATS checker'], ['job-matcher', 'Job match analysis'], ['skill-gap', 'Skill gap analyzer'], ['interview-prep', 'Interview prep'], ['career-roadmap', 'Career roadmap'], ['salary-explorer', 'Salary explorer'], ['cover-letter', 'Cover letter'], ['bio-generator', 'Bio generator']]],
    ['Jobs', [['jobs', 'Explore jobs'], ['job', 'Job details', '/bim-jobs/j-mep-coord'], ['my-jobs', 'Applications, saved jobs and alerts'], ['companies', 'Employer profiles']]],
    ['Community', [['feed', 'Feed: posts, comments, reactions, polls'], ['questions', 'Q&A: ask, browse, tags'], ['question', 'Question with answers', '/bim-qa/q-shared-coords'], ['saved', 'Bookmarks']]],
    ['Learning hub', [['learning', 'Learning paths, courses, tutorials, resources, my learning'], ['track', 'A learning path', '/bim-learning/paths/fundamentals'], ['path', 'A course', '/bim-learning/courses/lp-revit-start'], ['tutorial', 'A tutorial', '/bim-learning/tutorials/t-shared-param'], ['resources', 'BIM resources']]],
    ['Assessments', [['assessments', 'Skill, software, scenario and practical assessments, results'], ['assessment', 'Take an assessment', '/bim-assessments/as-revit']]],
    ['Challenges', [['challenges', 'Challenges, submissions, leaderboards and achievements']]],
    ['Free tools', [['tools', 'All 27 free tools'], ['tool-bep', 'BEP template'], ['tool-qaqc', 'Model QA checklist'], ['tool-coordination', 'Coordination checklist'], ['tool-deliverables', 'Deliverables checklist'], ['tool-ifc-export', 'IFC export checklist'], ['tool-model-health', 'Model health guide'], ['tool-quantity', 'Quantity calculator'], ['tool-lod', 'LOD and LOIN guide'], ['tool-naming', 'Naming helper'], ['tool-clash', 'Clash report template'], ['tool-raci', 'Responsibility matrix'], ['tool-standards', 'Standards comparison'], ['tool-shortcuts', 'Revit shortcuts'], ['tool-dictionary', 'BIM dictionary'], ['tool-families', 'Revit family library']]],
    ['Events', [['events', 'Webinars, workshops, community sessions and calendar']]],
    ['Groups', [['groups', 'Discipline, regional, software and project groups'], ['group', 'A group', '/bim-community-groups/revit']]],
    ['Messaging', [['messages', 'Direct messages and requests'], ['notifications', 'Notifications']]],
    ['Member dashboard', [['dashboard', 'Dashboard'], ['settings', 'Settings, privacy and data'], ['join', 'Join, sign in and password reset']]],
    ['Employer workspace', [['employers', 'For employers'], ['workspace', 'Company profile, job posting, applicants, candidate search']]],
    ['Admin portal', [['admin', 'Members, moderation, jobs, tools, analytics, audit log, privacy requests']]],
    ['Legal and trust', [['trust', 'Privacy, terms, data deletion, copyright and community rules', '/trust#guidelines'], ['scope', 'Scope coverage'], ['sitemap', 'This site map']]]
  ];
  B.$('#sm').innerHTML = MODS.map(([m, pages]) => '<section class="card stack-sm"><h2 class="card__title">' + m + '</h2><ul class="stack-sm small">' + pages.map(([n, t, href]) => '<li><a class="link" href="' + B.route(href || n + '.html') + '">' + B.esc(t) + '</a>' + (PRIV.includes(n) ? ' <span class="tag">Private</span>' : '') + '<br><span class="muted mono-sm">' + (SEO[n] || '/' + n + '/') + '</span></li>').join('') + '</ul></section>').join('');
})();
}
