// @ts-nocheck
/* Behaviour of the /bim-jobs page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, C = B.careers;
  const el = id => B.$('#' + id);
  el('j-disc').innerHTML = '<option value="">Any discipline</option>' + D.LIVE.disciplines.map(d => '<option value="' + d.id + '">' + d.name + '</option>').join('');
  el('j-country').innerHTML = '<option value="">Anywhere</option>' + [...new Set(D.jobs.map(j => j.country))].sort().map(c => '<option>' + c + '</option>').join('');
  const f = () => ({ q: el('j-q').value.trim().toLowerCase(), disc: el('j-disc').value, role: el('j-role').value, level: el('j-level').value, mode: el('j-mode').value, country: el('j-country').value, saved: el('j-saved').checked, pay: el('j-pay').checked, ver: el('j-ver').checked });
  function render() {
    const F = f(), saved = B.get('savedJobs', []), applied = B.get('applications', []);
    let list = C.jobs().filter(j => C.fits(F, j) && (!F.saved || saved.includes(j.id)) && (!F.pay || j.salary) && (!F.ver || B.company(j.co).verified));
    if (el('j-sort').value === 'Best match' && B.user()) list.sort((a, b) => C.match(b).pct - C.match(a).pct); else list.sort((a, b) => a.days - b.days);
    el('j-meta').textContent = B.plural(list.length, 'role');
    el('j-list').innerHTML = list.length ? list.map(j => {
      const co = B.company(j.co), s = saved.includes(j.id), a = applied.find(x => x.job === j.id);
      return '<li class="card jobrow"><span class="av av--lg ' + (B.DISC[co.disc] || B.DISC.crd).tint + '" aria-hidden="true">' + co.mono + '</span><div class="stack-sm">' +
        '<div class="row">' + B.exBadge(j) + (co.verified ? '<span class="badge badge--ok">' + B.icon('shield') + 'Verified employer</span>' : '') + (a ? '<span class="badge badge--ok">' + B.icon('check') + (a.status === 'Recorded in preview' ? 'Applied' : B.esc(a.status)) + '</span>' : '') + '<span class="small muted">Posted ' + B.plural(j.days, 'day') + ' ago</span></div>' +
        '<h2 class="card__title"><a href="/bim-jobs/' + j.id + '">' + B.esc(j.title) + '</a></h2><p class="card__meta"><a class="link" href="/companies/' + co.id + '">' + B.esc(co.name) + '</a><span>' + B.esc(j.city) + ', ' + B.esc(j.country) + '</span><span>' + j.mode + '</span><span>' + j.type + '</span><span>' + j.level + '</span></p>' +
        '<p class="small"><b>' + (j.salary ? B.esc(B.salaryText(j.salary)) : 'Salary not published') + '</b></p><div class="tags">' + j.skills.map(t => '<span class="tag">' + B.esc(t) + '</span>').join('') + '</div></div>' +
        '<div class="stack-sm jobact">' + C.matchHTML(j) + '<button class="btn btn--quiet btn--sm" type="button" data-save="' + j.id + '" aria-pressed="' + s + '">' + B.icon('bookmark') + (s ? 'Saved' : 'Save') + '</button></div></li>';
    }).join('') : '<li class="empty"><h3>' + (B.examples() ? 'No roles match this search' : 'Listings are for signed-in members') + '</h3><p>' + (B.examples() ? 'Widen the filters or create an alert and we will show new matches on your dashboard.' : 'On the live platform jobs are listed once you sign in. Roles are screened for BIM relevance and link to the employer\'s own page.') + '</p></li>';
    const al = B.get('alerts', []);
    el('alerts').innerHTML = al.length ? '<h2>Your alerts</h2><ul class="stack-sm">' + al.map((a, i) => '<li class="row row--between small"><span>' + B.esc(a.label) + ' <span class="muted">(' + C.alertMatches(a).length + ')</span></span><button class="btn btn--ghost btn--xs" type="button" data-unalert="' + i + '">Remove</button></li>').join('') + '</ul>' : '';
  }
  B.$$('.aside input, .aside select, #j-sort').forEach(i => i.addEventListener(i.type === 'search' ? 'input' : 'change', render));
  el('j-list').addEventListener('click', e => {
    const b = e.target.closest('[data-save]'); if (!b) return;
    if (!B.requireUser('Join to save roles and get alerts.', () => b.click())) return;
    const id = b.dataset.save; B.upd('savedJobs', [], l => l.includes(id) ? l.filter(x => x !== id) : l.concat(id));
  });
  el('alert-btn').addEventListener('click', () => {
    if (!B.requireUser('Join to create job alerts.', () => el('alert-btn').click())) return;
    const F = f(); const parts = [F.q && '"' + F.q + '"', F.disc && B.DISC[F.disc].name, F.role && el('j-role').selectedOptions[0].text, F.level, F.mode, F.country].filter(Boolean);
    const label = parts.length ? parts.join(', ') : 'All BIM roles';
    B.upd('alerts', [], l => l.concat({ id: B.uid('al'), label, f: F, ts: B.now(), seen: B.now() })); B.notify('jobs', 'Job alert saved: ' + label + '. ' + B.plural(C.alertMatches({ f: F }).length, 'role') + ' match today.', '/my-jobs#alerts'); B.toast('Alert saved. Matches show in your notifications and on the applications page.');
  });
  el('alerts').addEventListener('click', e => { const b = e.target.closest('[data-unalert]'); if (b) B.upd('alerts', [], l => l.filter((x, i) => i !== Number(b.dataset.unalert))); });
  render();
  B.on(k => { if (/savedJobs|applications|alerts|examples|user|profile|jobs/.test(k)) render(); });
})();
}
