// @ts-nocheck
/* Behaviour of the /bim-professionals page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, e = B.esc;
  const u = B.qs('u') || 'me';
  const mine = u === 'me';
  function activity(pid) {
    const qs = B.list('questions').filter(q => q.by === pid), as = B.list('answers').filter(a => a.by === pid), ps = B.list('posts').filter(p => p.by === pid);
    return qs.map(q => ({ t: B.tsOf(q), h: 'Asked <a class="link" href="/bim-qa/' + q.id + '">' + e(q.title) + '</a>' })).concat(
      as.map(a => { const q = B.list('questions').find(x => x.id === a.q) || {}; return { t: B.tsOf(a), h: (a.accepted ? 'Accepted answer on ' : 'Answered ') + '<a class="link" href="/bim-qa/' + a.q + '#' + a.id + '">' + e(q.title || 'a question') + '</a>' }; }),
      ps.map(p => ({ t: B.tsOf(p), h: e(p.kind) + ' in the feed: <a class="link" href="/feed#post-' + p.id + '">' + e(p.body.slice(0, 80)) + (p.body.length > 80 ? '...' : '') + '</a>' }))).sort((a, b) => b.t - a.t);
  }
  const sect = (title, body, idn) => '<section' + (idn ? ' id="' + idn + '"' : '') + '><h2 class="h-sm">' + title + '</h2><div style="margin-top:var(--space-md)">' + body + '</div></section>';
  function render() {
    if (mine && !B.user()) { B.$('#mv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Your public profile</h1><p>Join free to build a profile and choose what others see.</p><a class="btn" href="/join">Join free</a></div>'; return; }
    const p = mine ? Object.assign({}, B.me(), B.get('profile', {}), { id: 'me', me: true }) : B.person(u);
    if (!mine && p.site && !p.isPublic) { B.$('#mv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)">' + B.av(p, 'lg') + '<h1 style="font-size:var(--text-section)">' + e(p.name) + '</h1><p>This member keeps their profile private. You can still send them a message.</p><div class="row" style="justify-content:center"><a class="btn btn--sm" href="/messages?to=' + encodeURIComponent(p.id) + '">Message</a><a class="btn btn--quiet btn--sm" href="/bim-professionals">Back to the directory</a></div></div>'; return; }
    if (!mine && !p.real && !p.ex && !p.site) { B.$('#mv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Profile not found</h1><p>The member may have made their profile private.</p><a class="btn btn--sm" href="/bim-professionals">Back to the directory</a></div>'; return; }
    if (!mine && p.ex && !B.examples()) { B.$('#mv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Profile not shown</h1><p>This is an example profile and examples are hidden.</p><a class="btn btn--sm" href="/bim-professionals">Live directory</a></div>'; return; }
    const pv = mine ? Object.assign({ professional: true, software: true, knowledge: true, projects: true, skills: true, portfolio: true, community: true }, p.privacy) : { professional: true, software: true, knowledge: true, projects: true, skills: true, portfolio: true, community: true, career: true };
    document.title = B.label(p) + ' | BIM Professionals';
    B.$('#crumb').textContent = mine ? 'Your public profile' : B.label(p);
    const followed = B.follows().includes(p.id);
    B.$('#banner').innerHTML = mine ? '<p class="note' + (p.public ? ' note--plain' : '') + '" style="margin-bottom:var(--space-lg)">' + (p.public ? 'This is your public profile as other people see it. Private sections are left out. Live link: bimprofessionals.community/professionals/' + e(p.slug || B.slug(p.name)) + '/' : 'Your profile is private, so only you can see this preview. Make it public in the profile editor when you are ready.') + ' <a class="link" href="/profile">Edit profile</a></p>' : '';
    const loc = [p.city, p.country].filter(Boolean).join(', ');
    B.$('#ph').innerHTML = '<div class="profile-head">' + B.av(p, 'lg') + '<div class="stack-sm"><h1 style="max-width:none">' + e(B.label(p)) + '</h1><p class="lead" style="max-width:none">' + e(p.headline || p.role || (B.DISC[p.disc] || {}).name || '') + (loc && !p.ex ? ', ' + e(loc) : '') + '</p><div class="row">' + (p.real ? '<span class="badge badge--accent">Live profile on bimprofessionals.community</span>' : '') + (p.site ? '<span class="badge badge--accent">Member since ' + e(new Date(p.joined || Date.now()).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })) + '</span>' + (p.verified ? '<span class="badge badge--ok">' + B.icon('check') + 'Verified</span>' : '') : '') + (B.isPartner(p.id) ? '<a class="badge badge--partner" href="/delivery-network">Delivery partner</a>' : '') + B.exBadge(p) + (p.open ? '<span class="badge badge--ok">Open to work</span>' : '') + '</div></div>' +
      (mine ? '<a class="btn btn--quiet" href="/profile">Edit profile</a>' : '<div class="row"><button class="btn btn--quiet" type="button" id="follow" aria-pressed="' + followed + '">' + (followed ? 'Following' : 'Follow') + '</button><a class="btn" href="/messages?to=' + encodeURIComponent(p.id) + '">' + B.icon('mail') + 'Message</a></div>') + '</div>';
    let main = '';
    if (p.bio) main += sect('About', '<p class="lead">' + e(p.bio) + '</p>');
    const swl = p.swl && p.swl.length ? p.swl : (p.software || []).map(n => ({ n }));
    if (pv.software && swl.length) main += sect('Software', '<ul class="swlist">' + swl.map(s => '<li><b>' + e(s.n) + '</b>' + (s.lvl ? '<span class="lvl lvl--' + s.lvl.toLowerCase() + '">' + e(s.lvl) + '</span>' : '') + '</li>').join('') + '</ul>');
    if (pv.knowledge && (p.knowledge || []).length) main += sect('BIM knowledge', '<div class="tags">' + p.knowledge.map(k => '<span class="tag">' + e(k) + '</span>').join('') + '</div>');
    const projs = (p.projects || []).filter(x => x.evidence && x.name);
    if (pv.projects && projs.length) main += sect('Project experience', '<ul class="stack-md">' + projs.map(x => '<li class="card"><div class="row row--between"><h3 class="card__title">' + e(x.name) + '</h3><span class="small muted">' + e([x.type, x.year].filter(Boolean).join(', ')) + '</span></div><p class="small"><b>' + e(x.role) + '</b>' + (x.software ? ' &nbsp;' + e(x.software) : '') + '</p><p class="small muted">' + e(x.resp) + '</p></li>').join('') + '</ul>');
    const items = mine ? B.get('portfolio', []).filter(x => x.consent && x.vis === 'public') : (p.portfolioItems || []);
    if (pv.portfolio && (items.length || p.portfolio)) main += sect('Portfolio', (items.length ? '<div class="pgrid">' + items.map(x => '<figure class="pcard">' + (x.img ? '<button type="button" class="pcard__img" data-lb="' + x.id + '"><img src="' + e(B.safeUrl(x.img)) + '" alt="' + e(x.alt || x.title) + '"></button>' : '') + '<figcaption><b>' + e(x.title) + '</b><span class="small muted">' + e([x.type, x.stage, x.year].filter(Boolean).join(', ')) + '</span><span class="small">' + e(x.desc) + '</span></figcaption></figure>').join('') + '</div>' : '') + (p.portfolio ? '<p class="small" style="margin-top:var(--space-md)"><a class="link" href="' + e(p.portfolio) + '" rel="noopener nofollow">External portfolio ' + B.icon('ext') + '</a></p>' : ''), 'portfolio');
    if (pv.skills && ((p.skills || []).length || (p.certs || []).length || (p.edu || []).length)) main += sect('Skills and credentials', '<div class="tags">' + (p.skills || []).map(s => '<span class="tag">' + e(s) + '</span>').join('') + '</div>' + ((p.certs || []).length ? '<h3 class="small" style="margin-top:var(--space-md)">Certifications</h3><ul class="small stack-sm">' + p.certs.map(c => '<li>' + e(c) + '</li>').join('') + '</ul>' : '') + ((p.edu || []).length ? '<h3 class="small" style="margin-top:var(--space-md)">Education</h3><ul class="small stack-sm">' + p.edu.map(c => '<li>' + e(c) + '</li>').join('') + '</ul>' : ''));
    if (pv.community) {
      const acts = activity(p.id).slice(0, 8);
      main += sect('Community activity', acts.length ? '<ul class="stack-sm">' + acts.map(a => '<li class="actrow small"><span>' + a.h + '</span><span class="muted">' + B.timeAgo(a.t) + '</span></li>').join('') + '</ul>' : '<p class="muted small">No public activity yet.</p>');
      if (mine) { const ach = B.achievements().filter(a => a.ok); if (ach.length) main += sect('Achievements', '<ul class="achs">' + ach.map(a => '<li class="ach is-on">' + B.icon('trophy') + '<b>' + e(a.name) + '</b><span class="small muted">' + e(a.how) + '</span></li>').join('') + '</ul>'); }
    }
    const theirAt = !mine && p.site ? B.pub('attempts')[p.id] : null;
    if ((mine && B.get('privacy:scores', false)) || theirAt) {
      const best = {}; Object.entries(mine ? B.get('attempts', {}) : theirAt).forEach(([id, l]) => l.forEach(a => { if (a.pct != null && (best[id] == null || a.pct > best[id])) best[id] = a.pct; }));
      const rows = Object.entries(best).map(([id, pct]) => [(D.assessments.find(a => a.id === id) || {}).title || id, pct]);
      if (rows.length) main += sect('Assessment results', '<ul class="stack-sm">' + rows.map(([t, pct]) => '<li class="actrow small"><span>' + e(t) + '</span><b>' + pct + '%</b></li>').join('') + '</ul><p class="small muted">Best score per assessment. Shown because this member chose to.</p>');
    }
    B.$('#pmain').innerHTML = main || '<p class="muted">Nothing public yet.</p>';
    const groups = B.allGroups().filter(g => (B.examples() && (g.members || []).includes(p.id)) || (mine && B.get('groups', []).includes(g.id)) || (!mine && B.whoHas('groups', g.id).includes(p.id)));
    let side = '<div class="card card--tint"><dl class="kv">' + (pv.professional ? '<dt>Discipline</dt><dd>' + e((B.DISC[p.disc] || {}).name || '') + '</dd>' + (p.role ? '<dt>Role</dt><dd>' + e(p.role) + '</dd>' : '') + '<dt>Experience</dt><dd>' + (p.exp != null ? B.plural(p.exp, 'year') : 'Not shared') + '</dd>' + (p.workModel ? '<dt>Work model</dt><dd>' + e(p.workModel) + '</dd>' : '') + (p.stage ? '<dt>Career stage</dt><dd>' + e(p.stage) + '</dd>' : '') : '') +
      ((mine ? pv.career : false) && (p.targetRoles || []).length ? '<dt>Looking for</dt><dd>' + e(p.targetRoles.join(', ')) + '</dd>' : '') +
      '<dt>Contact</dt><dd>' + (mine && pv.contact && (p.cemail || p.phone) ? 'Visible to signed-in members' : 'Through community messages') + '</dd></dl></div>';
    if (groups.length) side += '<div class="card"><h2 class="card__title">Groups</h2><ul class="stack-sm">' + groups.map(g => '<li><a class="link small" href="/bim-community-groups/' + g.id + '">' + e(g.name) + '</a></li>').join('') + '</ul></div>';
    if (!mine) side += '<button class="btn btn--ghost btn--sm" type="button" id="rep">' + B.icon('flag') + 'Report this profile</button>';
    B.$('#pside').innerHTML = side;
  }
  document.addEventListener('click', ev => {
    if (ev.target.closest('#follow')) { if (!B.requireUser('Join to follow professionals and see their posts first.')) return; const on = B.toggleFollow(u); B.toast(on ? 'Following. Their posts appear under Following in the feed.' : 'Unfollowed.'); render(); }
    if (ev.target.closest('#rep')) { const p = B.person(u); B.report({ id: 'profile:' + u, kind: 'Profile', title: B.label(p), href: '/bim-professionals/' + u, by: u }); }
    const lb = ev.target.closest('[data-lb]'); if (lb) { const x = B.get('portfolio', []).find(i => i.id === lb.dataset.lb); B.$('#lb-img').src = x.img; B.$('#lb-img').alt = x.alt || x.title; B.$('#lb-title').textContent = x.title; B.$('#lb-desc').textContent = x.desc || ''; B.$('#lightbox').showModal(); }
  });
  render();
  B.on(k => { if (/examples|questions|answers|posts|groups|profile|portfolio|followPeople|user/.test(k)) render(); });
})();
}
