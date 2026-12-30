// @ts-nocheck
/* Behaviour of the /companies page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, C = B.careers;
  function render() {
    const q = B.$('#c-q').value.toLowerCase(), fo = B.get('following', []), only = B.$('#c-following').checked;
    const list = (B.examples() ? D.companies : []).filter(c => (c.name + c.type + c.city + c.country).toLowerCase().includes(q) && (!only || fo.includes(c.id)));
    B.$('#c-list').innerHTML = list.length ? list.map(c => {
      const open = C.jobs().filter(j => j.co === c.id).length, f = fo.includes(c.id);
      return '<article class="card"><div class="post__by"><span class="av av--lg ' + (B.DISC[c.disc] || B.DISC.crd).tint + '" aria-hidden="true">' + c.mono + '</span><div><h2 class="card__title"><a href="/companies/' + c.id + '">' + B.esc(c.name) + '</a></h2><span class="post__where">' + B.esc(c.type) + '</span></div></div>' +
        '<p class="small muted">' + B.esc(c.about) + '</p><p class="card__meta"><span>' + B.icon('pin') + ' ' + B.esc(c.city) + ', ' + B.esc(c.country) + '</span><span>' + B.esc(c.size) + ' people</span></p>' +
        '<div class="card__foot">' + B.exBadge(c) + '<a class="link small" href="/companies/' + c.id + '#roles">' + B.plural(open, 'open role') + '</a><button class="btn btn--sm ' + (f ? 'btn--quiet' : '') + '" type="button" data-follow="' + c.id + '" aria-pressed="' + f + '">' + (f ? 'Following' : 'Follow') + '</button></div></article>';
    }).join('') : '<div class="empty"><h3>' + (B.examples() ? 'No companies match' : 'Company pages are for signed-in members') + '</h3><p>' + (B.examples() ? 'Try a different search.' : 'On the live platform companies register through the employer area and are verified before they appear.') + '</p><a class="btn btn--sm btn--quiet" href="/employers">Register your company</a></div>';
  }
  B.$('#c-q').addEventListener('input', render); B.$('#c-following').addEventListener('change', render);
  B.$('#c-list').addEventListener('click', e => { const b = e.target.closest('[data-follow]'); if (!b) return; if (!B.requireUser('Join to follow companies.', () => b.click())) return; const id = b.dataset.follow; B.upd('following', [], l => l.includes(id) ? l.filter(x => x !== id) : l.concat(id)); });
  render(); B.on(k => { if (/following|examples|user|jobs/.test(k)) render(); });
})();
}
