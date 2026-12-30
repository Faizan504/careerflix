// @ts-nocheck
/* Behaviour of the /tools/dictionary page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, T = B.D.terms;
  let cat = '';
  function render() {
    const cats = [...new Set(T.map(t => t.cat))].sort();
    B.$('#d-cat').innerHTML = ['All'].concat(cats).map(c => '<button type="button" data-c="' + (c === 'All' ? '' : c) + '" aria-pressed="' + (cat === (c === 'All' ? '' : c)) + '"><span>' + c + '</span><span class="count">' + (c === 'All' ? T.length : T.filter(t => t.cat === c).length) + '</span></button>').join('');
    const q = B.$('#d-q').value.toLowerCase();
    const list = T.filter(t => (!cat || t.cat === cat) && (t.abbr + ' ' + t.name + ' ' + t.def).toLowerCase().includes(q)).sort((a, b) => a.abbr.localeCompare(b.abbr));
    B.$('#d-meta').textContent = B.plural(list.length, 'term');
    B.$('#d-list').innerHTML = list.length ? list.map(t => '<div class="term" id="' + B.esc(t.id) + '"><dt><b>' + B.esc(t.abbr) + '</b>' + (t.name !== t.abbr ? ' <span class="muted">' + B.esc(t.name) + '</span>' : '') + ' <span class="tag">' + t.cat + '</span></dt><dd><p>' + B.esc(t.def) + '</p>' + (t.related.length ? '<p class="small">Related: ' + t.related.map(r => '<a class="link" href="#' + encodeURIComponent(r) + '" data-jump="' + B.esc(r) + '">' + B.esc(r) + '</a>').join(', ') + '</p>' : '') + '</dd></div>').join('') : '<div class="empty"><h3>No terms match</h3><p>Try a shorter search.</p></div>';
  }
  function jump(id) { cat = ''; B.$('#d-q').value = ''; render(); const t = document.getElementById(id); if (t) { t.scrollIntoView({ block: 'center' }); B.$$('.term.is-hit').forEach(x => x.classList.remove('is-hit')); t.classList.add('is-hit'); } }
  B.$('#d-cat').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; render(); } });
  B.$('#d-q').addEventListener('input', render);
  B.$('#d-list').addEventListener('click', e => { const a = e.target.closest('[data-jump]'); if (a) { e.preventDefault(); history.replaceState(null, '', '#' + encodeURIComponent(a.dataset.jump)); jump(a.dataset.jump); } });
  render(); if (location.hash) setTimeout(() => jump(decodeURIComponent(location.hash.slice(1))), 60);
})();
}
