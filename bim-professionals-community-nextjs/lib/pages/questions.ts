// @ts-nocheck
/* Behaviour of the /bim-qa page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, L = D.LIVE;
  const st = { cat: B.qs('cat') || '', level: '', status: 'All', q: '', sort: 'Newest', tab: 'questions' };
  const answersFor = id => B.list('answers').filter(a => a.q === id);
  const vote = k => B.get('votes', {})[k] || 0;
  const views = q => (Number(q.views) || 0) + B.agg('views', q.id) + (B.get('views', {})[q.id] || 0);
  const score = q => (Number(q.votes) || 0) + B.aggCount('votes', 'q:' + q.id, 1) - B.aggCount('votes', 'q:' + q.id, -1) + vote('q:' + q.id);
  const lastAct = q => Math.max(B.tsOf(q), ...answersFor(q.id).map(B.tsOf));
  B.$('#q-sort').innerHTML = L.qaSort.map(s => '<option>' + s + '</option>').join('');
  B.$('#a-cat').innerHTML = '<option value="">Choose a category</option>' + L.qaCategories.map(c => '<option>' + c + '</option>').join('');
  B.$('#a-level').innerHTML = L.levels.map(c => '<option>' + c + '</option>').join('');

  function filtered() {
    const words = st.q.toLowerCase().split(/\s+/).filter(Boolean);
    return B.list('questions').filter(q => {
      const as = answersFor(q.id);
      if (st.cat && q.cat !== st.cat) return false;
      if (st.level && q.level !== st.level) return false;
      if (st.tab === 'unanswered' && as.length) return false;
      if (st.status === 'Unanswered' && as.length) return false;
      if (st.status === 'Answered' && !as.length) return false;
      if (st.status === 'Has accepted answer' && !as.some(a => a.accepted || B.get('accepted', {})[q.id] === a.id)) return false;
      const hay = (q.title + ' ' + q.body + ' ' + (q.tags || []).join(' ')).toLowerCase();
      return words.every(w => hay.indexOf(w) > -1);
    });
  }
  function sorted(list) {
    const by = { 'Newest': (a, b) => B.tsOf(b) - B.tsOf(a), 'Recent activity': (a, b) => lastAct(b) - lastAct(a), 'Trending': (a, b) => (score(b) + answersFor(b.id).length * 2) / (1 + (B.now() - B.tsOf(b)) / B.DAY) - (score(a) + answersFor(a.id).length * 2) / (1 + (B.now() - B.tsOf(a)) / B.DAY), 'Most helpful': (a, b) => score(b) - score(a), 'Most viewed': (a, b) => views(b) - views(a) };
    return list.sort(by[st.sort]);
  }
  function facet(el, key, values, all) {
    const base = B.list('questions');
    el.innerHTML = [all].concat(values).map(v => {
      const val = v === all ? (key === 'status' ? 'All' : '') : v;
      const n = v === all ? base.length : key === 'status' ? '' : base.filter(q => q[key] === v).length;
      return '<button type="button" data-' + key + '="' + B.esc(val) + '" aria-pressed="' + (st[key] === val) + '"><span>' + B.esc(v) + '</span><span class="count">' + n + '</span></button>';
    }).join('');
  }
  function render() {
    facet(B.$('#f-cat'), 'cat', L.qaCategories, 'All categories');
    facet(B.$('#f-level'), 'level', L.levels, 'Any difficulty');
    facet(B.$('#f-status'), 'status', L.qaStatus.slice(1), 'All');
    const list = sorted(filtered());
    B.$('#q-meta').textContent = B.plural(list.length, 'question') + (st.cat ? ' in ' + st.cat : '');
    const acc = B.get('accepted', {});
    B.$('#q-list').innerHTML = list.length ? list.map(q => {
      const as = answersFor(q.id), solved = as.some(a => a.accepted || acc[q.id] === a.id);
      return '<article class="qrow"><div class="qrow__stats"><span><b>' + score(q) + '</b> votes</span><span class="' + (solved ? 'is-answered' : '') + '"><b>' + as.length + '</b> answers</span><span><b>' + views(q) + '</b> views</span></div>' +
        '<div class="stack-sm"><h3><a href="/bim-qa/' + q.id + '">' + B.esc(q.title) + '</a></h3><div class="row">' + (solved ? '<span class="badge badge--ok">' + B.icon('check') + 'Solved</span>' : '') + '<span class="tag">' + B.esc(q.cat) + '</span><span class="tag">' + B.esc(q.level) + '</span>' + (q.tags || []).filter(t => t !== q.cat).slice(0, 3).map(t => '<span class="tag">' + B.esc(t) + '</span>').join('') + '</div>' +
        '<p class="small muted">Asked by ' + B.esc(B.label(B.person(q.by))) + ', ' + B.timeAgo(B.tsOf(q)) + '</p></div></article>';
    }).join('') : '<div class="empty"><h3>' + (B.examples() ? 'No questions match' : 'No questions yet') + '</h3><p>' + (B.examples() ? 'Try another category or clear the search.' : 'The live Q&A has ' + L.counts.questions + ' questions. Yours would be the first.') + '</p><button class="btn btn--sm" type="button" data-ask>Ask a question</button></div>';
    const tags = {}; B.list('questions').forEach(q => (q.tags || [q.cat]).forEach(t => tags[t] = (tags[t] || 0) + 1));
    L.qaCategories.forEach(c => tags[c] = tags[c] || 0);
    B.$('#tags').innerHTML = Object.entries(tags).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t, n]) => '<button class="card card--link" type="button" data-tag="' + B.esc(t) + '" style="text-align:left;font:inherit;color:inherit;cursor:pointer"><span class="card__title">' + B.esc(t) + '</span><span class="small muted">' + B.plural(n, 'question') + '</span></button>').join('');
    const pts = {};
    B.list('answers').forEach(a => { const p = pts[a.by] = pts[a.by] || { n: 0, acc: 0, pts: 0 }; const isAcc = a.accepted || acc[a.q] === a.id; p.n++; if (isAcc) p.acc++; p.pts += 10 + (isAcc ? 15 : 0) + Math.max(0, (a.votes || 0) + vote('a:' + a.id)); });
    const rows = Object.entries(pts).sort((a, b) => b[1].pts - a[1].pts);
    B.$('#leaders').innerHTML = rows.length ? rows.map(([id, p], i) => { const pr = B.person(id); return '<tr><td class="num">' + (i + 1) + '</td><td><a class="row" style="text-decoration:none" href="/bim-professionals/' + id + '">' + B.av(pr, 'sm') + B.esc(B.label(pr)) + '</a></td><td class="num">' + p.n + '</td><td class="num">' + p.acc + '</td><td class="num"><b>' + p.pts + '</b></td></tr>'; }).join('') : '<tr><td colspan="5">No answers yet, so nobody is on the board. The first accepted answer takes first place.</td></tr>';
  }
  function setTab(t) {
    st.tab = t;
    B.$$('.tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
    B.$('#p-list').hidden = !(t === 'questions' || t === 'unanswered');
    B.$('#p-tags').hidden = t !== 'tags'; B.$('#p-leaders').hidden = t !== 'leaders';
    render();
  }
  B.$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });
  B.$('.tabs').addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; const tabs = B.$$('.tab'); const i = tabs.indexOf(document.activeElement); const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); setTab(n.dataset.tab); });
  B.$('#p-list .aside').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; for (const k of ['cat', 'level', 'status']) if (k in b.dataset) st[k] = b.dataset[k]; render(); });
  B.$('#tags').addEventListener('click', e => { const b = e.target.closest('[data-tag]'); if (!b) return; st.q = b.dataset.tag; B.$('#q-search').value = st.q; st.cat = ''; setTab('questions'); });
  B.$('#q-search').addEventListener('input', e => { st.q = e.target.value; render(); });
  B.$('#q-sort').addEventListener('change', e => { st.sort = e.target.value; render(); });
  const dlg = B.$('#ask-dialog'), f = B.$('#ask-form');
  let shot = '';
  f.shot.addEventListener('change', () => {
    const file = f.shot.files[0]; shot = ''; B.$('#a-prev').hidden = true; if (!file) return;
    const img = new Image(); img.onload = () => {
      const k = Math.min(1, 1200 / img.width), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); shot = c.toDataURL('image/jpeg', 0.8); URL.revokeObjectURL(img.src);
      const pv = B.$('#a-prev'); pv.src = shot; pv.alt = 'Preview of your screenshot'; pv.hidden = false;
    }; img.src = URL.createObjectURL(file);
  });
  function ask() { if (!B.requireUser('Join to ask the community. It is free.', ask)) return; dlg.showModal(); f.title.focus(); }
  B.$('#ask-btn').addEventListener('click', ask);
  B.$('#q-list').addEventListener('click', e => { if (e.target.closest('[data-ask]')) ask(); });
  f.addEventListener('submit', e => {
    e.preventDefault(); const s = B.$('.status', f);
    if (!B.validate(f)) { s.textContent = 'Add a title of at least 15 characters, a category and at least 30 characters of detail.'; s.className = 'status is-error'; return; }
    const q = { id: B.uid('q'), title: f.title.value.trim(), cat: f.cat.value, level: f.level.value, body: f.body.value.trim(), sw: f.sw.value.trim(), ver: f.ver.value.trim(), code: f.code.value.replace(/\s+$/, ''), shot: shot || '', tags: f.tags.value.split(',').map(t => t.trim()).filter(Boolean).slice(0, 5), by: 'me', ts: B.now(), votes: 0, views: 0 };
    if (!q.tags.length) q.tags = [q.cat];
    B.upd('my:questions', [], l => [q].concat(l));
    location.href = '/bim-qa/' + q.id;
  });
  if (location.hash === '#ask') setTimeout(ask, 50);
  render();
  B.on(k => { if (/questions|answers|votes|accepted|examples|views/.test(k)) render(); });
})();
}
