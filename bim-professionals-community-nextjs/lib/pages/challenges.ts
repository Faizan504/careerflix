// @ts-nocheck
/* Behaviour of the /challenges page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D;
  let when = 'Active', tab = 'list';
  B.$('#ch-cat').innerHTML = '<option value="">All categories</option>' + D.LIVE.challengeCategories.map(c => '<option>' + c + '</option>').join('');
  const state = c => { const t = 0; return c.start > t ? 'Upcoming' : c.end <= t ? 'Past' : 'Active'; };
  const myEntry = c => B.get('entries', {})[c.id];
  /* entries from every member, oldest first, so a vote points at the same entry for everyone */
  const entries = c => (c.entries || []).concat(Object.entries(B.get('entries', {})).filter(([k, v]) => v && (k === c.id || (k.indexOf(':') > 0 && v.ch === c.id))).map(([, v]) => v).sort((a, b) => (a.ts || 0) - (b.ts || 0)));
  const votes = (c, i) => { const e = entries(c)[i]; return (Number(e.votes) || 0) + B.aggCount('chvotes', c.id, i) + (B.get('chvotes', {})[c.id] === i ? 1 : 0); };
  function render() {
    const all = B.list('challenges');
    const n = s => all.filter(c => state(c) === s).length;
    B.$('#ch-counts').innerHTML = '<div><b>' + n('Active') + '</b><span>Active</span></div><div><b>' + n('Upcoming') + '</b><span>Upcoming</span></div><div><b>' + n('Past') + '</b><span>Past</span></div>';
    B.$('#ch-when').innerHTML = ['Active', 'Upcoming', 'Past', 'All'].map(w => '<button class="chip" type="button" data-w="' + w + '" aria-pressed="' + (w === when) + '">' + w + ' <span class="count">' + (w === 'All' ? all.length : n(w)) + '</span></button>').join('');
    const cat = B.$('#ch-cat').value, lvl = B.$('#ch-lvl').value;
    const list = all.filter(c => (when === 'All' || state(c) === when) && (!cat || c.cat === cat) && (!lvl || c.level === lvl));
    B.$('#ch-meta').textContent = B.plural(list.length, 'challenge');
    B.$('#ch-list').innerHTML = list.length ? list.map(c => {
      const s = state(c), es = entries(c), myVote = B.get('chvotes', {})[c.id], mine = myEntry(c);
      const ranked = es.map((e, i) => ({ e, i, v: votes(c, i) })).sort((a, b) => b.v - a.v);
      const dates = s === 'Upcoming' ? 'Opens in ' + B.plural(c.start, 'day') : s === 'Active' ? 'Closes in ' + B.plural(c.end, 'day') : 'Closed ' + B.plural(-c.end, 'day') + ' ago';
      return '<article class="card chcard" id="' + c.id + '"><div class="row"><span class="badge ' + (s === 'Active' ? 'badge--ok' : s === 'Upcoming' ? 'badge--accent' : 'badge--plain') + '">' + s + '</span><span class="tag">' + B.esc(c.cat) + '</span><span class="tag">' + c.level + '</span><span class="tag">' + B.esc(c.software) + '</span>' + B.exBadge(c) + '<span class="small muted" style="margin-left:auto">' + dates + '</span></div>' +
        '<h2 class="h-sm">' + B.esc(c.title) + '</h2><p class="muted">' + B.esc(c.brief) + '</p><ul class="small" style="list-style:disc;padding-left:1.2em">' + c.rules.map(r => '<li>' + B.esc(r) + '</li>').join('') + '</ul><p class="small"><b>Prize:</b> ' + B.esc(c.prize) + '</p>' +
        (es.length ? '<div class="entries"><h3 class="small" style="font-weight:600">' + B.plural(es.length, 'entry', 'entries') + (s === 'Active' ? ', vote for one' : '') + '</h3><ul>' + ranked.map((r, k) => '<li class="entry"><span class="entry__rank">' + (k + 1) + '</span>' + B.av(B.person(r.e.by), 'sm') + '<div><b>' + B.esc(r.e.title) + '</b><span class="small muted"> by ' + B.esc(B.label(B.person(r.e.by))) + '</span></div><span class="small num">' + r.v + ' votes</span>' + (s === 'Active' && r.e.by !== 'me' ? '<button class="btn btn--xs ' + (myVote === r.i ? '' : 'btn--quiet') + '" type="button" data-vote="' + c.id + '" data-i="' + r.i + '" aria-pressed="' + (myVote === r.i) + '">' + (myVote === r.i ? 'Voted' : 'Vote') + '</button>' : s === 'Past' && k === 0 ? '<span class="badge badge--accent">' + B.icon('trophy') + 'Winner</span>' : '<span></span>') + '</li>').join('') + '</ul></div>' : '<p class="small muted">No entries yet.</p>') +
        '<div class="row">' + (s === 'Active' ? (mine ? '<span class="badge badge--ok">' + B.icon('check') + 'You entered</span><button class="btn btn--ghost btn--sm" type="button" data-withdraw="' + c.id + '">Withdraw</button>' : '<button class="btn btn--sm" type="button" data-enter="' + c.id + '">Enter this challenge</button>') : s === 'Upcoming' ? '<button class="btn btn--quiet btn--sm" type="button" data-remind="' + c.id + '" aria-pressed="' + B.get('chremind', []).includes(c.id) + '">' + (B.get('chremind', []).includes(c.id) ? 'Reminder set' : 'Remind me when it opens') + '</button>' : '') + '</div></article>';
    }).join('') : '<div class="empty"><h3>No ' + (when === 'All' ? '' : when.toLowerCase() + ' ') + 'challenges right now</h3><p>New challenges are announced here. Check the past challenges to see how they work.</p></div>';
    const pts = {};
    all.forEach(c => entries(c).forEach((e, i) => { const p = pts[e.by] = pts[e.by] || { n: 0, v: 0, pts: 0 }; const v = votes(c, i); p.n++; p.v += v; p.pts += 50 + v * 5; }));
    all.filter(c => state(c) === 'Past').forEach(c => { const es = entries(c); if (!es.length) return; const w = es.map((e, i) => ({ e, v: votes(c, i) })).sort((a, b) => b.v - a.v)[0]; pts[w.e.by].pts += parseInt(c.prize.match(/(\d+) points/)[1], 10); });
    const rows = Object.entries(pts).sort((a, b) => b[1].pts - a[1].pts);
    B.$('#board').innerHTML = rows.length ? rows.map(([id, p], i) => '<tr><td class="num">' + (i + 1) + '</td><td><a class="row" style="text-decoration:none" href="/bim-professionals/' + id + '">' + B.av(B.person(id), 'sm') + B.esc(B.label(B.person(id))) + '</a></td><td class="num">' + p.n + '</td><td class="num">' + p.v + '</td><td class="num"><b>' + p.pts + '</b></td></tr>').join('') : '<tr><td colspan="5">No entries yet.</td></tr>';
  }
  B.$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; tab = b.dataset.tab; B.$$('.tab').forEach(t => t.setAttribute('aria-selected', String(t === b))); B.$('#ch-list-wrap').hidden = tab !== 'list'; B.$('#ch-board').hidden = tab !== 'board'; });
  B.$('#ch-when').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (b) { when = b.dataset.w; render(); } });
  B.$('#ch-cat').addEventListener('change', render); B.$('#ch-lvl').addEventListener('change', render);
  const dlg = B.$('#enter-dialog'), f = B.$('#enter-form');
  B.$('#ch-list').addEventListener('click', e => {
    const en = e.target.closest('[data-enter]'), v = e.target.closest('[data-vote]'), w = e.target.closest('[data-withdraw]'), r = e.target.closest('[data-remind]');
    if (en) { if (!B.requireUser('Join to enter challenges.', () => en.click())) return; f.ch.value = en.dataset.enter; dlg.showModal(); }
    if (v) { if (!B.requireUser('Join to vote.')) return; const i = Number(v.dataset.i); B.upd('chvotes', {}, m => { m[v.dataset.vote] = m[v.dataset.vote] === i ? undefined : i; return m; }); }
    if (w && confirm('Withdraw your entry?')) B.upd('entries', {}, m => { delete m[w.dataset.withdraw]; return m; });
    if (r) { if (!B.requireUser('Join to get reminders.')) return; B.upd('chremind', [], l => l.includes(r.dataset.remind) ? l.filter(x => x !== r.dataset.remind) : l.concat(r.dataset.remind)); }
  });
  f.addEventListener('submit', e => {
    e.preventDefault(); const st = B.$('.status', f);
    if (!B.validate(f)) { st.textContent = 'Add a title and at least 20 characters on your approach.'; st.className = 'status is-error'; return; }
    B.upd('entries', {}, m => { m[f.ch.value] = { by: 'me', title: f.title.value.trim(), desc: f.desc.value.trim(), link: f.link.value.trim(), votes: 0, ts: B.now() }; return m; });
    f.reset(); dlg.close(); B.toast('Entry submitted. Votes count from now.');
  });
  if (location.hash) { const c = B.list('challenges').find(x => '#' + x.id === location.hash); if (c) when = state(c); }
  render(); B.on(k => { if (/entries|chvotes|chremind|examples|user/.test(k)) render(); });
  if (location.hash) setTimeout(() => { const t = B.$(location.hash); if (t) t.scrollIntoView({ block: 'start' }); }, 60);
})();
}
