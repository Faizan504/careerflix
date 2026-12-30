// @ts-nocheck
/* Behaviour of the /bim-services page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, AG = BPC_AGENCY, art = BPC_ART, esc = B.esc;
  B.$('#hero-art').innerHTML = art('hub', 'An isometric building model with a clash marked on level 3');
  if (window.BIM3D) BIM3D.mount(B.$('#hero-art'), 'lod');
  B.$('#svc-groups').innerHTML = AG.groups.map(g => '<div class="svc-group"><div><h3>' + g.name + '</h3><p>' + g.line + '</p></div><div class="svc-grid">' +
    AG.services.filter(s => s.group === g.id).map(s => '<a class="svc" href="/bim-services/' + s.id + '"><div class="artbox">' + art(s.art, s.name) + '</div><h3>' + esc(s.name) + '</h3><p>' + esc(s.short) + '</p><span class="more-link">Scope and deliverables</span></a>').join('') + '</div></div>').join('');
  B.$('#why').innerHTML = AG.why.map(([t, d]) => '<div data-reveal><b>' + t + '</b><span>' + d + '</span></div>').join('');
  B.$('#flow').innerHTML = AG.process.map(([t, d]) => '<li><b>' + t + '</b><span>' + d + '</span></li>').join('');
  B.$('#models').innerHTML = AG.models.map(m => '<div class="card"><h3 class="card__title">' + m.name + '</h3><p class="small">' + m.line + '</p><p class="small muted">Good for: ' + m.best + '</p><a class="link small" href="/get-a-quote?model=' + m.id + '">Ask about this</a></div>').join('');
  B.$('#sectors').innerHTML = AG.sectors.map(s => '<span class="tag">' + s + '</span>').join('');
  B.$('#faq').innerHTML = AG.faq.map(([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('');
  function cases() {
    const l = B.list('cases').filter(c => c.status !== 'Draft').concat(B.examples() ? AG.cases : []).slice(0, 3);
    B.$('#cases-sec').hidden = !l.length;
    B.$('#cases').innerHTML = l.map(c => B.caseCard(c)).join('');
  }
  cases(); B.on(k => { if (/examples|my:cases/.test(k)) cases(); });
})();
}
