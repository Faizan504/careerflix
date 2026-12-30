// @ts-nocheck
/* Behaviour of the /ats-checker page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, f = B.$('#af');
  const jobs = B.list('jobs').filter(j => !j.pending);
  B.$('#af-job').innerHTML = '<option value="">No role</option>' + jobs.map(j => '<option value="' + j.id + '">' + B.esc(j.title + ', ' + B.company(j.co).name) + '</option>').join('') + '<option value="paste">Paste a job description</option>';
  B.$('#af-job').addEventListener('change', e => { B.$('#jd-wrap').hidden = e.target.value !== 'paste'; });
  let fname = '';
  B.$('#af-file').addEventListener('change', e => { const file = e.target.files[0]; if (!file) return; if (!/\.txt$/i.test(file.name)) { B.toast('Open a .txt file in this preview.'); e.target.value = ''; return; } fname = file.name; file.text().then(t => { f.text.value = t; B.$('#af-fname').textContent = 'Loaded ' + file.name; }); });
  const VOCAB = [...new Set(D.jobs.flatMap(j => j.skills).concat(D.roles.flatMap(r => r.software.concat(r.skills, r.know)), D.knowledge))];
  const HEAD = { summary: /^(professional )?(summary|profile|about( me)?)\s*:?$/im, experience: /^(work |professional )?(experience|employment( history)?|work history)\s*:?$/im, education: /^education( and training)?\s*:?$/im, skills: /^(technical |key |core )?(skills|competencies)( and software)?\s*:?$/im, certs: /^(certifications?|certificates|licen[cs]es)( and training)?\s*:?$/im, projects: /^(key |selected )?projects\s*:?$/im };
  function check(text, jd) {
    const L = text.split(/\r?\n/), top = L.slice(0, 12).join('\n'), words = (text.match(/\b[\w'-]+\b/g) || []).length;
    const out = [];
    const found = Object.keys(HEAD).filter(k => HEAD[k].test(text));
    const core = ['experience', 'education', 'skills'].filter(k => !found.includes(k));
    out.push({ ok: !core.length, warn: false, t: 'Standard section headings', d: core.length ? 'Missing or unusual: ' + core.map(k => ({ experience: 'Experience', education: 'Education', skills: 'Skills' })[k]).join(', ') + '. Put each heading on its own line with a common name, for example "Experience" rather than "Where I have been".' : 'Found ' + found.length + ' standard headings on their own lines.' });
    const em = /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(top), ph = /(\+?\d[\d\s().-]{7,}\d)/.test(top);
    out.push({ ok: em && ph, warn: em !== ph, t: 'Contact details near the top', d: em && ph ? 'Email and phone are in the first lines as plain text.' : 'Put ' + [!em && 'your email', !ph && 'your phone number'].filter(Boolean).join(' and ') + ' as plain text in the first lines, not in a header, footer or image.' });
    const fm = { 'Month YYYY': /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.? \d{4}\b/ig, 'MM/YYYY': /\b(0?[1-9]|1[0-2])\/\d{4}\b/g, 'YYYY-MM': /\b\d{4}-(0[1-9]|1[0-2])\b/g };
    const used = Object.keys(fm).filter(k => (text.match(fm[k]) || []).length);
    const years = (text.match(/\b(19[89]\d|20[0-3]\d)\b/g) || []).length;
    out.push({ ok: used.length === 1, warn: used.length !== 1 && years > 0, t: 'One date format', d: used.length === 1 ? 'Dates use ' + used[0] + ' throughout.' : used.length > 1 ? 'Mixed formats: ' + used.join(', ') + '. Pick one, such as "Mar 2023 to Present".' : years ? 'Dates are years only. Month and year help an ATS work out how long you held each role.' : 'No dates found. Every role needs a start and an end date.' });
    const tabs = L.filter(l => /\t/.test(l) || / {4,}\S/.test(l.trim())).length, pipes = L.slice(4).filter(l => (l.match(/\|/g) || []).length >= 2).length;
    out.push({ ok: tabs < 3 && !pipes, warn: tabs >= 3 && !pipes, t: 'Single-column layout', d: tabs < 3 && !pipes ? 'No sign of columns or tables.' : 'Found ' + (pipes ? pipes + ' table-like lines' : tabs + ' lines spaced into columns') + '. Many ATS read columns left to right across the page and mix up your sections. Use one column.' });
    const bars = (text.match(/[★☆●○■□▰▱]{2,}|\b\d{2,3}\s?%/g) || []).length, odd = (text.match(/[☀-➿\uD83C-\uDBFF]/g) || []).length;
    out.push({ ok: !bars && !odd, warn: !bars && odd > 0, t: 'No rating bars or decorative symbols', d: !bars && !odd ? 'Text only. Good.' : (bars ? 'Skill ratings such as stars or "Revit 90%" do not mean anything to an ATS or a reviewer. Say what you did with the tool instead. ' : '') + (odd ? 'Replace icons and emoji with plain words.' : '') });
    out.push({ ok: words >= 350 && words <= 1100, warn: words > 1100 || (words >= 200 && words < 350), t: 'Length', d: words + ' words. ' + (words < 350 ? 'Short for an experienced BIM professional. Add project evidence.' : words > 1100 ? 'Long. Two pages is usually enough; cut older roles to one line each.' : 'A sensible length.') });
    const acr = ['BIM', 'BEP', 'CDE', 'LOD', 'IFC', 'MEP'].filter(a => new RegExp('\\b' + a + '\\b').test(text));
    const spelled = /building information model/i.test(text);
    out.push({ ok: spelled || !acr.length, warn: !spelled && acr.length > 0, t: 'Key terms spelled out once', d: spelled ? 'Building Information Modelling is spelled out at least once.' : 'Spell out BIM once ("Building Information Modelling (BIM)") so searches for either form find you.' });
    if (fname) out.push({ ok: /cv|resume/i.test(fname) && !/final|copy|\(\d\)/i.test(fname), warn: true, t: 'File name', d: 'Name the file with your name and "CV", for example Firstname-Lastname-BIM-Coordinator-CV.pdf.' });
    let kw = null;
    if (jd) { const low = text.toLowerCase(); const want = jd.filter((s, i, a) => a.indexOf(s) === i); const hit = want.filter(s => low.includes(s.toLowerCase())); kw = { want, hit, miss: want.filter(s => !hit.includes(s)) }; }
    return { out, kw, words };
  }
  function show(r) {
    const pass = r.out.filter(x => x.ok).length;
    B.$('#out').innerHTML = '<div class="card meter"><div class="row row--between"><h2 class="h-sm">' + pass + ' of ' + r.out.length + ' checks passed</h2></div><div class="bar"><span style="--v:' + Math.round(pass / r.out.length * 100) + '"></span></div><p class="small muted">A parsing check, not a judgement of your experience.</p></div>' +
      '<ul class="checks">' + r.out.map(x => '<li class="' + (x.ok ? 'is-ok' : x.warn ? 'is-warn' : 'is-bad') + '"><b>' + (x.ok ? 'Pass' : x.warn ? 'Check' : 'Fix') + ': ' + x.t + '</b><span class="small">' + B.esc(x.d) + '</span></li>').join('') + '</ul>' +
      (r.kw ? '<div class="card"><h2 class="card__title">Keywords from the role: ' + r.kw.hit.length + ' of ' + r.kw.want.length + '</h2>' + (r.kw.want.length ? '<div class="tags">' + r.kw.hit.map(s => '<span class="badge badge--ok">' + B.esc(s) + '</span>').join('') + r.kw.miss.map(s => '<span class="badge badge--plain">Missing: ' + B.esc(s) + '</span>').join('') + '</div><p class="small muted">Only add a keyword if it is true. Use the employer\'s wording where it matches your experience.</p>' : '<p class="small muted">No known BIM skills found in that description.</p>') + '</div>' : '');
  }
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (f.text.value.trim().length < 200) { f.text.setAttribute('aria-invalid', 'true'); B.toast('Paste the full resume text: at least a few paragraphs.'); return; }
    f.text.setAttribute('aria-invalid', 'false');
    const jv = f.job.value; let jd = null;
    if (jv === 'paste') { const t = (f.jd.value || '').toLowerCase(); jd = VOCAB.filter(v => t.includes(v.toLowerCase())); }
    else if (jv) jd = (jobs.find(j => j.id === jv) || {}).skills || [];
    const r = check(f.text.value, jd); show(r); B.set('tool:ats', { pass: r.out.filter(x => x.ok).length, of: r.out.length, ts: B.now() });
    if (innerWidth < 960) B.$('#out').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  B.$('#sample').addEventListener('click', () => {
    f.text.value = 'Sample Member\nMEP BIM Coordinator\nsample.member@example.com  |  +971 50 000 0000  |  Dubai\n\nSummary\nMEP BIM Coordinator with 6 years in Building Information Modelling (BIM) on healthcare and data centre projects.\n\nExperience\nMEP BIM Coordinator, Sample Engineering Ltd\t\t\tMar 2022 to Present\n- Coordinated HVAC, plumbing and electrical models for a 400-bed hospital in Navisworks\n- Cut open clashes from 900 to 60 before IFC issue by agreeing a clash matrix in week one\n\nBIM Modeller, Example Consultants\t\t\t06/2019 to 02/2022\n- Modelled ductwork and pipework in Revit for three residential towers\n\nSkills\nRevit ★★★★★   Navisworks 90%   AutoCAD   Clash detection   BEP   CDE\n\nEducation\nBSc Mechanical Engineering, 2019\n\nCertifications\nAutodesk Certified Professional: Revit for Mechanical Design, 2023\n\nProjects\nHospital plant room coordination, 2024. Data centre cooling fit-out, 2023. Residential tower services, 2021. Each project involved weekly federated model reviews, clash reporting and coordination meetings with the trade contractors, with issues tracked to closure in the issue log.';
    B.toast('Sample loaded. It has a few deliberate problems to find.');
  });
})();
}
