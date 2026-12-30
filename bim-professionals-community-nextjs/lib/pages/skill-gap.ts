// @ts-nocheck
/* Behaviour of the /skill-gap page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, e = B.esc;
  const p0 = B.get('profile', {});
  const first = D.roles.find(r => (p0.targetRoles || []).includes(r.title));
  B.$('#sg-role').innerHTML = D.roles.map(r => '<option value="' + r.id + '">' + e(r.title) + '</option>').join('');
  B.$('#sg-role').value = B.qs('role') || (first ? first.id : 'coordinator');
  const low = s => String(s).toLowerCase();
  function has(list, s) { return list.some(x => low(x) === low(s) || (low(x).length > 3 && (low(x).includes(low(s)) || low(s).includes(low(x))))); }
  function learnFor(s) {
    const t = low(s), out = [];
    B.list('paths').forEach(p => { if ((p.title + ' ' + p.lessons.join(' ')).toLowerCase().includes(t)) out.push(['Course', p.title, '/bim-learning/courses/' + p.id]); });
    D.tutorials.forEach(x => { if ((x.title + ' ' + x.software).toLowerCase().includes(t)) out.push(['Tutorial', x.title, '/bim-learning/tutorials/' + x.id]); });
    B.list('assessments').forEach(a => { if ((a.title).toLowerCase().includes(t)) out.push(['Assessment', a.title, '/bim-assessments/' + a.id]); });
    D.terms.forEach(x => { if (low(x.abbr) === t || low(x.name) === t) out.push(['Definition', x.abbr + ': ' + x.name, '/tools/dictionary#' + encodeURIComponent(x.id)]); });
    return out.slice(0, 3);
  }
  const demand = s => B.list('jobs').filter(j => j.skills.some(k => low(k) === low(s))).length;
  function block(title, want, mine) {
    const hit = want.filter(s => has(mine, s)), miss = want.filter(s => !has(mine, s));
    return { hit, miss, html: '<section class="card"><div class="row row--between"><h2 class="h-sm">' + title + '</h2><span class="small muted">' + hit.length + ' of ' + want.length + '</span></div><div class="bar"><span style="--v:' + Math.round(hit.length / want.length * 100) + '"></span></div><ul class="gaps">' +
      want.map(s => { const ok = has(mine, s); const L = ok ? [] : learnFor(s); const n = demand(s); return '<li class="' + (ok ? 'is-ok' : '') + '"><div class="row row--between"><b>' + (ok ? B.icon('check') : '') + e(s) + '</b>' + (n ? '<span class="small muted">In ' + B.plural(n, 'listing') + ' here</span>' : '') + '</div>' + (!ok ? (L.length ? '<ul class="small stack-sm">' + L.map(x => '<li><span class="tag">' + x[0] + '</span> <a class="link" href="' + x[2] + '">' + e(x[1]) + '</a></li>').join('') + '</ul>' : '<p class="small muted">Ask in <a class="link" href="/bim-qa">Q&amp;A</a> or find a group that works with it.</p>') + '<button class="linkbtn small" type="button" data-addskill="' + e(s) + '">I already have this</button>' : '') + '</li>'; }).join('') + '</ul></section>' };
  }
  function render() {
    const r = D.roles.find(x => x.id === B.$('#sg-role').value);
    if (!B.user()) { B.$('#sg').innerHTML = '<div class="empty"><h2 class="h-sm">Join to compare your profile</h2><p>Here is what a ' + e(r.title) + ' is usually expected to know: ' + e(r.software.concat(r.skills, r.know).join(', ')) + '.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; return; }
    const p = B.me(), prof = B.get('profile', {});
    const sw = block('Software', r.software, p.software || []), sk = block('Skills', r.skills, (p.skills || []).concat(p.software || [])), kn = block('Standards and practice', r.know, (prof.knowledge || []).concat(p.skills || []));
    const tot = r.software.length + r.skills.length + r.know.length, got = sw.hit.length + sk.hit.length + kn.hit.length;
    B.$('#sg').innerHTML = '<div class="card meter" style="margin-bottom:var(--space-xl)"><div class="row row--between"><h2 class="h-sm">You have ' + got + ' of the ' + tot + ' things a ' + e(r.title) + ' is usually asked for</h2><a class="link small" href="/career-roadmap#' + r.id + '">Where this role leads</a></div><div class="bar bar--accent"><span style="--v:' + Math.round(got / tot * 100) + '"></span></div><p class="small muted">' + e(r.does) + '</p></div>' +
      '<div class="grid grid-3">' + sw.html + sk.html + kn.html + '</div>' +
      '<div class="row" style="margin-top:var(--space-xl)"><button class="btn" type="button" id="save-plan">Save this as my plan</button><a class="btn btn--quiet" href="/profile#sec-software">Update my profile</a></div>';
  }
  document.addEventListener('click', ev => {
    if (ev.target.closest('#save-plan')) { const r = D.roles.find(x => x.id === B.$('#sg-role').value); B.set('plan', { role: r.id, ts: B.now() }); B.upd('profile', {}, p => { p.targetRoles = [...new Set((p.targetRoles || []).concat(r.title))]; return p; }); B.toast('Saved. ' + r.title + ' is now a target role on your profile and dashboard.'); }
    const a = ev.target.closest('[data-addskill]'); if (a && B.user()) { const s = a.dataset.addskill; const isKnow = D.knowledge.includes(s); B.upd('profile', {}, p => { if (isKnow) p.knowledge = [...new Set((p.knowledge || []).concat(s))]; else p.skills = [...new Set((p.skills || []).concat(s))]; return p; }); B.toast(s + ' added to your profile.'); }
  });
  B.$('#sg-role').addEventListener('change', () => { history.replaceState(null, '', '?role=' + B.$('#sg-role').value); render(); });
  render(); B.on(k => { if (/profile|user|examples/.test(k)) render(); });
})();
}
