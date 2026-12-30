// @ts-nocheck
/* Behaviour of the /bim-projects page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, AG = BPC_AGENCY, art = BPC_ART, esc = B.esc, id = B.qs('id');
  const tick = t => '<li>' + B.icon('check') + '<span>' + esc(t) + '</span></li>';
  const lines = v => Array.isArray(v) ? v : String(v || '').split('\n').map(x => x.trim()).filter(Boolean);
  function render() {
    const c = B.list('cases').concat(B.examples() ? AG.cases : []).find(x => x.id === id);
    if (!c) { B.$('#cv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Project not shown</h1><p>It may be example content, and examples are hidden.</p><a class="btn btn--sm" href="/bim-projects">All projects</a></div>'; return; }
    document.title = c.title + ' | Projects | BIM Professionals Community';
    B.$('#crumb').textContent = c.title;
    const svcs = c.services || [], team = c.team || [];
    B.$('#case').innerHTML =
      '<div class="svc-hero"><div class="stack-lg"><div class="case__meta"><span>' + esc(c.sector || '') + '</span><span>' + esc([c.city, c.country].filter(Boolean).join(', ')) + '</span>' + (c.year ? '<span>' + esc(String(c.year)) + '</span>' : '') + B.exBadge(c) + '</div><h1>' + esc(c.title) + '</h1><p class="lead">' + esc(c.summary || '') + '</p>' +
        (c.client ? '<p class="small muted">Client: ' + esc(c.client) + '</p>' : '') + '<div class="row" style="gap:var(--space-2xs)">' + svcs.map(s => '<a class="tag" href="/bim-services/' + esc(s) + '">' + esc(B.svcName(s)) + '</a>').join('') + '</div></div>' + B.caseCover(c, true) + '</div>' +
      '<div class="layout layout--right" style="margin-top:var(--space-3xl)"><div class="stack-xl">' +
        '<section class="stack-md"><h2 class="h-sm">The challenge</h2><p class="lead" style="font-size:var(--text-md)">' + esc(c.challenge || '') + '</p></section>' +
        '<section class="stack-md"><h2 class="h-sm">How the team approached it</h2><ol class="steps-list">' + lines(c.approach).map(a => '<li><span>' + esc(a) + '</span></li>').join('') + '</ol></section>' +
        '<section class="stack-md"><h2 class="h-sm">What was handed over</h2><ul class="ticks">' + lines(c.deliverables).map(tick).join('') + '</ul></section>' +
        '<section class="stack-md"><h2 class="h-sm">Outcome</h2><ul class="ticks">' + lines(c.outcome).map(tick).join('') + '</ul></section>' +
      '</div><aside class="aside"><div class="card stack-sm"><h2 class="card__title">Project facts</h2><dl class="kv small">' +
        (team.length ? '<dt>Team</dt><dd>' + team.map(([r, n]) => esc(n + ' ' + r)).join('<br>') + '</dd>' : '') + (c.lod ? '<dt>LOD</dt><dd>' + esc(c.lod) + '</dd>' : '') + (c.software ? '<dt>Software</dt><dd>' + esc(lines(c.software).join(', ')) + '</dd>' : '') + '</dl></div>' +
        '<div class="card card--tint stack-sm"><h2 class="card__title">A project like this?</h2><p class="small muted">Send the brief and get a proposal with a named team.</p><a class="btn btn--sm" href="/get-a-quote?service=' + esc(svcs[0] || '') + '">Get a quote</a></div></aside></div>';
  }
  render(); B.on(k => { if (/examples|my:cases/.test(k)) render(); });
})();
}
