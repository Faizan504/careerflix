// @ts-nocheck
/* Behaviour of the /tools/lod page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, L = B.D.lod;
  const opts = L.map(l => '<option value="' + l.v + '">LOD ' + l.v + ', ' + l.name + '</option>').join('');
  B.$('#l-a').innerHTML = opts; B.$('#l-b').innerHTML = opts; B.$('#l-a').value = '300'; B.$('#l-b').value = '350';
  function render() {
    const q = B.$('#l-q').value.toLowerCase();
    B.$('#scale').innerHTML = L.map(l => { const hit = !q || (l.v + l.name + l.def + l.eg).toLowerCase().includes(q); return '<li class="card lod' + (hit ? '' : ' is-dim') + '"><span class="lod__v">' + l.v + '</span><h2 class="card__title">' + l.name + '</h2><p class="small">' + B.esc(l.def) + '</p><p class="small muted"><b>Example:</b> ' + B.esc(l.eg) + '</p></li>'; }).join('');
    const a = L.find(l => l.v === B.$('#l-a').value), b = L.find(l => l.v === B.$('#l-b').value);
    B.$('#cmp').innerHTML = [a, b].map(l => '<div class="stack-sm"><h3 class="h-sm">LOD ' + l.v + ', ' + l.name + '</h3><p class="small">' + B.esc(l.def) + '</p><p class="small muted">' + B.esc(l.eg) + '</p></div>').join('');
  }
  B.$('#l-q').addEventListener('input', render); B.$('#l-a').addEventListener('change', render); B.$('#l-b').addEventListener('change', render);
  render();
})();
}
