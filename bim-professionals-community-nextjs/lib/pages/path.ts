// @ts-nocheck
/* Behaviour of the /bim-learning/courses page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, id = B.qs('id');
  function render() {
    const p = B.list('paths').find(x => x.id === id);
    if (!p) { B.$('#lv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Path not shown</h1><p>It may be example content that is hidden.</p><a class="btn btn--sm" href="/bim-learning">Learning hub</a></div>'; return; }
    const cat = D.LIVE.learningCats.find(c => c.id === p.cat), done = B.get('progress', {})[p.id] || [], notes = B.get('lessonNotes', {});
    const pct = Math.round(done.length / p.lessons.length * 100);
    document.title = p.title + ' | Learning hub';
    B.$('#crumb').innerHTML = '<a href="/bim-learning#paths">' + B.esc(cat.name) + '</a>';
    const as = B.list('assessments').find(a => a.cat === p.cat);
    B.$('#path').innerHTML = '<div class="stack-md"><div class="row"><span class="tag">' + p.level + '</span>' + B.exBadge(p) + '<span class="small muted">' + p.lessons.length + ' lessons, about ' + p.hours + ' hours</span></div><h1 style="max-width:none">' + B.esc(p.title) + '</h1><p class="lead">' + B.esc(cat.desc) + '</p>' +
      '<div class="card meter"><div class="row row--between"><b>' + (pct === 100 ? 'Path complete' : pct + '% complete') + '</b><span class="small muted">' + done.length + ' of ' + p.lessons.length + ' lessons</span></div><div class="bar"><span style="--v:' + pct + '"></span></div>' + (pct === 100 && as ? '<p class="small">Ready to check yourself? <a class="link" href="/bim-assessments/' + as.id + '">Take the ' + B.esc(as.title) + '</a>.</p>' : '') + '</div></div>' +
      '<ol class="lessons">' + p.lessons.map((l, i) => { const d = done.includes(i); return '<li class="lesson' + (d ? ' is-done' : '') + '"><div class="row row--between"><h2 class="h-sm"><span class="lesson__n">' + (i + 1) + '</span>' + B.esc(l) + '</h2><button class="btn btn--sm ' + (d ? 'btn--quiet' : '') + '" type="button" data-done="' + i + '" aria-pressed="' + d + '">' + (d ? B.icon('check') + 'Done' : 'Mark as done') + '</button></div>' +
        '<details><summary class="link small">Your notes</summary><label class="visually-hidden" for="n-' + i + '">Notes for ' + B.esc(l) + '</label><textarea class="input" id="n-' + i + '" data-note="' + i + '" placeholder="Write what you want to remember. ' + (B.live() ? 'Saved to your account.' : 'Saved in this browser.') + '">' + B.esc(notes[p.id + ':' + i] || '') + '</textarea></details></li>'; }).join('') + '</ol>' +
      '<p class="note note--plain">Lesson videos and reading are published by the community team. This preview shows the outline and saves your progress and notes.</p>';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-done]'); if (!b) return;
    if (!B.requireUser('Join to save your learning progress.', () => b.click())) return;
    const i = Number(b.dataset.done);
    B.upd('progress', {}, m => { const l = m[id] || []; m[id] = l.includes(i) ? l.filter(x => x !== i) : l.concat(i); return m; });
  });
  let t; document.addEventListener('input', e => { const n = e.target.closest('[data-note]'); if (!n) return; clearTimeout(t); t = setTimeout(() => B.upd('lessonNotes', {}, m => { m[id + ':' + n.dataset.note] = n.value; return m; }), 400); });
  render(); B.on(k => { if (/progress|examples|user/.test(k)) render(); });
})();
}
