// @ts-nocheck
/* Behaviour of the /bim-assessments page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, id = B.qs('id');
  const A = B.list('assessments').find(x => x.id === id);
  if (!A) { B.$('#av').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Assessment not shown</h1><p>It may be example content that is hidden.</p><a class="btn btn--sm" href="/bim-assessments">All assessments</a></div>'; return; }
  document.title = A.title + ' | Skill assessments';
  B.$('#crumb').textContent = A.title;
  if (A.practical) { practical(); return; }
  function practical() {
    const draw = () => {
      const st = B.get('practical', {})[A.id] || {}, ticks = st.ticks || [];
      B.$('#quiz').innerHTML = '<div class="stack-md"><span class="tag tag--kind" style="justify-self:start">Practical assessment</span><h1 style="max-width:none">' + B.esc(A.title) + '</h1><p class="lead">' + B.esc(A.brief) + '</p><p class="small muted">About ' + Math.round(A.minutes / 60) + ' hours. For ' + B.esc(A.roles.join(', ')) + '.</p></div>' +
        '<form id="pf" class="card stack-md" style="margin-top:var(--space-xl)" novalidate><h2 class="card__title">Rubric: tick what your file meets</h2><p class="small muted">A reviewer checks the same points against your file. Be honest; it is quicker for everyone.</p>' +
        A.rubric.map((r, i) => '<label class="check"><input type="checkbox" name="r" value="' + i + '"' + (ticks.includes(i) ? ' checked' : '') + (st.status ? ' disabled' : '') + '> ' + B.esc(r) + '</label>').join('') +
        '<div class="field"><label for="pf-file">Your file name</label><input class="input" id="pf-file" name="file" placeholder="Door_Flush_Single.rfa" value="' + B.esc(st.file || '') + '"' + (st.status ? ' disabled' : '') + ' required><span class="hint">On the live platform you upload the .rfa here. This preview keeps the name only.</span></div>' +
        (st.status ? '<p class="status is-ok">Submitted ' + B.timeAgo(st.ts) + ': ' + ticks.length + ' of ' + A.rubric.length + ' points self-checked. Status: <b>' + B.esc(st.status) + '</b>.' + (B.live() ? ' A reviewer checks it and you are notified. File upload comes with the full platform, so only the file name is sent.' : ' Nothing was uploaded in this preview.') + '</p><button class="btn btn--quiet btn--sm" type="button" id="pf-again">Start a new attempt</button>' :
          '<p class="status" role="status"></p><button class="btn" type="submit">Submit for review</button>') + '</form>';
    };
    document.addEventListener('submit', e => {
      if (e.target.id !== 'pf') return; e.preventDefault(); const f = e.target, s = B.$('.status', f);
      if (!B.requireUser('Join to submit practical assessments.', () => f.requestSubmit())) return;
      if (!f.file.value.trim()) { s.textContent = 'Add the name of your family file.'; s.className = 'status is-error'; f.file.setAttribute('aria-invalid', 'true'); return; }
      const ticks = B.$$('input[name=r]:checked', f).map(x => Number(x.value));
      const rec = { ticks, file: f.file.value.trim(), ts: B.now(), status: 'Pending review' };
      B.upd('practical', {}, m => { m[A.id] = rec; return m; });
      B.upd('attempts', {}, m => { m[A.id] = (m[A.id] || []).concat({ ts: rec.ts, status: 'Pending review', self: ticks.length + '/' + A.rubric.length }); return m; });
      B.notify('learning', 'Practical submitted: ' + A.title + '. It shows as pending until a reviewer checks it.', '/bim-assessments/' + A.id);
      draw();
    });
    document.addEventListener('click', e => { if (e.target.closest('#pf-again')) { B.upd('practical', {}, m => { delete m[A.id]; return m; }); draw(); } });
    B.on(k => { if (k === 'practical') draw(); });
    draw();
  }
  let answers = {}, submitted = false, t0 = Date.now();
  function render() {
    const best = B.get('assess', {})[A.id];
    let h = '<div class="stack-md"><span class="tag tag--kind" style="justify-self:start">' + B.esc(A.type || 'Assessment') + '</span><h1 style="max-width:none">' + B.esc(A.title) + '</h1><p class="lead">' + A.qs.length + (A.type === 'Scenario test' ? ' workplace situations. Pick what you would do in each, then check your score.' : ' questions. Pick one answer for each, then check your score.') + ' Every attempt is saved to your history.</p>' + ((B.get('attempts', {})[A.id] || []).length ? '<p class="small muted">' + B.plural(B.get('attempts', {})[A.id].length, 'previous attempt') + '. <a class="link" href="/bim-assessments#hist-h">See your results</a></p>' : '') + (best ? '<p class="small">Your best so far: <b>' + best.pct + '%</b> on ' + new Date(best.ts).toLocaleDateString() + '.</p>' : '') + '</div><form id="qf" class="stack-lg" style="margin-top:var(--space-xl)" novalidate>';
    A.qs.forEach((q, i) => {
      h += '<fieldset class="quiz-q"><legend class="h-sm" style="padding:0">' + (i + 1) + '. ' + B.esc(q.q) + '</legend>' + q.o.map((o, j) => {
        const cls = submitted ? (j === q.a ? ' is-right' : answers[i] === j ? ' is-wrong' : '') : '';
        return '<label class="opt' + cls + '"><input type="radio" name="q' + i + '" value="' + j + '"' + (answers[i] === j ? ' checked' : '') + (submitted ? ' disabled' : '') + '>' + B.esc(o) + (submitted && j === q.a ? ' <span class="badge badge--ok" style="margin-left:auto">Correct answer</span>' : '') + '</label>';
      }).join('') + '</fieldset>';
    });
    const right = A.qs.filter((q, i) => answers[i] === q.a).length, pct = Math.round(right / A.qs.length * 100);
    h += submitted ? '<div class="card" role="status"><p class="score-big">' + pct + '%</p><p class="lead">' + right + ' of ' + A.qs.length + ' correct. ' + (pct >= 70 ? 'That is a pass.' : 'Have another look at the questions marked in red.') + '</p><div class="row"><button class="btn" type="button" id="retake">Retake</button><a class="btn btn--quiet" href="/bim-learning#paths">Back to learning paths</a></div></div>' :
      '<div class="row"><button class="btn" type="submit">Check my answers</button><span class="status" role="status"></span></div>';
    B.$('#quiz').innerHTML = h + '</form>';
  }
  document.addEventListener('change', e => { const r = e.target.closest('input[type=radio]'); if (r) answers[Number(r.name.slice(1))] = Number(r.value); });
  document.addEventListener('submit', e => {
    if (e.target.id !== 'qf') return; e.preventDefault();
    const left = A.qs.length - Object.keys(answers).length;
    if (left) { B.$('#qf .status').textContent = B.plural(left, 'question') + ' still unanswered.'; B.$('#qf .status').className = 'status is-error'; return; }
    submitted = true;
    const pct = Math.round(A.qs.filter((q, i) => answers[i] === q.a).length / A.qs.length * 100);
    const secs = Math.round((Date.now() - t0) / 1000);
    if (B.user()) {
      B.upd('assess', {}, m => { if (!m[A.id] || m[A.id].pct <= pct) m[A.id] = { pct, ts: B.now(), secs }; return m; });
      B.upd('attempts', {}, m => { m[A.id] = (m[A.id] || []).concat({ pct, ts: B.now(), secs }); return m; });
    }
    else B.toast('Join to save your score to your dashboard.');
    render(); B.$('.score-big').scrollIntoView({ block: 'center' });
  });
  document.addEventListener('click', e => { if (e.target.closest('#retake')) { answers = {}; submitted = false; t0 = Date.now(); render(); scrollTo(0, 0); } });
  render();
})();
}
