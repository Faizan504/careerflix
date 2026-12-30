// @ts-nocheck
/* Behaviour of the /job-matcher page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, C = B.careers, e = B.esc;
  let cur = B.qs('job') || null, pasted = null;
  const VOCAB = [...new Set(D.jobs.flatMap(j => j.skills).concat(D.roles.flatMap(r => r.software.concat(r.skills)), D.knowledge))];
  B.$('#jm-disc').innerHTML = D.LIVE.disciplines.map(d => '<option value="' + d.id + '">' + d.name + '</option>').join('');
  function list() {
    const q = B.$('#jm-q').value.toLowerCase(), js = C.jobs().filter(j => (j.title + ' ' + B.company(j.co).name).toLowerCase().includes(q));
    if (!cur && js.length && !pasted) cur = js[0].id;
    B.$('#jm-list').innerHTML = js.length ? js.map(j => { const m = C.match(j); return '<button type="button" data-j="' + j.id + '" aria-pressed="' + (cur === j.id && !pasted) + '"><span>' + e(j.title) + '<small class="muted" style="display:block">' + e(B.company(j.co).name) + '</small></span>' + (m ? '<span class="count">' + m.pct + '%</span>' : '') + '</button>'; }).join('') : '<p class="small muted">' + (B.examples() ? 'No roles match.' : 'No live listings in this preview. Paste a role instead.') + '</p>';
  }
  function show() {
    const j = pasted || C.jobs().find(x => x.id === cur);
    if (!j) { B.$('#res').innerHTML = '<div class="empty"><h2 class="h-sm">Choose a role</h2><p>Pick one on the left or paste a job description.</p></div>'; return; }
    if (!B.user()) { B.$('#res').innerHTML = '<div class="empty"><h2 class="h-sm">Your match needs a profile</h2><p>Join free and add your software, skills and preferences. The calculation is shown below once you do.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; return; }
    const m = C.match(j);
    B.$('#res').innerHTML = '<div class="stack-sm"><div class="row">' + (j.ex ? B.exBadge(j) : '') + (pasted ? '<span class="badge badge--plain">Pasted role</span>' : '') + '</div><h2 style="font-size:var(--text-section)">' + e(j.title) + '</h2>' + (pasted ? '' : '<p class="card__meta"><a class="link" href="/companies/' + j.co + '">' + e(B.company(j.co).name) + '</a><span>' + e(j.city) + ', ' + e(j.country) + '</span><span>' + j.mode + '</span><span>' + j.level + '</span></p>') + '</div>' +
      '<div class="card">' + C.matchHTML(j, true) + '</div>' +
      '<div class="grid grid-2">' + m.factors.map(x => '<div class="card factor"><div class="row row--between"><h3 class="card__title">' + x.label + '</h3><b>' + x.got + ' / ' + x.max + '</b></div><div class="bar' + (x.got === x.max ? '' : ' bar--accent') + '"><span style="--v:' + Math.round(x.got / x.max * 100) + '"></span></div><p class="small muted">' + e(x.why) + '</p></div>').join('') + '</div>' +
      (pasted && !j.skills.length ? '<p class="note">We did not recognise any BIM skills in that description, so the skills factor is empty.</p>' : '') +
      '<div class="row">' + (pasted ? '' : '<a class="btn" href="/bim-jobs/' + j.id + '">Open the role</a>') + '<a class="btn btn--quiet" href="/cover-letter' + (pasted ? '' : '?job=' + j.id) + '">Draft a cover letter</a><a class="btn btn--ghost" href="/skill-gap">Plan the gaps</a></div>';
    if (m.factors.some(x => x.id === 'prefs' && x.got < x.max)) B.$('#res').insertAdjacentHTML('beforeend', '<p class="small muted">Tip: set your work model and target countries in <a class="link" href="/profile#sec-career">career preferences</a>.</p>');
  }
  B.$('#jm-list').addEventListener('click', ev => { const b = ev.target.closest('[data-j]'); if (b) { cur = b.dataset.j; pasted = null; list(); show(); } });
  B.$('#jm-q').addEventListener('input', list);
  B.$('.tabs').addEventListener('click', ev => { const b = ev.target.closest('[data-src]'); if (!b) return; B.$$('[data-src]').forEach(x => x.setAttribute('aria-selected', String(x === b))); B.$('#src-board').hidden = b.dataset.src !== 'board'; B.$('#src-paste').hidden = b.dataset.src !== 'paste'; });
  B.$('#src-paste').addEventListener('submit', ev => {
    ev.preventDefault(); const f = ev.target; if (!B.validate(f)) return;
    const t = f.jd.value.toLowerCase();
    pasted = { id: 'pasted', title: f.title.value.trim() || 'Pasted role', skills: VOCAB.filter(v => t.includes(v.toLowerCase())), disc: f.disc.value, level: f.level.value, mode: f.mode.value, country: f.country.value.trim() || 'Any' };
    list(); show();
  });
  list(); show();
  B.on(k => { if (/profile|user|examples|jobs/.test(k)) { list(); show(); } });
})();
}
