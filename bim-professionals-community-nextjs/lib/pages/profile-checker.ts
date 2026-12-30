// @ts-nocheck
/* Behaviour of the /profile-checker page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, e = B.esc;
  const RULE = { personal: 'Name, headline and a city or country', professional: 'Discipline, current role, years in BIM and work model', software: 'Three or more tools with a proficiency level', knowledge: 'Three or more standards or practices', projects: 'One project with your role and responsibilities', skills: 'Five skills plus a certification or education entry', portfolio: 'One portfolio item with sharing permission, or a portfolio link', career: 'Target roles plus countries or a work model', about: 'A summary of at least 80 characters' };
  const LINK = { portfolio: '/bim-portfolio-builder', about: '/bio-generator' };
  function render() {
    const u = B.user(), c = B.completeness(u ? B.get('profile', {}) : {}), p = B.get('profile', {});
    const next = c.secs.filter(s => !s.ok).sort((a, b) => b.w - a.w);
    B.$('#chk').innerHTML = (u ? '<div class="card meter"><div class="row row--between"><h2 class="h-sm">' + c.pct + ' of 100</h2><span class="small muted">' + (c.secs.length - next.length) + ' of ' + c.secs.length + ' sections complete</span></div><div class="bar"><span style="--v:' + c.pct + '"></span></div></div>' : '<div class="note note--plain">Join free to check your own profile. The rules below are the ones the platform uses.</div>') +
      '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Section</th><th scope="col">Counts when you have</th><th scope="col" class="num">Weight</th><th scope="col">Status</th></tr></thead><tbody>' +
      c.secs.map(s => '<tr><th scope="row">' + e(s.label) + '</th><td>' + RULE[s.id] + '</td><td class="num">' + s.w + '</td><td>' + (!u ? '<span class="muted">Not checked</span>' : s.ok ? '<span class="badge badge--ok">' + B.icon('check') + 'Done</span>' : '<a class="link" href="' + (LINK[s.id] || '/profile#sec-' + s.id) + '">Add</a>') + '</td></tr>').join('') + '</tbody></table></div>';
    let side = '';
    if (u) {
      side += '<div class="card"><h2 class="card__title">Do these next</h2>' + (next.length ? '<ol class="stack-sm small">' + next.slice(0, 3).map(s => '<li><b>' + e(s.label) + ' (+' + s.w + ')</b><br><span class="muted">' + e(s.tip) + '</span></li>').join('') + '</ol>' : '<p class="small">Everything is in place. Keep it current when you change roles.</p>') + '</div>';
      side += '<div class="card card--tint"><h2 class="card__title">Who can see it</h2><p class="small">' + (p.public ? 'Your profile is <b>public</b>. Private sections stay hidden.' : 'Your profile is <b>private</b>, so it is not in the directory yet.') + '</p><a class="link small" href="/bim-professionals/me">See it as others do</a></div>';
    }
    side += '<div class="card"><h2 class="card__title">Why it matters</h2><p class="small muted">Job matching, the resume builder, the cover letter and bio drafts all read from your profile. Gaps here become gaps there.</p></div>';
    B.$('#side').innerHTML = side;
  }
  render(); B.on(k => { if (/profile|portfolio|user/.test(k)) render(); });
})();
}
