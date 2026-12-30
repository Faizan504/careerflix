// @ts-nocheck
/* Behaviour of the /career-roadmap page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, e = B.esc;
  const R = Object.fromEntries(D.roles.map(r => [r.id, r]));
  const prof = B.get('profile', {}), saved = B.get('roadmap', {});
  const guess = () => { const y = Number(prof.exp || 0); return prof.disc === 'inf' ? 'infra' : prof.disc === 'cmp' ? 'computational' : prof.disc === 'vdc' ? 'vdc' : prof.disc === 'fm' ? 'asset' : y >= 9 ? 'manager' : y >= 5 ? 'coordinator' : y >= 2 ? 'specialist' : 'modeller'; };
  const opts = D.roles.map(r => '<option value="' + r.id + '">' + e(r.title) + '</option>').join('');
  B.$('#rm-from').innerHTML = opts; B.$('#rm-to').innerHTML = opts;
  B.$('#rm-from').value = saved.from || guess();
  const tgt = D.roles.find(r => (prof.targetRoles || []).includes(r.title));
  B.$('#rm-to').value = saved.to || (tgt ? tgt.id : 'manager');
  function route(a, b) {
    const q = [[a]], seen = new Set([a]);
    while (q.length) { const p = q.shift(), last = p[p.length - 1]; if (last === b) return p; (R[last].next || []).forEach(n => { if (!seen.has(n)) { seen.add(n); q.push(p.concat(n)); } }); }
    return null;
  }
  function render() {
    const a = B.$('#rm-from').value, b = B.$('#rm-to').value, done = B.get('roadmap', {}).done || {};
    const p = route(a, b);
    const mine = B.user() ? (B.me().skills || []).concat(B.me().software || [], prof.knowledge || []).map(s => s.toLowerCase()) : [];
    if (!p) B.$('#route').innerHTML = '<li class="empty"><h3>No direct route from ' + e(R[a].title) + ' to ' + e(R[b].title) + '</h3><p>These are separate branches. Most people move across through a coordinator role: try that as a stop on the way.</p></li>';
    else if (p.length === 1) B.$('#route').innerHTML = '<li class="empty"><h3>You are already there</h3><p>Pick the next role you want, or look at the branches below.</p></li>';
    else B.$('#route').innerHTML = p.map((id, i) => {
      const r = R[id], prev = i ? R[p[i - 1]] : null;
      const add = prev ? r.software.concat(r.skills, r.know).filter(s => !prev.software.concat(prev.skills, prev.know).includes(s)) : [];
      return '<li class="route__step' + (i === 0 ? ' is-here' : '') + '"><div class="route__n">' + (i === 0 ? 'Now' : 'Step ' + i) + '</div><div class="card stack-sm"><h3 class="card__title">' + e(r.title) + '</h3><p class="small">' + e(r.does) + '</p>' +
        (add.length ? '<p class="small"><b>New at this step:</b></p><div class="tags">' + add.map(s => '<span class="' + (mine.includes(s.toLowerCase()) ? 'badge badge--ok' : 'tag') + '">' + e(s) + '</span>').join('') + '</div>' : '') +
        (i < p.length - 1 ? '<label class="check small"><input type="checkbox" data-ready="' + id + '"' + (done[id] ? ' checked' : '') + '> Ready to move on: ' + e(r.ready) + '</label>' : '') +
        (i ? '<div class="row"><a class="link small" href="/skill-gap?role=' + id + '">Check my gaps</a><a class="link small" href="/bim-interview-questions?role=' + id + '">Practise interviews</a><a class="link small" href="/bim-jobs">Find roles</a></div>' : '') + '</div></li>';
    }).join('');
    B.$('#rmap').innerHTML = D.roles.map(r => '<article class="card rnode" id="' + r.id + '"><h3 class="card__title">' + e(r.title) + '</h3><p class="small muted">' + e(r.does) + '</p><p class="small"><b>Ready for the next step when:</b> ' + e(r.ready) + '</p>' + (r.next.length ? '<p class="small">Leads to: ' + r.next.map(n => '<a class="link" href="#' + n + '">' + e(R[n].title) + '</a>').join(', ') + '</p>' : '<p class="small muted">A senior role. Many people stay and widen their scope.</p>') + '</article>').join('');
  }
  ['#rm-from', '#rm-to'].forEach(s => B.$(s).addEventListener('change', () => { B.upd('roadmap', {}, m => Object.assign(m, { from: B.$('#rm-from').value, to: B.$('#rm-to').value })); render(); }));
  document.addEventListener('change', ev => { const c = ev.target.closest('[data-ready]'); if (c) B.upd('roadmap', {}, m => { m.done = m.done || {}; m.done[c.dataset.ready] = c.checked; return m; }); });
  render();
  if (location.hash) { const t = B.$(location.hash); if (t) { t.scrollIntoView(); t.classList.add('post--lift'); } }
})();
}
