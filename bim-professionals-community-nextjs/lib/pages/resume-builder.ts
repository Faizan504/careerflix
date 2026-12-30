// @ts-nocheck
/* Behaviour of the /bim-resume-builder page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#rf');
  const TPL = [['ats', 'ATS friendly'], ['modern', 'Modern'], ['sidebar', 'Sidebar'], ['technical', 'Technical'], ['executive', 'Executive']];
  const blank = () => ({ id: B.uid('cv'), tpl: 'ats', name: '', headline: '', email: '', phone: '', location: '', link: '', summary: '', jobs: [{ role: '', co: '', from: '', to: '', bullets: '' }], software: '', skills: '', education: '', certs: '', projects: '' });
  let cv = B.get('resumes', [])[0] || blank();
  const lines = s => String(s || '').split('\n').map(x => x.replace(/^[-*]\s*/, '').trim()).filter(Boolean);
  const list = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);
  function fillForm() {
    ['name', 'headline', 'email', 'phone', 'location', 'link', 'summary', 'software', 'skills', 'education', 'certs', 'projects'].forEach(k => f[k].value = cv[k] || '');
    B.$('#tpls').innerHTML = TPL.map(([k, l]) => '<label class="chip" style="cursor:pointer"><input type="radio" name="tpl" value="' + k + '"' + (cv.tpl === k ? ' checked' : '') + ' style="accent-color:var(--color-accent)"> ' + l + '</label>').join('');
    B.$('#jobs').innerHTML = cv.jobs.map((j, i) => '<div class="jobedit stack-sm"><div class="form-grid"><div class="field"><label for="jr' + i + '">Role</label><input class="input" id="jr' + i + '" data-j="' + i + '" data-k="role" value="' + B.esc(j.role) + '"></div><div class="field"><label for="jc' + i + '">Company and city</label><input class="input" id="jc' + i + '" data-j="' + i + '" data-k="co" value="' + B.esc(j.co) + '"></div><div class="field"><label for="jf' + i + '">From</label><input class="input" id="jf' + i + '" data-j="' + i + '" data-k="from" value="' + B.esc(j.from) + '" placeholder="Mar 2021"></div><div class="field"><label for="jt' + i + '">To</label><input class="input" id="jt' + i + '" data-j="' + i + '" data-k="to" value="' + B.esc(j.to) + '" placeholder="Present"></div></div><div class="field"><label for="jb' + i + '">What you did, one line each</label><textarea class="input" id="jb' + i + '" data-j="' + i + '" data-k="bullets" style="min-height:90px">' + B.esc(j.bullets) + '</textarea></div>' + (cv.jobs.length > 1 ? '<button class="btn btn--ghost btn--xs" type="button" data-rmj="' + i + '" style="justify-self:start">Remove this role</button>' : '') + '</div>').join('');
    const saved = B.get('resumes', []);
    B.$('#rlist').innerHTML = saved.map(r => '<option value="' + r.id + '"' + (r.id === cv.id ? ' selected' : '') + '>' + B.esc(r.title || r.name || 'Untitled') + '</option>').join('') + (saved.some(r => r.id === cv.id) ? '' : '<option value="' + cv.id + '" selected>Unsaved resume</option>') + '<option value="new">New resume</option>';
  }
  function read() {
    ['name', 'headline', 'email', 'phone', 'location', 'link', 'summary', 'software', 'skills', 'education', 'certs', 'projects'].forEach(k => cv[k] = f[k].value);
    const t = B.$('input[name=tpl]:checked', f); if (t) cv.tpl = t.value;
    B.$$('[data-j]', f).forEach(el => cv.jobs[Number(el.dataset.j)][el.dataset.k] = el.value);
  }
  function preview() {
    const c = cv, sw = list(c.software), sk = list(c.skills), sec = (h, body) => body ? '<h3>' + h + '</h3>' + body : '';
    const jobs = c.jobs.filter(j => j.role || j.co).map(j => '<div class="rjob"><div class="row row--between"><b>' + B.esc(j.role) + '</b><span class="muted">' + B.esc([j.from, j.to].filter(Boolean).join(' to ')) + '</span></div><div class="muted">' + B.esc(j.co) + '</div><ul>' + lines(j.bullets).map(b => '<li>' + B.esc(b) + '</li>').join('') + '</ul></div>').join('');
    const contact = [c.location, c.email, c.phone, c.link].filter(Boolean).map(B.esc).join(' &nbsp; ');
    const skills = (sw.length ? '<p><b>Software:</b> ' + sw.map(B.esc).join(', ') + '</p>' : '') + (sk.length ? '<p><b>Skills:</b> ' + sk.map(B.esc).join(', ') + '</p>' : '');
    const ul = s => lines(s).length ? '<ul>' + lines(s).map(x => '<li>' + B.esc(x) + '</li>').join('') + '</ul>' : '';
    const main = sec('Summary', c.summary ? '<p>' + B.esc(c.summary) + '</p>' : '') + sec('Experience', jobs) + sec('Key projects', ul(c.projects));
    const side = sec('Skills', skills) + sec('Education', ul(c.education)) + sec('Certifications', ul(c.certs));
    const head = '<header><h2>' + B.esc(c.name || 'Your name') + '</h2><p class="rhead">' + B.esc(c.headline || 'Your headline') + '</p><p class="small muted">' + (contact || 'Location, email, phone, portfolio') + '</p></header>';
    const s = B.$('#sheet'); s.className = 'resume-sheet tpl-' + c.tpl;
    s.innerHTML = c.tpl === 'sidebar' ? head + '<div class="rcols"><div>' + main + '</div><div class="rside">' + side + '</div></div>' : head + (c.tpl === 'technical' ? side + main : main + side);
  }
  function update() { read(); preview(); }
  f.addEventListener('input', update); f.addEventListener('change', update);
  B.$('#jobs').addEventListener('click', e => { const b = e.target.closest('[data-rmj]'); if (b) { read(); cv.jobs.splice(Number(b.dataset.rmj), 1); fillForm(); preview(); } });
  B.$('#addjob').addEventListener('click', () => { read(); cv.jobs.push({ role: '', co: '', from: '', to: '', bullets: '' }); fillForm(); preview(); B.$('#jr' + (cv.jobs.length - 1)).focus(); });
  B.$('#rlist').addEventListener('change', e => { read(); const v = e.target.value; cv = v === 'new' ? blank() : (B.get('resumes', []).find(r => r.id === v) || blank()); fillForm(); preview(); });
  B.$('#save').addEventListener('click', () => {
    read(); if (!cv.name.trim()) { f.name.setAttribute('aria-invalid', 'true'); f.name.focus(); B.$('.status', f).textContent = 'Add your name first.'; B.$('.status', f).className = 'status is-error'; return; }
    if (!B.requireUser('Join to save resumes and apply with them.', () => B.$('#save').click())) return;
    cv.title = cv.name + ', ' + (TPL.find(t => t[0] === cv.tpl) || [])[1]; cv.ts = B.now();
    B.upd('resumes', [], l => [JSON.parse(JSON.stringify(cv))].concat(l.filter(r => r.id !== cv.id)));
    fillForm(); B.$('.status', f).textContent = 'Saved. Use it when you apply for a role.'; B.$('.status', f).className = 'status is-ok';
  });
  B.$('#print').addEventListener('click', () => { update(); print(); });
  B.$('#score').addEventListener('click', () => { update(); B.set('cv:transfer', B.$('#sheet').innerText); location.href = '/bim-resume-score?from=builder'; });
  B.$('#fill').addEventListener('click', () => { const p = B.me(); if (!p) { B.requireUser('Join to fill the resume from your profile.'); return; } read(); cv.name = cv.name || p.name; cv.headline = cv.headline || p.headline || ''; cv.location = cv.location || [p.city, p.country].filter(Boolean).join(', '); cv.email = cv.email || (B.user() || {}).email || ''; cv.summary = cv.summary || p.bio || ''; cv.software = cv.software || (p.software || []).join(', '); cv.skills = cv.skills || (p.skills || []).join(', '); cv.link = cv.link || p.portfolio || ''; fillForm(); preview(); });
  B.$('#demo').addEventListener('click', () => { const id = cv.id, tpl = cv.tpl; cv = { id, tpl, name: 'Sample Candidate', headline: 'Senior BIM Coordinator, MEP', email: 'sample.candidate@example.com', phone: '+971 50 000 0000', location: 'Dubai, UAE', link: 'example.com/portfolio', summary: 'BIM coordinator with 8 years on hospital, airport and data-centre projects. Runs weekly clash workshops on federated models and works to ISO 19650 and the project BEP.', jobs: [{ role: 'Senior BIM Coordinator', co: 'Sample Engineering Ltd, Dubai', from: 'Mar 2021', to: 'Present', bullets: 'Coordinated six disciplines on a 400-bed hospital, 12 floors\nResolved 1,800 clashes before site mobilisation\nBuilt Dynamo graphs that saved 40 hours per drawing issue' }, { role: 'BIM Modeller', co: 'Example Consultants, Mumbai', from: 'Jun 2017', to: 'Feb 2021', bullets: 'Modelled MEP services for metro stations in Revit\nExported and checked IFC for coordination' }], software: 'Revit, Navisworks, Dynamo, AutoCAD, BIM 360', skills: 'Clash detection, ISO 19650, BEP, CDE workflows, COBie', education: 'Bachelor of Engineering, Mechanical', certs: 'Autodesk Certified Professional, Revit for Mechanical Design', projects: 'Hospital, 400 beds, Dubai\nMetro stations, 6 km viaduct, Mumbai' }; fillForm(); preview(); });
  fillForm(); preview();
})();
}
