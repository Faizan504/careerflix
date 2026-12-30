// @ts-nocheck
/* Behaviour of the /bim-execution-plan-template page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#opts');
  const BASE = [
    ['Project information', 'Project name, number, location and description'], ['Project information', 'Key milestones and information delivery dates'], ['Project information', 'Exchange information requirements (EIR) referenced'],
    ['Delivery team', 'Names and roles of key individuals'], ['Delivery team', 'Task teams and their lead appointed parties'], ['Delivery team', 'Who performs the information management function'],
    ['Information standard', 'Container naming convention and field codes'], ['Information standard', 'Classification system, such as Uniclass'], ['Information standard', 'Level of information need for each stage'], ['Information standard', 'Units, project base point, survey point and coordinate system'],
    ['Production methods', 'Federation strategy and volume breakdown'], ['Production methods', 'Shared resources: templates, object libraries, title blocks'], ['Production methods', 'Model checking, clash tolerances and audit frequency'],
    ['Software and CDE', 'Software and versions for each discipline'], ['Software and CDE', 'CDE platform, workflow states and status codes'], ['Software and CDE', 'Exchange formats: IFC version and view, BCF, PDF'],
    ['Delivery plan', 'High-level responsibility matrix'], ['Delivery plan', 'Risks to information delivery and how they are managed']
  ];
  const PHASE = { 'Pre-appointment': [['Delivery plan', 'Summary of capability and capacity of each task team'], ['Delivery plan', 'Proposed amendments to the information protocol']], 'Post-appointment': [['Delivery plan', 'Detailed responsibility matrix'], ['Delivery plan', 'Task information delivery plans (TIDPs) collected'], ['Delivery plan', 'Master information delivery plan (MIDP) agreed'], ['Production methods', 'Agreed information production methods and procedures'], ['Security', 'Security-minded approach where required (ISO 19650-5)']] };
  const TYPE = { 'Building': [['Information standard', 'Space and zone naming strategy']], 'Healthcare': [['Information standard', 'Room data sheets and room codes'], ['Handover', 'Medical equipment schedule and responsibilities'], ['Handover', 'Infection control zones recorded in the model']], 'Infrastructure': [['Information standard', 'Coordinate reference system and survey grid'], ['Production methods', 'Linear referencing and chainage conventions'], ['Production methods', 'Corridor and alignment model scope']], 'Interior fit-out': [['Production methods', 'Existing condition survey or scan as the baseline'], ['Production methods', 'Phasing of works and occupied areas']] };
  const DISC = { arc: [['Architecture', 'Room and area measurement standard'], ['Architecture', 'Door, window and finishes schedules from the model']], str: [['Structural', 'Analytical model exchange with analysis software'], ['Structural', 'Reinforcement modelling scope by stage']], mep: [['MEP', 'System naming and colour filters'], ['MEP', 'Builders work openings request process'], ['MEP', 'Maintenance and access zones modelled']], civ: [['Civil', 'Surface, alignment and pipe network standards'], ['Civil', 'Utilities survey and diversion modelling']], fm: [['Handover', 'Asset information requirements (AIR) mapped to model parameters'], ['Handover', 'COBie or other handover format and checks']] };
  const title = () => f.phase.value + ' BEP checklist, ' + f.type.value.toLowerCase();
  const cl = B.checklist({ id: 'bep', mount: '#list', titleFn: title });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const ds = B.$$('input[name=d]:checked', f).map(i => i.value);
    const rows = BASE.concat(PHASE[f.phase.value], TYPE[f.type.value], ...ds.map(d => DISC[d]));
    const s = B.get('tool:bep', {}); if (s.items && Object.values(s.done || {}).some(Boolean) && !confirm('Replace your current checklist and its ticks?')) return;
    cl.generate(rows.map((r, i) => ({ id: 'i' + i, sec: r[0], t: r[1] })));
  });

  /* downloadable BEP template: Word opens this HTML document as a .doc */
  const TPL = [
    ['1. Project information', ['Project name, number, location and a short description.', 'Appointing party, lead appointed party and the appointment this plan covers.', 'Key milestones and information delivery dates.']],
    ['2. Information management roles', ['Who performs the information management function, and their contact.', 'Each task team, its lead and its scope.', 'A responsibility matrix for every deliverable, attached as an appendix.']],
    ['3. Information delivery strategy', ['How the delivery team will meet the exchange information requirements.', 'How models are split: by discipline, zone, level or system.', 'Federation strategy and how often models are federated.']],
    ['4. Information standard', ['Container naming fields and the codes allowed in each.', 'Classification system used for elements and documents.', 'Level of information need for each stage and purpose.', 'Units, coordinate system, project base point and survey point.']],
    ['5. Production methods and procedures', ['Model set-up: templates, worksets and versioning.', 'Drawing and sheet production from the model.', 'How changes are tracked and communicated.']],
    ['6. Common data environment', ['The CDE solution and who administers it.', 'Workflow between work in progress, shared, published and archived.', 'Status and revision codes, and who can approve each transition.']],
    ['7. Software and exchange formats', ['Software and versions for every task team.', 'Exchange formats, for example IFC4 Reference View for coordination.', 'IFC export settings and the property sets required.']],
    ['8. Coordination and clash detection', ['Clash matrix: which disciplines are tested against which.', 'Tolerances and the platform used.', 'Coordination meeting frequency and how issues are tracked to closure.']],
    ['9. Model quality assurance', ['Checks before every issue and who signs them off.', 'Audit frequency and the measures reported.']],
    ['10. Security', ['Whether a security-minded approach applies (ISO 19650-5) and what it changes.', 'Access controls and handling of sensitive information.']],
    ['11. Delivery plans', ['How task information delivery plans roll up into the master information delivery plan.', 'Where the MIDP is kept and how often it is updated.']],
    ['12. Handover', ['Asset information to deliver and its format.', 'How handover data is checked before acceptance.']]
  ];
  B.$('#tpl').addEventListener('click', () => {
    const h = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    const title = f.phase.value + ' BIM execution plan: ' + f.type.value + ' project';
    const doc = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>' + h(title) + '</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt}h1{font-size:20pt}h2{font-size:14pt;margin-top:18pt}.p{color:#5a6475;font-style:italic}td,th{border:1px solid #999;padding:4pt}</style></head><body>' +
      '<h1>' + h(title) + '</h1><p class="p">Template from BIM Professionals Community. Replace each prompt with your project\'s decisions and delete what does not apply. Check it against your appointment documents and the exchange information requirements.</p>' +
      '<table><tr><th>Revision</th><th>Date</th><th>Status</th><th>Author</th><th>Checked</th></tr><tr><td>P01</td><td></td><td></td><td></td><td></td></tr></table>' +
      TPL.map(([t, ps]) => '<h2>' + h(t) + '</h2>' + ps.map(p => '<p class="p">' + h(p) + '</p><p></p>').join('')).join('') + '</body></html>';
    B.download(title.replace(/[^\w]+/g, '-').toLowerCase() + '.doc', doc, 'application/msword');
    B.toast('Template downloaded. It opens in Word or any editor that reads .doc files.');
  });
  cl.render();
})();
}
