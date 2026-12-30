// @ts-nocheck
/* Behaviour of the /tools/model-health page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, e = B.esc;
  const C = [
    ['size', 'File size (MB)', 'File properties of the central or cloud model', 300, 'Large files are slower to open and sync. Check for imported CAD, unused families and heavy in-place geometry before splitting the model.'],
    ['warn', 'Warnings', 'Manage > Inquiry > Warnings', 300, 'Fix overlapping walls, duplicate instances and room separation lines first. Give each warning type an owner and track the count every month.'],
    ['cad', 'Imported CAD files', 'Manage > Object Styles > Imported Objects tab', 0, 'Imported CAD lives inside the model and inside families. Link CAD instead, or rebuild the geometry natively.'],
    ['inplace', 'In-place families', 'Project Browser > Families, or schedule by family', 10, 'Replace repeated in-place elements with loadable families. In-place geometry is slow and hard to schedule.'],
    ['groups', 'Model groups', 'Project Browser > Groups > Model', 50, 'Nested and mirrored groups cause most group errors. Use them for true repeats only and ungroup the rest.'],
    ['views', 'Views not on sheets', 'Create a view list schedule filtered by Sheet Number', 200, 'Working views pile up. Delete what you do not need or move them to a clearly named working folder.'],
    ['unused', 'Unused families and types', 'Manage > Purge Unused (count, do not run yet)', 100, 'Purge on a schedule after checking with the team. Keep a copy first: purging cannot be undone after the file is closed.'],
    ['links', 'Linked models loaded', 'Insert > Manage Links', 10, 'Unload links you do not need for the current task, and keep links on their own workset.']
  ];
  const DEF = Object.fromEntries(C.map(c => [c[0], c[3]]));
  const st = () => Object.assign({ v: {}, lim: Object.assign({}, DEF) }, B.get('tool:health', {}));
  function rows() {
    const s = st();
    B.$('#rows').innerHTML = C.map(c => { const v = s.v[c[0]], l = s.lim[c[0]]; const has = v !== '' && v != null; const bad = has && Number(v) > Number(l), close = has && !bad && Number(l) > 0 && Number(v) > Number(l) * 0.8;
      return '<tr><th scope="row">' + c[1] + '</th><td class="small muted">' + c[2] + '</td><td><label class="visually-hidden" for="v-' + c[0] + '">' + c[1] + ' in your model</label><input class="input input--sm" id="v-' + c[0] + '" data-v="' + c[0] + '" type="number" min="0" inputmode="numeric" value="' + (has ? v : '') + '" style="width:7rem"></td><td><label class="visually-hidden" for="l-' + c[0] + '">' + c[1] + ' limit</label><input class="input input--sm" id="l-' + c[0] + '" data-l="' + c[0] + '" type="number" min="0" value="' + l + '" style="width:6rem"></td><td>' + (!has ? '<span class="muted small">Not entered</span>' : bad ? '<span class="badge badge--warn">Over limit</span>' : close ? '<span class="badge badge--plain">Near limit</span>' : '<span class="badge badge--ok">Within</span>') + '</td></tr>'; }).join('');
    const over = C.filter(c => s.v[c[0]] !== '' && s.v[c[0]] != null && Number(s.v[c[0]]) > Number(s.lim[c[0]]));
    B.$('#fix').innerHTML = over.length ? '<h2 class="h-sm">Look at these first</h2><ol class="stack-md" style="margin-top:var(--space-md)">' + over.map(c => '<li class="card"><h3 class="card__title">' + c[1] + ': ' + s.v[c[0]] + ' (limit ' + s.lim[c[0]] + ')</h3><p class="small">' + c[4] + '</p></li>').join('') + '</ol>' +
      '<div class="card card--tint" style="margin-top:var(--space-lg)"><h3 class="card__title">Routine maintenance</h3><ul class="small stack-sm"><li>Open the central model with Audit ticked, then save with Compact Central Model, on a schedule the team knows about.</li><li>Ask everyone to synchronise and relinquish before maintenance, and work on a copy if you are unsure.</li></ul></div>' : (Object.keys(s.v).length ? '<p class="note note--plain">Nothing over your limits. Save this check to compare next month.</p>' : '');
    const H = B.get('tool:health-log', []);
    B.$('#hist').innerHTML = H.length ? '<h2 class="h-sm">Saved checks</h2><div class="table-wrap" style="margin-top:var(--space-md)"><table class="table"><thead><tr><th scope="col">Model</th><th scope="col">Date</th>' + C.map(c => '<th scope="col" class="num">' + c[1].replace(/ \(MB\)/, ' MB') + '</th>').join('') + '</tr></thead><tbody>' + H.map(h => '<tr><th scope="row">' + e(h.label) + '</th><td>' + new Date(h.ts).toLocaleDateString() + '</td>' + C.map(c => '<td class="num">' + (h.v[c[0]] != null && h.v[c[0]] !== '' ? h.v[c[0]] : '') + '</td>').join('') + '</tr>').join('') + '</tbody></table></div><div class="row" style="margin-top:var(--space-sm)"><button class="btn btn--quiet btn--sm" type="button" id="csv">Export CSV</button></div>' : '';
  }
  B.$('#mh').addEventListener('change', ev => { const i = ev.target; if (i.dataset.v) B.upd('tool:health', {}, s => { s.v = s.v || {}; s.v[i.dataset.v] = i.value; return s; }); if (i.dataset.l) B.upd('tool:health', {}, s => { s.lim = Object.assign({}, DEF, s.lim); s.lim[i.dataset.l] = Number(i.value); return s; }); rows(); B.$('#' + i.id).focus(); });
  B.$('#mh').addEventListener('submit', ev => { ev.preventDefault(); const s = st(); if (!Object.values(s.v).some(v => v !== '')) { B.toast('Enter at least one number first.'); return; } B.upd('tool:health-log', [], l => [{ label: ev.target.label.value.trim() || 'Model', ts: B.now(), v: s.v }].concat(l).slice(0, 24)); B.toast('Check saved.'); rows(); });
  document.addEventListener('click', ev => {
    if (ev.target.closest('#reset')) { B.upd('tool:health', {}, s => { s.lim = Object.assign({}, DEF); return s; }); rows(); }
    if (ev.target.closest('#csv')) B.download('model-health.csv', B.csv([['Model', 'Date'].concat(C.map(c => c[1]))].concat(B.get('tool:health-log', []).map(h => [h.label, new Date(h.ts).toISOString().slice(0, 10)].concat(C.map(c => h.v[c[0]] || ''))))), 'text/csv');
  });
  rows();
})();
}
