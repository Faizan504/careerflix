// @ts-nocheck
/* Behaviour of the /tools page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(() => {
  const B = window.BPC;
  const T = [
    ['career', 'resume-builder', 'Rs', 'Resume builder', 'Templates for every BIM career stage, live preview, saved versions and print to PDF.', 'cv resume pdf template'],
    ['career', 'cv-score', '%', 'Resume score', 'Paste your resume and get a 100-point BIM score with the exact gaps to close.', 'cv score resume grade'],
    ['career', 'ats-checker', 'At', 'ATS checker', 'Checks layout, headings and keywords that applicant tracking systems struggle to read.', 'ats parse keywords resume'],
    ['career', 'portfolio-builder', 'Pf', 'Portfolio builder', 'Arrange project images and write-ups, choose what is public and share one link.', 'portfolio projects images'],
    ['career', 'job-matcher', 'Jm', 'Job matcher', 'Compare your profile with any job and see each factor of the match explained.', 'job match fit skills'],
    ['career', 'profile-checker', 'Pc', 'Profile completeness', 'See which profile sections are missing and what each one adds.', 'profile complete checklist'],
    ['career', 'skill-gap', 'Sg', 'Skill gap analyzer', 'Pick a target role and see the software, skills and knowledge still to cover.', 'skills gap role learning'],
    ['career', 'interview-prep', 'Iq', 'Interview prep', 'Practise BIM interview questions by role, with timer and points to cover.', 'interview questions practice'],
    ['career', 'career-roadmap', 'Cr', 'Career roadmap', 'Find a route from your current role to the one you want, step by step.', 'career path roadmap progression'],
    ['career', 'salary-explorer', 'Sx', 'Salary explorer', 'Compare the salary ranges employers publish on the job board, by role and country.', 'salary pay compensation'],
    ['career', 'cover-letter', 'Cl', 'Cover letter', 'Draft a cover letter from your profile and a job, then edit every line.', 'cover letter application'],
    ['career', 'bio-generator', 'Bi', 'Bio generator', 'Short, medium and long professional bios from your profile, for LinkedIn and talks.', 'bio linkedin about summary'],
    ['tech', 'tool-bep', 'B', 'BEP template and checklist', 'Download a BIM execution plan template and generate a checklist for your project.', 'bep execution plan iso 19650 template'],
    ['tech', 'tool-qaqc', 'Q', 'Model QA checklist', 'Quality checks by discipline and review category before every issue.', 'qa qc quality model check'],
    ['tech', 'tool-coordination', 'Co', 'Coordination checklist', 'Steps for a coordination cycle, from model set-up to clash sign-off.', 'coordination navisworks federation'],
    ['tech', 'tool-lod', 'L', 'LOD and LOIN guide', 'Compare levels of development and information need, with examples.', 'lod loin level of development information need'],
    ['tech', 'tool-shortcuts', 'K', 'Revit shortcuts', 'Search keyboard shortcuts, bookmark favourites and practise them.', 'revit keyboard shortcuts'],
    ['tech', 'tool-dictionary', 'D', 'BIM dictionary', 'Search BIM terms, browse by category and follow related terms.', 'dictionary glossary terms'],
    ['tech', 'tool-deliverables', 'Dv', 'Deliverables checklist', 'Model and drawing deliverables by stage for architecture, structure, MEP and infrastructure.', 'deliverables stage architecture structure mep infrastructure'],
    ['tech', 'tool-clash', 'C', 'Clash report template', 'A structured clash report with priorities, owners and status, ready to print.', 'clash report detection'],
    ['tech', 'tool-naming', 'N', 'Naming helper', 'Build ISO 19650 file names from fields with a live preview and checks.', 'naming convention iso 19650 file name'],
    ['tech', 'tool-model-health', 'Mh', 'Model health guide', 'Warnings, file size, links and other measures, with what to do about each.', 'model health revit warnings performance'],
    ['tech', 'tool-ifc-export', 'If', 'IFC export checklist', 'Settings and checks for clean IFC exports from your authoring tool.', 'ifc export openbim'],
    ['tech', 'tool-quantity', 'Qt', 'Quantity calculator', 'Concrete, reinforcement, formwork, duct area and pipe volume, with every assumption shown.', 'quantity calculator concrete takeoff'],
    ['tech', 'tool-standards', 'St', 'Standards comparison', 'ISO 19650, PAS 1192, NBIMS-US, Singapore and others side by side.', 'standards comparison iso pas nbims'],
    ['tech', 'tool-families', 'Fm', 'Revit family library', 'Reviewed community families with version, licence and what was checked.', 'revit families library download'],
    ['tech', 'tool-raci', 'R', 'Responsibility matrix', 'An editable RACI matrix for disciplines and information tasks.', 'raci responsibility matrix roles']
  ];
  const used = B.get('usage:tools', {});
  const off = B.get('admin:toolsOff', []);
  const card = t => {
    const n = used[t[1]] || 0;
    return '<a class="card card--link" href="' + B.route(t[1] + '.html') + '"><span class="toolic" aria-hidden="true">' + t[2] + '</span><h3 class="card__title">' + B.esc(t[3]) + '</h3><p class="small muted">' + B.esc(t[4]) + '</p>' +
      '<span class="row small">' + (off.includes(t[1]) ? '<span class="tag">Paused by admins</span>' : '') + (n ? '<span class="tag">Opened ' + n + (n === 1 ? ' time' : ' times') + '</span>' : '') + '<span class="link">Open tool</span></span></a>';
  };
  let f = 'all';
  const q = B.$('#t-q');
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const hit = t => (f === 'all' || f === t[0] || (f === 'used' && used[t[1]])) && (!s || (t[3] + ' ' + t[4] + ' ' + t[5]).toLowerCase().includes(s));
    let total = 0;
    ['career', 'tech'].forEach(g => {
      const list = T.filter(t => t[0] === g && hit(t));
      total += list.length;
      B.$('#l-' + g).innerHTML = list.map(card).join('');
      B.$('#g-' + g).hidden = !list.length;
    });
    const em = B.$('#t-empty');
    em.hidden = !!total;
    if (!total) em.innerHTML = f === 'used' && !s ? 'You have not opened any tools on this device yet.' : 'No tool matches that search. Try a shorter word, or <a href="/bim-qa">ask the community</a>.';
    B.$('#t-meta').textContent = total === T.length ? T.length + ' free tools' : total + ' of ' + T.length + ' tools';
  };
  q.addEventListener('input', draw);
  B.$$('[data-f]').forEach(b => b.addEventListener('click', () => {
    f = b.dataset.f;
    B.$$('[data-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    draw();
  }));
  const qs = new URLSearchParams(location.search).get('q');
  if (qs) q.value = qs;
  draw();
})();
}
