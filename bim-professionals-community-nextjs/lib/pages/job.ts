// @ts-nocheck
/* Behaviour of the /bim-jobs page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, C = B.careers, id = B.qs('id');
  function render() {
    const j = C.jobs().find(x => x.id === id) || B.D.jobs.find(x => x.id === id);
    if (!j) { B.$('#jv').innerHTML = '<div class="empty" style="margin-top:var(--space-2xl)"><h1 style="font-size:var(--text-section)">Role not found</h1><p>It may be example content that is hidden, or the role has closed.</p><a class="btn btn--sm" href="/bim-jobs">See all roles</a></div>'; return; }
    const co = B.company(j.co), a = B.get('applications', []).find(x => x.job === j.id), s = B.get('savedJobs', []).includes(j.id);
    document.title = j.title + ' at ' + co.name + ' | Jobs';
    B.$('#crumb').textContent = j.title;
    B.$('#job').innerHTML = '<div class="stack-md"><div class="row">' + B.exBadge(j) + (co.verified ? '<span class="badge badge--ok">' + B.icon('shield') + 'Verified employer</span>' : '<span class="badge badge--plain">Employer not verified yet</span>') + '<span class="small muted">Posted ' + B.plural(j.days || 0, 'day') + ' ago</span></div><h1 style="max-width:none">' + B.esc(j.title) + '</h1>' +
      '<p class="card__meta" style="font-size:var(--text-md)"><a class="link" href="/companies/' + co.id + '">' + B.esc(co.name) + '</a><span>' + B.esc(j.city) + ', ' + B.esc(j.country) + '</span><span>' + j.mode + '</span><span>' + j.type + '</span><span>' + j.level + ' level</span></p><p class="lead" style="font-weight:600">' + (j.salary ? B.esc(B.salaryText(j.salary)) : 'Salary not published by the employer') + '</p></div>' +
      '<div class="card">' + C.matchHTML(j, true) + '</div>' +
      '<div class="prose"><h2 style="margin-top:0">The role</h2><p>' + B.esc(j.about) + '</p><h2>What you will do</h2><ul>' + j.duties.map(d => '<li>' + B.esc(d) + '</li>').join('') + '</ul><h2>Skills asked for</h2></div><div class="tags">' + j.skills.map(t => '<span class="tag">' + B.esc(t) + '</span>').join('') + '</div>';
    B.$('#apply-card').innerHTML = a ? '<span class="badge badge--ok" style="justify-self:start">' + B.icon('check') + B.esc(a.status === 'Recorded in preview' ? 'Applied' : a.status) + '</span><p class="small muted">Applied on ' + new Date(a.ts).toLocaleDateString() + '.</p><a class="btn btn--quiet btn--sm" href="/my-jobs">Track your applications</a>' :
      '<h2 class="card__title">Interested?</h2><button class="btn" type="button" id="apply-btn">Apply</button><button class="btn btn--quiet btn--sm" type="button" id="save-btn" aria-pressed="' + s + '">' + B.icon('bookmark') + (s ? 'Saved' : 'Save for later') + '</button><button class="btn btn--ghost btn--sm" type="button" id="share-btn">' + B.icon('share') + 'Copy link</button>';
    B.$('#apply-card').insertAdjacentHTML('beforeend', '<button class="btn btn--ghost btn--sm" type="button" id="report-btn">' + B.icon('flag') + 'Report this listing</button>');
    B.$('#co-card').innerHTML = '<div class="post__by"><span class="av ' + (B.DISC[co.disc] || B.DISC.crd).tint + '" aria-hidden="true">' + co.mono + '</span><div><a href="/companies/' + co.id + '"><b>' + B.esc(co.name) + '</b></a><span class="post__where">' + B.esc(co.type) + '</span></div></div><p class="small muted">' + B.esc(co.about) + '</p>';
  }
  document.addEventListener('click', e => {
    if (e.target.closest('#apply-btn')) {
      if (!B.requireUser('Join to apply with your BIM profile.', () => B.$('#apply-btn').click())) return;
      const cvs = B.get('resumes', []); B.$('#ap-cv').innerHTML = (cvs.length ? cvs.map(c => '<option value="' + c.id + '">' + B.esc(c.title || c.name || 'Untitled resume') + (c.ts ? ', saved ' + new Date(c.ts).toLocaleDateString() : '') + '</option>').join('') : '') + '<option value="profile">My BIM profile (no resume file)</option>';
      const pf = B.get('portfolio', []).filter(x => x.consent && x.vis === 'public');
      B.$('#ap-pf').innerHTML = pf.length ? pf.map(x => '<label class="check"><input type="checkbox" name="pf" value="' + x.id + '"> ' + B.esc(x.title || 'Portfolio item') + '</label>').join('') : '<p class="small muted">No public portfolio items yet. <a class="link" href="/bim-portfolio-builder">Add one</a>.</p>';
      B.$('#apply-dialog').showModal();
    }
    if (e.target.closest('#save-btn')) { if (!B.requireUser('Join to save roles.')) return; B.upd('savedJobs', [], l => l.includes(id) ? l.filter(x => x !== id) : l.concat(id)); }
    if (e.target.closest('#report-btn')) { const j = C.jobs().find(x => x.id === id) || {}; B.report({ id: 'job-' + id, kind: 'Job', title: j.title + ' at ' + B.company(j.co).name, href: '/bim-jobs/' + id, by: j.co }); }
    if (e.target.closest('#share-btn')) { (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => B.toast('Link copied.'), () => B.toast(location.href)); }
  });
  B.$('#apply-form').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    const j = C.jobs().find(x => x.id === id) || {};
    const pf = B.$$('input[name=pf]:checked', f).map(x => x.value);
    B.upd('applications', [], l => l.concat({ id: B.uid('ap'), job: id, cv: f.cv.value, cvName: f.cv.selectedOptions[0].text, portfolio: pf, note: f.note.value, share: f.share.checked, contact: f.share.checked && B.user() ? B.user().email : '', ts: B.now(), status: 'Applied', history: [{ s: 'Applied', ts: B.now() }] }));
    B.notify('jobs', 'You applied for ' + j.title + ' at ' + B.company(j.co).name + '. Status changes show here.', '/my-jobs');
    B.$('#apply-dialog').close(); B.toast('Applied. Track it on your applications page.');
  });
  render();
  B.on(k => { if (/applications|savedJobs|examples|user|profile/.test(k)) render(); });
})();
}
