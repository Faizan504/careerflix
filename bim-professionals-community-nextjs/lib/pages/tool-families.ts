// @ts-nocheck
/* Behaviour of the /tools/families page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, e = B.esc;
  const VET = ['The licence allows reuse and is stated', 'Opens in the stated Revit version without warnings', 'Reference planes named and geometry locked to them', 'Parameters follow the content standard and flex without errors', 'No imported CAD or images inside the family', 'Tested in a project at coarse, medium and fine detail'];
  B.$('#vet').innerHTML = VET.map(v => '<li>' + v + '</li>').join('');
  const fams = () => B.list('resources').filter(r => r.cat === 'Revit families');
  function render() {
    const all = fams(), q = B.$('#fl-q').value.toLowerCase(), v = B.$('#fl-v').value, ok = B.$('#fl-ok').checked;
    const vs = [...new Set(all.map(r => r.version).filter(Boolean))].sort();
    B.$('#fl-v').innerHTML = '<option value="">Any version</option>' + vs.map(x => '<option' + (x === v ? ' selected' : '') + '>' + x + '</option>').join('');
    const L = all.filter(r => (!q || (r.title + ' ' + r.desc).toLowerCase().includes(q)) && (!v || r.version === v) && (!ok || r.vetted === true));
    B.$('#fl-meta').textContent = B.plural(L.length, 'family', 'families') + (ok ? ', vetted' : '');
    B.$('#fl-list').innerHTML = L.length ? L.map(r => { const vetted = r.vetted === true; return '<article class="card"><div class="row">' + B.exBadge(r) + (vetted ? '<span class="badge badge--ok">' + B.icon('check') + 'Vetted</span>' : '<span class="badge badge--warn">' + (r.status || 'In review') + '</span>') + '</div><h2 class="card__title">' + e(r.title) + '</h2><p class="small muted">' + e(r.desc) + '</p><dl class="kv small"><dt>Licence</dt><dd>' + e(r.licence || 'Not stated') + '</dd><dt>Saved in</dt><dd>' + e(r.version || 'Not stated') + '</dd><dt>File</dt><dd>' + e(r.ftype) + ', ' + e(r.size) + '</dd><dt>Shared by</dt><dd>' + e(B.label(B.person(r.by))) + '</dd></dl><div class="card__foot">' + (vetted ? '<a class="btn btn--sm" href="/resources#' + r.id + '">' + B.icon('download') + 'Get it in the library</a>' : '<span class="small muted">Download opens after vetting.</span>') + '</div></article>'; }).join('') : '<div class="empty"><h3>' + (B.examples() ? 'No families match' : 'No families in the live library yet') + '</h3><p>Submit the first one. It is listed once it passes the vetting list.</p></div>';
  }
  ['#fl-q', '#fl-v', '#fl-ok'].forEach(s => B.$(s).addEventListener(s === '#fl-q' ? 'input' : 'change', render));
  B.$('#submit-btn').addEventListener('click', () => { if (!B.requireUser('Join to share families with the community.', () => B.$('#submit-btn').click())) return; B.$('#fam-form').reset(); B.$('#fam-dialog').showModal(); });
  B.$('#fam-form').addEventListener('submit', ev => {
    ev.preventDefault(); const f = ev.target, st = B.$('.status', f);
    if (!B.validate(f) || !f.rights.checked) { st.textContent = 'Fill in every field, choose a licence and confirm you can share it.'; st.className = 'status is-error'; return; }
    const file = f.file.files[0]; if (!/\.rfa$/i.test(file.name)) { st.textContent = 'Choose an .rfa family file.'; st.className = 'status is-error'; return; }
    const kb = file.size / 1024;
    B.upd('my:resources', [], l => [{ id: B.uid('r'), title: f.title.value.trim(), cat: 'Revit families', software: 'Revit', version: f.version.value, licence: f.licence.value, vetted: false, desc: f.desc.value.trim(), ftype: 'RFA', size: kb > 1024 ? (kb / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(kb)) + ' KB', by: 'me', ts: B.now(), downloads: 0, rating: 0, ratings: 0, status: 'Pending vetting' }].concat(l));
    B.$('#fam-dialog').close(); B.$('#fl-ok').checked = false; render();
    B.toast(B.live() ? 'Submitted. Moderators review it before it appears in the library. File upload comes with the full platform, so only the details are sent.' : 'Submitted. It is in the moderators\' vetting queue. Nothing was uploaded in this preview.');
  });
  render(); B.on(k => { if (/resources|examples/.test(k)) render(); });
})();
}
