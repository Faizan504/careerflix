// @ts-nocheck
/* Behaviour of the /bim-learning/tutorials page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, id = B.qs('id');
  const T = D.tutorials.find(x => x.id === id);
  if (!T) { B.$('#tv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Tutorial not found</h1><a class="btn btn--sm" href="/bim-learning#tutorials">All tutorials</a></div>'; return; }
  document.title = T.title + ' | Tutorials | BIM Professionals Community';
  B.$('#crumb').textContent = T.title;
  const key = 'tut:' + id;
  function render() {
    const ticks = B.get(key, []), done = B.get('tutorialsDone', []).includes(id), saved = B.isSaved(id);
    const tracks = D.tracks.filter(t => t.steps.some(s => s[0] === 'tutorial' && s[1] === id));
    B.$('#tut').innerHTML = '<div class="stack-md"><div class="row"><span class="tag tag--kind">' + B.esc(T.software) + '</span><span class="tag">' + T.level + '</span><span class="small muted">' + T.steps.length + ' steps, about ' + T.mins + ' minutes</span></div>' +
      '<h1 style="max-width:none">' + B.esc(T.title) + '</h1><p class="lead">' + B.esc(T.why) + '</p>' +
      '<div class="row"><button class="btn btn--quiet btn--sm" type="button" id="save" aria-pressed="' + saved + '">' + B.icon('bookmark') + (saved ? 'Saved' : 'Save') + '</button><button class="btn btn--ghost btn--sm" type="button" onclick="print()">' + B.icon('print') + 'Print</button></div></div>' +
      '<ol class="steps-list" style="margin-top:var(--space-xl)">' + T.steps.map((s, i) => '<li class="' + (ticks.includes(i) ? 'is-done' : '') + '"><div class="stack-sm"><p>' + B.esc(s) + '</p><label class="check small"><input type="checkbox" data-tick="' + i + '"' + (ticks.includes(i) ? ' checked' : '') + '> I have done this step</label></div></li>').join('') + '</ol>' +
      '<div class="card card--tint stack-sm" style="margin-top:var(--space-xl)">' + (done ? '<p><b>Tutorial complete.</b> It counts toward ' + (tracks.length ? 'the ' + tracks.map(t => '<a class="link" href="/bim-learning/paths/' + t.id + '">' + B.esc(t.title) + '</a>').join(' and ') + ' path' : 'your learning record') + '.</p><button class="btn btn--quiet btn--sm" type="button" id="done">Mark as not done</button>' :
        '<p>Finished? Mark it done and it ticks the step in ' + (tracks.length ? tracks.map(t => B.esc(t.title)).join(' and ') : 'your learning record') + '.</p><button class="btn btn--sm" type="button" id="done">Mark tutorial as done</button>') + '</div>' +
      '<p class="small muted" style="margin-top:var(--space-lg)">Menu names are from current releases. If a step does not match your version, <a class="link" href="/bim-qa#ask">ask in Q&amp;A</a> and say which version you use.</p>';
  }
  B.$('#tut').addEventListener('change', e => { const c = e.target.closest('[data-tick]'); if (!c) return; const i = Number(c.dataset.tick); B.upd(key, [], l => c.checked ? l.concat(i) : l.filter(x => x !== i)); });
  B.$('#tut').addEventListener('click', e => {
    if (e.target.closest('#done')) { if (!B.requireUser('Join to save your learning progress.')) return; B.upd('tutorialsDone', [], l => l.includes(id) ? l.filter(x => x !== id) : l.concat(id)); }
    if (e.target.closest('#save')) { if (!B.requireUser('Join to save tutorials.')) return; B.toggleSave({ id, kind: 'Tutorial', title: T.title, href: '/bim-learning/tutorials/' + id }); }
  });
  render(); B.on(k => { if (k === key || /tutorialsDone|bookmarks|user/.test(k)) render(); });
})();
}
