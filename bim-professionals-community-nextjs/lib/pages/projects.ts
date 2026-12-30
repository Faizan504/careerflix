// @ts-nocheck
/* Behaviour of the /bim-projects page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, AG = BPC_AGENCY;
  B.$('#f-sector').insertAdjacentHTML('beforeend', AG.sectors.map(s => '<option>' + s + '</option>').join(''));
  B.$('#f-svc').insertAdjacentHTML('beforeend', AG.services.map(s => '<option value="' + s.id + '">' + B.esc(s.name) + '</option>').join(''));
  const pre = B.qs('service'); if (pre) B.$('#f-svc').value = pre;
  function render() {
    const sec = B.$('#f-sector').value, sv = B.$('#f-svc').value;
    const all = B.list('cases').filter(c => c.status !== 'Draft').concat(B.examples() ? AG.cases : []);
    const l = all.filter(c => (!sec || c.sector === sec) && (!sv || (c.services || []).includes(sv)));
    B.$('#count').textContent = B.plural(l.length, 'project');
    B.$('#list').innerHTML = l.length ? l.map(c => B.caseCard(Object.assign({ art: 'model', services: [], summary: '', city: '', country: '' }, c))).join('') :
      '<div class="empty" style="grid-column:1/-1"><h3>' + (all.length ? 'No project matches these filters' : 'Case studies are on the way') + '</h3><p>' + (all.length ? 'Try another sector or service.' : 'Projects are published here once clients approve them. Examples are hidden right now.') + '</p><a class="btn btn--sm" href="/get-a-quote">Start a project</a></div>';
  }
  B.$('#f-sector').addEventListener('change', render); B.$('#f-svc').addEventListener('change', render);
  render(); B.on(k => { if (/examples|my:cases/.test(k)) render(); });
})();
}
