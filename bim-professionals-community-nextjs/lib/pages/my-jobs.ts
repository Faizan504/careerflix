// @ts-nocheck
/* Behaviour of the /my-jobs page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, C = B.careers;
  const STEPS = ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Closed'];
  let tab = (location.hash || '#applications').slice(1);
  if (!['applications', 'saved', 'alerts'].includes(tab)) tab = 'applications';
  if (!B.user()) { B.$('#jp').innerHTML = '<div class="empty"><h2 class="h-sm">Join to track applications</h2><p>Apply with your BIM profile, save roles and get alerts when new ones match.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; B.$('#jtabs').hidden = true; return; }
  const job = id => C.jobs().find(j => j.id === id) || B.list('jobs').find(j => j.id === id);
  const norm = s => s === 'Recorded in preview' ? 'Applied' : s || 'Applied';
  function timeline(a) {
    const cur = STEPS.indexOf(norm(a.status)), hist = a.history || [{ s: 'Applied', ts: a.ts }];
    return '<ol class="tl" aria-label="Application status">' + STEPS.map((s, i) => { const h = hist.filter(x => x.s === s).pop(); return '<li class="tl__s' + (i < cur ? ' is-past' : i === cur ? ' is-now' : '') + '"' + (i === cur ? ' aria-current="step"' : '') + '><span class="tl__dot" aria-hidden="true"></span><b>' + s + '</b><span class="small muted">' + (h ? B.fmtDay(h.ts) : '') + '</span></li>'; }).join('') + '</ol>';
  }
  function apps() {
    const l = B.get('applications', []).slice().sort((a, b) => b.ts - a.ts);
    const count = s => l.filter(a => norm(a.status) === s).length;
    return '<div class="stats" style="--n:5;margin-bottom:var(--space-xl)">' + STEPS.map(s => '<div><b>' + count(s) + '</b><span>' + s + '</span></div>').join('') + '</div>' +
      (l.length ? '<ul class="stack-md">' + l.map(a => {
        const j = job(a.job) || { title: 'Role no longer listed', co: '' }, co = B.company(j.co);
        return '<li class="card stack-md"><div class="row row--between"><div class="stack-sm"><h2 class="card__title"><a href="/bim-jobs/' + a.job + '">' + B.esc(j.title) + '</a></h2><p class="small muted">' + B.esc(co.name) + ', applied ' + B.timeAgo(a.ts) + (a.cvName ? ' with ' + B.esc(a.cvName) : '') + (a.portfolio && a.portfolio.length ? ' and ' + B.plural(a.portfolio.length, 'portfolio item') : '') + '</p></div>' +
          (norm(a.status) !== 'Closed' ? '<button class="btn btn--ghost btn--xs" type="button" data-withdraw="' + a.job + '">Withdraw</button>' : '') + '</div>' + timeline(a) + '</li>';
      }).join('') + '</ul>' : '<div class="empty"><h3>No applications yet</h3><p>Find a role on the <a class="link" href="/bim-jobs">job board</a> and use Apply.</p></div>');
  }
  function saved() {
    const l = B.get('savedJobs', []).map(job).filter(Boolean);
    return l.length ? '<ul class="grid grid-2">' + l.map(j => { const co = B.company(j.co), m = B.user() ? C.match(j).pct : null; return '<li class="card stack-sm"><h2 class="card__title"><a href="/bim-jobs/' + j.id + '">' + B.esc(j.title) + '</a></h2><p class="small muted">' + B.esc(co.name) + ', ' + B.esc(j.city) + ', ' + j.mode + '</p><p class="small"><b>' + (j.salary ? B.esc(B.salaryText(j.salary)) : 'Salary not published') + '</b></p>' + (m != null ? '<span class="small">' + m + '% match</span>' : '') + '<button class="btn btn--ghost btn--xs" type="button" data-unsave="' + j.id + '" style="justify-self:start">Remove</button></li>'; }).join('') + '</ul>' :
      '<div class="empty"><h3>No saved roles</h3><p>Use Save on any role to keep it here.</p></div>';
  }
  function alerts() {
    const l = B.get('alerts', []);
    return '<p class="muted" style="margin-bottom:var(--space-lg);max-width:var(--measure)">An alert is a saved search on the job board. Matches are worked out when you open this page or your notifications; email alerts need the live platform.</p>' +
      (l.length ? '<ul class="stack-md">' + l.map((a, i) => {
        const m = C.alertMatches(a), fresh = m.filter(j => C.posted(j) > (a.seen || a.ts));
        return '<li class="card stack-sm"><div class="row row--between"><h2 class="card__title">' + B.esc(a.label) + '</h2><div class="row"><span class="badge ' + (fresh.length ? 'badge--accent' : 'badge--plain') + '">' + B.plural(m.length, 'match', 'matches') + (fresh.length ? ', ' + fresh.length + ' new' : '') + '</span><button class="btn btn--ghost btn--xs" type="button" data-seen="' + i + '">Mark seen</button><button class="btn btn--ghost btn--xs" type="button" data-unalert="' + i + '">Remove</button></div></div>' +
          (m.length ? '<ul class="small stack-sm">' + m.slice(0, 5).map(j => '<li><a class="link" href="/bim-jobs/' + j.id + '">' + B.esc(j.title) + '</a> <span class="muted">' + B.esc(B.company(j.co).name) + ', ' + B.esc(j.country) + '</span></li>').join('') + '</ul>' : '<p class="small muted">Nothing matches right now.</p>') + '</li>';
      }).join('') + '</ul>' : '<div class="empty"><h3>No alerts</h3><p>Filter the <a class="link" href="/bim-jobs">job board</a> and use Create an alert for this search.</p></div>');
  }
  function render() {
    B.$$('#jtabs .tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    B.$('#jp').innerHTML = ({ applications: apps, saved, alerts })[tab]();
  }
  B.$('#jtabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; history.replaceState(null, '', '#' + tab); render(); } });
  B.$('#jp').addEventListener('click', e => {
    const w = e.target.closest('[data-withdraw]'), u = e.target.closest('[data-unsave]'), r = e.target.closest('[data-unalert]'), s = e.target.closest('[data-seen]');
    if (w && confirm('Withdraw this application? The employer sees it as closed.')) B.upd('applications', [], l => l.map(a => a.job === w.dataset.withdraw ? Object.assign({}, a, { status: 'Closed', withdrawn: true, history: (a.history || [{ s: 'Applied', ts: a.ts }]).concat({ s: 'Closed', ts: B.now() }) }) : a));
    if (u) B.upd('savedJobs', [], l => l.filter(x => x !== u.dataset.unsave));
    if (r) B.upd('alerts', [], l => l.filter((x, i) => i !== Number(r.dataset.unalert)));
    if (s) B.upd('alerts', [], l => l.map((x, i) => i === Number(s.dataset.seen) ? Object.assign({}, x, { seen: B.now() }) : x));
  });
  render(); B.on(k => { if (/applications|savedJobs|alerts|examples|jobs/.test(k)) render(); });
})();
}
