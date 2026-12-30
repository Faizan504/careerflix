// @ts-nocheck
/* Behaviour of the /tools/clash page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, K = 'tool:clash';
  const TYPES = ['Hard', 'Clearance', 'Duplicate', 'Workflow'], PRI = ['High', 'Medium', 'Low'], RESP = ['Architecture', 'Structural', 'Mechanical', 'Electrical', 'Plumbing', 'Fire protection', 'Civil', 'Coordinator'], STAT = ['New', 'Active', 'Reviewed', 'Approved', 'Resolved'];
  const st = () => B.get(K, { meta: {}, rows: [] });
  const sel = (n, v, o, i) => '<select class="input" data-i="' + i + '" data-k="' + n + '" aria-label="' + n + '">' + o.map(x => '<option' + (x === v ? ' selected' : '') + '>' + x + '</option>').join('') + '</select>';
  const inp = (n, v, i, w, t) => '<input class="input" data-i="' + i + '" data-k="' + n + '" value="' + B.esc(v || '') + '" aria-label="' + n + '" style="min-width:' + w + '"' + (t ? ' type="' + t + '"' : '') + '>';
  function render() {
    const s = st();
    for (const k in s.meta) { const el = B.$('#meta [name=' + k + ']'); if (el) el.value = s.meta[k]; }
    const n = s.rows.length, open = s.rows.filter(r => r.status !== 'Resolved' && r.status !== 'Approved').length, hi = s.rows.filter(r => r.priority === 'High' && r.status !== 'Resolved').length;
    const by = {}; s.rows.forEach(r => { if (r.status !== 'Resolved') by[r.resp] = (by[r.resp] || 0) + 1; }); const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0];
    B.$('#sum').innerHTML = '<div><b>' + n + '</b><span>Clashes logged</span></div><div><b>' + open + '</b><span>Open</span></div><div><b>' + hi + '</b><span>High priority open</span></div><div><b>' + (top ? top[1] : 0) + '</b><span>' + (top ? 'Open for ' + top[0] : 'Most open by discipline') + '</span></div>';
    B.$('#rows').innerHTML = n ? s.rows.map((r, i) => '<tr><th scope="row" class="mono">' + B.esc(r.id) + '</th><td>' + inp('level', r.level, i, '5rem') + '</td><td>' + inp('grid', r.grid, i, '5rem') + '</td><td>' + inp('a', r.a, i, '9rem') + '</td><td>' + inp('b', r.b, i, '9rem') + '</td><td>' + sel('type', r.type, TYPES, i) + '</td><td>' + sel('priority', r.priority, PRI, i) + '</td><td>' + sel('resp', r.resp, RESP, i) + '</td><td>' + sel('status', r.status, STAT, i) + '</td><td>' + inp('due', r.due, i, '9rem', 'date') + '</td><td><button class="btn btn--ghost btn--xs" type="button" data-rm="' + i + '" aria-label="Remove clash ' + B.esc(r.id) + '">' + B.icon('close') + '</button></td></tr>').join('') : '<tr><td colspan="11">No clashes logged. Add one, or load sample rows to see how the report reads.</td></tr>';
  }
  const add = r => B.upd(K, { meta: {}, rows: [] }, s => { const n = s.rows.length + 1; s.rows.push(Object.assign({ id: 'CL-' + String(n).padStart(3, '0'), level: '', grid: '', a: '', b: '', type: 'Hard', priority: 'Medium', resp: 'Mechanical', status: 'New', due: '' }, r || {})); return s; });
  B.$('#add').addEventListener('click', () => { add(); render(); B.$$('#rows tr:last-child input')[0].focus(); });
  B.$('#sample').addEventListener('click', () => { [['L02', 'C/4', 'Supply duct 600x400', 'Steel beam UB 457', 'Hard', 'High', 'Mechanical'], ['L02', 'D/5', 'Cable tray 300', 'Sprinkler main', 'Clearance', 'Medium', 'Electrical'], ['L03', 'B/2', 'Drainage stack', 'Slab edge', 'Hard', 'High', 'Plumbing'], ['L01', 'A/1', 'Wall type W2', 'Wall type W2', 'Duplicate', 'Low', 'Architecture']].forEach(x => add({ level: x[0], grid: x[1], a: x[2], b: x[3], type: x[4], priority: x[5], resp: x[6] })); render(); });
  B.$('#rows').addEventListener('change', e => { const el = e.target.closest('[data-k]'); if (!el) return; B.upd(K, {}, s => { s.rows[Number(el.dataset.i)][el.dataset.k] = el.value; return s; }); render(); });
  B.$('#rows').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { B.upd(K, {}, s => { s.rows.splice(Number(b.dataset.rm), 1); return s; }); render(); } });
  B.$('#meta').addEventListener('input', e => B.upd(K, { meta: {}, rows: [] }, s => { s.meta = s.meta || {}; s.meta[e.target.name] = e.target.value; return s; }));
  B.$('#csv').addEventListener('click', () => { const s = st(); B.download('clash-report.csv', B.csv([['Project', s.meta.project || ''], ['Test', s.meta.test || ''], ['Date', s.meta.date || ''], [], ['ID', 'Level', 'Grid', 'Element A', 'Element B', 'Type', 'Priority', 'Responsible', 'Status', 'Due']].concat(s.rows.map(r => [r.id, r.level, r.grid, r.a, r.b, r.type, r.priority, r.resp, r.status, r.due]))), 'text/csv'); });
  B.$('#print').addEventListener('click', () => print());
  if (!st().meta.date) B.upd(K, { meta: {}, rows: [] }, s => { s.meta = s.meta || {}; s.meta.date = new Date().toISOString().slice(0, 10); return s; });
  render();
})();
}
