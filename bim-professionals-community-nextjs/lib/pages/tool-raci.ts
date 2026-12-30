// @ts-nocheck
/* Behaviour of the /tools/raci page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, K = 'tool:raci', CYC = ['', 'R', 'A', 'C', 'I'];
  const START = { parties: ['Client', 'Lead appointed party', 'Architect', 'Structural', 'MEP', 'Contractor'], tasks: ['Write exchange information requirements', 'Author the BEP', 'Set up the CDE', 'Produce the MIDP', 'Federate models weekly', 'Run clash detection', 'Resolve clashes in own model', 'Approve information for sharing', 'Deliver COBie at handover'], cells: {} };
  const st = () => B.get(K, null) || JSON.parse(JSON.stringify(START));
  function render() {
    const s = st();
    B.$('#th').innerHTML = '<tr><th scope="col">Task</th>' + s.parties.map((p, j) => '<th scope="col">' + B.esc(p) + ' <button class="btn btn--ghost btn--xs no-print" type="button" data-rmp="' + j + '" aria-label="Remove ' + B.esc(p) + '">' + B.icon('close') + '</button></th>').join('') + '<th scope="col">Check</th></tr>';
    B.$('#tb').innerHTML = s.tasks.map((t, i) => {
      const vals = s.parties.map((p, j) => s.cells[i + ':' + j] || ''), a = vals.filter(v => v === 'A').length, r = vals.filter(v => v === 'R').length;
      const ok = a === 1 && r >= 1, msg = ok ? '<span class="badge badge--ok">' + B.icon('check') + 'OK</span>' : '<span class="badge badge--warn">' + (a === 0 ? 'No A' : a > 1 ? a + ' As' : '') + (a !== 1 && r === 0 ? ', ' : '') + (r === 0 ? 'No R' : '') + '</span>';
      return '<tr><th scope="row">' + B.esc(t) + ' <button class="btn btn--ghost btn--xs no-print" type="button" data-rmt="' + i + '" aria-label="Remove task">' + B.icon('close') + '</button></th>' + vals.map((v, j) => '<td><button type="button" data-c="' + i + ':' + j + '" data-v="' + v + '" aria-label="' + B.esc(t) + ', ' + B.esc(s.parties[j]) + ': ' + (v || 'blank') + '">' + (v || '') + '</button></td>').join('') + '<td>' + msg + '</td></tr>';
    }).join('');
  }
  const save = s => { B.set(K, s); render(); };
  B.$('#tb').addEventListener('click', e => { const c = e.target.closest('[data-c]'), t = e.target.closest('[data-rmt]'); const s = st(); if (c) { s.cells[c.dataset.c] = CYC[(CYC.indexOf(c.dataset.v) + 1) % CYC.length]; save(s); B.$('[data-c="' + c.dataset.c + '"]').focus(); } if (t) { const i = Number(t.dataset.rmt); s.tasks.splice(i, 1); const nc = {}; Object.entries(s.cells).forEach(([k, v]) => { const [a, b] = k.split(':').map(Number); if (a !== i) nc[(a > i ? a - 1 : a) + ':' + b] = v; }); s.cells = nc; save(s); } });
  B.$('#th').addEventListener('click', e => { const p = e.target.closest('[data-rmp]'); if (!p) return; const s = st(), j = Number(p.dataset.rmp); s.parties.splice(j, 1); const nc = {}; Object.entries(s.cells).forEach(([k, v]) => { const [a, b] = k.split(':').map(Number); if (b !== j) nc[a + ':' + (b > j ? b - 1 : b)] = v; }); s.cells = nc; save(s); });
  B.$('#addt').addEventListener('submit', e => { e.preventDefault(); const v = B.$('#nt').value.trim(); if (!v) return; const s = st(); s.tasks.push(v); B.$('#nt').value = ''; save(s); });
  B.$('#addp').addEventListener('submit', e => { e.preventDefault(); const v = B.$('#np').value.trim(); if (!v) return; const s = st(); s.parties.push(v); B.$('#np').value = ''; save(s); });
  B.$('#csv').addEventListener('click', () => { const s = st(); B.download('responsibility-matrix.csv', B.csv([['Task'].concat(s.parties)].concat(s.tasks.map((t, i) => [t].concat(s.parties.map((p, j) => s.cells[i + ':' + j] || ''))))), 'text/csv'); });
  B.$('#print').addEventListener('click', () => print());
  B.$('#reset').addEventListener('click', () => { if (confirm('Reset the matrix to the starter tasks?')) save(JSON.parse(JSON.stringify(START))); });
  render();
})();
}
