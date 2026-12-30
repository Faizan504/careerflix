// @ts-nocheck
/* Behaviour of the /bim-learning page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, Lr = B.learn;
  let cat = '', level = '', tab = (location.hash || '').slice(1);
  if (!['paths', 'courses', 'tutorials', 'resources', 'mine'].includes(tab)) tab = tab === 'assessments' ? 'mine' : 'paths';
  const prog = id => (B.get('progress', {})[id] || []).length;
  function stats() {
    const prg = B.get('progress', {}), lessons = Object.values(prg).reduce((s, l) => s + l.length, 0);
    const at = B.get('attempts', {}), n = Object.values(at).reduce((s, l) => s + l.length, 0);
    const tr = D.tracks.filter(t => Lr.trackProgress(t).done > 0).length;
    const ach = B.achievements().filter(a => a.ok).length;
    B.$('#my-learning').innerHTML = '<div><b>' + tr + '</b><span>Paths started</span></div><div><b>' + lessons + '</b><span>Lessons done</span></div><div><b>' + n + '</b><span>Assessment attempts</span></div><div><b>' + ach + '</b><span>Achievements</span></div>';
  }
  function tracks() {
    B.$('#track-list').innerHTML = D.tracks.map(t => {
      const p = Lr.trackProgress(t);
      return '<a class="card card--link" href="/bim-learning/paths/' + t.id + '"><span class="small muted">For: ' + B.esc(t.aud) + '</span><h3 class="card__title">' + B.esc(t.title) + '</h3>' +
        '<ol class="route route--mini">' + p.steps.map(s => '<li class="' + (s.done ? 'is-done' : '') + '"><span class="tag">' + s.type + '</span> ' + B.esc(s.label) + '</li>').join('') + '</ol>' +
        '<div class="bar"><span style="--v:' + p.pct + '"></span></div><span class="small">' + p.done + ' of ' + p.steps.length + ' steps done</span></a>';
    }).join('');
  }
  function courses() {
    const paths = B.list('paths');
    B.$('#cats').innerHTML = D.LIVE.learningCats.map(c => { const n = paths.filter(p => p.cat === c.id).length; return '<button type="button" class="card card--link catcard" data-cat="' + c.id + '" aria-pressed="' + (cat === c.id) + '"><span class="card__title">' + c.name + '</span><span class="small muted">' + c.desc + '</span><span class="small"><b>' + n + '</b> ' + (n === 1 ? 'course' : 'courses') + '</span></button>'; }).join('');
    B.$('#levels').innerHTML = ['', 'Beginner', 'Intermediate', 'Advanced'].map(l => '<button class="chip" type="button" data-l="' + l + '" aria-pressed="' + (level === l) + '">' + (l || 'All levels') + '</button>').join('');
    const list = paths.filter(p => (!cat || p.cat === cat) && (!level || p.level === level));
    const cname = cat ? D.LIVE.learningCats.find(c => c.id === cat).name : '';
    B.$('#paths-meta').innerHTML = B.plural(list.length, 'course') + (cat ? ' in ' + cname + ' <button class="btn btn--ghost btn--xs" type="button" data-cat="">Show all</button>' : '');
    B.$('#path-list').innerHTML = list.length ? list.map(p => { const done = prog(p.id), pct = Math.round(done / p.lessons.length * 100); return '<a class="card card--link" href="/bim-learning/courses/' + p.id + '"><div class="row"><span class="tag">' + p.level + '</span><span class="small muted">' + p.lessons.length + ' lessons, about ' + p.hours + ' hours</span></div><h3 class="card__title">' + B.esc(p.title) + '</h3><p class="small muted">' + B.esc(D.LIVE.learningCats.find(c => c.id === p.cat).name) + '</p>' + (done ? '<div class="bar"><span style="--v:' + pct + '"></span></div><span class="small">' + pct + '% complete</span>' : '<span class="link small">Start the course</span>') + '</a>'; }).join('') : '<div class="empty"><h3>No courses here yet</h3><p>Courses are published by the community team. Try another category.</p></div>';
  }
  function tutorials() {
    const done = B.get('tutorialsDone', []);
    B.$('#tut-list').innerHTML = D.tutorials.map(t => '<a class="card card--link" href="/bim-learning/tutorials/' + t.id + '"><div class="row"><span class="tag tag--kind">' + B.esc(t.software) + '</span><span class="tag">' + t.level + '</span><span class="small muted">' + t.steps.length + ' steps, about ' + t.mins + ' min</span></div><h3 class="card__title">' + B.esc(t.title) + '</h3><p class="small muted">' + B.esc(t.why) + '</p>' + (done.includes(t.id) ? '<span class="badge badge--ok">' + B.icon('check') + 'Done</span>' : '<span class="link small">Open tutorial</span>') + '</a>').join('');
    const ct = B.list('posts').filter(p => p.kind === 'Tutorial' && p.approved);
    B.$('#tut-community').innerHTML = ct.length ? ct.map(p => '<li class="card"><div class="row"><span class="tag tag--ok">' + B.icon('check') + 'Approved</span>' + B.exBadge(p) + '<span class="small muted">' + B.esc(B.label(B.person(p.by))) + '</span></div><p class="small">' + B.esc(p.body.slice(0, 220)) + (p.body.length > 220 ? '...' : '') + '</p><a class="link small" href="/feed#post-' + p.id + '">Read in the feed</a></li>').join('') : '<li class="small muted">None yet. Post one in the feed with the Tutorial type.</li>';
  }
  function resources() {
    const rs = B.list('resources').filter(r => r.status !== 'Pending review' && r.status !== 'Not approved' && r.vetted !== false).sort((a, b) => (b.downloads || 0) - (a.downloads || 0)).slice(0, 6);
    B.$('#res-list').innerHTML = rs.map(r => '<a class="card card--link" href="/resources#' + r.id + '"><div class="row"><span class="tag">' + B.esc(r.cat) + '</span>' + B.exBadge(r) + '</div><h3 class="card__title">' + B.esc(r.title) + '</h3><p class="small muted">' + B.esc(r.software) + ', ' + B.esc(r.ftype) + '</p></a>').join('') || '<p class="muted">No resources yet.</p>';
  }
  function mine() {
    const el = B.$('#mine');
    if (!B.user()) { el.innerHTML = '<div class="empty"><h2 class="h-sm">Join to keep your progress</h2><p>Courses, tutorials, assessment attempts and achievements are saved to your account.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; return; }
    const prg = B.get('progress', {});
    const started = B.list('paths').filter(p => (prg[p.id] || []).length);
    const at = B.get('attempts', {});
    const rows = Object.entries(at).flatMap(([id, l]) => l.map(a => Object.assign({ id }, a))).sort((a, b) => b.ts - a.ts);
    const name = id => (D.assessments.find(a => a.id === id) || {}).title || id;
    const ach = B.achievements();
    el.innerHTML = '<div class="grid grid-2" style="align-items:start">' +
      '<section class="card stack-md"><h2 class="card__title">Courses in progress</h2>' + (started.length ? '<ul class="stack-md">' + started.map(p => { const n = (prg[p.id] || []).length, pct = Math.round(n / p.lessons.length * 100); return '<li class="stack-sm"><a class="link" href="/bim-learning/courses/' + p.id + '">' + B.esc(p.title) + '</a><div class="bar"><span style="--v:' + pct + '"></span></div><span class="small muted">' + n + ' of ' + p.lessons.length + ' lessons</span></li>'; }).join('') + '</ul>' : '<p class="small muted">You have not started a course. Pick a learning path to begin.</p>') + '</section>' +
      '<section class="card stack-md"><h2 class="card__title">Assessment attempts</h2>' + (rows.length ? '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Assessment</th><th scope="col">Score</th><th scope="col">When</th></tr></thead><tbody>' + rows.slice(0, 12).map(r => '<tr><td><a class="link" href="/bim-assessments/' + r.id + '">' + B.esc(name(r.id)) + '</a></td><td class="num">' + (r.pct != null ? r.pct + '%' : B.esc(r.status || 'Submitted')) + '</td><td class="small muted">' + B.timeAgo(r.ts) + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="small muted">No attempts yet. <a class="link" href="/bim-assessments">See assessments</a></p>') + '</section></div>' +
      '<section style="margin-top:var(--space-2xl)"><h2 class="h-sm">Achievements</h2><p class="small muted">Earned from what you do on the site. Each one says exactly how.</p><ul class="achs" style="margin-top:var(--space-md)">' + ach.map(a => '<li class="ach' + (a.ok ? ' is-on' : '') + '">' + B.icon('trophy') + '<b>' + B.esc(a.name) + (a.ok ? '' : ' <span class="small muted">(not yet)</span>') + '</b><span class="small">' + B.esc(a.how) + '</span></li>').join('') + '</ul></section>';
  }
  function render() {
    stats();
    B.$$('#ltabs .tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    B.$$('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== tab);
    ({ paths: tracks, courses, tutorials, resources, mine })[tab]();
  }
  B.$('#ltabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; history.replaceState(null, '', '#' + tab); render(); } });
  B.$('#p-courses').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), l = e.target.closest('[data-l]');
    if (c) { cat = cat === c.dataset.cat ? '' : c.dataset.cat; render(); if (cat) B.$('#courses-h').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    if (l) { level = l.dataset.l; render(); }
  });
  render(); B.on(k => { if (/progress|assess|attempts|tutorialsDone|usage:tools|practical|entries|attended|registered|examples|user/.test(k)) render(); });
})();
}
