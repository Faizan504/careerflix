/* Job matching shared by jobs, job, dashboard and company pages */
(function () {
  const B = BPC;
  function mySkills() {
    const p = B.me(); if (!p) return null;
    return (p.skills || []).concat(p.software || []).map(s => s.toLowerCase().trim()).filter(Boolean);
  }
  function match(job) {
    const mine = mySkills(); if (!mine) return null;
    const have = job.skills.filter(s => mine.some(m => m === s.toLowerCase() || s.toLowerCase().includes(m) && m.length > 3));
    const missing = job.skills.filter(s => !have.includes(s));
    const disc = B.me().disc === job.disc ? 1 : 0;
    const pct = Math.round((have.length / job.skills.length) * 85 + disc * 15);
    return { pct, have, missing };
  }
  function matchHTML(job, full) {
    const m = match(job);
    if (!m) return '<span class="small muted">' + B.icon('lock') + ' Join to see how you match</span>';
    if (!full) return '<span class="matchpill" style="--v:' + m.pct + '"><b>' + m.pct + '%</b> match</span>';
    return '<div class="stack-sm"><div class="row row--between"><b>' + m.pct + '% match with your profile</b><span class="small muted">' + m.have.length + ' of ' + job.skills.length + ' skills</span></div><div class="bar bar--accent"><span style="--v:' + m.pct + '"></span></div>' +
      '<div class="tags">' + m.have.map(s => '<span class="badge badge--ok">' + B.icon('check') + B.esc(s) + '</span>').join('') + m.missing.map(s => '<span class="badge badge--plain">Missing: ' + B.esc(s) + '</span>').join('') + '</div>' +
      (m.missing.length ? '<p class="small muted">Add skills you have to <a class="link" href="profile.html?id=me#edit">your profile</a>, or close the gap in the <a class="link" href="learning.html">learning hub</a>.</p>' : '') + '</div>';
  }
  const jobs = () => B.list('jobs').filter(j => !j.pending);
  B.careers = { match, matchHTML, jobs };
})();
