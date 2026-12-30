// @ts-nocheck
/* Behaviour of the /tools/deliverables page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#opts');
  const L = {
    arc: { 'Concept': ['Massing model', 'Area schedule (gross and net)', 'Concept plans, sections and elevations', 'Outline room data requirements'], 'Detailed design': ['Coordinated architectural model', 'General arrangement plans, sections and elevations', 'Door and window schedules', 'Room data sheets', 'Finishes schedule'], 'Construction': ['Construction issue drawings', 'Wall types and details', 'Shop drawing reviews recorded against the model', 'RFIs linked to model elements'], 'Handover': ['As-built model', 'Asset data for maintainable architectural items', 'Record drawings', 'O&M information linked to the model'] },
    str: { 'Concept': ['Structural scheme model: grid, cores and transfers', 'Preliminary member sizes', 'Foundation concept'], 'Detailed design': ['Model linked to the analysis model', 'General arrangement plans and sections', 'Builders work openings agreed with MEP', 'Steel connection design inputs'], 'Construction': ['Reinforcement drawings and bar bending schedules', 'Steel fabrication model exchanged as IFC', 'Temporary works coordination'], 'Handover': ['As-built structural model', 'Design loads record', 'Material certificates referenced'] },
    mep: { 'Concept': ['Plant space allocation', 'Riser and main route strategy', 'Load estimates referenced in the model'], 'Detailed design': ['Coordinated services model: HVAC, plumbing, electrical and fire', 'System schematics', 'Equipment schedules', 'Builders work openings', 'Maintenance and access zones modelled'], 'Construction': ['Shop drawings from the coordinated model', 'Prefabrication and spool drawings', 'Commissioning data fields set up'], 'Handover': ['As-built services model', 'Asset data for maintainable equipment', 'Asset tags that match the labels on site', 'O&M manuals linked'] },
    inf: { 'Concept': ['Survey and existing ground surface', 'Alignment options', 'Utility search records'], 'Detailed design': ['Horizontal and vertical alignments', 'Corridor model', 'Drainage and pipe networks', 'Cross sections', 'Earthworks quantities'], 'Construction': ['Setting-out data', 'Earthworks staging', 'Model export for machine control'], 'Handover': ['As-built survey compared with design', 'Asset data for drainage and structures'] }
  };
  const COMMON = ['Model named to the project convention', 'Status codes and revisions recorded in the CDE', 'Model QA report for the issue', 'IFC export to the BEP settings'];
  const NAMES = { arc: 'Architecture', str: 'Structure', mep: 'MEP', inf: 'Infrastructure' };
  const cl = B.checklist({ id: 'deliverables', mount: '#list', titleFn: () => NAMES[f.disc.value] + ' deliverables' });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const st = B.$$('input[name=s]:checked', f).map(i => i.value); if (!st.length) { B.toast('Pick at least one stage.'); return; }
    const s = B.get('tool:deliverables', {}); if (s.items && Object.values(s.done || {}).some(Boolean) && !confirm('Replace your current checklist and its ticks?')) return;
    let i = 0; const items = [];
    st.forEach(stage => { L[f.disc.value][stage].forEach(t => items.push({ id: 'i' + i++, sec: stage, t })); if (f.common.checked) COMMON.forEach(t => items.push({ id: 'i' + i++, sec: stage, t, tag: 'Every discipline' })); });
    cl.generate(items);
  });
  cl.render();
})();
}
