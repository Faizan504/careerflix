// @ts-nocheck
/* Behaviour of the /settings page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC;
  if (!B.user()) { B.$('#sv').innerHTML = '<div class="empty"><h2 class="h-sm">Sign in to change settings</h2><a class="btn btn--sm" href="/join">Join or sign in</a></div>'; return; }
  const KINDS = [['community', 'Community', 'Replies, comments, answers and mentions'], ['jobs', 'Jobs', 'Application status changes and job alert matches'], ['events', 'Events', 'Registrations and reminders'], ['learning', 'Learning', 'Assessment results and practical reviews'], ['account', 'Account and safety', 'Sign-in, verification and moderation notices']];
  const sw = (key, label, hint, on) => '<label class="switchrow switch"><span class="switchrow__t"><b>' + label + '</b>' + (hint ? '<span class="small muted">' + hint + '</span>' : '') + '</span><input type="checkbox" role="switch" data-key="' + key + '"' + (on ? ' checked' : '') + '><span class="switch__track" aria-hidden="true"></span></label>';
  function render() {
    const u = B.user(), np = B.get('notePrefs', {}), bl = B.blocked(), reqs = B.get('privacyRequests', []).filter(r => r.by === 'me');
    const prof = B.get('profile', {});
    B.$('#sets').innerHTML =
      '<section class="card stack-md" id="account"><h2 class="h-sm">Account</h2>' +
        '<form id="acc" class="form-grid" novalidate><div class="field"><label for="ac-n">Name</label><input class="input" id="ac-n" name="name" required value="' + B.esc(u.name || '') + '" autocomplete="name"></div><div class="field"><label for="ac-e">Email</label><input class="input" id="ac-e" name="email" type="email" required value="' + B.esc(u.email || '') + '" autocomplete="email"' + (B.live() ? ' readonly aria-describedby="ac-eh"><span class="hint" id="ac-eh">To change your sign-in email, contact an administrator.</span' : '') + '></div><div class="full row"><button class="btn btn--sm" type="submit">Save</button><span class="status" role="status"></span></div></form>' +
        '<div class="row row--between"><p class="small">Email ' + (u.verified ? '<span class="badge badge--ok">' + B.icon('check') + 'Verified</span>' : '<span class="badge badge--warn">Not verified</span>') + '</p>' + (u.verified || B.live() ? '' : '<button class="btn btn--quiet btn--sm" type="button" id="verify">Verify (preview)</button>') + '</div>' +
        '<p class="small muted">' + (B.live() ? 'An administrator verifies new accounts. Verified members get a badge on their profile.' : 'On the live platform a link is emailed to you. This preview marks the address verified so you can try the rest.') + '</p>' +
        '<details><summary class="link small">Change password</summary><form id="pw" class="form-grid" style="margin-top:var(--space-md)" novalidate><div class="field"><label for="pw-o">Current password</label><input class="input" id="pw-o" type="password" autocomplete="current-password" required></div><div class="field"><label for="pw-n">New password</label><input class="input" id="pw-n" type="password" autocomplete="new-password" minlength="10" required><span class="hint">At least 10 characters.</span></div><div class="full row"><button class="btn btn--sm" type="submit">Change password</button><span class="status" role="status"></span></div></form></details>' +
      '</section>' +
      '<section class="card stack-md" id="notifications"><h2 class="h-sm">Notifications</h2><p class="small muted">Choose what appears in your notifications and what is emailed. Email delivery needs the live platform; your choices are kept for it.</p>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Type</th><th scope="col">In the app</th><th scope="col">By email</th></tr></thead><tbody>' + KINDS.map(([k, l, h]) => { const p = np[k] || {}; return '<tr><th scope="row">' + l + '<br><span class="small muted" style="font-weight:400">' + h + '</span></th><td><input type="checkbox" aria-label="' + l + ' in the app" data-np="' + k + ':app"' + (p.app !== false ? ' checked' : '') + '></td><td><input type="checkbox" aria-label="' + l + ' by email" data-np="' + k + ':email"' + (p.email ? ' checked' : '') + '></td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="field" style="max-width:20rem"><label for="digest">Email summary</label><select class="input" id="digest">' + ['Never', 'Daily', 'Weekly'].map(x => '<option' + (B.get('digest', 'Weekly') === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>' +
      '</section>' +
      '<section class="card stack-md" id="privacy"><h2 class="h-sm">Privacy and consent</h2>' +
        '<p class="small">Your public profile is <b>' + (prof.public ? 'on' : 'off') + '</b>. Choose what each section shows in the <a class="link" href="/profile#sec-visibility">profile editor</a>.</p>' +
        '<div class="field" style="max-width:20rem"><label for="msgp">Who can message me</label><select class="input" id="msgp"><option value="all">Any member</option><option value="groups">Members of my groups</option><option value="none">Nobody</option></select><span class="hint">Messages from people you do not follow arrive as requests.</span></div>' +
        '<div class="stack-sm">' +
          sw('privacy:matching', 'Show me job matches', 'Calculated from your profile by published rules. Nothing leaves your account.', B.get('privacy:matching', true) !== false) +
          sw('privacy:employerSearch', 'Let verified employers find me', 'You appear in candidate search with your public profile only. No contact details until you accept a request.', !!B.get('privacy:employerSearch', false)) +
          sw('privacy:careerflix', 'Share my profile with CareerFlix', 'Our recruitment partner. Off by default. Your profile is never added to a recruiter database without this.', !!B.get('privacy:careerflix', false)) +
          sw('privacy:scores', 'Show assessment results on my profile', 'Only your best score for each assessment.', !!B.get('privacy:scores', false)) +
        '</div><p class="small muted">Read <a class="link" href="/trust#recommendations">how recommendations work</a> and <a class="link" href="/trust#careerflix">what CareerFlix can see</a>.</p>' +
      '</section>' +
      '<section class="card stack-md" id="blocked"><h2 class="h-sm">Blocked members</h2>' + (bl.length ? '<ul class="stack-sm">' + bl.map(id => { const p = B.person(id); return '<li class="row row--between"><span class="row">' + B.av(p, 'sm') + B.esc(B.label(p)) + '</span><button class="btn btn--quiet btn--xs" type="button" data-unblock="' + id + '">Unblock</button></li>'; }).join('') + '</ul>' : '<p class="small muted">You have not blocked anyone. Block from a profile or a conversation; the member is not told.</p>') + '</section>' +
      '<section class="card stack-md" id="data"><h2 class="h-sm">Your data</h2><p class="small muted">Download a copy of everything stored for your account, or delete it.' + (B.live() ? '' : ' In this preview everything lives in this browser.') + '</p>' +
        '<div class="row"><button class="btn btn--quiet btn--sm" type="button" id="export">' + B.icon('download') + 'Download my data (JSON)</button></div>' +
        '<form id="del" class="stack-sm" novalidate><h3 class="card__title">Delete my account</h3><fieldset class="stack-sm"><legend class="small">What happens to your posts and answers</legend><label class="check"><input type="radio" name="keep" value="remove" checked> Delete them with my account</label><label class="check"><input type="radio" name="keep" value="anon"> Keep them without my name, so answers stay useful</label></fieldset>' +
        '<label class="check"><input type="checkbox" name="sure" required> I understand this cannot be undone</label><div class="row"><button class="btn btn--quiet btn--sm" type="submit" name="mode" value="request">Request deletion</button><button class="btn btn--danger btn--sm" type="button" id="del-now">' + (B.live() ? 'Delete my account now' : 'Delete now from this browser') + '</button></div><span class="status" role="status"></span></form>' +
        (reqs.length ? '<div><h3 class="card__title">Your requests</h3><ul class="small stack-sm">' + reqs.map(r => '<li>' + B.esc(r.type) + ', ' + B.timeAgo(r.ts) + ': <b>' + B.esc(r.status) + '</b></li>').join('') + '</ul></div>' : '') +
      '</section>';
    B.$('#msgp').value = B.get('msgPrivacy', 'all');
  }
  const S = B.$('#sets');
  S.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.key) { B.set(t.dataset.key, t.checked); B.toast('Saved.'); if (t.dataset.key === 'privacy:careerflix' && t.checked) B.notify('account', 'You switched on sharing with CareerFlix. You can switch it off in Settings at any time.', '/settings#privacy'); }
    if (t.dataset.np) { const [k, ch] = t.dataset.np.split(':'); B.upd('notePrefs', {}, m => { m[k] = Object.assign({ app: true, email: false }, m[k]); m[k][ch] = t.checked; return m; }); B.toast('Saved.'); }
    if (t.id === 'digest') { B.set('digest', t.value); B.toast('Saved.'); }
    if (t.id === 'msgp') { B.set('msgPrivacy', t.value); B.toast('Saved.'); }
  });
  S.addEventListener('click', e => {
    if (e.target.closest('#verify')) { B.upd('user', {}, u => Object.assign(u, { verified: true })); B.notify('account', 'Your email address is verified.', '/settings#account'); }
    const ub = e.target.closest('[data-unblock]'); if (ub) { B.block(ub.dataset.unblock, false); B.toast('Unblocked.'); }
    if (e.target.closest('#export') && B.live()) { const st = B.serverState() || {}, me = (st.me || {}).id, o = { account: st.me, settings: st.kv, items: {}, messages: st.msgs }; Object.entries(st.items || {}).forEach(([k, l]) => { const mine = l.filter(x => x.owner === me).map(x => x.d); if (mine.length) o.items[k] = mine; }); B.download('my-bim-community-data.json', JSON.stringify(o, null, 2), 'application/json'); return; }
    if (e.target.closest('#export')) { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.indexOf('bpc:') === 0) { try { o[k.slice(4)] = JSON.parse(localStorage.getItem(k)); } catch (x) { o[k.slice(4)] = localStorage.getItem(k); } } } B.download('my-bim-community-data.json', JSON.stringify(o, null, 2), 'application/json'); }
    if (e.target.closest('#del-now')) {
      const f = B.$('#del'); if (!f.sure.checked) { B.$('.status', f).textContent = 'Tick the box to confirm first.'; B.$('.status', f).className = 'status is-error'; return; }
      if (B.live()) { const pw = prompt('Type your password to delete your account. This cannot be undone.'); if (!pw) return; B.call('delete-account', { password: pw, keep: f.keep.value }).then(() => { location.href = '/'; }).catch(er => { B.$('.status', f).textContent = er.message; B.$('.status', f).className = 'status is-error'; }); return; }
      if (!confirm('Delete your account and everything stored in this browser?')) return;
      Object.keys(localStorage).filter(k => k.indexOf('bpc:') === 0).forEach(k => localStorage.removeItem(k)); location.href = '/';
    }
  });
  S.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, st = B.$('.status', f);
    if (f.id === 'acc') { if (!B.validate(f)) { st.textContent = 'Add a name and a valid email.'; st.className = 'status is-error'; return; } const changed = !B.live() && f.email.value.trim() !== B.user().email; B.upd('user', {}, u => Object.assign(u, { name: f.name.value.trim(), email: f.email.value.trim() }, changed ? { verified: false } : {})); B.toast(changed ? 'Saved. Verify the new address.' : 'Saved.'); }
    if (f.id === 'pw') { if (!B.validate(f)) { st.textContent = 'Fill both fields. The new password needs at least 10 characters.'; st.className = 'status is-error'; return; } if (B.live()) { B.call('password', { old: B.$('#pw-o').value, new: B.$('#pw-n').value }).then(() => { f.reset(); st.textContent = 'Password changed.'; st.className = 'status is-ok'; }).catch(er => { st.textContent = er.message; st.className = 'status is-error'; }); return; } f.reset(); st.textContent = 'Nothing was stored: passwords are handled by the live platform only.'; st.className = 'status'; }
    if (f.id === 'del') { if (!f.sure.checked) { st.textContent = 'Tick the box to confirm first.'; st.className = 'status is-error'; return; } B.upd('privacyRequests', [], l => l.concat({ id: B.uid('pq'), by: 'me', name: B.user().name, type: 'Account deletion (' + (f.keep.value === 'anon' ? 'keep posts without name' : 'delete posts') + ')', ts: B.now(), status: 'Open' })); B.notify('account', 'Deletion request received. It is completed within 30 days.', '/settings#data'); st.textContent = 'Request recorded. Admins see it in the privacy queue.' + (B.live() ? '' : ' Nothing was sent from this preview.'); st.className = 'status is-ok'; }
  });
  render(); B.on(k => { if (/^user$|notePrefs|blocked|privacyRequests|profile/.test(k) && !(document.activeElement && document.activeElement.closest('form'))) render(); });
  if (location.hash) setTimeout(() => { const t = B.$(location.hash); if (t) t.scrollIntoView(); }, 30);
})();
}
