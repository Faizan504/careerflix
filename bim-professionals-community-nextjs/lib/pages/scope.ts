// @ts-nocheck
/* Behaviour of the /scope page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC;
  const W = 'w', L = 'l';
  /* [requirement, page, status, note] */
  const S = [
    ['Positioning and principles', [
      ['"The Global Community for BIM Professionals" and "Connect. Learn. Build. Grow."', '/', W, 'Home headline and footer tagline'],
      ['Five pillars: Identity, Community, Learning, Career, Tools', '/', W, 'Home pillars and footer columns'],
      ['Product principles: free, one profile, contribution first-class, private by default, transparent scoring, modular', '/about', W, ''],
      ['User groups: professional, student, employer, admin', '/how-it-works', W, 'A journey for each'],
      ['Public vs member access', '/features', W, 'Access matrix per feature'],
      ['Recommended navigation', '/', W, 'Main menu, More menu and footer'],
      ['Sitemap modules', '/site-map', W, '']]],
    ['Profile', [
      ['Personal, professional and work model', '/profile#sec-professional', W, ''],
      ['Software with proficiency', '/profile#sec-software', W, ''],
      ['BIM knowledge: ISO 19650, IFC, COBie, LOD/LOIN, BEP', '/profile#sec-knowledge', W, ''],
      ['Projects with approved evidence', '/profile#sec-projects', W, 'Only projects with evidence show publicly'],
      ['Skills, certifications, education, portfolio, career preferences', '/profile#sec-skills', W, ''],
      ['Privacy by category; resume, phone, email, salary private by default', '/profile#sec-visibility', W, ''],
      ['Public portfolio URL /professionals/member-slug', '/bim-professionals/me', L, 'Each member has a public page; pretty slug URLs come with the production build']]],
    ['Career tools', [
      ['Resume builder (P0)', '/bim-resume-builder', W, ''], ['Resume score (P0)', '/bim-resume-score', W, ''], ['ATS checker (P0)', '/ats-checker', W, ''], ['Portfolio builder (P0)', '/bim-portfolio-builder', W, ''], ['Job matcher (P0)', '/job-matcher', W, 'Rule-based and explained'], ['Profile completeness checker (P0)', '/profile-checker', W, ''],
      ['Skill gap analyzer (P1)', '/skill-gap', W, ''], ['Interview prep (P1)', '/bim-interview-questions', W, ''], ['Career roadmap (P1)', '/career-roadmap', W, ''],
      ['Salary explorer (P2)', '/salary-explorer', W, 'From ranges employers publish'], ['Cover letter (P2)', '/cover-letter', W, 'Rule-based, not AI'], ['Bio generator (P2)', '/bio-generator', W, 'Rule-based, not AI']]],
    ['Technical tools', [
      ['BEP template, downloadable', '/bim-execution-plan-template', W, 'Word document'], ['Model QA checklist', '/tools/qaqc', W, ''], ['Coordination checklist', '/bim-coordination-checklist', W, ''], ['LOD/LOIN guide', '/tools/lod', W, ''], ['Revit shortcuts', '/revit-shortcuts', W, ''], ['BIM dictionary', '/tools/dictionary', W, ''],
      ['Deliverables checklist: architecture, structure, MEP, infrastructure', '/tools/deliverables', W, ''], ['Clash report template', '/tools/clash', W, ''], ['Naming helper', '/tools/naming', W, ''], ['Model health guide', '/tools/model-health', W, ''], ['IFC export checklist', '/tools/ifc-export', W, ''],
      ['Quantity calculator, with assumptions stated', '/tools/quantity', W, ''], ['Standards comparison', '/tools/standards', W, ''], ['Revit family library', '/tools/families', L, 'Listing works; file downloads need storage']]],
    ['Community', [
      ['Posts: insights, questions, projects, tutorials, career experiences', '/feed', W, ''], ['Comments and reactions', '/feed', W, 'Like, Helpful, Insightful'], ['Follow members', '/feed', W, 'Following filter'], ['Polls', '/feed', W, ''],
      ['Knowledge sharing with approved tutorials', '/bim-learning#tutorials', W, 'Approved in the admin portal'], ['Bookmarks', '/saved', W, ''], ['Recognition: top contributors and achievements', '/feed', W, ''],
      ['Direct messages with requests and blocking', '/messages', W, 'Delivered between members on the server'], ['Reporting: spam, harassment, misinformation, unauthorised content', '/trust#moderation', W, ''],
      ['12 community topics', '/feed', W, ''], ['Regional groups: UAE, Saudi Arabia, Qatar, India, Pakistan, Egypt, Philippines, UK, USA, Australia', '/bim-community-groups', W, ''], ['Project collaboration groups', '/bim-community-groups', W, ''],
      ['Notifications', '/notifications', W, 'In-app; email needs the server']]],
    ['Q&A', [['Tags and categories', '/bim-qa', W, ''], ['Software versions, screenshots and code snippets', '/bim-qa#ask', W, ''], ['Voting and accepted answers', '/bim-qa/q-shared-coords', W, ''], ['Related questions', '/bim-qa/q-shared-coords', W, ''], ['Moderation of technical claims', '/admin#qa', W, '']]],
    ['Learning and assessments', [
      ['Eight learning paths', '/bim-learning', W, 'Fundamentals to portfolio development'], ['Courses, tutorials, resources, my learning', '/bim-learning', W, ''], ['Track lessons, attempts and achievements', '/bim-learning#mine', W, ''],
      ['Multiple-choice, scenario and practical assessments', '/bim-assessments', W, ''], ['Assessments for architects, engineers, coordinators, managers and CAD', '/bim-assessments', W, ''], ['Practical file review', '/bim-assessments/pr-door', L, 'Self-check works; file upload needs storage'],
      ['Challenges, submissions and leaderboards', '/challenges', W, '']]],
    ['Events', [['Webinars, workshops and community sessions', '/events', W, ''], ['Registration and calendar', '/events', W, 'Calendar file download too'], ['Reminders', '/notifications', L, 'In-app reminder works; email needs email sending'], ['Attendance', '/events', W, 'Self-reported'], ['Post-event resources', '/events', W, '']]],
    ['Jobs', [
      ['Filter by discipline, role, country, experience and work model', '/bim-jobs', W, ''], ['Matching with explanation', '/bim-jobs/j-mep-coord', W, ''], ['Alerts and saved jobs', '/my-jobs#alerts', W, 'Email alerts need the server'],
      ['Status: Applied, Shortlisted, Interview, Offer, Closed', '/my-jobs', W, ''], ['Employer verification', '/admin#jobs', W, ''], ['Apply with resume version and portfolio', '/bim-jobs/j-mep-coord', W, ''],
      ['Job authenticity reporting', '/bim-jobs/j-mep-coord', W, ''], ['Salary transparency', '/bim-jobs', W, 'Filter for published salaries']]],
    ['Dashboard and employer workspace', [
      ['Dashboard: completeness, matches, applications, learning, replies, achievements, discussions, groups, events, tools', '/dashboard', W, ''],
      ['Company profile', '/workspace#company', W, ''], ['Job creation', '/workspace#jobs', W, ''], ['Applicant review', '/workspace#applicants', W, ''], ['Candidate search with consent', '/workspace#search', W, '']]],
    ['Admin, privacy and trust', [
      ['Members: search, verify, suspend, restrict', '/admin#members', W, ''], ['Content moderation queue', '/admin#moderation', W, ''], ['Q&A management', '/admin#qa', W, ''], ['Groups: approve, moderators, categories', '/admin#groups', W, ''],
      ['Job moderation', '/admin#jobs', W, ''], ['Learning management', '/admin#learning', W, ''], ['Assessment management', '/admin#assessments', W, ''], ['Tool management: enable and limits', '/admin#tools', W, 'Limits enforced on the live platform'],
      ['Notifications and announcements', '/admin#notify', L, 'In the app for every member; email needs email sending'], ['Analytics: the ten success metrics', '/admin#overview', W, 'From local data'], ['Audit logs', '/admin#audit', W, ''], ['Privacy requests', '/admin#privacy', W, ''],
      ['Moderators cannot read private conversations', '/trust#moderation', W, 'Only reported messages'], ['AI recommendations labelled, explainable and correctable', '/trust#recommendations', W, 'No AI is used; all scoring is rule-based and explained'],
      ['Data export and account deletion', '/settings#data', W, ''], ['Malware scanning, upload limits, protected storage', '/scope#tech-h', L, 'Server-side'],
      ['Privacy, terms, community rules, deletion and copyright published', '/trust', W, 'Draft wording for review']]],
    ['SEO and CareerFlix', [
      ['Suggested URLs such as /bim-jobs/ and /bim-qa/', '/site-map', W, 'Canonical tags point to them'], ['Private pages excluded from indexing', '/site-map', W, 'noindex and robots.txt'],
      ['CareerFlix sharing by explicit consent, off by default', '/settings#privacy', W, ''], ['Profiles never added to an employer database automatically', '/trust#careerflix', W, '']]]
  ];
  const ROAD = [['Phase 1', 'Foundation', 'Public website, registration, profiles, resume builder and score, dashboard, basic jobs, privacy and admin foundation'], ['Phase 2', 'Community', 'Feed, discussions, Q&A, groups, follows, notifications, moderation and core BIM reference tools'], ['Phase 3', 'Learning and career', 'Learning paths, assessments, challenges, portfolio builder, skill-gap analysis, interview preparation and improved matching'], ['Phase 4', 'Global expansion', 'Regional groups, webinars, mentorship, advanced tools, employer workflows and partnerships']];
  const TECH = [['Frontend', 'Next.js and TypeScript'], ['UI system', 'Tailwind CSS and reusable components'], ['Backend', 'Next.js API layer, or a separate NestJS or FastAPI service'], ['Database', 'PostgreSQL'], ['Search', 'PostgreSQL full-text first, dedicated search later'], ['Authentication', 'Secure authentication, OAuth and email verification'], ['File storage', 'Private object storage such as Backblaze B2'], ['Background jobs', 'Queue for scoring, imports and notifications'], ['Real-time', 'WebSockets or a managed real-time service'], ['Hosting', 'Separate application hosting with staging and production'], ['DNS and security', 'Cloudflare, HTTPS, WAF and rate limiting'], ['CI/CD and monitoring', 'Protected repositories, staging, approvals, error and uptime monitoring']];
  const ACC = [
    ['Public homepage explains the free global community', W, '/'], ['Registration, email verification, login, password reset and account deletion', L, '/join'], ['Members create, edit and control visibility of BIM profiles', W, '/profile'],
    ['Public portfolio URLs expose only approved information', W, '/bim-professionals/me'], ['Resume uploads and private documents use protected storage', L, '/bim-resume-builder'], ['Resume builder and scoring explain criteria and are consistent', W, '/bim-resume-score'],
    ['Job search, saved jobs and application status work end to end', W, '/my-jobs'], ['Posts, comments, reactions and reporting', W, '/feed'], ['Q&A tags, answers, accepted solutions and moderation', W, '/bim-qa'],
    ['Learning resources and progress tracking', W, '/bim-learning'], ['A starter set of free BIM tools published and tested', W, '/tools'], ['Admin roles, audit logs and moderation queues', W, '/admin'],
    ['Privacy, terms, community rules and data deletion published', W, '/trust'], ['Staging, backups, monitoring and rollback', L, ''], ['Performance, accessibility, security and mobile tested', L, '']];
  const badge = s => s === W ? '<span class="badge badge--ok">Working</span>' : '<span class="badge badge--warn">Needs live platform</span>';
  function render() {
    const q = B.$('#sc-q').value.trim().toLowerCase(), only = B.$('#sc-live').checked;
    const all = S.flatMap(([, r]) => r);
    B.$('#sc-stats').innerHTML = '<div><b>' + all.length + '</b><span>Requirements mapped</span></div><div><b>' + all.filter(r => r[2] === W).length + '</b><span>Working now</span></div><div><b>' + all.filter(r => r[2] === L).length + '</b><span>Need the live platform</span></div>';
    const out = S.map(([m, rows]) => [m, rows.filter(r => (!only || r[2] === L) && (!q || (m + ' ' + r[0] + ' ' + r[3]).toLowerCase().includes(q)))]).filter(([, r]) => r.length);
    B.$('#sc').innerHTML = out.map(([m, rows]) => '<section><h2 class="h-sm">' + m + '</h2><div class="table-wrap" style="margin-top:var(--space-sm)"><table class="table"><thead><tr><th scope="col">Requirement</th><th scope="col">Where</th><th scope="col">Status</th></tr></thead><tbody>' +
      rows.map(r => '<tr><th scope="row" style="font-weight:500">' + B.esc(r[0]) + (r[3] ? '<br><span class="small muted" style="font-weight:400">' + B.esc(r[3]) + '</span>' : '') + '</th><td><a class="link small" href="' + r[1] + '">' + r[1].split(/[?#]/)[0] + '</a></td><td>' + badge(r[2]) + '</td></tr>').join('') + '</tbody></table></div></section>').join('') || '<p class="empty">Nothing matches.</p>';
  }
  B.$('#road').innerHTML = ROAD.map(([p, t, d]) => '<div class="card stack-sm"><span class="small muted">' + p + '</span><h3 class="card__title">' + t + '</h3><p class="small">' + d + '</p></div>').join('');
  B.$('#tech').innerHTML = '<div class="table-wrap"><table class="table"><tbody>' + TECH.map(([a, b]) => '<tr><th scope="row">' + a + '</th><td>' + b + '</td></tr>').join('') + '</tbody></table></div>';
  B.$('#acc').innerHTML = '<ul class="stack-sm">' + ACC.map(([t, s, h]) => '<li class="row row--between card" style="padding:var(--space-sm) var(--space-md)"><span>' + (h ? '<a class="link" href="' + h + '">' + B.esc(t) + '</a>' : B.esc(t)) + '</span>' + badge(s) + '</li>').join('') + '</ul>';
  B.$('#sc-q').addEventListener('input', render); B.$('#sc-live').addEventListener('change', render);
  render();
})();
}
