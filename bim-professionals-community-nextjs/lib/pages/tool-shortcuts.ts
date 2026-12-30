// @ts-nocheck
/* Behaviour of the /revit-shortcuts page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, S = B.D.shortcuts;
  let cat = 'All', cur = null, streak = 0;
  function render() {
    const fav = B.get('tool:keys', []);
    B.$('#k-cat').innerHTML = ['All', 'Starred'].concat([...new Set(S.map(s => s.cat))]).map(c => '<button class="chip" type="button" data-c="' + c + '" aria-pressed="' + (c === cat) + '">' + c + '</button>').join('');
    const q = B.$('#k-q').value.trim().toLowerCase();
    const list = S.filter(s => (cat === 'All' || (cat === 'Starred' ? fav.includes(s.k) : s.cat === cat)) && (s.k.toLowerCase() === q || (s.k + ' ' + s.cmd).toLowerCase().includes(q)));
    B.$('#k-list').innerHTML = list.length ? list.map(s => '<li><kbd>' + s.k + '</kbd><span>' + B.esc(s.cmd) + '</span><span class="small muted">' + s.cat + '</span><button class="react" type="button" data-fav="' + s.k + '" aria-pressed="' + fav.includes(s.k) + '" aria-label="Star ' + B.esc(s.cmd) + '">' + B.icon('star', fav.includes(s.k) ? 'ic--fill' : '') + '</button></li>').join('') : '<li class="muted" style="display:block;padding:var(--space-md) 0">' + (cat === 'Starred' ? 'Star shortcuts to collect them here.' : 'No shortcut matches.') + '</li>';
  }
  function practice(result) {
    const fav = B.get('tool:keys', []), pool = fav.length >= 3 ? S.filter(s => fav.includes(s.k)) : S;
    cur = pool[Math.floor(Math.random() * pool.length)];
    B.$('#practice').innerHTML = '<h2 class="card__title">Practise</h2><p class="small muted">' + (fav.length >= 3 ? 'From your starred shortcuts.' : 'Star three or more to practise only those.') + '</p><p class="lead" style="margin-top:var(--space-sm)">' + B.esc(cur.cmd) + '</p><form id="pf" class="row" novalidate><label class="visually-hidden" for="pk">Shortcut keys</label><input class="input mono" id="pk" maxlength="3" style="width:6rem;text-transform:uppercase" autocomplete="off"><button class="btn btn--sm" type="submit">Check</button></form><p class="status ' + (result === true ? 'is-ok' : result ? 'is-error' : '') + '" role="status">' + (result === true ? 'Correct. Streak: ' + streak : result ? result : '') + '</p>';
  }
  B.$('#k-cat').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; render(); } });
  B.$('#k-q').addEventListener('input', render);
  B.$('#k-list').addEventListener('click', e => { const b = e.target.closest('[data-fav]'); if (b) { B.upd('tool:keys', [], l => l.includes(b.dataset.fav) ? l.filter(x => x !== b.dataset.fav) : l.concat(b.dataset.fav)); render(); } });
  document.addEventListener('submit', e => { if (e.target.id !== 'pf') return; e.preventDefault(); const v = B.$('#pk').value.trim().toUpperCase(); if (!v) return; if (v === cur.k) { streak++; practice(true); } else { const was = cur; streak = 0; practice('Not quite: ' + was.cmd + ' is ' + was.k + '.'); } B.$('#pk').focus(); });
  const q0 = B.qs('q'); if (q0) B.$('#k-q').value = q0;
  render(); practice();
})();
}
