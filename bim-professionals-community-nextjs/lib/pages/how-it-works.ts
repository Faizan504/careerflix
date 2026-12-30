// @ts-nocheck
/* Behaviour of the /how-it-works page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC;
  const J = {
    pro: ['Build a profile that shows the work', [
      ['Join and set your privacy', 'Free account. Everything starts private; you choose which sections go public.', '/join'],
      ['Fill in the BIM profile', 'Software with proficiency, ISO 19650 and IFC knowledge, projects with evidence.', '/profile'],
      ['Join your groups', 'Discipline, software and your region: UAE, Saudi Arabia, India, UK and more.', '/bim-community-groups'],
      ['Answer one question', 'The fastest way to be known for what you know.', '/bim-qa'],
      ['Let jobs come to you', 'Save a search as an alert and see why each role matches.', '/bim-jobs']]],
    student: ['Get from study to a first BIM role', [
      ['Start the fundamentals path', 'Courses, tutorials, the dictionary and a first assessment, in order.', '/bim-learning/paths/fundamentals'],
      ['Practise on real problems', 'Read solved questions in Q&A and try a monthly challenge.', '/challenges'],
      ['Build a portfolio', 'Add coursework and projects you have permission to share.', '/bim-portfolio-builder'],
      ['Make your first resume', 'A student template, then the resume score and ATS checker.', '/bim-resume-builder'],
      ['Prepare for interviews', 'Questions by role, timed, with the points to cover.', '/bim-interview-questions']]],
    employer: ['Hire people who can show their work', [
      ['Create a company profile', 'Verified by an admin before any role goes live.', '/workspace#company'],
      ['Post a role with a salary range', 'Discipline, role, country, level and work model, reviewed for BIM relevance.', '/workspace#jobs'],
      ['Review applicants', 'Move each one from Applied to Offer; they see every change.', '/workspace#applicants'],
      ['Search with consent', 'Only members who opted in, and only their public profile.', '/workspace#search'],
      ['Read the posting rules', 'What gets a role approved, and what gets it taken down.', '/trust#jobs']]],
    mod: ['Keep the community useful and safe', [
      ['Work the moderation queue', 'Reports on posts, answers, jobs and profiles, with a reason for each.', '/admin#moderation'],
      ['Approve what members propose', 'Groups, tutorials, resources, event sessions and roles.', '/admin#learning'],
      ['Verify people and employers', 'Members and companies, recorded in the audit log.', '/admin#members'],
      ['Handle privacy requests', 'Exports and deletions within 30 days.', '/admin#privacy'],
      ['Watch the metrics', 'The ten success measures from the product scope.', '/admin#overview']]]
  };
  function show(w) {
    B.$$('#who .tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.w === w)));
    const [h, steps] = J[w];
    B.$('#journey').innerHTML = '<h2 class="h-sm">' + h + '</h2><ol class="route route--h">' + steps.map((s, i) => '<li><a class="card card--link" href="' + s[2] + '"><span class="route__n">' + (i + 1) + '</span><b>' + s[0] + '</b><span class="small muted">' + s[1] + '</span></a></li>').join('') + '</ol>';
  }
  B.$('#who').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (b) show(b.dataset.w); });
  show('pro');
  const bars = (el, rows) => B.$(el).innerHTML = rows.map(([l, w]) => '<div class="weight"><span class="small">' + l + '</span><span class="weight__bar" style="--w:' + w + '%"></span><b class="small">' + w + '</b></div>').join('');
  bars('#w-match', [['Skills', 60], ['Discipline', 15], ['Experience level', 15], ['Work model and location', 10]]);
  bars('#w-profile', B.PROFILE_SECTIONS.map(s => [s.label, s.w]));
})();
}
