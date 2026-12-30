// @ts-nocheck
/* Ported from the static site's careers.js; installed on window.BPC by lib/client/boot.ts */
export function install() {
/* Job matching shared by jobs, job, job matcher, dashboard and company pages.
   Rule-based and explainable: four factors with fixed weights. No AI, no hidden inputs. */
(function () {
  const B = BPC;
  const BANDS = { Junior: [0, 2], Mid: [3, 6], Senior: [6, 10], Lead: [8, 40] };
  const W = { skills: 60, disc: 15, exp: 15, prefs: 10 };
  function mySkills() {
    const p = B.me(); if (!p) return null;
    return (p.skills || []).concat(p.software || []).map(s => String(s).toLowerCase().trim()).filter(Boolean);
  }
  const hasSkill = (mine, s) => { const t = s.toLowerCase(); return mine.some(m => m === t || (m.length > 3 && (t.includes(m) || m.includes(t)))); };
  function match(job) {
    const mine = mySkills(); if (!mine) return null;
    const p = B.me();
    const have = job.skills.filter(s => hasSkill(mine, s));
    const missing = job.skills.filter(s => !have.includes(s));
    const f = [];
    f.push({ id: 'skills', label: 'Skills and software', max: W.skills, got: Math.round(have.length / job.skills.length * W.skills), why: have.length + ' of ' + job.skills.length + ' listed skills are on your profile' });
    f.push({ id: 'disc', label: 'Discipline', max: W.disc, got: p.disc === job.disc ? W.disc : 0, why: p.disc === job.disc ? 'Same discipline as the role' : 'The role is in ' + ((B.DISC[job.disc] || {}).name || 'another discipline') });
    const band = BANDS[job.level] || [0, 40], yrs = p.expSet || p.exp > 0 ? Number(p.exp) : null;
    let eg = 0, ew;
    if (yrs == null) ew = 'Add your years in BIM to score this';
    else if (yrs >= band[0] && yrs <= band[1]) { eg = W.exp; ew = yrs + ' years fits a ' + job.level.toLowerCase() + ' role'; }
    else if (yrs >= band[0] - 2 && yrs <= band[1] + 4) { eg = Math.round(W.exp / 2); ew = yrs + ' years is close to the usual range for this level'; }
    else ew = yrs + ' years is outside the usual range for a ' + job.level.toLowerCase() + ' role';
    f.push({ id: 'exp', label: 'Experience level', max: W.exp, got: eg, why: ew });
    let pg = 0; const why = [];
    if (p.workModel) { if (p.workModel === 'Open to any' || p.workModel === job.mode) { pg += 5; why.push('work model fits'); } else why.push('you prefer ' + p.workModel.toLowerCase()); } else why.push('no work model set');
    const tc = (p.targetCountries || []).map(c => c.toLowerCase());
    if (tc.length) { if (job.mode === 'Remote' || tc.includes(String(job.country).toLowerCase())) { pg += 5; why.push('country is on your list'); } else why.push(job.country + ' is not on your list'); } else why.push('no target countries set');
    f.push({ id: 'prefs', label: 'Work model and location', max: W.prefs, got: pg, why: why.join(', ') });
    const pct = Math.min(100, f.reduce((a, x) => a + x.got, 0));
    return { pct, have, missing, factors: f };
  }
  function matchHTML(job, full) {
    if (B.get("privacy:matching", true) === false) return '<p class="small muted">Job matching is off. <a class="link" href="/settings#privacy">Turn it on</a></p>';
    const m = match(job);
    if (!m) return '<span class="small muted">' + B.icon('lock') + ' Join to see how you match</span>';
    if (!full) return '<span class="matchpill" style="--v:' + m.pct + '"><b>' + m.pct + '%</b> match</span>';
    return '<div class="stack-sm"><div class="row row--between"><b>' + m.pct + '% match with your profile</b><span class="small muted">Rule-based, not AI</span></div><div class="bar bar--accent"><span style="--v:' + m.pct + '"></span></div>' +
      '<div class="tags">' + m.have.map(s => '<span class="badge badge--ok">' + B.icon('check') + B.esc(s) + '</span>').join('') + m.missing.map(s => '<span class="badge badge--plain">Missing: ' + B.esc(s) + ' <button class="linkbtn" type="button" data-addskill="' + B.esc(s) + '">I have this</button></span>').join('') + '</div>' +
      '<details class="why"><summary>How this score is worked out</summary><table class="table"><tbody>' + m.factors.map(x => '<tr><th scope="row">' + x.label + '</th><td class="num">' + x.got + ' / ' + x.max + '</td><td class="small muted">' + B.esc(x.why) + '</td></tr>').join('') + '</tbody></table><p class="small muted">Correct anything that is wrong in <a class="link" href="/profile#sec-software">your profile</a>; the score updates straight away.</p></details>' +
      (m.missing.length ? '<p class="small muted">Close a gap in the <a class="link" href="/bim-learning">learning hub</a> or see the <a class="link" href="/skill-gap">skill gap analyser</a>.</p>' : '') + '</div>';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-addskill]'); if (!b) return;
    if (!B.requireUser('Join to correct your profile.')) return;
    const s = b.dataset.addskill;
    B.upd('profile', {}, p => { p.skills = (p.skills || []).concat((p.skills || []).includes(s) ? [] : [s]); return p; });
    B.toast(s + ' added to your skills. The match is recalculated.');
  });
  const jobs = () => B.list('jobs').filter(j => !j.pending && !j.closed);
  /* one filter definition shared by the job board, saved alerts and notifications */
  function fits(F, j) {
    const co = B.company(j.co);
    return (!F.q || (j.title + ' ' + co.name + ' ' + j.skills.join(' ') + ' ' + j.city).toLowerCase().includes(F.q)) && (!F.disc || j.disc === F.disc) && (!F.level || j.level === F.level) && (!F.mode || j.mode === F.mode) && (!F.country || j.country === F.country) && (!F.role || new RegExp(F.role, 'i').test(j.title));
  }
  const posted = j => j.ts || (B.now() - (j.days || 0) * B.DAY);
  const alertMatches = a => jobs().filter(j => fits(a.f || {}, j));
  B.careers = { match, matchHTML, jobs, fits, posted, alertMatches, BANDS, W };
})();

}
