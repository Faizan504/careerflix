// @ts-nocheck
/* Behaviour of the /profile page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D;
  const id = B.qs('id');
  if (id && id !== 'me') { location.replace('/bim-professionals/' + encodeURIComponent(id)); return; }
  const LEVELS = ['Basic', 'Intermediate', 'Advanced', 'Expert'];
  const PTYPES = ['Healthcare', 'Residential', 'Commercial', 'Mixed-use', 'Education', 'Hospitality', 'Data centre', 'Industrial', 'Transport', 'Infrastructure', 'Other'];
  const SW = ['Revit', 'Navisworks', 'AutoCAD', 'Civil 3D', 'Tekla Structures', 'Dynamo', 'Solibri', 'ACC', 'BIM Collaborate Pro', 'Archicad', 'Rhino', 'Grasshopper', 'Synchro', 'InfraWorks', 'Python', 'Power BI'];
  const MODELS = ['On-site', 'Hybrid', 'Remote', 'Open to any'];
  const lines = v => Array.isArray(v) ? v : String(v || '').split(/\n|,/).map(s => s.trim()).filter(Boolean);
  const e = B.esc;
  let draft = null, dirty = false;

  function vis(key, label, pv) {
    return '<label class="switch vis"><input type="checkbox" data-pv="' + key + '"' + (pv[key] ? ' checked' : '') + '><span class="switch__track"></span><span>' + (label || 'Public') + '</span></label>';
  }
  function sec(idn, title, pvKey, inner, hint) {
    return '<section class="card pf" id="sec-' + idn + '" aria-labelledby="h-' + idn + '"><div class="row row--between"><h2 class="h-sm" id="h-' + idn + '">' + title + '</h2>' + (pvKey ? vis(pvKey, null, draft.privacy) : '<span class="small muted">' + (hint || '') + '</span>') + '</div>' + inner + '</section>';
  }
  function field(name, label, val, opt) {
    opt = opt || {};
    const idf = 'pf-' + name;
    const input = opt.area ? '<textarea class="input" id="' + idf + '" name="' + name + '"' + (opt.max ? ' maxlength="' + opt.max + '"' : '') + ' placeholder="' + e(opt.ph || '') + '">' + e(val || '') + '</textarea>'
      : opt.select ? '<select class="input" id="' + idf + '" name="' + name + '">' + opt.select.map(o => { const v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + e(v) + '"' + (String(val) === String(v) ? ' selected' : '') + '>' + e(t) + '</option>'; }).join('') + '</select>'
      : '<input class="input" id="' + idf + '" name="' + name + '" value="' + e(val == null ? '' : val) + '"' + (opt.type ? ' type="' + opt.type + '"' : '') + (opt.req ? ' required' : '') + (opt.list ? ' list="' + opt.list + '"' : '') + ' placeholder="' + e(opt.ph || '') + '"' + (opt.type === 'number' ? ' min="0" max="50"' : '') + '>';
    return '<div class="field' + (opt.full ? ' full' : '') + '"><label for="' + idf + '">' + label + '</label>' + input + (opt.hint ? '<span class="hint">' + opt.hint + '</span>' : '') + '</div>';
  }
  function form() {
    const p = draft, pv = p.privacy;
    const swl = p.swl && p.swl.length ? p.swl : (p.software || []).map(n => ({ n, lvl: 'Intermediate' }));
    const port = B.get('portfolio', []);
    return '<form class="stack-lg" id="pform" novalidate>' +
      sec('personal', 'Personal', null, '<div class="form-grid">' + field('name', 'Display name', p.name, { req: true }) + field('headline', 'Headline', p.headline, { ph: 'MEP BIM Coordinator, healthcare projects' }) + field('city', 'City', p.city) + field('country', 'Country', p.country) + '</div>' +
        '<div class="sub"><div class="row row--between"><b class="small">Optional contact details</b>' + vis('contact', 'Show to signed-in members', pv) + '</div><div class="form-grid">' + field('cemail', 'Contact email', p.cemail, { type: 'email' }) + field('phone', 'Phone', p.phone, { type: 'tel' }) + '</div><p class="small muted">Private by default. Name, headline and location show whenever your profile is public.</p></div>', 'Always shown when public') +
      sec('professional', 'Professional', 'professional', '<div class="form-grid">' + field('disc', 'BIM discipline', p.disc, { select: D.LIVE.disciplines.map(d => [d.id, d.name]) }) + field('role', 'Current role', p.role, { ph: 'BIM Coordinator' }) + field('exp', 'Years in BIM', p.expSet ? p.exp : '', { type: 'number' }) + field('workModel', 'Preferred work model', p.workModel || '', { select: [['', 'Choose']].concat(MODELS) }) + '</div>') +
      sec('software', 'Software and proficiency', 'software', '<datalist id="swlist">' + SW.map(s => '<option value="' + s + '">').join('') + '</datalist><ul class="stack-sm" id="swl">' + swl.map((s, i) => '<li class="swrow"><label class="visually-hidden" for="sw-n' + i + '">Software</label><input class="input input--sm" id="sw-n' + i + '" data-sw="n" list="swlist" value="' + e(s.n) + '" placeholder="Revit"><label class="visually-hidden" for="sw-l' + i + '">Proficiency</label><select class="input input--sm" id="sw-l' + i + '" data-sw="lvl">' + LEVELS.map(l => '<option' + (s.lvl === l ? ' selected' : '') + '>' + l + '</option>').join('') + '</select><button class="btn btn--ghost btn--xs" type="button" data-rm-sw="' + i + '">Remove</button></li>').join('') + '</ul><button class="btn btn--quiet btn--sm" type="button" id="add-sw" style="justify-self:start">' + B.icon('plus') + 'Add software</button>') +
      sec('knowledge', 'BIM knowledge', 'knowledge', '<div class="chips" role="group" aria-label="Standards and practices">' + D.knowledge.map(k => '<label class="chipcheck"><input type="checkbox" name="knowledge" value="' + e(k) + '"' + ((p.knowledge || []).includes(k) ? ' checked' : '') + '><span>' + e(k) + '</span></label>').join('') + '</div>') +
      sec('projects', 'Project experience', 'projects', '<div class="stack-md" id="projects">' + (p.projects || []).map((x, i) => '<div class="proj" data-proj="' + i + '"><div class="form-grid">' +
          '<div class="field"><label for="pj-n' + i + '">Project</label><input class="input" id="pj-n' + i + '" data-pj="name" value="' + e(x.name) + '" placeholder="400-bed hospital, Riyadh"></div>' +
          '<div class="field"><label for="pj-t' + i + '">Type</label><select class="input" id="pj-t' + i + '" data-pj="type">' + PTYPES.map(t => '<option' + (x.type === t ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></div>' +
          '<div class="field"><label for="pj-r' + i + '">Your role</label><input class="input" id="pj-r' + i + '" data-pj="role" value="' + e(x.role) + '"></div>' +
          '<div class="field"><label for="pj-y' + i + '">Year</label><input class="input" id="pj-y' + i + '" data-pj="year" value="' + e(x.year) + '" inputmode="numeric" placeholder="2025"></div>' +
          '<div class="field full"><label for="pj-s' + i + '">Software used</label><input class="input" id="pj-s' + i + '" data-pj="software" value="' + e(x.software) + '"></div>' +
          '<div class="field full"><label for="pj-d' + i + '">Responsibilities</label><textarea class="input" id="pj-d' + i + '" data-pj="resp" maxlength="600">' + e(x.resp) + '</textarea></div></div>' +
          '<div class="row row--between"><label class="check"><input type="checkbox" data-pj="evidence"' + (x.evidence ? ' checked' : '') + '> I have permission to share these project details publicly</label><button class="btn btn--ghost btn--xs" type="button" data-rm-proj="' + i + '">Remove project</button></div></div>').join('') + '</div><button class="btn btn--quiet btn--sm" type="button" id="add-proj" style="justify-self:start">' + B.icon('plus') + 'Add a project</button><p class="small muted">Only projects you have permission to share appear on your public profile, even when this section is public.</p>') +
      sec('skills', 'Skills and credentials', 'skills', '<div class="form-grid">' + field('skills', 'Technical skills', lines(p.skills).join(', '), { full: true, hint: 'Separate with commas. Used for job matching.', ph: 'Clash detection, Search sets, BEP authoring' }) + field('certs', 'Certifications', lines(p.certs).join('\n'), { area: true, ph: 'One per line, with year' }) + field('edu', 'Education', lines(p.edu).join('\n'), { area: true, ph: 'Degree, institution, year' }) + '</div>') +
      sec('portfolio', 'Portfolio', 'portfolio', '<p class="small">' + (port.length ? B.plural(port.length, 'portfolio item') + ', ' + port.filter(x => x.consent && x.vis === 'public').length + ' public. ' : 'No portfolio items yet. ') + '<a class="link" href="/bim-portfolio-builder">Open the portfolio builder</a></p>' + field('portfolio', 'External portfolio link', p.portfolio, { type: 'url', ph: 'https://' })) +
      sec('career', 'Career preferences', 'career', '<fieldset class="stack-sm" style="border:0;padding:0;margin:0"><legend class="label" style="font-weight:600">Target roles</legend><div class="chips">' + D.roles.map(r => '<label class="chipcheck"><input type="checkbox" name="targetRoles" value="' + e(r.title) + '"' + ((p.targetRoles || []).includes(r.title) ? ' checked' : '') + '><span>' + e(r.title) + '</span></label>').join('') + '</div></fieldset>' +
        '<div class="form-grid">' + field('targetCountries', 'Target countries', lines(p.targetCountries).join(', '), { ph: 'UAE, Saudi Arabia, UK' }) + field('salary', 'Salary expectation', p.salary, { ph: 'Never shown publicly', hint: 'Always private. Used only when you choose to share it in an application.' }) + '</div>' +
        '<div class="privacy-row"><span>Show the Open to work badge</span><label class="switch"><input type="checkbox" name="open"' + (p.open ? ' checked' : '') + '><span class="switch__track"></span><span class="visually-hidden">Open to work</span></label></div>') +
      sec('about', 'About you', null, field('bio', 'Summary', p.bio, { area: true, max: 900, full: true, ph: 'Two or three sentences on the work you do and the problems you like solving.', hint: 'Shown when your profile is public. <a class="link" href="/bio-generator">Draft one from your profile</a>.' }), 'Shown when public') +
      sec('community', 'Community', 'community', '<p class="small muted">Your posts, answers, challenge entries and achievements. Switch off to keep them off your public profile; they still show where you posted them.</p>') +
      '<section class="card pf" id="sec-visibility" aria-labelledby="h-vis"><h2 class="h-sm" id="h-vis">Profile visibility</h2>' +
        '<div class="privacy-row"><span><b>Public profile</b><br><span class="muted">Appears in the professionals directory and at your public link.</span></span><label class="switch"><input type="checkbox" name="public"' + (p.public ? ' checked' : '') + '><span class="switch__track"></span><span class="visually-hidden">Public profile</span></label></div>' +
        field('slug', 'Public link name', p.slug || B.slug(p.name), { hint: 'Your link on the live site: bimprofessionals.community/professionals/<b id="slug-out">' + e(p.slug || B.slug(p.name)) + '</b>/' }) +
        '<div class="privacy-row"><span>Let employers I apply to open my resume</span>' + vis('resume', '', pv) + '</div>' +
        '<p class="small muted">Candidate search by employers and sharing with CareerFlix are separate consents in <a class="link" href="/settings#privacy">settings</a>. Both are off until you turn them on.</p></section>' +
      '<div class="savebar"><button class="btn" type="submit">Save profile</button><a class="btn btn--quiet" href="/bim-professionals/me">' + B.icon('eye') + 'Preview public profile</a><span class="status" role="status" id="pstatus"></span></div></form>';
  }
  function collect() {
    const f = B.$('#pform'); const d = Object.fromEntries(new FormData(f));
    const p = Object.assign({}, B.get('profile', {}));
    ['name', 'headline', 'city', 'country', 'cemail', 'phone', 'disc', 'role', 'workModel', 'portfolio', 'salary', 'bio'].forEach(k => p[k] = (d[k] || '').trim());
    p.slug = B.slug(d.slug || p.name) || B.slug(p.name);
    p.expSet = d.exp !== '' && d.exp != null; p.exp = p.expSet ? Number(d.exp) : undefined;
    p.swl = B.$$('#swl .swrow').map(r => ({ n: B.$('[data-sw=n]', r).value.trim(), lvl: B.$('[data-sw=lvl]', r).value })).filter(x => x.n);
    p.software = p.swl.map(x => x.n);
    p.knowledge = B.$$('[name=knowledge]:checked', f).map(i => i.value);
    p.targetRoles = B.$$('[name=targetRoles]:checked', f).map(i => i.value);
    p.projects = B.$$('[data-proj]', f).map(r => { const o = {}; B.$$('[data-pj]', r).forEach(i => o[i.dataset.pj] = i.type === 'checkbox' ? i.checked : i.value.trim()); return o; });
    p.skills = lines(d.skills); p.certs = lines(d.certs); p.edu = lines(d.edu); p.targetCountries = lines(d.targetCountries);
    p.open = !!d.open; p.public = !!d.public;
    p.privacy = Object.assign({}, p.privacy); B.$$('[data-pv]', f).forEach(i => p.privacy[i.dataset.pv] = i.checked);
    return p;
  }
  function meter() {
    const c = B.completeness(draft || B.get('profile', {}));
    B.$('#pc-card').innerHTML = '<div class="row row--between"><h2 class="card__title">Profile ' + c.pct + '% complete</h2><a class="link small" href="/profile-checker">Why?</a></div><div class="bar"><span style="--v:' + c.pct + '"></span></div><ul class="seclist">' + c.secs.map(s => '<li class="' + (s.ok ? 'ok' : '') + '"><a href="#sec-' + s.id + '">' + (s.ok ? B.icon('check') : '<span class="dot" aria-hidden="true"></span>') + s.label + '</a></li>').join('') + '</ul>';
  }
  function render() {
    if (!B.user()) { B.$('#pv').innerHTML = '<div class="empty"><h2 class="h-sm">Create your BIM profile</h2><p>Join free to build a profile, choose what is public and get matched to roles.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; B.$('#pc-card').hidden = true; return; }
    draft = draft || Object.assign({}, B.get('profile', {}));
    draft.privacy = Object.assign({ professional: true, software: true, knowledge: true, projects: true, skills: true, portfolio: true, career: false, community: true, contact: false, resume: false }, draft.privacy);
    B.$('#pv').innerHTML = form();
    meter();
    if (location.hash && render.jump !== true) { render.jump = true; const t = B.$(location.hash === '#edit' ? '#pform' : location.hash); if (t) t.scrollIntoView(); }
  }
  B.$('#pv').addEventListener('click', ev => {
    const t = ev.target.closest('button'); if (!t || t.type === 'submit') return;
    if (t.id === 'add-sw') { draft = collect(); draft.swl.push({ n: '', lvl: 'Intermediate' }); render(); B.$$('#swl [data-sw=n]').pop().focus(); }
    if (t.dataset.rmSw != null) { draft = collect(); const all = B.$$('#swl .swrow'); const i = all.indexOf(t.closest('.swrow')); draft.swl = B.$$('#swl .swrow').map(r => ({ n: B.$('[data-sw=n]', r).value.trim(), lvl: B.$('[data-sw=lvl]', r).value })).filter((x, j) => j !== i); render(); }
    if (t.id === 'add-proj') { draft = collect(); draft.projects.push({ name: '', type: 'Healthcare', role: '', year: '', software: '', resp: '', evidence: false }); render(); B.$$('#projects [data-pj=name]').pop().focus(); }
    if (t.dataset.rmProj != null) { if (!confirm('Remove this project?')) return; draft = collect(); draft.projects.splice(Number(t.dataset.rmProj), 1); render(); }
  });
  B.$('#pv').addEventListener('input', ev => {
    dirty = true; const st = B.$('#pstatus'); if (st) { st.textContent = 'Unsaved changes'; st.className = 'status'; }
    if (ev.target.name === 'slug' || ev.target.name === 'name') B.$('#slug-out').textContent = B.slug(B.$('#pf-slug').value || B.$('#pf-name').value);
  });
  B.$('#pv').addEventListener('change', () => { if (B.$('#pform')) { draft = collect(); meter(); } });
  B.$('#pv').addEventListener('submit', ev => {
    ev.preventDefault(); const f = ev.target; if (!B.validate(f)) return;
    const p = collect(); draft = p; dirty = false;
    B.set('profile', p); B.upd('user', null, u => Object.assign(u || {}, { name: p.name, disc: p.disc, country: p.country, city: p.city }));
    const st = B.$('#pstatus'); st.textContent = 'Saved ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.'; st.className = 'status is-ok';
    meter();
  });
  addEventListener('beforeunload', ev => { if (dirty) { ev.preventDefault(); ev.returnValue = ''; } });
  render();
  B.on(k => { if (k === 'user') { draft = null; render(); } if (k === 'portfolio' && !dirty) { draft = null; render(); } });
})();
}
