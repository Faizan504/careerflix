// @ts-nocheck
/* Behaviour of the /contact page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#cf');
  const EXTRA = {
    privacy: '<label for="c-x">Request type</label><select class="input" id="c-x" name="extra"><option>Download my data</option><option>Delete my account</option><option>Correct my data</option><option>Withdraw a consent</option></select>',
    employer: '<label for="c-x">Company website</label><input class="input" id="c-x" name="extra" type="url" placeholder="https://" required>',
    copyright: '<label for="c-x">Link to the content</label><input class="input" id="c-x" name="extra" placeholder="/feed#post-..." required><span class="hint">Confirm in the message that you own the rights or act for the owner.</span>',
    problem: '<label for="c-x">Page where it happened</label><input class="input" id="c-x" name="extra" placeholder="/bim-jobs">'
  };
  const sync = () => { const x = EXTRA[f.topic.value]; B.$('#c-extra').hidden = !x; B.$('#c-extra').innerHTML = x || ''; };
  f.topic.addEventListener('change', sync);
  const t = B.qs('topic'); if (t) { f.topic.value = t; sync(); }
  const u = B.user(); if (u) { f.name.value = u.name || ''; f.email.value = u.email || ''; }
  f.addEventListener('submit', e => {
    e.preventDefault(); const s = B.$('.status', f);
    if (!B.validate(f)) { s.textContent = 'Choose a topic and fill the highlighted fields. The message needs at least 20 characters.'; s.className = 'status is-error'; return; }
    const wasPrivacy = f.topic.value === 'privacy';
    if (B.live()) {
      const btn = B.$('button[type=submit]', f); btn.disabled = true;
      B.call('contact', { topic: f.topic.value, name: f.name.value, email: f.email.value, msg: f.msg.value, extra: f.extra ? f.extra.value : '' }).then(() => {
        if (wasPrivacy && u) B.upd('privacyRequests', [], l => l.concat({ id: B.uid('pq'), by: 'me', name: f.name.value.trim(), type: (f.extra ? f.extra.value : 'Privacy') + ' (contact form)', ts: B.now(), status: 'Open' }));
        f.reset(); sync(); if (u) { f.name.value = u.name || ''; f.email.value = u.email || ''; }
        s.textContent = 'Sent. The team replies to your email address.'; s.className = 'status is-ok';
      }).catch(er => { s.textContent = er.message; s.className = 'status is-error'; }).then(() => { btn.disabled = false; });
      return;
    }
    if (wasPrivacy) B.upd('privacyRequests', [], l => l.concat({ id: B.uid('pq'), by: u ? 'me' : f.email.value, name: f.name.value.trim(), type: f.extra.value + ' (contact form)', ts: B.now(), status: 'Open' }));
    f.reset(); sync(); if (u) { f.name.value = u.name || ''; f.email.value = u.email || ''; }
    s.textContent = 'Nothing was sent: the form is not connected in this preview.' + (wasPrivacy ? ' Your privacy request is recorded in the admin portal so you can see that step.' : ''); s.className = 'status is-ok';
  });
})();
}
