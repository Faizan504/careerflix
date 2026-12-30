// @ts-nocheck
/* Behaviour of the /companies page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, C = B.careers, id = B.qs('id');
  function render() {
    const c = B.D.companies.find(x => x.id === id);
    if (!c || !B.examples()) { B.$('#cv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Company not shown</h1><p>This is example content and examples are hidden.</p><a class="btn btn--sm" href="/companies">All companies</a></div>'; return; }
    document.title = c.name + ' | Companies';
    B.$('#crumb').textContent = c.name;
    const f = B.get('following', []).includes(c.id), roles = C.jobs().filter(j => j.co === c.id);
    B.$('#co').innerHTML = '<div class="profile-head"><span class="av av--lg ' + (B.DISC[c.disc] || B.DISC.crd).tint + '" aria-hidden="true">' + c.mono + '</span><div class="stack-sm"><h1 style="max-width:none">' + B.esc(c.name) + '</h1><p class="card__meta" style="font-size:var(--text-md)"><span>' + B.esc(c.type) + '</span><span>' + B.esc(c.city) + ', ' + B.esc(c.country) + '</span><span>' + B.esc(c.size) + ' people</span>' + B.exBadge(c) + '</p></div><button class="btn ' + (f ? 'btn--quiet' : '') + '" type="button" id="follow" aria-pressed="' + f + '">' + (f ? 'Following' : 'Follow') + '</button></div>' +
      '<div class="layout layout--right" style="margin-top:var(--space-2xl)"><div class="stack-lg"><p class="lead">' + B.esc(c.about) + '</p><h2 id="roles" style="font-size:clamp(1.5rem,1.2rem + 1vw,2rem)">Open roles</h2>' +
      (roles.length ? '<ul class="stack-sm">' + roles.map(j => '<li class="card"><h3 class="card__title"><a href="/bim-jobs/' + j.id + '">' + B.esc(j.title) + '</a></h3><p class="card__meta"><span>' + B.esc(j.city) + '</span><span>' + j.mode + '</span><span>' + j.level + '</span></p>' + C.matchHTML(j) + '</li>').join('') + '</ul>' : '<div class="empty"><h3>No open roles</h3><p>Follow to hear when they post one.</p></div>') +
      '</div><aside class="aside"><div class="card card--tint"><h2 class="card__title">Verification</h2><p class="small muted">On the live platform, companies register through the employer area and are checked before their pages and listings appear.</p></div></aside></div>';
  }
  document.addEventListener('click', e => { if (!e.target.closest('#follow')) return; if (!B.requireUser('Join to follow companies.')) return; B.upd('following', [], l => l.includes(id) ? l.filter(x => x !== id) : l.concat(id)); });
  render(); B.on(k => { if (/following|examples|user|profile/.test(k)) render(); });
})();
}
