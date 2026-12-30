// @ts-nocheck
/* Behaviour of the /setup page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#su'), box = B.$('#checks');
  const row = (ok, label, fix) => '<li style="display:grid;grid-template-columns:3.25rem minmax(0,1fr);gap:var(--space-sm);align-items:start"><span class="badge ' + (ok ? 'badge--ok' : 'badge--warn') + '" style="justify-self:start">' + (ok ? 'OK' : 'Fix') + '</span><span class="small">' + label + (ok || !fix ? '' : '<br><span class="muted">' + fix + '</span>') + '</span></li>';
  B.call('health').then(r => {
    const c = r.checks;
    box.innerHTML = '<h2 class="card__title">Server check</h2><ul class="stack-sm">' +
      row(true, 'Node.js ' + B.esc(c.node), '') +
      row(c.database, 'The database answers', 'Check DATABASE_URL (and DATABASE_AUTH_TOKEN for Turso) in your environment variables.') +
      row(c.codeSet, 'A setup code is set', 'Set SETUP_CODE to a secret of at least 8 characters in .env.local (or in your host\'s environment variables), then restart the server.') +
      row(c.https || /^(localhost|127\.0\.0\.1)$/.test(location.hostname), 'The site is on https', 'Turn on https at your host. Sign-in works without it, but you should not run a live site on plain http.') +
      '</ul>' + (c.admin ? '<p class="note note--plain small">An administrator exists already, so setup is finished. <a class="link" href="/join?next=/admin#signin">Sign in</a> to open the admin portal.</p>' : '');
    if (c.admin) f.parentElement.hidden = true;
  }).catch(er => { box.innerHTML = '<h2 class="card__title">Server check</h2><p class="small">The server did not answer: ' + B.esc(er.message) + '</p><p class="small muted">Check that the server is running (npm run dev, or npm start after npm run build) and that DATABASE_URL is set.</p>'; });
  f.addEventListener('submit', e => {
    e.preventDefault(); const s = B.$('.status', f);
    if (!B.validate(f)) { s.textContent = 'Fill every field. The password needs at least 10 characters.'; s.className = 'status is-error'; return; }
    B.call('setup', Object.fromEntries(new FormData(f))).then(() => { location.href = '/admin'; }).catch(er => { s.textContent = er.message; s.className = 'status is-error'; });
  });
})();
}
