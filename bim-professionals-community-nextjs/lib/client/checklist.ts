// @ts-nocheck
/* Ported from the static site's checklist.js; installed on window.BPC by lib/client/boot.ts */
export function install() {
/* Generated, editable checklists with saved state, CSV export and print. Used by the BEP and QA/QC tools. */
(function () {
  const B = BPC;
  B.checklist = function (opts) {
    const key = 'tool:' + opts.id;
    const box = B.$(opts.mount);
    function state() { return B.get(key, { items: null, done: {}, notes: {}, title: '' }); }
    function generate(items) { B.set(key, { items, done: {}, notes: {}, title: opts.titleFn() }); render(); }
    function render() {
      const s = state();
      if (!s.items) { box.innerHTML = '<div class="empty"><h3>Choose your options and generate a checklist</h3><p>It is saved in this browser so you can come back to it.</p></div>'; return; }
      const total = s.items.length, done = s.items.filter(i => s.done[i.id]).length, pct = Math.round(done / total * 100);
      const groups = [...new Set(s.items.map(i => i.sec))];
      box.innerHTML = '<div class="stack-lg"><div class="card meter"><div class="row row--between"><h2 class="h-sm">' + B.esc(s.title) + '</h2><span class="small muted">' + done + ' of ' + total + ' done</span></div><div class="bar"><span style="--v:' + pct + '"></span></div><div class="row no-print"><button class="btn btn--quiet btn--sm" type="button" data-x="csv">' + B.icon('download') + 'Export CSV</button><button class="btn btn--quiet btn--sm" type="button" data-x="print">' + B.icon('print') + 'Print or save PDF</button><button class="btn btn--ghost btn--sm" type="button" data-x="add">' + B.icon('plus') + 'Add your own item</button></div></div>' +
        groups.map(g => '<section><h3 class="h-sm">' + B.esc(g) + '</h3><ul class="checklist">' + s.items.filter(i => i.sec === g).map(i => '<li class="' + (s.done[i.id] ? 'done' : '') + '"><input type="checkbox" id="ck-' + i.id + '" data-ck="' + i.id + '"' + (s.done[i.id] ? ' checked' : '') + '><div class="stack-sm"><label for="ck-' + i.id + '"><span>' + B.esc(i.t) + '</span></label>' + (i.tag ? '<span class="small muted">' + B.esc(i.tag) + '</span>' : '') + '<input class="input input--sm no-print" data-note="' + i.id + '" value="' + B.esc(s.notes[i.id] || '') + '" placeholder="Note or owner" aria-label="Note for ' + B.esc(i.t) + '"></div></li>').join('') + '</ul></section>').join('') + '</div>';
    }
    box.addEventListener('change', e => { const c = e.target.closest('[data-ck]'); if (c) { B.upd(key, {}, s => { s.done[c.dataset.ck] = c.checked; return s; }); render(); } });
    let t; box.addEventListener('input', e => { const n = e.target.closest('[data-note]'); if (n) { clearTimeout(t); t = setTimeout(() => B.upd(key, {}, s => { s.notes[n.dataset.note] = n.value; return s; }), 300); } });
    box.addEventListener('click', e => {
      const x = e.target.closest('[data-x]'); if (!x) return; const s = state();
      if (x.dataset.x === 'csv') B.download(opts.id + '-checklist.csv', B.csv([['Section', 'Item', 'Done', 'Note']].concat(s.items.map(i => [i.sec, i.t, s.done[i.id] ? 'Yes' : 'No', s.notes[i.id] || '']))), 'text/csv');
      if (x.dataset.x === 'print') print();
      if (x.dataset.x === 'add') { const t = prompt('New checklist item'); if (t && t.trim()) { B.upd(key, {}, s => { s.items.push({ id: 'own' + Date.now(), sec: 'Your items', t: t.trim() }); return s; }); render(); } }
    });
    return { generate, render };
  };
})();

}
