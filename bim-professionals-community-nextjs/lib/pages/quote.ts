// @ts-nocheck
/* Behaviour of the /get-a-quote page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, AG = BPC_AGENCY, esc = B.esc, f = B.$('#qf');
  let step = 1;
  B.$('#next').innerHTML = ['We read the brief and list any questions', 'You get a scope, a named team and a price', 'A short call to agree dates, if you want one', 'Work starts when you accept the proposal'].map(t => '<li>' + B.icon('check') + '<span>' + t + '</span></li>').join('');
  const pre = B.qs('service'), preM = B.qs('model');
  B.$('#q-services').innerHTML = AG.services.map(s => '<label><input type="checkbox" name="services" value="' + s.id + '"' + (s.id === pre ? ' checked' : '') + '>' + esc(s.name) + '</label>').join('');
  B.$('#q-models').innerHTML = AG.models.map((m, i) => '<label><input type="radio" name="model" value="' + m.id + '"' + ((preM ? m.id === preM : i === 0) ? ' checked' : '') + '>' + esc(m.name) + '</label>').join('');
  B.$('#q-inputs').innerHTML = AG.inputs.map(t => '<label><input type="checkbox" name="inputs" value="' + esc(t) + '">' + esc(t) + '</label>').join('');
  B.$('#q-sector').insertAdjacentHTML('beforeend', AG.sectors.map(s => '<option>' + s + '</option>').join(''));
  const u = B.user(); if (u) { f.name.value = u.name || ''; f.email.value = u.email || ''; }
  const st = B.$('#q-status');
  function show(n) {
    step = n;
    B.$$('fieldset[data-step]', f).forEach(fs => { fs.hidden = +fs.dataset.step !== n; });
    B.$$('.qsteps span', f).forEach(sp => { const k = +sp.dataset.s; sp.className = k === n ? 'is-on' : k < n ? 'is-done' : ''; });
    B.$('#q-back').hidden = n === 1; B.$('#q-next').textContent = n === 3 ? 'Send request' : 'Next';
    st.textContent = ''; st.className = 'status';
    const lg = B.$('fieldset[data-step="' + n + '"] legend', f); if (lg && document.activeElement && f.contains(document.activeElement)) lg.focus();
  }
  const vals = name => B.$$('input[name="' + name + '"]:checked', f).map(i => i.value);
  function check(n) {
    if (n === 1 && !vals('services').length) return 'Choose at least one service.';
    if (n === 2 && f.msg.value.trim().length < 20) { f.msg.setAttribute('aria-invalid', 'true'); return 'Describe the scope in at least 20 characters.'; }
    if (n === 3 && (!f.name.value.trim() || !f.email.validity.valid || !f.email.value)) return 'Add your name and a valid email.';
    f.msg.removeAttribute('aria-invalid'); return '';
  }
  B.$('#q-back').addEventListener('click', () => show(step - 1));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const err = check(step); if (err) { st.textContent = err; st.className = 'status is-error'; return; }
    if (step < 3) { show(step + 1); return; }
    const d = { services: vals('services'), inputs: vals('inputs'), model: (vals('model')[0] || ''), project: f.project.value.trim(), sector: f.sector.value, location: f.location.value.trim(), stage: f.stage.value, area: f.area.value.trim(), lod: f.lod.value, standard: f.standard.value, start: f.start.value, deadline: f.deadline.value, budget: f.budget.value, msg: f.msg.value.trim(), name: f.name.value.trim(), company: f.company.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(), nda: f.nda.checked };
    const btn = B.$('#q-next'); btn.disabled = true;
    const done = () => {
      f.hidden = true;
      B.$('#q-done').hidden = false;
      B.$('#q-done').innerHTML = '<div class="formcard stack-md"><h2 class="h-sm" tabindex="-1" id="q-done-h">Request received</h2><p>' + (B.live() ? 'Thank you, ' + esc(d.name) + '. The team has your brief and replies to ' + esc(d.email) + ' with a proposal or questions.' : 'Saved in this preview, so you can see it in the admin portal under Quote requests. Nothing was emailed.') + '</p>' +
        '<dl class="kv small"><dt>Services</dt><dd>' + d.services.map(B.svcName).map(esc).join(', ') + '</dd>' + (d.project ? '<dt>Project</dt><dd>' + esc(d.project) + '</dd>' : '') + (d.deadline ? '<dt>First deadline</dt><dd>' + esc(d.deadline) + '</dd>' : '') + '</dl>' +
        '<p class="small muted">While you wait: the free <a class="link" href="/bim-execution-plan-template">BEP template</a> and <a class="link" href="/tools/lod">LOD reference</a> are the same ones we work to.</p><div class="row"><a class="btn btn--quiet" href="/bim-projects">See projects</a><a class="btn btn--quiet" href="/get-a-quote">Send another request</a></div></div>';
      B.$('#q-done-h').focus();
    };
    if (B.live()) {
      B.call('quote', d).then(() => { done(); B.pull && B.pull(true); }).catch(er => { st.textContent = er.message; st.className = 'status is-error'; }).then(() => { btn.disabled = false; });
    } else {
      B.upd('my:quotes', [], l => [Object.assign({ id: B.uid('qt'), by: u ? 'me' : 'visitor', title: d.project, ts: B.now(), status: 'New' }, d)].concat(l));
      btn.disabled = false; done();
    }
  });
  function mine() {
    const l = B.user() ? B.get('my:quotes', []).filter(q => q.by === 'me') : [];
    B.$('#mine').hidden = !l.length;
    B.$('#mine-l').innerHTML = l.map(q => '<li><b>' + esc(q.title || q.services.map(B.svcName).join(', ')) + '</b><br><span class="muted">' + B.timeAgo(q.ts) + '</span> <span class="badge ' + (q.status === 'Won' ? 'badge--ok' : 'badge--plain') + '">' + esc(q.status) + '</span></li>').join('');
  }
  show(1); mine(); B.on(k => { if (/my:quotes|user/.test(k)) mine(); });
  if (location.hash === '#mine') setTimeout(() => { const m = B.$('#mine'); if (!m.hidden) m.scrollIntoView(); }, 50);
})();
}
