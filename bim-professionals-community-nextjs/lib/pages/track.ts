// @ts-nocheck
/* Behaviour of the /bim-learning/paths page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, Lr = B.learn, id = B.qs('id');
  const T = D.tracks.find(x => x.id === id);
  if (!T) { B.$('#kv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Learning path not found</h1><a class="btn btn--sm" href="/bim-learning#paths">All learning paths</a></div>'; return; }
  document.title = T.title + ' | Learning paths | BIM Professionals Community';
  B.$('#crumb').textContent = T.title;
  function render() {
    const p = Lr.trackProgress(T), nextI = p.steps.findIndex(s => !s.done);
    const others = D.tracks.filter(t => t.id !== T.id).slice(0, 3);
    B.$('#track').innerHTML = '<div class="stack-md"><span class="small muted">For: ' + B.esc(T.aud) + '</span><h1 style="max-width:none">' + B.esc(T.title) + '</h1>' +
      '<div class="card meter"><div class="row row--between"><b>' + (p.pct === 100 ? 'Path complete' : p.pct + '% complete') + '</b><span class="small muted">' + p.done + ' of ' + p.steps.length + ' steps</span></div><div class="bar"><span style="--v:' + p.pct + '"></span></div></div></div>' +
      '<ol class="steps-list" style="margin-top:var(--space-xl)">' + p.steps.map((s, i) => '<li class="' + (s.done ? 'is-done' : '') + '"><div class="stack-sm"><div class="row"><span class="tag">' + s.type + '</span>' + (i === nextI ? '<span class="badge badge--accent">Next</span>' : '') + '</div><h2 class="h-sm"><a href="' + s.href + '">' + B.esc(s.label) + '</a></h2><span class="small muted">' + B.esc(s.note) + '</span></div></li>').join('') + '</ol>' +
      '<p class="small muted" style="margin-top:var(--space-lg)">How steps tick: a course when every lesson is marked done, a tutorial when you mark it done, a tool when you open it, an assessment at 70% or more, a practical when you submit it, a challenge when you enter it, an event when you mark it attended.</p>' +
      '<h2 class="h-sm" style="margin-top:var(--space-2xl)">Other learning paths</h2><ul class="stack-sm" style="margin-top:var(--space-md)">' + others.map(t => '<li><a class="link" href="/bim-learning/paths/' + t.id + '">' + B.esc(t.title) + '</a> <span class="small muted">for: ' + B.esc(t.aud) + '</span></li>').join('') + '</ul>';
  }
  render(); B.on(k => { if (/progress|assess|attempts|tutorialsDone|usage:tools|practical|entries|attended|registered|user/.test(k)) render(); });
})();
}
