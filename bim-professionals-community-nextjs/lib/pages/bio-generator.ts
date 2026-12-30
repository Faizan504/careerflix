// @ts-nocheck
/* Behaviour of the /bio-generator page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, e = B.esc, f = B.$('#bg');
  const list = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  function build() {
    const p = B.me(), pr = B.get('profile', {}), third = f.voice.value === 'third', focus = f.focus.value;
    const first = (p.name || '').split(' ')[0] || 'They';
    const disc = ((B.DISC[p.disc] || {}).name || 'BIM').toLowerCase(), role = pr.role || pr.headline || (B.DISC[p.disc] || {}).name + ' BIM professional';
    const sw = (pr.swl || []).filter(x => /Advanced|Expert/.test(x.lvl)).map(x => x.n);
    const tools = (sw.length ? sw : (p.software || [])).slice(0, 3), know = (pr.knowledge || []).slice(0, 3), proj = (pr.projects || []).find(x => x.name && x.evidence) || (pr.projects || []).find(x => x.name);
    const yrs = pr.expSet ? pr.exp : null, types = [...new Set((pr.projects || []).map(x => x.type).filter(Boolean))].slice(0, 2).map(t => t.toLowerCase());
    const I = third ? first : 'I', my = third ? (first + "'s") : 'my', am = third ? 'is' : 'am', work = third ? 'works' : 'work', lead = third ? 'leads' : 'lead';
    const heads = [role + (tools.length ? ' | ' + tools.join(', ') : ''), role + (types.length ? ' for ' + list(types) + ' projects' : '') + (yrs ? ', ' + yrs + ' years' : ''), (B.DISC[p.disc] || {}).name + ' BIM' + (know.length ? ' | ' + know.join(', ') : '') + (p.city ? ' | ' + p.city : '')];
    const art = /^[aeiou]/i.test(role) || /^(MEP|FM|IFC)\b/.test(role) ? 'an' : 'a';
    const s1 = I + ' ' + am + ' ' + art + ' ' + role + (yrs != null ? ' with ' + B.plural(yrs, 'year') + ' in BIM' : '') + (p.city ? ', based in ' + p.city : '') + '.';
    const s2 = tools.length ? I + ' ' + work + ' in ' + list(tools) + (know.length ? ' and to ' + list(know) : '') + '.' : '';
    const s3 = proj ? (third ? 'Recently ' + first + ' was' : 'Recently I was') + ' ' + (proj.role ? 'the ' + proj.role : 'on the BIM team') + ' on ' + proj.name + '.' : '';
    const s4 = (pr.targetRoles || []).length ? (third ? first + ' is' : 'I am') + ' interested in ' + list(pr.targetRoles.slice(0, 2)) + ' roles' + ((pr.targetCountries || []).length ? ' in ' + list(pr.targetCountries.slice(0, 2)) : '') + '.' : '';
    const order = focus === 'impact' ? [s3, s1, s2] : focus === 'next' ? [s1, s4, s2] : [s1, s2, s3];
    const short = s1, medium = order.filter(Boolean).join(' '), long = order.concat(focus === 'next' ? [s3] : [s4]).filter(Boolean).join(' ') + (third ? '' : ' Happy to talk about ' + disc + ' coordination, standards and tools.');
    return { heads, bios: [['Short', short], ['Medium', medium], ['Long', long]], gaps: !tools.length || yrs == null || !proj };
  }
  function show() {
    if (!B.user()) { B.$('#out').innerHTML = '<div class="empty"><h2 class="h-sm">Your bio comes from your profile</h2><p>Join free and fill in your profile, then come back here.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; return; }
    const r = build();
    B.$('#out').innerHTML = (r.gaps ? '<p class="note">Your profile is missing software levels, years or a project, so the drafts are thin. <a class="link" href="/profile-checker">See what to add</a>.</p>' : '') +
      '<section class="card"><h2 class="h-sm">Headlines</h2><ul class="stack-sm">' + r.heads.map((h, i) => '<li class="actrow"><span>' + e(h) + '</span><button class="btn btn--quiet btn--xs" type="button" data-head="' + i + '">Use as headline</button></li>').join('') + '</ul></section>' +
      r.bios.map((b, i) => '<section class="card"><div class="row row--between"><h2 class="h-sm">' + b[0] + '</h2><span class="small muted">' + (b[1].match(/\S+/g) || []).length + ' words</span></div><label class="visually-hidden" for="bio-' + i + '">' + b[0] + ' bio</label><textarea class="input" id="bio-' + i + '">' + e(b[1]) + '</textarea><div class="row"><button class="btn btn--sm" type="button" data-use="' + i + '">Use as my profile summary</button><button class="btn btn--ghost btn--sm" type="button" data-copy="' + i + '">Copy</button></div></section>').join('');
    show.heads = r.heads;
  }
  f.addEventListener('submit', ev => { ev.preventDefault(); show(); });
  f.addEventListener('change', show);
  document.addEventListener('click', ev => {
    const u = ev.target.closest('[data-use]'); if (u) { const t = B.$('#bio-' + u.dataset.use).value.trim(); B.upd('profile', {}, p => { p.bio = t; return p; }); B.toast('Saved as your profile summary.'); }
    const h = ev.target.closest('[data-head]'); if (h) { B.upd('profile', {}, p => { p.headline = show.heads[Number(h.dataset.head)]; return p; }); B.toast('Headline saved to your profile.'); }
    const c = ev.target.closest('[data-copy]'); if (c) { const t = B.$('#bio-' + c.dataset.copy).value; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => B.toast('Copied.'), () => B.toast('Select the text and copy it.')); }
  });
  show(); B.on(k => { if (k === 'user') show(); });
})();
}
