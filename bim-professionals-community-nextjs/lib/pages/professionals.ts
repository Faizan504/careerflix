// @ts-nocheck
/* Behaviour of the /bim-professionals page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D;
  let disc = '';
  function people() {
    const list = B.allPeople().slice();
    const p = B.get('profile', {}); if (B.user() && p.public) list.unshift(B.me());
    return list;
  }
  function render() {
    const all = people();
    B.$('#p-disc').innerHTML = '<button class="chip" type="button" data-d="" aria-pressed="' + (disc === '') + '">Any discipline</button>' + D.LIVE.disciplines.map(d => '<button class="chip" type="button" data-d="' + d.id + '" aria-pressed="' + (disc === d.id) + '">' + d.name + ' <span class="count">' + all.filter(p => p.disc === d.id).length + '</span></button>').join('');
    const q = B.$('#p-q').value.toLowerCase(), open = B.$('#p-open').checked, ctry = B.$('#p-country').value, fol = B.$('#p-fol').checked, F = B.follows();
    const cs = [...new Set(all.map(p => p.country).filter(Boolean))].sort(); B.$('#p-country').innerHTML = '<option value="">Any country</option>' + cs.map(c => '<option' + (c === ctry ? ' selected' : '') + '>' + B.esc(c) + '</option>').join('');
    const list = all.filter(p => (!disc || p.disc === disc) && (!open || p.open) && (!ctry || p.country === ctry) && (!fol || F.includes(p.id)) && (B.label(p) + ' ' + (p.skills || []).join(' ') + ' ' + (p.software || []).join(' ') + ' ' + (p.country || '')).toLowerCase().includes(q));
    B.$('#p-meta').textContent = B.plural(list.length, 'professional') + (B.examples() ? '' : ', live directory');
    B.$('#p-list').innerHTML = list.length ? list.map(p => '<a class="card card--link" href="/bim-professionals/' + p.id + '"><div class="post__by">' + B.av(p, 'lg') + '<div><b>' + B.esc(B.label(p)) + '</b><span class="post__where">' + B.esc((B.DISC[p.disc] || {}).name || '') + '</span><span class="post__where">' + (p.exp != null ? p.exp + 'y experience' : '') + '</span></div></div>' +
      '<div class="tags">' + (p.software || []).concat(p.skills || []).slice(0, 5).map(s => '<span class="tag">' + B.esc(s) + '</span>').join('') + '</div><div class="row">' + (p.real ? '<span class="badge badge--accent">Live profile</span>' : '') + (p.site ? '<span class="badge badge--accent">Member' + (p.verified ? ', verified' : '') + '</span>' : '') + (B.isPartner(p.id) ? '<span class="badge badge--partner">Delivery partner</span>' : '') + B.exBadge(p) + (p.me ? '<span class="badge badge--accent">You</span>' : '') + (p.open ? '<span class="badge badge--ok">Open to work</span>' : '') + (F.includes(p.id) ? '<span class="badge badge--plain">Following</span>' : '') + '</div></a>').join('') : '<div class="empty"><h3>No professionals match</h3><p>Clear the search or pick another discipline.</p></div>';
    const u = B.user(), pr = B.get('profile', {});
    B.$('#me-card').innerHTML = !u ? '<h2 class="card__title">Be found by employers and peers</h2><p class="small muted">Create a free profile and choose what is public.</p><a class="btn btn--sm" href="/join">Create my profile</a>' : pr.public ? '<h2 class="card__title">Your profile is public</h2><p class="small muted">It appears in this directory.</p><a class="btn btn--sm btn--quiet" href="/profile#sec-visibility">Edit what is shown</a>' : '<h2 class="card__title">Your profile is private</h2><p class="small muted">Make it public to appear in this directory. Contact details stay hidden either way.</p><a class="btn btn--sm" href="/profile#sec-visibility">Choose what to show</a>';
  }
  B.$('#p-disc').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { disc = b.dataset.d; render(); } });
  B.$('#p-q').addEventListener('input', render); ['#p-open', '#p-country', '#p-fol'].forEach(x => B.$(x).addEventListener('change', render));
  render(); B.on(k => { if (/examples|user|profile|followPeople/.test(k)) render(); });
})();
}
