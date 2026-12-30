// @ts-nocheck
/* Behaviour of the /join page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, jf = B.$('#jf'), sf = B.$('#sf');
  jf.disc.innerHTML = B.D.LIVE.disciplines.map(d => '<option value="' + d.id + '">' + d.name + '</option>').join('');
  function tab(t) { B.$$('[data-t]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.t === t))); jf.hidden = t !== 'join'; sf.hidden = t !== 'signin'; B.$('#rf').hidden = true; }
  B.$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { tab(b.dataset.t); history.replaceState(null, '', b.dataset.t === 'signin' ? '#signin' : '#'); } });
  if (location.hash === '#signin') tab('signin');
  const rf = B.$('#rf');
  B.$('#forgot').addEventListener('click', () => { sf.hidden = true; rf.hidden = false; rf.email.value = sf.email.value; rf.email.focus(); });
  B.$('#back-signin').addEventListener('click', () => { rf.hidden = true; sf.hidden = false; });
  if (!B.live()) { B.$('#mode-note').textContent = 'Design preview: accounts are kept in this browser only and passwords are not stored.'; B.$('#verify-note').textContent = 'After you join we email a link to verify your address. In this preview you verify from Settings.'; }
  B.$('p', rf).textContent = B.live() ? 'Password reset by email arrives with the full platform. For now, contact an administrator: they can set a temporary password for you from the admin portal.' : 'Enter the email you joined with. We send a link that works for one hour.';
  rf.addEventListener('submit', e => { e.preventDefault(); const s = B.$('.status', rf); if (!B.validate(rf)) { s.textContent = 'Enter a valid email.'; s.className = 'status is-error'; return; } s.textContent = B.live() ? 'No email was sent. Use the contact page or ask an administrator to reset your password.' : 'If an account uses that email, a reset link is on its way. Nothing was sent from this preview.'; s.className = 'status is-ok'; });
  if (B.live()) { const l = B.$('#rf .btn[type=submit]'); l.textContent = 'Contact the administrators'; l.type = 'button'; l.addEventListener('click', () => { location.href = '/contact?topic=problem'; }); }
  B.$$('[data-oauth]').forEach(b => b.addEventListener('click', () => { B.$('#oauth-status').textContent = b.dataset.oauth + ' sign-in comes with the full platform. For now, use your email below.'; }));
  if (B.user()) B.$('.formcard').insertAdjacentHTML('afterbegin', '<div class="note note--plain">You are signed in as ' + B.esc(B.user().name) + '. <a class="link" href="/dashboard">Go to your dashboard</a></div>');
  jf.addEventListener('submit', e => {
    e.preventDefault(); const s = B.$('.status', jf);
    if (!B.validate(jf) || !jf.terms.checked) { s.textContent = 'Check the highlighted fields and accept the terms.'; s.className = 'status is-error'; return; }
    const btn = B.$('button[type=submit]', jf); btn.disabled = true; s.textContent = 'Creating your account...'; s.className = 'status';
    B.signup(Object.fromEntries(new FormData(jf))).then(() => { location.href = '/dashboard?welcome=1'; }).catch(er => { s.textContent = er.message; s.className = 'status is-error'; btn.disabled = false; });
  });
  sf.addEventListener('submit', e => {
    e.preventDefault(); const s = B.$('.status', sf);
    if (!B.validate(sf)) { s.textContent = 'Enter your email and password.'; s.className = 'status is-error'; return; }
    const btn = B.$('button[type=submit]', sf); btn.disabled = true;
    B.signin(sf.email.value.trim(), sf.pw.value).then(() => { const n = B.qs('next'); location.href = n && /^\/(?!\/)[\w/-]*([?#][\w=&#%./-]*)?$/.test(n) ? n : '/dashboard'; }).catch(er => { s.textContent = er.message; s.className = 'status is-error'; btn.disabled = false; });
  });
  B.$('#code').addEventListener('click', () => { const s = B.$('.status', sf); s.textContent = 'Email sign-in codes come with the full platform. Use your password for now.'; s.className = 'status'; });
})();
}
