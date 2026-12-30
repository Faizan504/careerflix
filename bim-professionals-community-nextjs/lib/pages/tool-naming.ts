// @ts-nocheck
/* Behaviour of the /tools/naming page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#nf');
  const TYPES = [['M3', '3D model'], ['M2', '2D model'], ['CM', 'Combined model'], ['DR', 'Drawing'], ['SP', 'Specification'], ['SH', 'Schedule'], ['RP', 'Report'], ['CA', 'Calculations'], ['SU', 'Survey'], ['MI', 'Minutes or action notes'], ['RI', 'Request for information'], ['BQ', 'Bill of quantities'], ['CP', 'Cost plan'], ['PR', 'Programme'], ['MS', 'Method statement'], ['HS', 'Health and safety'], ['VS', 'Visualisation'], ['DB', 'Database'], ['IE', 'Information exchange file'], ['CO', 'Correspondence']];
  const ROLES = [['A', 'Architect'], ['B', 'Building surveyor'], ['C', 'Civil engineer'], ['D', 'Drainage, highways engineer'], ['E', 'Electrical engineer'], ['F', 'Facilities manager'], ['G', 'Geographical and land surveyor'], ['H', 'Heating and ventilation designer'], ['I', 'Interior designer'], ['K', 'Client'], ['L', 'Landscape architect'], ['M', 'Mechanical engineer'], ['P', 'Public health engineer'], ['Q', 'Quantity surveyor'], ['S', 'Structural engineer'], ['T', 'Town and country planner'], ['W', 'Contractor'], ['X', 'Subcontractor'], ['Y', 'Specialist designer'], ['Z', 'General (non-disciplinary)']];
  const STATUS = [['S0', 'Initial status, work in progress'], ['S1', 'Suitable for coordination'], ['S2', 'Suitable for information'], ['S3', 'Suitable for review and comment'], ['S4', 'Suitable for stage approval'], ['S6', 'Suitable for PIM authorisation'], ['S7', 'Suitable for AIM authorisation'], ['A1', 'Authorised and accepted'], ['B1', 'Partially signed off, with comments'], ['CR', 'As constructed record']];
  f.type.innerHTML = TYPES.map(t => '<option value="' + t[0] + '">' + t[0] + ', ' + t[1] + '</option>').join('');
  f.role.innerHTML = ROLES.map(t => '<option value="' + t[0] + '">' + t[0] + ', ' + t[1] + '</option>').join('');
  f.stat.innerHTML = STATUS.map(t => '<option value="' + t[0] + '">' + t[0] + ', ' + t[1] + '</option>').join('');
  f.role.value = 'M';
  const last = B.get('tool:naming', null); if (last) for (const k in last) if (f[k]) f[k].value = last[k];
  const rules = { proj: /^[A-Z0-9]{2,6}$/, orig: /^[A-Z0-9]{3,6}$/, vol: /^[A-Z0-9]{2}$/, lvl: /^[A-Z0-9]{2}$/, num: /^\d{1,6}$/, rev: /^[PC]\d{2}(\.\d)?$/ };
  function name() {
    const v = k => f[k].value.trim().toUpperCase();
    const bad = Object.keys(rules).filter(k => { const ok = rules[k].test(v(k)); f[k].setAttribute('aria-invalid', String(!ok)); return !ok; });
    const n = [v('proj'), v('orig'), v('vol'), v('lvl'), f.type.value, f.role.value, v('num').padStart(6, '0')].join('-');
    return { n, file: n + '.' + f.ext.value.trim().toLowerCase(), bad };
  }
  function render() {
    const r = name();
    B.$('#out').innerHTML = B.esc(r.file) + '<br><span class="small" style="opacity:.7">Status ' + f.stat.value + ', revision ' + B.esc(f.rev.value.toUpperCase()) + '</span>';
    const labels = { proj: 'Project', orig: 'Originator', vol: 'Volume or system', lvl: 'Level or location', num: 'Number', rev: 'Revision' };
    B.$('#nstatus').textContent = r.bad.length ? 'Check: ' + r.bad.map(k => labels[k]).join(', ') + '.' : 'Valid against the pattern.';
    B.$('#nstatus').className = 'status ' + (r.bad.length ? 'is-error' : 'is-ok');
    B.set('tool:naming', Object.fromEntries(['proj', 'orig', 'vol', 'lvl', 'type', 'role', 'num', 'stat', 'rev', 'ext'].map(k => [k, f[k].value])));
  }
  function list() {
    const l = B.get('tool:names', []);
    B.$('#saved').innerHTML = l.length ? l.map((x, i) => '<li class="row row--between"><span style="overflow-wrap:anywhere">' + B.esc(x.file) + ' <span class="muted">' + x.stat + ' ' + x.rev + '</span></span><button class="btn btn--ghost btn--xs" type="button" data-rm="' + i + '" aria-label="Remove">' + B.icon('close') + '</button></li>').join('') : '<li class="muted" style="font-family:var(--font-body)">Names you add appear here.</li>';
  }
  f.addEventListener('input', render);
  B.$('#copy').addEventListener('click', () => { const r = name(); (navigator.clipboard ? navigator.clipboard.writeText(r.file) : Promise.reject()).then(() => B.toast('Copied ' + r.file), () => B.toast(r.file)); });
  B.$('#keep').addEventListener('click', () => { const r = name(); if (r.bad.length) { B.toast('Fix the highlighted fields first.'); return; } B.upd('tool:names', [], l => l.concat({ file: r.file, stat: f.stat.value, rev: f.rev.value.toUpperCase() })); list(); });
  B.$('#next').addEventListener('click', () => { f.num.value = String((parseInt(f.num.value, 10) || 0) + 1).padStart(4, '0'); render(); });
  B.$('#saved').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { B.upd('tool:names', [], l => l.filter((x, i) => i !== Number(b.dataset.rm))); list(); } });
  B.$('#csv').addEventListener('click', () => B.download('file-names.csv', B.csv([['File name', 'Status', 'Revision']].concat(B.get('tool:names', []).map(x => [x.file, x.stat, x.rev]))), 'text/csv'));
  B.$('#clear').addEventListener('click', () => { if (confirm('Clear your saved names?')) { B.set('tool:names', []); list(); } });
  render(); list();
})();
}
