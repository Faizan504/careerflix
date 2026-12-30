// @ts-nocheck
/* Behaviour of the /features page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC;
  /* [feature, page, visitor, member, employer, admin]  y = full, r = read only, n = none */
  const M = [
    ['Public pages', [['Home, about, how it works, contact', '/', 'y', 'y', 'y', 'y'], ['Community rules, privacy, terms, data deletion', '/trust', 'y', 'y', 'y', 'y'], ['Site search across pages, people, questions and tools', '/', 'y', 'y', 'y', 'y']]],
    ['Identity and profile', [['Professional directory by discipline and country', '/bim-professionals', 'y', 'y', 'y', 'y'], ['BIM profile: software, knowledge, projects, credentials', '/profile', 'n', 'y', 'y', 'y'], ['Privacy per profile section', '/profile#sec-visibility', 'n', 'y', 'y', 'y'], ['Public portfolio URL', '/bim-professionals/ex-arc-london', 'r', 'y', 'r', 'y'], ['Portfolio builder', '/bim-portfolio-builder', 'n', 'y', 'y', 'y'], ['Profile completeness checker', '/profile-checker', 'n', 'y', 'y', 'y']]],
    ['Community', [['Feed: insights, projects, tutorials, polls, career stories', '/feed', 'r', 'y', 'y', 'y'], ['Comments, reactions, bookmarks, follow', '/feed', 'n', 'y', 'y', 'y'], ['Groups by discipline, region, software and project', '/bim-community-groups', 'r', 'y', 'y', 'y'], ['Propose a group', '/bim-community-groups', 'n', 'y', 'y', 'y'], ['Direct messages, requests and blocking', '/messages', 'n', 'y', 'y', 'n'], ['Notifications and preferences', '/notifications', 'n', 'y', 'y', 'y'], ['Report content', '/trust#moderation', 'n', 'y', 'y', 'y']]],
    ['Q&A', [['Browse questions, tags and accepted answers', '/bim-qa', 'y', 'y', 'y', 'y'], ['Ask with software version, code and screenshot', '/bim-qa#ask', 'n', 'y', 'y', 'y'], ['Answer, vote and accept', '/bim-qa', 'n', 'y', 'y', 'y'], ['Flag technical claims', '/admin#qa', 'n', 'n', 'n', 'y']]],
    ['Learning', [['Learning paths, courses and tutorials', '/bim-learning', 'r', 'y', 'y', 'y'], ['Saved progress and lesson notes', '/bim-learning#mine', 'n', 'y', 'y', 'y'], ['Assessments: software, skill, scenario, practical', '/bim-assessments', 'r', 'y', 'y', 'y'], ['Challenges, leaderboards and achievements', '/challenges', 'r', 'y', 'y', 'y'], ['Resource library and family library', '/resources', 'y', 'y', 'y', 'y'], ['Webinars, workshops and community sessions', '/events', 'r', 'y', 'y', 'y']]],
    ['Career', [['Job board with salary and verified employers', '/bim-jobs', 'y', 'y', 'y', 'y'], ['Explained job match', '/job-matcher', 'n', 'y', 'n', 'n'], ['Apply with a resume version and portfolio items', '/bim-jobs', 'n', 'y', 'n', 'n'], ['Saved jobs, alerts and application tracking', '/my-jobs', 'n', 'y', 'n', 'n'], ['Resume builder, score and ATS checker', '/bim-resume-builder', 'y', 'y', 'y', 'y'], ['Skill gap, roadmap, interview prep, salary, cover letter, bio', '/tools', 'y', 'y', 'y', 'y']]],
    ['Free BIM tools', [['BEP template and checklist, QA and coordination checklists', '/bim-execution-plan-template', 'y', 'y', 'y', 'y'], ['LOD and LOIN, dictionary, shortcuts, standards comparison', '/tools/lod', 'y', 'y', 'y', 'y'], ['Naming, IFC export, model health, deliverables', '/tools/naming', 'y', 'y', 'y', 'y'], ['Quantity calculator with assumptions', '/tools/quantity', 'y', 'y', 'y', 'y'], ['Keep tool work between visits', '/tools', 'n', 'y', 'y', 'y']]],
    ['Employer workspace', [['Company profile and verification', '/workspace#company', 'n', 'n', 'y', 'y'], ['Post roles with salary ranges', '/workspace#jobs', 'n', 'n', 'y', 'y'], ['Review applicants and change status', '/workspace#applicants', 'n', 'n', 'y', 'n'], ['Candidate search, consenting members only', '/workspace#search', 'n', 'n', 'y', 'n']]],
    ['Admin portal', [['Members: verify, restrict, suspend', '/admin#members', 'n', 'n', 'n', 'y'], ['Moderation queue and audit log', '/admin#moderation', 'n', 'n', 'n', 'y'], ['Approvals: groups, jobs, employers, tutorials, resources', '/admin#jobs', 'n', 'n', 'n', 'y'], ['Tools on and off, limits', '/admin#tools', 'n', 'n', 'n', 'y'], ['Announcements, analytics, privacy requests', '/admin#overview', 'n', 'n', 'n', 'y']]]
  ];
  const cell = v => v === 'y' ? '<td><span class="yes" aria-hidden="true">&#10003;</span><span class="visually-hidden">Yes</span></td>' : v === 'r' ? '<td><span class="part">read</span></td>' : '<td><span class="part">no</span></td>';
  function render() {
    const q = B.$('#fq').value.trim().toLowerCase();
    const out = M.map(([mod, rows]) => [mod, rows.filter(r => !q || (mod + ' ' + r[0]).toLowerCase().includes(q))]).filter(([, r]) => r.length);
    B.$('#fm').innerHTML = out.length ? out.map(([mod, rows]) => '<section><h2 class="h-sm">' + mod + '</h2><div class="table-wrap" style="margin-top:var(--space-sm)"><table class="table access"><thead><tr><th scope="col">Feature</th><th scope="col">Visitor</th><th scope="col">Member</th><th scope="col">Employer</th><th scope="col">Admin</th></tr></thead><tbody>' +
      rows.map(r => '<tr><th scope="row"><a class="link" href="' + r[1] + '">' + B.esc(r[0]) + '</a></th>' + r.slice(2).map(cell).join('') + '</tr>').join('') + '</tbody></table></div></section>').join('') : '<p class="empty">No feature matches.</p>';
  }
  B.$('#fq').addEventListener('input', render); render();
})();
}
