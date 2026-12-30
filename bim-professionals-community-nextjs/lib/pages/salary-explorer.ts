// @ts-nocheck
/* Behaviour of the /salary-explorer page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, e = B.esc;
  const all = () => B.list('jobs').filter(j => !j.pending);
  const fill = (id, vals, any) => { const cur = B.$(id).value; B.$(id).innerHTML = '<option value="">' + any + '</option>' + vals.map(v => '<option value="' + e(v[0]) + '">' + e(v[1]) + '</option>').join(''); B.$(id).value = cur; };
  const med = a => { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  function render() {
    const J = all();
    fill('#se-country', [...new Set(J.map(j => j.country))].sort().map(c => [c, c]), 'Any country');
    fill('#se-disc', D.LIVE.disciplines.filter(d => J.some(j => j.disc === d.id)).map(d => [d.id, d.name]), 'Any discipline');
    const c = B.$('#se-country').value, d = B.$('#se-disc').value, l = B.$('#se-level').value;
    const L = J.filter(j => (!c || j.country === c) && (!d || j.disc === d) && (!l || j.level === l));
    const paid = L.filter(j => j.salary), unpaid = L.length - paid.length;
    B.$('#se-meta').textContent = B.plural(L.length, 'listing') + ', ' + paid.length + ' with published pay, ' + unpaid + ' without';
    if (!paid.length) { B.$('#se-out').innerHTML = '<div class="empty"><h3>No published pay for this filter</h3><p>' + (B.examples() ? 'Widen the filters.' : 'There are no live listings in this preview. With examples on you can see how the explorer works.') + '</p></div>'; return; }
    const groups = {};
    paid.forEach(j => { const k = j.salary.cur + ' a ' + j.salary.per; (groups[k] = groups[k] || []).push(j); });
    B.$('#se-out').innerHTML = (paid.some(j => j.ex) ? '<p class="note">Ranges below come from example listings for design review. Hide examples to see live data only.</p>' : '') + Object.entries(groups).map(([k, js]) => {
      const lo = Math.min(...js.map(j => j.salary.min)), hi = Math.max(...js.map(j => j.salary.max)), span = hi - lo || 1;
      return '<section class="card"><div class="row row--between"><h2 class="h-sm">' + e(k) + '</h2><span class="small muted">' + B.plural(js.length, 'listing') + ', midpoint median ' + B.money(Math.round(med(js.map(j => (j.salary.min + j.salary.max) / 2))), js[0].salary.cur) + '</span></div>' +
        '<ul class="ranges">' + js.sort((a, b) => a.salary.min - b.salary.min).map(j => '<li><a class="link small" href="/bim-jobs/' + j.id + '">' + e(j.title) + '</a><span class="small muted">' + e(j.city) + ', ' + j.level + '</span><span class="range" aria-hidden="true"><span style="--a:' + ((j.salary.min - lo) / span * 100).toFixed(1) + ';--b:' + ((j.salary.max - lo) / span * 100).toFixed(1) + '"></span></span><span class="small num">' + B.money(j.salary.min) + ' to ' + B.money(j.salary.max) + '</span></li>').join('') + '</ul>' +
        '<div class="row row--between small muted"><span>' + B.money(lo, js[0].salary.cur) + '</span><span>' + B.money(hi, js[0].salary.cur) + '</span></div></section>';
    }).join('');
  }
  ['#se-country', '#se-disc', '#se-level'].forEach(s => B.$(s).addEventListener('change', render));
  render(); B.on(k => { if (/examples|jobs/.test(k)) render(); });
})();
}
