// @ts-nocheck
/* Behaviour of the /bim-services page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, AG = BPC_AGENCY, art = BPC_ART, esc = B.esc, D = B.D;
  const s = AG.services.find(x => x.id === B.qs('id'));
  if (!s) { B.$('#sv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Service not found</h1><p>It may have been renamed.</p><a class="btn btn--sm" href="/bim-services">All services</a></div>'; return; }
  document.title = s.name + ' | BIM services | BIM Professionals Community';
  B.$('#crumb').textContent = s.name;
  const tick = t => '<li>' + B.icon('check') + '<span>' + esc(t) + '</span></li>';
  const roles = s.roles.map(id => (D.roles || []).find(r => r.id === id)).filter(Boolean);
  let stageEl = null; const KIND3D = { coordination: 'clash', 'scan-to-bim': 'scan', '4d': 'sequence' };
  function render() {
    const sw = s.software.map(x => x.toLowerCase());
    const people = B.allPeople().filter(p => p.isPublic !== false && (p.software || []).some(x => sw.includes(String(x).toLowerCase()))).slice(0, 4);
    const qs = B.list('questions').filter(q => sw.includes(String(q.cat).toLowerCase()) || (q.tags || []).some(t => sw.includes(String(t).toLowerCase()))).slice(0, 3);
    const cs = B.examples() ? AG.cases.filter(c => c.services.includes(s.id)) : [];
    const others = AG.services.filter(x => x.group === s.group && x.id !== s.id);
    B.$('#svc').innerHTML =
      '<div class="svc-hero"><div class="stack-lg"><h1>' + esc(s.name) + '</h1><p class="lead">' + esc(s.intro) + '</p><div class="row"><a class="btn" href="/get-a-quote?service=' + s.id + '">Get a quote for this</a><a class="btn btn--quiet" href="#price">What affects the price</a></div></div><div class="artbox">' + art(s.art, s.name) + '</div></div>' +
      '<dl class="stats" style="--n:3;margin-top:var(--space-2xl)"><div><dt class="small muted">Level of development</dt><dd><b style="font-size:var(--text-title)">' + esc(s.lod) + '</b></dd></div><div><dt class="small muted">Project stages</dt><dd><b style="font-size:var(--text-title)">' + esc(s.stages.join(', ')) + '</b></dd></div><div><dt class="small muted">Software</dt><dd><b style="font-size:var(--text-title)">' + esc(s.software.join(', ')) + '</b></dd></div></dl>' +
      '<div class="cols2 section--s" style="padding-top:var(--space-3xl)"><div class="stack-md"><h2 class="h-sm">What you get</h2><ul class="ticks">' + s.deliverables.map(tick).join('') + '</ul></div><div class="stack-md"><h2 class="h-sm">What we need from you</h2><ul class="ticks">' + s.inputs.map(tick).join('') + '</ul><p class="small muted">Missing something? Send what you have. The proposal lists any questions instead of guessing.</p></div></div>' +
      '<div class="cols2" style="padding-top:var(--space-3xl)"><div class="stack-md"><h2 class="h-sm">Good for</h2><ul class="ticks">' + s.for.map(tick).join('') + '</ul></div><div class="stack-md" id="price"><h2 class="h-sm">What affects the price</h2><ul class="ticks">' + s.price.map(tick).join('') + '</ul><p class="small muted">Every proposal shows the breakdown. There is no charge for a quote.</p></div></div>' +
      '<section style="padding-top:var(--space-3xl)" aria-labelledby="team-h"><div class="head head--split"><h2 id="team-h">Who delivers it</h2><p class="lead">The roles on a typical team, staffed from the <a class="link" href="/delivery-network">delivery network</a>. Each role has a public career path.</p></div>' +
        '<div class="models">' + roles.map(r => '<div class="card"><h3 class="card__title">' + esc(r.title) + '</h3><p class="small">' + esc(r.does) + '</p><a class="link small" href="/career-roadmap#' + r.id + '">Skills for this role</a></div>').join('') + '</div>' +
        (people.length ? '<h3 class="h-sm" style="margin-top:var(--space-2xl)">Members with these skills</h3><ul class="people-mini" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr));gap:var(--space-sm);margin-top:var(--space-md)">' + people.map(p => '<li><a class="card card--link row" style="flex-wrap:nowrap" href="/bim-professionals/' + esc(p.id) + '">' + B.av(p, 'sm') + '<span class="stack-sm" style="gap:2px;min-width:0"><b class="small">' + esc(B.label(p)) + '</b><span class="small muted">' + esc((p.software || []).slice(0, 3).join(', ')) + '</span>' + B.exBadge(p) + '</span></a></li>').join('') + '</ul>' : '') +
      '</section>' +
      '<section style="padding-top:var(--space-3xl)" aria-labelledby="tools-h"><div class="head head--split"><h2 id="tools-h">The checklists we deliver against</h2><p class="lead">Free on this site, so you can check our work the same way we do.</p></div><div class="row">' + s.tools.map(([h, t]) => '<a class="btn btn--quiet btn--sm" href="' + h + '">' + t + '</a>').join('') + '</div></section>' +
      (cs.length ? '<section style="padding-top:var(--space-3xl)" aria-labelledby="cs-h"><h2 id="cs-h" style="margin-bottom:var(--space-xl)">Projects with this service</h2><div class="cases">' + cs.map(B.caseCard).join('') + '</div></section>' : '') +
      '<section class="cols2" style="padding-top:var(--space-3xl)" aria-labelledby="q-h"><div class="stack-md"><h2 id="q-h" class="h-sm">Questions about ' + esc(s.name.toLowerCase()) + '</h2><div class="faq">' + s.faq.map(([q, a]) => '<details><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details>').join('') + '</div></div>' +
        '<div class="stack-md"><h2 class="h-sm">From the community Q&amp;A</h2>' + (qs.length ? '<ul class="stack-sm">' + qs.map(q => '<li><a class="link" href="/bim-qa/' + esc(q.id) + '">' + esc(q.title) + '</a></li>').join('') + '</ul>' : '<p class="muted">No questions on this topic yet.</p>') + '<p><a class="btn btn--quiet btn--sm" href="/bim-qa#ask">Ask the community, free</a></p></div></section>' +
      (others.length ? '<section style="padding-top:var(--space-3xl)" aria-labelledby="o-h"><h2 id="o-h" class="h-sm" style="margin-bottom:var(--space-lg)">Often combined with</h2><div class="svc-grid">' + others.map(o => '<a class="svc" href="/bim-services/' + o.id + '"><div class="artbox">' + art(o.art, o.name) + '</div><h3>' + esc(o.name) + '</h3><p>' + esc(o.short) + '</p><span class="more-link">Scope and deliverables</span></a>').join('') + '</div></section>' : '');
    const ph = B.$('#svc .svc-hero > .artbox'), k3 = KIND3D[s.id];
    if (ph && k3 && window.BIM3D) { if (stageEl) ph.replaceWith(stageEl); else if (BIM3D.mount(ph, k3)) stageEl = ph; }
  }
  render(); B.on(k => { if (/examples|questions|members|profile|pub/.test(k)) render(); });
})();
}
