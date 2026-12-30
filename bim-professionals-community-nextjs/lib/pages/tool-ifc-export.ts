// @ts-nocheck
/* Behaviour of the /tools/ifc-export page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#opts');
  const ALL = [
    ['Agree before export', 'Schema and model view agreed in the BEP (for example IFC4 Reference View for coordination)', '*'], ['Agree before export', 'Coordinate base and units agreed with every discipline', '*'],
    ['Agree before export', 'Objects mapped to the correct IFC classes, with few elements left as IfcBuildingElementProxy', '*'], ['Agree before export', 'Property sets mapped to the project requirements', '*'],
    ['Agree before export', 'Classification codes applied (for example Uniclass or OmniClass)', '*'], ['Agree before export', 'Elements the receiver does not need are excluded', '*'],
    ['Software settings', 'Saved export setup used, not the default', 'rvt'], ['Software settings', 'Coordinate base set to shared coordinates or the agreed site', 'rvt'], ['Software settings', 'Exported from a dedicated 3D view with only the elements to share', 'rvt'], ['Software settings', 'Category to IFC class mapping table checked', 'rvt'], ['Software settings', 'Rooms exported as IfcSpace if the receiver needs spaces', 'rvt'],
    ['Software settings', 'Project IFC translator selected and saved with the file', 'ac'], ['Software settings', 'Element classification checked against IFC types', 'ac'], ['Software settings', 'Project origin or survey point set as agreed', 'ac'],
    ['Software settings', 'Export uses the agreed model view and property sets', 'tk'], ['Software settings', 'Location set by the agreed base point, not the model origin by habit', 'tk'], ['Software settings', 'Assemblies and parts exported as the receiver expects', 'tk'],
    ['Software settings', 'Corridor solids exported for coordination, not only surfaces', 'c3d'], ['Software settings', 'Coordinate system and elevation datum stated in the transmittal', 'c3d'], ['Software settings', 'Pipe networks exported with sizes and inverts as properties', 'c3d'],
    ['Check the result', 'Opened in an independent IFC viewer', '*'], ['Check the result', 'Position checked against another discipline\'s model', '*'], ['Check the result', 'Classes and property sets checked on sample elements', '*'],
    ['Check the result', 'File size reasonable and no stray geometry far from the site', '*'], ['Check the result', 'File named to the convention and uploaded with the right status code', '*']
  ];
  const NAMES = { rvt: 'Revit', ac: 'Archicad', tk: 'Tekla Structures', c3d: 'Civil 3D' };
  const cl = B.checklist({ id: 'ifc', mount: '#list', titleFn: () => f.ver.value + ' export from ' + NAMES[f.sw.value] });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const s = B.get('tool:ifc', {}); if (s.items && Object.values(s.done || {}).some(Boolean) && !confirm('Replace your current checklist and its ticks?')) return;
    const items = ALL.filter(r => r[2] === '*' || r[2] === f.sw.value).map((r, i) => ({ id: 'i' + i, sec: r[0], t: r[1], tag: r[2] === '*' ? '' : NAMES[r[2]] }));
    if (f.ids.checked) items.push({ id: 'ids', sec: 'Check the result', t: 'Validated against the client IDS and the report saved with the export', tag: 'IDS' });
    if (f.ver.value === 'IFC2x3') items.push({ id: 'v2', sec: 'Agree before export', t: 'Receiver confirmed IFC2x3 is still what they need, since newer tools default to IFC4', tag: 'IFC2x3' });
    cl.generate(items);
  });
  cl.render();
})();
}
