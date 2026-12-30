// @ts-nocheck
/* Behaviour of the /workspace page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, C = B.careers;
  const STEPS = ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Closed'];
  let tab = (location.hash || '#company').slice(1);
  if (!['company', 'jobs', 'applicants', 'search'].includes(tab)) tab = 'company';
  if (!B.user()) { B.$('#wp').innerHTML = '<div class="empty"><h2 class="h-sm">Sign in to open the workspace</h2><p>Employers use the same free account. Your company is verified before its roles go live.</p><a class="btn btn--sm" href="/join">Join free</a> <a class="btn btn--quiet btn--sm" href="/employers">How it works for employers</a></div>'; B.$('#wtabs').hidden = true; return; }
  const co = () => B.live() ? B.get('my:companies', []).find(c => c.by === 'me') : B.get('my:companies', [])[0];
  const myJobs = () => B.get('my:jobs', []).filter(j => co() && j.co === co().id);
  const norm = s => s === 'Recorded in preview' ? 'Applied' : s || 'Applied';
  const esc = B.esc;
  function badge() {
    const c = co();
    B.$('#ws-badge').innerHTML = c ? '<span class="badge ' + (c.verified ? 'badge--ok' : 'badge--plain') + '">' + B.icon('shield') + (c.verified ? 'Verified employer' : 'Verification pending') + '</span>' : '';
  }
  function company() {
    const c = co() || {};
    return '<div class="layout layout--right"><form class="formcard" id="cf" novalidate><h2 class="h-sm">' + (c.id ? 'Your company profile' : 'Create your company profile') + '</h2>' +
      '<div class="form-grid">' +
      '<div class="field"><label for="cf-n">Company name</label><input class="input" id="cf-n" name="name" required value="' + esc(c.name || '') + '"></div>' +
      '<div class="field"><label for="cf-w">Website</label><input class="input" id="cf-w" name="web" type="url" required placeholder="https://" value="' + esc(c.web || '') + '"></div>' +
      '<div class="field"><label for="cf-t">Type of company</label><input class="input" id="cf-t" name="type" required placeholder="MEP consultancy" value="' + esc(c.type || '') + '"></div>' +
      '<div class="field"><label for="cf-s">Size</label><select class="input" id="cf-s" name="size">' + ['1 to 50', '50 to 200', '200 to 500', '500 to 1,000', 'More than 1,000'].map(x => '<option' + (c.size === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="cf-c">City</label><input class="input" id="cf-c" name="city" required value="' + esc(c.city || '') + '"></div>' +
      '<div class="field"><label for="cf-k">Country</label><input class="input" id="cf-k" name="country" required value="' + esc(c.country || '') + '"></div>' +
      '<div class="field"><label for="cf-d">Main discipline</label><select class="input" id="cf-d" name="disc">' + D.LIVE.disciplines.map(d => '<option value="' + d.id + '"' + (c.disc === d.id ? ' selected' : '') + '>' + d.name + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="cf-e">Work email for verification</label><input class="input" id="cf-e" name="email" type="email" required value="' + esc(c.email || '') + '"><span class="hint">On your company domain. Not shown publicly.</span></div>' +
      '<div class="field full"><label for="cf-a">About the company</label><textarea class="input" id="cf-a" name="about" required minlength="40">' + esc(c.about || '') + '</textarea></div></div>' +
      '<button class="btn" type="submit" style="justify-self:start">' + (c.id ? 'Save profile' : 'Create profile and request verification') + '</button><p class="status" role="status"></p></form>' +
      '<aside class="aside"><div class="card stack-sm"><h3 class="card__title">Verification</h3>' + (c.id ? '<p class="small">Status: <b>' + (c.verified ? 'Verified' : 'Pending review') + '</b></p><p class="small muted">' + (c.verified ? 'Your roles show the verified badge.' : 'An admin checks the website and email domain. Until then your roles stay in review.') + '</p><a class="link small" href="/companies/' + c.id + '">See your public page</a>' : '<p class="small muted">Create the profile first. Admins verify the website and email domain before any role goes live.</p>') + '</div>' +
      '<div class="card card--tint stack-sm"><h3 class="card__title">What candidates share</h3><p class="small muted">Applicants choose which resume version and which public portfolio items to send, and whether to share their email and phone. Nothing else from their profile reaches you.</p></div></aside></div>';
  }
  function jobs() {
    const c = co();
    if (!c) return '<div class="empty"><h3>Create your company profile first</h3><p>Roles are posted under a company.</p><button class="btn btn--sm" type="button" data-go="company">Company profile</button></div>';
    const l = myJobs();
    return '<div class="layout layout--right"><form class="formcard" id="jf" novalidate><h2 class="h-sm">Post a role</h2><div class="form-grid">' +
      '<div class="field"><label for="jf-t">Job title</label><input class="input" id="jf-t" name="title" required placeholder="BIM Coordinator"></div>' +
      '<div class="field"><label for="jf-c">City</label><input class="input" id="jf-c" name="city" required value="' + esc(c.city) + '"></div>' +
      '<div class="field"><label for="jf-k">Country</label><input class="input" id="jf-k" name="country" required value="' + esc(c.country) + '"></div>' +
      '<div class="field"><label for="jf-d">Discipline</label><select class="input" id="jf-d" name="disc">' + D.LIVE.disciplines.map(d => '<option value="' + d.id + '"' + (c.disc === d.id ? ' selected' : '') + '>' + d.name + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="jf-m">Work model</label><select class="input" id="jf-m" name="mode"><option>On-site</option><option>Hybrid</option><option>Remote</option></select></div>' +
      '<div class="field"><label for="jf-l">Experience level</label><select class="input" id="jf-l" name="level"><option>Junior</option><option selected>Mid</option><option>Senior</option><option>Lead</option></select></div>' +
      '<div class="field"><label for="jf-y">Contract</label><select class="input" id="jf-y" name="type"><option>Full-time</option><option>Contract</option><option>Part-time</option></select></div>' +
      '<div class="field"><label for="jf-cur">Salary currency</label><input class="input" id="jf-cur" name="cur" placeholder="AED" maxlength="3"></div>' +
      '<div class="field"><label for="jf-min">Salary from</label><input class="input" id="jf-min" name="min" type="number" min="0" inputmode="numeric"></div>' +
      '<div class="field"><label for="jf-max">Salary to</label><input class="input" id="jf-max" name="max" type="number" min="0" inputmode="numeric"></div>' +
      '<div class="field"><label for="jf-per">Per</label><select class="input" id="jf-per" name="per"><option>month</option><option>year</option><option>hour</option></select></div>' +
      '<div class="field full"><label for="jf-s">Skills and software</label><input class="input" id="jf-s" name="skills" required placeholder="Revit, Navisworks, Clash detection"><span class="hint">Separate with commas. Candidates are matched on these, and the match is explained to them.</span></div>' +
      '<div class="field full"><label for="jf-a">About the role</label><textarea class="input" id="jf-a" name="about" required minlength="40"></textarea></div>' +
      '<div class="field full"><label for="jf-du">Main duties</label><textarea class="input" id="jf-du" name="duties" placeholder="One per line"></textarea></div></div>' +
      '<p class="small muted">Publishing a salary range is optional but recommended: roles with a range show it on every card, and members can filter for it.</p>' +
      '<button class="btn" type="submit" style="justify-self:start">Submit for review</button><p class="status" role="status"></p></form>' +
      '<aside class="aside"><div class="card"><h3 class="card__title">Your roles</h3><ul class="stack-md" style="margin-top:var(--space-sm)">' + (l.length ? l.map(j => '<li class="stack-sm small"><b>' + esc(j.title) + '</b><span class="muted">' + esc(j.city) + ', ' + esc(j.country) + '</span><span class="badge ' + (j.status === 'Live' ? 'badge--ok' : 'badge--plain') + '" style="justify-self:start">' + esc(j.status) + '</span>' + (j.status === 'Live' ? '<span class="row"><a class="link" href="/bim-jobs/' + j.id + '">View</a><button class="btn btn--ghost btn--xs" type="button" data-close-job="' + j.id + '">Close role</button></span>' : '') + '</li>').join('') : '<li class="small muted">Nothing posted yet.</li>') + '</ul></div></aside></div>';
  }
  function applicants() {
    const st = B.get('ws:status', {});
    const ex = B.examples() ? D.applicants.map(a => Object.assign({ ex: true, ts: B.now() - a.days * B.DAY }, a, { status: st[a.id] || a.status })) : [];
    const mineIds = myJobs().map(j => j.id);
    const own = B.live() ? B.get('ws:apps', []).filter(a => mineIds.includes(a.job)).map(a => Object.assign({}, a, { status: norm(a.status), real: true })) :
      B.get('applications', []).map(a => ({ id: 'me:' + a.job, job: a.job, by: 'me', status: norm(a.status), ts: a.ts, note: a.note, cvName: a.cvName, portfolio: a.portfolio, share: a.share, mine: true }));
    const all = own.concat(ex).sort((a, b) => b.ts - a.ts);
    return '<p class="muted" style="margin-bottom:var(--space-lg);max-width:var(--measure)">' + (own.length ? '' : 'Your roles have no applicants yet. ') + (B.live() ? 'Change a status and the candidate is notified and sees it on their applications page.' + (ex.length ? ' Example applicants are marked and stay on this page only.' : '') : 'This preview lists the example applicants and your own applications, so you can try both sides: change a status here and the candidate sees it on their applications page with a notification.') + '</p>' +
      (all.length ? '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Candidate</th><th scope="col">Role</th><th scope="col">Sent</th><th scope="col">Status</th></tr></thead><tbody>' + all.map(a => {
        const j = C.jobs().find(x => x.id === a.job) || B.list('jobs').find(x => x.id === a.job) || { title: a.job }, p = B.person(a.by);
        return '<tr><td><a class="row" style="text-decoration:none" href="/bim-professionals/' + a.by + '">' + B.av(p, 'sm') + '<span>' + esc(B.label(p)) + (a.mine ? ' <span class="small muted">(you)</span>' : '') + '</span></a>' + (a.ex ? B.exBadge(a) : '') + '</td><td>' + esc(j.title) + '<br><span class="small muted">' + esc(B.company(j.co).name) + '</span></td>' +
          '<td class="small">' + esc(a.note || '') + (a.cvName ? '<br><span class="muted">Resume: ' + esc(a.cvName) + '</span>' : '') + (a.portfolio && a.portfolio.length ? '<br><span class="muted">' + B.plural(a.portfolio.length, 'portfolio item') + '</span>' : '') + (a.mine || a.real ? '<br><span class="muted">Contact details ' + (a.share ? 'shared' + (a.contact ? ': ' + esc(a.contact) : '') : 'not shared') + '</span>' : '') + '</td>' +
          '<td><label class="visually-hidden" for="s-' + a.id + '">Status for ' + esc(B.label(p)) + '</label><select class="input input--sm" id="s-' + a.id + '" data-status="' + a.id + '" data-job="' + a.job + '" data-mine="' + (a.mine ? 1 : '') + '" data-real="' + (a.real ? 1 : '') + '">' + STEPS.map(s => '<option' + (s === a.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></td></tr>';
      }).join('') + '</tbody></table></div>' : '<div class="empty"><h3>No applicants yet</h3><p>Applicants appear here when members apply to your live roles.</p></div>');
  }
  function search() {
    const F = search.f || (search.f = { disc: '', sw: '', country: '' });
    const consent = B.get('privacy:employerSearch', false);
    const opted = B.pub('privacy:employerSearch');
    const pool = (B.examples() ? B.allPeople().filter(p => p.ex && p.open) : []).concat(B.members().filter(m => m.isPublic && opted[m.id] === true), consent && B.me() ? [B.me()] : []);
    const list = pool.filter(p => (!F.disc || p.disc === F.disc) && (!F.sw || (p.software || []).some(s => s.toLowerCase().includes(F.sw.toLowerCase()))) && (!F.country || (p.country || '').toLowerCase().includes(F.country.toLowerCase())));
    return '<div class="card card--tint" style="margin-bottom:var(--space-lg)"><p class="small"><b>Consent first.</b> Only members who switched on "Let verified employers find me" in their privacy settings appear here, and you see their public profile only: no email, phone, salary or resume until they apply or accept a contact request. ' + (consent ? 'You are opted in.' : 'You are not opted in, so you do not appear.') + ' <a class="link" href="/settings#privacy">Change</a></p></div>' +
      '<div class="toolbar"><label class="visually-hidden" for="cs-d">Discipline</label><select class="input input--sm" id="cs-d" style="width:auto"><option value="">Any discipline</option>' + D.LIVE.disciplines.map(d => '<option value="' + d.id + '"' + (F.disc === d.id ? ' selected' : '') + '>' + d.name + '</option>').join('') + '</select>' +
      '<label class="visually-hidden" for="cs-s">Software</label><input class="input input--sm" id="cs-s" placeholder="Software, for example Navisworks" value="' + esc(F.sw) + '" style="width:auto;flex:1 1 200px"><label class="visually-hidden" for="cs-c">Country</label><input class="input input--sm" id="cs-c" placeholder="Country" value="' + esc(F.country) + '" style="width:auto"></div>' +
      '<p class="results-meta" role="status">' + B.plural(list.length, 'member') + ' open to opportunities</p>' +
      (list.length ? '<ul class="grid grid-2">' + list.map(p => { const req = B.get('ws:requests', []).includes(p.id); return '<li class="card stack-sm"><div class="post__by">' + B.av(p) + '<div><a href="/bim-professionals/' + p.id + '"><b>' + esc(B.label(p)) + '</b></a><span class="post__where">' + esc([p.city, p.country].filter(Boolean).join(', ')) + (p.exp ? ', ' + p.exp + ' years' : '') + '</span></div></div>' + (p.ex ? B.exBadge(p) : '') + '<div class="tags">' + (p.software || []).slice(0, 5).map(s => '<span class="tag">' + esc(s) + '</span>').join('') + '</div><button class="btn btn--quiet btn--sm" type="button" data-req="' + p.id + '"' + (req ? ' disabled' : '') + ' style="justify-self:start">' + (req ? 'Contact request recorded' : 'Request contact') + '</button></li>'; }).join('') + '</ul>' : '<div class="empty"><p>No members match.</p></div>');
  }
  function render() {
    badge();
    B.$$('#wtabs .tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    B.$('#wp').innerHTML = ({ company, jobs, applicants, search })[tab]();
  }
  B.$('#wtabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; history.replaceState(null, '', '#' + tab); render(); } });
  const wp = B.$('#wp');
  wp.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { tab = g.dataset.go; render(); }
    const cj = e.target.closest('[data-close-job]'); if (cj && confirm('Close this role? It leaves the job board.')) B.upd('my:jobs', [], l => l.map(j => j.id === cj.dataset.closeJob ? Object.assign({}, j, { status: 'Closed', closed: true }) : j));
    const rq = e.target.closest('[data-req]'); if (rq) { B.upd('ws:requests', [], l => l.concat(rq.dataset.req)); B.toast(B.live() && rq.dataset.req.indexOf('ex-') !== 0 ? 'Request sent. The member is notified and decides whether to reply.' : 'Recorded. On the live platform the member gets your request and decides whether to share contact details. Nothing was sent.'); }
  });
  wp.addEventListener('change', e => {
    const s = e.target.closest('[data-status]'); if (!s) return;
    const v = s.value;
    if (s.dataset.real) {
      B.upd('ws:apps', [], l => l.map(a => a.id === s.dataset.status ? Object.assign({}, a, { status: v, u: B.now(), history: (a.history || [{ s: 'Applied', ts: a.ts }]).concat({ s: v, ts: B.now() }) }) : a));
      B.toast('Status changed to ' + v + '. The candidate is notified.');
    } else if (s.dataset.mine) {
      const j = C.jobs().find(x => x.id === s.dataset.job) || {};
      B.upd('applications', [], l => l.map(a => a.job === s.dataset.job ? Object.assign({}, a, { status: v, history: (a.history || [{ s: 'Applied', ts: a.ts }]).concat({ s: v, ts: B.now() }) }) : a));
      B.notify('jobs', 'Your application for ' + (j.title || 'a role') + ' moved to ' + v + '.', '/my-jobs');
      B.toast('Status changed. The candidate (you, in this preview) was notified.');
    } else { B.upd('ws:status', {}, m => { m[s.dataset.status] = v; return m; }); B.toast('Status changed to ' + v + '.'); }
  });
  wp.addEventListener('input', e => { const t = e.target; if (/^cs-/.test(t.id)) { search.f = { disc: B.$('#cs-d').value, sw: B.$('#cs-s').value, country: B.$('#cs-c').value }; const pos = t.selectionStart, id = t.id; render(); const n = B.$('#' + id); n.focus(); if (n.setSelectionRange && pos != null) n.setSelectionRange(pos, pos); } });
  wp.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, st = B.$('.status', f);
    if (!B.validate(f)) { st.textContent = 'Fill the required fields. Descriptions need at least 40 characters.'; st.className = 'status is-error'; return; }
    const d = Object.fromEntries(new FormData(f));
    if (f.id === 'cf') {
      const old = co();
      const c = Object.assign({}, old || {}, d, { id: old ? old.id : (B.live() ? B.uid('co') : 'my-' + B.slug(d.name)), mono: d.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase(), verified: old ? !!old.verified : false, status: old && old.verified ? 'Verified' : 'Pending verification', ts: old ? old.ts : B.now() });
      if (B.live()) B.upd('my:companies', [], l => l.filter(x => x.id !== c.id).concat(c)); else B.set('my:companies', [c]);
      if (!old) B.notify('jobs', 'Company profile created for ' + c.name + '. Verification is pending.', '/workspace#company');
      B.toast(old ? 'Profile saved.' : B.live() ? 'Profile created. An administrator reviews it and you are notified when it is verified.' : 'Profile created. Verification pending. Nothing was sent: this preview stores it on this device.');
    }
    if (f.id === 'jf') {
      const min = Number(d.min), max = Number(d.max);
      if ((d.min || d.max || d.cur) && !(d.cur && min > 0 && max >= min)) { st.textContent = 'For a salary range, give a currency and a from value no higher than the to value, or leave all three empty.'; st.className = 'status is-error'; return; }
      const j = { id: B.uid('jp'), co: co().id, title: d.title, city: d.city, country: d.country, disc: d.disc, mode: d.mode, level: d.level, type: d.type, skills: d.skills.split(',').map(x => x.trim()).filter(Boolean), about: d.about, duties: d.duties.split('\n').map(x => x.trim()).filter(Boolean), salary: d.cur ? { min, max, cur: d.cur.toUpperCase(), per: d.per } : null, ts: B.now(), days: 0, status: 'Pending review', pending: true };
      B.upd('my:jobs', [], l => [j].concat(l));
      B.toast(B.live() ? 'Submitted for review. You are notified when an administrator approves it.' : 'Submitted for review. It goes live when an admin approves it. Nothing was sent.');
    }
  });
  render(); B.on(k => { if (/my:jobs|my:companies|applications|ws:|examples|privacy/.test(k) && !(document.activeElement && /^cs-|^jf-|^cf-/.test(document.activeElement.id))) render(); });
})();
}
