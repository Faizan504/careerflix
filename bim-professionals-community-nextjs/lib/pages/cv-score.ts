// @ts-nocheck
/* Behaviour of the /bim-resume-score page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#cvf');
  B.$('#weights').innerHTML = B.D.LIVE.rubric.map(r => '<li><span>' + r.label + '</span><div class="bar bar--accent"><span style="--v:' + r.w / 27 * 100 + '"></span></div><b class="num">' + r.w + ' pts</b></li>').join('');
  B.$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; B.$$('.tab').forEach(t => t.setAttribute('aria-selected', String(t === b))); B.$('#m-paste').hidden = b.dataset.m !== 'paste'; B.$('#m-file').hidden = b.dataset.m !== 'file'; });
  B.$('#cv-file').addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; if (!/\.(txt|md)$/i.test(file.name) && file.type !== 'text/plain') { B.$('.status', f).textContent = 'This preview reads text files only. Paste the text from your PDF or Word file instead.'; B.$('.status', f).className = 'status is-error'; return; } if (file.size > 3 * 1024 * 1024) { B.$('.status', f).textContent = 'Files up to 3 MB.'; return; } file.text().then(t => { B.$('#cv-text').value = t; B.$('[data-m=paste]').click(); f.requestSubmit(); }); });
  function show(r) {
    B.$('#result').innerHTML = '<div class="card"><span class="small muted">Your BIM CV score</span><p class="score-big">' + r.total + '<span style="font-size:.4em;color:var(--color-muted)"> / 100</span></p><div class="bar ' + (r.total >= 70 ? '' : 'bar--accent') + '"><span style="--v:' + r.total + '"></span></div><p class="small">' + (r.total >= 80 ? 'Strong. Tidy the gaps below and it is ready to send.' : r.total >= 60 ? 'Good base. The gaps below are worth fixing before you apply.' : 'Work on the gaps below, starting with the heaviest sections.') + '</p></div>' +
      '<div class="card"><h2 class="card__title">Breakdown</h2><ol class="rubric">' + r.rows.map(x => '<li><span>' + x.label + '</span><div class="bar ' + (x.pts / x.w >= 0.7 ? '' : 'bar--accent') + '"><span style="--v:' + Math.round(x.pts / x.w * 100) + '"></span></div><b class="num">' + x.pts + '/' + x.w + '</b></li>').join('') + '</ol></div>' +
      '<div class="card"><h2 class="card__title">Gaps to close</h2><ul class="stack-sm small">' + (r.rows.filter(x => x.gap).sort((a, b) => (b.w - b.pts) - (a.w - a.pts)).map(x => '<li><b>' + x.label + ' (+' + (x.w - x.pts) + ' possible):</b> ' + B.esc(x.gap) + '</li>').join('') || '<li>No major gaps found.</li>') + '</ul><a class="btn btn--quiet btn--sm" href="/bim-resume-builder">Fix it in the resume builder</a></div>';
  }
  f.addEventListener('submit', e => {
    e.preventDefault(); const t = B.$('#cv-text').value, s = B.$('.status', f);
    if (t.trim().split(/\s+/).length < 60) { s.textContent = 'Paste the whole CV: at least 60 words.'; s.className = 'status is-error'; return; }
    s.textContent = ''; const r = B.cvscore(t); show(r);
    B.upd('cvscores', [], l => l.concat({ total: r.total, ts: B.now() }).slice(-10));
    if (matchMedia('(max-width: 64rem)').matches) B.$('#result').scrollIntoView();
  });
  B.$('#sample').addEventListener('click', () => {
    B.$('#cv-text').value = 'Sample Candidate\nBIM Coordinator | Dubai, UAE | sample.candidate@example.com | +971 50 000 0000 | portfolio: https://example.com/work\n\nSummary\nBIM coordinator with 6 years on hospital and metro projects. Runs weekly clash detection on federated models and works to ISO 19650 and the project BEP.\n\nExperience\nBIM Coordinator, Sample Engineering Ltd, Dubai. 2021 to Present\n- Federated architecture, structure and MEP models in Navisworks for a 400-bed hospital, 12 floors.\n- Resolved 1,800 clashes before site mobilisation and cut RFIs by 30%.\n- Built Dynamo graphs that renumbered 600 sheets and saved 40 hours per issue.\n\nBIM Modeller, Example Consultants, Mumbai. 2018 to 2021\n- Modelled metro station MEP services in Revit and exported IFC for coordination.\n\nEducation\nBachelor of Engineering, Mechanical\n\nCertifications\nAutodesk Certified Professional, Revit for Mechanical Design\n\nSkills\nRevit, Navisworks, Dynamo, AutoCAD, BIM 360, clash detection, CDE workflows, LOD, COBie\n\nProjects\nHospital, 400 beds. Metro stations, 6 km viaduct.';
    f.requestSubmit();
  });
  const tr = B.get('cv:transfer', null); if (tr && B.qs('from') === 'builder') { B.$('#cv-text').value = tr; f.requestSubmit(); }
})();
}
