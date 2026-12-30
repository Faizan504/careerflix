// @ts-nocheck
/* Behaviour of the /tools/quantity page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, e = B.esc;
  const n = (v, d) => Number(Number(v).toFixed(d == null ? 2 : d)).toLocaleString(undefined, { maximumFractionDigits: d == null ? 2 : d });
  const CALC = {
    concrete: { name: 'Concrete volume', unit: 'm³', fields: [['shape', 'Element', ['Slab or footing', 'Wall', 'Rectangular column', 'Circular column']], ['a', 'Length (m)', 6], ['b', 'Width or thickness (m)', 0.25], ['c', 'Depth or height (m)', 3], ['d', 'Diameter for circular columns (m)', 0.6], ['open', 'Openings to deduct (m²), walls only', 0], ['qty', 'Number of elements', 1], ['waste', 'Allowance for waste (%)', 5]],
      run: v => { let one; const s = v.shape; if (s === 'Circular column') one = Math.PI * Math.pow(v.d / 2, 2) * v.c; else if (s === 'Wall') one = (v.a * v.c - v.open) * v.b; else one = v.a * v.b * v.c; const net = Math.max(0, one) * v.qty; return { net, gross: net * (1 + v.waste / 100), f: s === 'Circular column' ? 'π × (d ÷ 2)² × height × count' : s === 'Wall' ? '(length × height − openings) × thickness × count' : 'length × width × depth × count' }; },
      notes: ['Net geometric volume. Reinforcement displacement is ignored, as is usual for ordering.', 'The waste allowance is yours to set; projects and suppliers differ.'] },
    rebar: { name: 'Reinforcement weight', unit: 'kg', fields: [['dia', 'Bar diameter (mm)', 16], ['len', 'Length of one bar (m)', 12], ['qty', 'Number of bars', 50], ['lap', 'Laps and bends allowance (%)', 0]],
      run: v => { const kgm = v.dia * v.dia / 162.2; const net = kgm * v.len * v.qty; return { net, gross: net * (1 + v.lap / 100), f: 'diameter² ÷ 162.2 = ' + n(kgm, 3) + ' kg per metre, × length × count', extra: '<table class="table" style="margin-top:var(--space-sm)"><caption class="small muted" style="text-align:left;padding-bottom:var(--space-xs)">Mass per metre</caption><tbody>' + [8, 10, 12, 16, 20, 25, 32].map(d => '<tr><th scope="row">' + d + ' mm</th><td class="num">' + n(d * d / 162.2, 3) + ' kg/m</td></tr>').join('') + '</tbody></table>' }; },
      notes: ['Assumes steel at 7,850 kg/m³, which gives diameter² ÷ 162.2 kg per metre.', 'Nominal mass only. Rolling tolerances and your bar schedule rules decide the order quantity.'] },
    formwork: { name: 'Formwork area', unit: 'm²', fields: [['shape', 'Element', ['Slab soffit and edges', 'Wall, both faces', 'Rectangular column']], ['a', 'Length (m)', 6], ['b', 'Width (m)', 4], ['c', 'Height or slab thickness (m)', 0.25], ['qty', 'Number of elements', 1]],
      run: v => { const s = v.shape; const one = s === 'Wall, both faces' ? 2 * v.a * v.c : s === 'Rectangular column' ? 2 * (v.a + v.b) * v.c : v.a * v.b + 2 * (v.a + v.b) * v.c; const net = one * v.qty; return { net, gross: net, f: s === 'Wall, both faces' ? '2 × length × height × count' : s === 'Rectangular column' ? '2 × (length + width) × height × count' : '(length × width) + perimeter × thickness, × count' }; },
      notes: ['Contact area only. Wall ends and openings are not included.', 'Slab edges assume a free edge on all four sides.'] },
    duct: { name: 'Duct surface area', unit: 'm²', fields: [['shape', 'Duct', ['Rectangular', 'Round']], ['w', 'Width or diameter (mm)', 600], ['h', 'Height (mm), rectangular only', 400], ['len', 'Length (m)', 20], ['waste', 'Seams and fittings allowance (%)', 0]],
      run: v => { const one = v.shape === 'Round' ? Math.PI * v.w / 1000 * v.len : 2 * (v.w + v.h) / 1000 * v.len; return { net: one, gross: one * (1 + v.waste / 100), f: v.shape === 'Round' ? 'π × diameter × length' : '2 × (width + height) × length' }; },
      notes: ['Outside surface of straight duct. Use it for sheet metal or insulation area estimates.', 'Fittings, flanges and seams are covered only by the allowance you set.'] },
    pipe: { name: 'Pipe water volume', unit: 'L', fields: [['di', 'Internal diameter (mm)', 50], ['len', 'Length (m)', 100]],
      run: v => { const net = Math.PI * Math.pow(v.di / 2000, 2) * v.len * 1000; return { net, gross: net, f: 'π × (internal diameter ÷ 2)² × length × 1,000' }; },
      notes: ['Use the internal diameter from the pipe standard, not the nominal size.', 'Useful for system fill and dosing estimates. Equipment volume is not included.'] }
  };
  let cur = location.hash.slice(1) in CALC ? location.hash.slice(1) : 'concrete';
  const state = () => B.get('tool:qty', {});
  function tabs() { B.$('#tabs').innerHTML = Object.entries(CALC).map(([k, c]) => '<button class="tab" role="tab" type="button" data-k="' + k + '" aria-selected="' + (k === cur) + '">' + c.name + '</button>').join(''); }
  function form() {
    const c = CALC[cur], s = state()[cur] || {};
    B.$('#calc').innerHTML = '<div class="form-grid">' + c.fields.map(([k, l, d]) => '<div class="field"><label for="q-' + k + '">' + l + '</label>' + (Array.isArray(d) ? '<select class="input" id="q-' + k + '" name="' + k + '">' + d.map(o => '<option' + (s[k] === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>' : '<input class="input" id="q-' + k + '" name="' + k + '" type="number" step="any" min="0" value="' + (s[k] != null ? s[k] : d) + '">') + '</div>').join('') + '</div><output class="calc-out" id="out" for="' + c.fields.map(f => 'q-' + f[0]).join(' ') + '"></output><ul class="small muted stack-sm">' + c.notes.map(x => '<li>' + x + '</li>').join('') + '</ul><div class="row"><button class="btn btn--sm" type="submit">Add to my list</button></div>';
    calc();
  }
  function vals() { const o = {}; CALC[cur].fields.forEach(([k, , d]) => { const i = B.$('#q-' + k); o[k] = Array.isArray(d) ? i.value : Math.max(0, Number(i.value) || 0); }); return o; }
  function calc() {
    const v = vals(), r = CALC[cur].run(v), u = CALC[cur].unit;
    B.upd('tool:qty', {}, m => { m[cur] = v; return m; });
    B.$('#out').innerHTML = '<span class="calc-out__n">' + n(r.gross) + ' <small>' + u + '</small></span>' + (r.gross !== r.net ? '<span class="small">' + n(r.net) + ' ' + u + ' before allowance</span>' : '') + '<span class="small muted">Formula: ' + e(r.f) + '</span>' + (r.extra || '');
    return r;
  }
  function log() {
    const L = B.get('tool:qty-log', []);
    B.$('#log').innerHTML = '<div class="card"><h2 class="card__title">My list</h2>' + (L.length ? '<ul class="stack-sm small">' + L.map((x, i) => '<li class="actrow"><span>' + e(x.label) + '</span><span><b>' + n(x.val) + ' ' + x.unit + '</b> <button class="linkbtn" type="button" data-rm="' + i + '" aria-label="Remove">Remove</button></span></li>').join('') + '</ul><div class="row"><button class="btn btn--quiet btn--sm" type="button" id="csv">Export CSV</button><button class="btn btn--ghost btn--sm" type="button" id="clear">Clear</button></div>' : '<p class="small muted">Add results to build a quick take-off you can export.</p>') + '</div>';
  }
  B.$('#tabs').addEventListener('click', ev => { const b = ev.target.closest('[data-k]'); if (b) { cur = b.dataset.k; history.replaceState(null, '', '#' + cur); tabs(); form(); } });
  B.$('#calc').addEventListener('input', calc);
  B.$('#calc').addEventListener('submit', ev => { ev.preventDefault(); const r = calc(), v = vals(); const label = prompt('Label for this line', CALC[cur].name + (v.shape ? ', ' + v.shape.toLowerCase() : '')); if (label === null) return; B.upd('tool:qty-log', [], l => l.concat({ label: label || CALC[cur].name, val: Number(r.gross.toFixed(3)), unit: CALC[cur].unit })); log(); });
  document.addEventListener('click', ev => {
    const r = ev.target.closest('[data-rm]'); if (r) { B.upd('tool:qty-log', [], l => l.filter((x, i) => i !== Number(r.dataset.rm))); log(); }
    if (ev.target.closest('#csv')) B.download('quantities.csv', B.csv([['Item', 'Quantity', 'Unit']].concat(B.get('tool:qty-log', []).map(x => [x.label, x.val, x.unit]))), 'text/csv');
    if (ev.target.closest('#clear') && confirm('Clear your list?')) { B.set('tool:qty-log', []); log(); }
  });
  tabs(); form(); log();
})();
}
