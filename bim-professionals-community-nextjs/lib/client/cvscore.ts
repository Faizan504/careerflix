// @ts-nocheck
/* Ported from the static site's cvscore.js; installed on window.BPC by lib/client/boot.ts */
export function install() {
/* Deterministic 100-point BIM CV score. Weights are the live platform's published rubric. */
(function () {
  const B = BPC;
  const SW = ['revit', 'navisworks', 'autocad', 'civil 3d', 'dynamo', 'tekla', 'bim 360', 'acc', 'autodesk construction cloud', 'solibri', 'synchro', 'rhino', 'grasshopper', 'python', 'power bi', 'microstation', 'openroads', 'archicad', 'enscape', 'twinmotion', 'infraworks', 'fme', 'recap', 'bim collaborate', 'robot', 'etabs', 'sketchup', 'lumion'];
  const TERMS = ['bep', 'bim execution plan', 'cde', 'common data environment', 'lod', 'loin', 'ifc', 'federated', 'clash detection', 'iso 19650', 'cobie', 'eir', 'midp', 'tidp', 'bcf', '4d', '5d', 'point cloud', 'digital twin', 'uniclass', 'coordination'];
  const PROJ = ['hospital', 'airport', 'metro', 'rail', 'tower', 'residential', 'data centre', 'data center', 'mall', 'villa', 'school', 'highway', 'bridge', 'stadium', 'hotel', 'campus', 'tunnel', 'museum', 'warehouse', 'mixed-use', 'mixed use', 'office'];
  const ROLES = /\b(bim|vdc|revit|navisworks)\s+(coordinator|modell?er|manager|engineer|lead|specialist|technician|designer)|\b(digital engineering|information) (lead|manager)/gi;
  const has = (t, w) => new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)', 'i').test(t);
  function score(raw) {
    const t = ' ' + raw.replace(/\s+/g, ' ') + ' ', lines = raw.split(/\n+/);
    const now = new Date().getFullYear();
    let years = 0; (raw.match(/(\d{1,2})\+?\s*(years|yrs)/gi) || []).forEach(m => years = Math.max(years, parseInt(m, 10)));
    let span = 0; (raw.match(/((19|20)\d{2})\s*(?:-|to|until|–|—)\s*((19|20)\d{2}|present|current|now)/gi) || []).forEach(m => { const ys = m.match(/(19|20)\d{2}/g); const a = +ys[0], b = ys[1] ? +ys[1] : now; if (b >= a) span += b - a; });
    years = Math.max(years, span);
    const roles = (raw.match(ROLES) || []).length;
    const heads = ['summary|profile|about', 'experience|employment|work history', 'education|qualifications', 'skills|competencies', 'certifications?|licen[cs]es|training', 'projects'].filter(h => new RegExp('^\\s*(' + h + ')\\b', 'im').test(raw)).length;
    const email = /[^@\s]+@[^@\s]+\.[a-z]{2,}/i.test(raw), phone = /\+?\d[\d\s().-]{7,}\d/.test(raw), words = raw.trim().split(/\s+/).filter(Boolean).length;
    const swHits = SW.filter(s => has(t, s)), swEvid = lines.filter(l => SW.some(s => has(l, s)) && /\b(used|built|ran|modelled|modeled|created|automated|coordinated|developed|produced|managed|federated|delivered)\b/i.test(l)).length;
    const projHits = PROJ.filter(p => has(t, p)), sizes = (raw.match(/\d[\d,.]*\s*(m2|sqm|sq\.? ?m|sq ?ft|storeys?|stories|floors|km|beds|keys|mw)\b/gi) || []).length;
    const ach = lines.filter(l => /\d/.test(l) && /(%|hours|clashes|reduced|saved|cut|improved|increased|delivered|resolved|faster)/i.test(l)).length;
    const termHits = TERMS.filter(w => has(t, w));
    const degree = /\b(bachelor|master|b\.?\s?sc|m\.?\s?sc|b\.?\s?eng|m\.?\s?eng|b\.?\s?arch|m\.?\s?arch|diploma|degree|phd)\b/i.test(raw), cert = /\b(certified|certification|certificate|autodesk certified|rics|buildingsmart|bre)\b/i.test(raw);
    const portfolio = /(behance|github|portfolio|drive\.google|issuu|dribbble|https?:\/\/(?!.*linkedin))/i.test(raw), linkedin = /linkedin/i.test(raw);
    const part = {
      exp: Math.min(1, years / 8) * 0.7 + Math.min(1, roles / 3) * 0.3,
      ats: heads / 6 * 0.6 + (email ? 0.12 : 0) + (phone ? 0.08 : 0) + (words >= 250 && words <= 1100 ? 0.2 : words > 120 ? 0.1 : 0),
      sw: Math.min(1, swHits.length / 5) * 0.7 + Math.min(1, swEvid / 3) * 0.3,
      proj: Math.min(1, projHits.length / 3) * 0.6 + Math.min(1, sizes / 2) * 0.4,
      ach: Math.min(1, ach / 4),
      term: Math.min(1, termHits.length / 6),
      cert: (degree ? 0.5 : 0) + (cert ? 0.5 : 0),
      port: portfolio ? 1 : linkedin ? 0.5 : 0
    };
    const gaps = {
      exp: years < 3 ? 'Show your years in BIM roles with dates on every job (2019 to Present).' : roles < 2 ? 'Use BIM job titles the way employers search for them, such as BIM Coordinator.' : '',
      ats: heads < 5 ? 'Use standard headings: Summary, Experience, Education, Skills, Certifications, Projects.' : !email ? 'Add an email address in the contact line.' : '',
      sw: swHits.length < 4 ? 'Name the software you use: found ' + (swHits.length ? swHits.join(', ') : 'none') + '.' : swEvid < 2 ? 'Tie software to results, such as "Built Dynamo graphs that renumbered 400 sheets".' : '',
      proj: projHits.length < 2 ? 'Say what you worked on: project types such as hospital, metro or tower.' : sizes < 1 ? 'Give project scale: floors, square metres, kilometres or beds.' : '',
      ach: ach < 3 ? 'Add outcomes with numbers: hours saved, clashes resolved, rework cut.' : '',
      term: termHits.length < 5 ? 'Use the terms reviewers look for: BEP, CDE, LOD, IFC, federated model, ISO 19650.' : '',
      cert: !degree ? 'List your degree or diploma.' : !cert ? 'Add certifications or recent courses.' : '',
      port: !portfolio ? 'Add a link to your work: portfolio, Behance, GitHub or a shared folder.' : ''
    };
    const rows = B.D.LIVE.rubric.map(r => ({ id: r.id, label: r.label, w: r.w, pts: Math.round(Math.min(1, part[r.id]) * r.w), gap: gaps[r.id], hint: r.hint }));
    return { total: rows.reduce((s, r) => s + r.pts, 0), rows, words };
  }
  B.cvscore = score;
})();

}
