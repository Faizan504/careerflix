// @ts-nocheck
/* Ported from the static site's learn.js; installed on window.BPC by lib/client/boot.ts */
export function install() {
/* Learning: one definition of what "done" means for courses, tutorials, tools, assessments and challenges */
(function () {
  const B = BPC, D = B.D;
  const TOOL_NAMES = { 'tool-dictionary': 'BIM dictionary', 'tool-lod': 'LOD and LOIN guide', 'tool-model-health': 'Model health guide', 'tool-shortcuts': 'Revit shortcuts', 'tool-coordination': 'Coordination checklist', 'tool-clash': 'Clash report template', 'tool-bep': 'BEP template and checklist', 'tool-standards': 'Standards comparison', 'tool-naming': 'Naming helper', 'tool-ifc-export': 'IFC export checklist', 'tool-quantity': 'Quantity calculator', 'tool-deliverables': 'Deliverables checklist', 'tool-qaqc': 'Model QA checklist', 'tool-raci': 'Responsibility matrix', 'tool-families': 'Revit family library', 'career-roadmap': 'Career roadmap', 'skill-gap': 'Skill gap analyzer', 'resume-builder': 'Resume builder', 'ats-checker': 'ATS checker', 'cv-score': 'Resume score', 'interview-prep': 'Interview prep', 'profile-checker': 'Profile completeness', 'portfolio-builder': 'Portfolio builder', 'bio-generator': 'Bio generator', 'job-matcher': 'Job matcher', 'cover-letter': 'Cover letter', 'salary-explorer': 'Salary explorer' };
  const attempts = id => (B.get('attempts', {})[id] || []);
  const bestOf = id => { const l = attempts(id), old = B.get('assess', {})[id]; return Math.max(old ? old.pct : -1, ...l.map(a => a.pct || 0), -1); };
  function step([type, ref]) {
    if (type === 'course') {
      const p = D.paths.find(x => x.id === ref) || {}, n = (B.get('progress', {})[ref] || []).length, all = (p.lessons || []).length;
      return { type: 'Course', label: p.title || ref, href: '/bim-learning/courses/' + ref, done: all > 0 && n === all, note: n + ' of ' + all + ' lessons' };
    }
    if (type === 'tutorial') {
      const t = D.tutorials.find(x => x.id === ref) || {};
      return { type: 'Tutorial', label: t.title || ref, href: '/bim-learning/tutorials/' + ref, done: B.get('tutorialsDone', []).includes(ref), note: (t.mins || '') + ' min' };
    }
    if (type === 'tool') {
      const n = B.get('usage:tools', {})[ref] || 0;
      return { type: 'Tool', label: TOOL_NAMES[ref] || ref, href: B.route(ref + '.html'), done: n > 0, note: n ? 'Opened ' + B.plural(n, 'time') : 'Not opened yet' };
    }
    if (type === 'assessment') {
      const a = D.assessments.find(x => x.id === ref) || {}, b = bestOf(ref), sub = (B.get('practical', {})[ref] || {}).status;
      return { type: a.practical ? 'Practical' : 'Assessment', label: a.title || ref, href: '/bim-assessments/' + ref, done: a.practical ? !!sub : b >= 70, note: a.practical ? (sub || 'Not submitted') : b >= 0 ? 'Best ' + b + '%' : 'Not taken' };
    }
    if (type === 'challenge') {
      const c = D.challenges.find(x => x.id === ref) || {};
      return { type: 'Challenge', label: c.title || ref, href: '/challenges#' + ref, done: !!B.get('entries', {})[ref], note: B.get('entries', {})[ref] ? 'Entered' : 'Not entered' };
    }
    if (type === 'event') {
      const e = D.events.find(x => x.id === ref) || {}, at = B.get('attended', []).includes(ref), rg = B.get('registered', []).includes(ref);
      return { type: 'Event', label: e.title || ref, href: '/events#' + ref, done: at, note: at ? 'Attended' : rg ? 'Registered' : 'Not registered' };
    }
    return { type, label: ref, href: '#', done: false, note: '' };
  }
  const trackProgress = t => { const s = t.steps.map(step); return { steps: s, done: s.filter(x => x.done).length, pct: Math.round(s.filter(x => x.done).length / s.length * 100) }; };
  B.learn = { step, trackProgress, attempts, bestOf, TOOL_NAMES };
})();

}
