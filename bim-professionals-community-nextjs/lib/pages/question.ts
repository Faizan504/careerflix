// @ts-nocheck
/* Behaviour of the /bim-qa page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, id = B.qs('id');
  const q = () => B.list('questions').find(x => x.id === id) || B.D.questions.find(x => x.id === id);
  const vote = k => B.get('votes', {})[k] || 0;
  const others = k => B.aggCount('votes', k, 1) - B.aggCount('votes', k, -1);
  function voteBox(key, base, label) {
    const v = vote(key);
    return '<div class="vote" role="group" aria-label="Vote on this ' + label + '"><button type="button" data-vote="' + key + '" data-dir="1" aria-pressed="' + (v === 1) + '" aria-label="Upvote">' + B.icon('up') + '</button><b>' + ((Number(base) || 0) + others(key) + v) + '</b><button type="button" data-vote="' + key + '" data-dir="-1" aria-pressed="' + (v === -1) + '" aria-label="Downvote">' + B.icon('down') + '</button></div>';
  }
  if (!sessionStorage.getItem('viewed:' + id)) { sessionStorage.setItem('viewed:' + id, 1); B.upd('views', {}, m => { m[id] = (m[id] || 0) + 1; return m; }); }
  function render() {
    const Q = q();
    if (!Q) { B.$('#qv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Question not found</h1><p>It may be example content that is hidden, or it was deleted.</p><a class="btn btn--sm" href="/bim-qa">Back to Q&amp;A</a></div>'; return; }
    document.title = Q.title + ' | BIM Q&A';
    B.$('#crumb-cat').innerHTML = '<a href="/bim-qa?cat=' + encodeURIComponent(Q.cat) + '">' + B.esc(Q.cat) + '</a>';
    const saved = B.get('bookmarks', []).some(b => b.id === Q.id);
    B.$('#question').innerHTML = '<article class="answer" style="border-bottom:0">' + voteBox('q:' + Q.id, Q.votes || 0, 'question') +
      '<div class="stack-md"><h1 style="font-size:clamp(1.7rem,1.2rem + 1.6vw,2.5rem);max-width:none">' + B.esc(Q.title) + '</h1>' +
      '<div class="row"><span class="tag">' + B.esc(Q.cat) + '</span><span class="tag">' + B.esc(Q.level) + '</span>' + (Q.sw ? '<span class="tag tag--kind">' + B.esc(Q.sw + (Q.ver ? ' ' + Q.ver : '')) + '</span>' : '') + (Q.tags || []).filter(t => t !== Q.cat).map(t => '<span class="tag">' + B.esc(t) + '</span>').join('') + '</div>' +
      '<p class="post__body" style="font-size:var(--text-lead)">' + B.esc(Q.body) + '</p>' +
      (Q.code ? '<pre class="codeblock"><code>' + B.esc(Q.code) + '</code></pre>' : '') +
      (Q.shot ? '<figure class="qshot"><img src="' + B.esc(B.safeUrl(Q.shot)) + '" alt="Screenshot attached to the question"><figcaption class="small muted">Screenshot from the asker</figcaption></figure>' : '') +
      '<div class="row row--between">' + B.byline(Q.by, 'Asked ' + B.timeAgo(B.tsOf(Q)) + ', ' + ((Number(Q.views) || 0) + B.agg('views', Q.id) + (B.get('views', {})[Q.id] || 0)) + ' views') +
      '<div class="row"><button class="btn btn--quiet btn--sm" type="button" id="save-q" aria-pressed="' + saved + '">' + B.icon('bookmark') + (saved ? 'Saved' : 'Save') + '</button>' + (Q.by !== 'me' ? '<button class="btn btn--ghost btn--sm" type="button" data-report="' + Q.id + '" data-by="' + B.esc(Q.by) + '">' + B.icon('flag') + 'Report</button>' : '') + '</div></div></div></article>';
    const acc = B.get('accepted', {});
    const isAcc = a => acc[Q.id] ? acc[Q.id] === a.id : !!a.accepted;
    const as = B.list('answers').filter(a => a.q === Q.id).sort((a, b) => (isAcc(b) - isAcc(a)) || ((b.votes || 0) + others('a:' + b.id) + vote('a:' + b.id)) - ((a.votes || 0) + others('a:' + a.id) + vote('a:' + a.id)));
    B.$('#ans-h').textContent = as.length ? B.plural(as.length, 'answer') : 'No answers yet';
    B.$('#answers').innerHTML = as.length ? as.map(a => '<article class="answer' + (isAcc(a) ? ' is-accepted' : '') + '" id="' + a.id + '">' + voteBox('a:' + a.id, a.votes || 0, 'answer') +
      '<div class="stack-md">' + (isAcc(a) ? '<span class="badge badge--ok" style="justify-self:start">' + B.icon('check') + 'Accepted answer</span>' : '') + (B.get('admin:disputed', []).includes(a.id) ? '<p class="note small">Moderator note: a technical claim in this answer is being checked. Test it on a copy of your model first.</p>' : '') +
      '<p class="post__body">' + B.esc(a.body) + '</p>' + (a.code ? '<pre class="codeblock"><code>' + B.esc(a.code) + '</code></pre>' : '') + '<div class="row row--between">' + B.byline(a.by, 'Answered ' + B.timeAgo(B.tsOf(a))) +
      (a.by !== 'me' ? '<button class="btn btn--ghost btn--xs" type="button" data-report="' + a.id + '" data-by="' + B.esc(a.by) + '" data-kind="Answer">Report</button>' : '') +
      (Q.by === 'me' ? '<button class="btn btn--sm ' + (isAcc(a) ? '' : 'btn--quiet') + '" type="button" data-accept="' + a.id + '">' + (isAcc(a) ? 'Accepted' : 'Accept this answer') + '</button>' : '') + '</div></div></article>').join('') :
      '<div class="empty"><h3>Be the first to answer</h3><p>A clear first answer gets read by everyone who finds this question later.</p></div>';
    const rel = B.list('questions').filter(x => x.id !== Q.id && (x.cat === Q.cat || (x.tags || []).some(t => (Q.tags || []).includes(t)))).slice(0, 5);
    B.$('#related').innerHTML = rel.length ? rel.map(r => '<li><a class="link" href="/bim-qa/' + r.id + '">' + B.esc(r.title) + '</a></li>').join('') : '<li class="muted">No related questions yet.</li>';
  }
  document.addEventListener('click', e => {
    const v = e.target.closest('[data-vote]');
    if (v) { if (!B.requireUser('Join to vote on questions and answers.')) return; const k = v.dataset.vote, d = Number(v.dataset.dir); B.upd('votes', {}, m => { m[k] = m[k] === d ? 0 : d; return m; }); }
    const a = e.target.closest('[data-accept]');
    if (a) B.upd('accepted', {}, m => { m[id] = a.dataset.accept; return m; });
    if (e.target.closest('#save-q')) { if (!B.requireUser('Join to save questions.')) return; B.toast(B.toggleSave({ id, kind: 'Question', title: q().title, href: '/bim-qa/' + id }) ? 'Saved to your bookmarks.' : 'Removed from bookmarks.'); }
    const r = e.target.closest('[data-report]');
    if (r) B.report({ id: r.dataset.report, kind: r.dataset.kind || 'Question', title: r.dataset.kind ? 'An answer on: ' + q().title : q().title, href: '/bim-qa/' + id + (r.dataset.kind ? '#' + r.dataset.report : ''), by: r.dataset.by });
  });
  const f = B.$('#answer-form');
  f.addEventListener('submit', e => {
    e.preventDefault(); const s = B.$('.status', f);
    if (!B.validate(f)) { s.textContent = 'Write at least 20 characters.'; s.className = 'status is-error'; return; }
    if (!B.requireUser('Join to answer. Your answer is kept with your profile.', () => f.requestSubmit())) return;
    B.upd('my:answers', [], l => l.concat({ id: B.uid('a'), q: id, by: 'me', ts: B.now(), votes: 0, body: f.body.value.trim(), code: f.code.value.replace(/\s+$/, '') }));
    f.reset(); s.textContent = 'Answer posted.'; s.className = 'status is-ok';
  });
  render();
  B.on(k => { if (/answers|votes|accepted|bookmarks|questions|examples|user|admin:/.test(k)) render(); });
})();
}
