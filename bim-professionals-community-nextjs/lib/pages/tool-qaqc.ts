// @ts-nocheck
/* Behaviour of the /tools/qaqc page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#opts');
  const ALL = [
    ['Model setup', 'File named to the project convention', '*'], ['Model setup', 'Correct template and software version', '*'], ['Model setup', 'Shared coordinates acquired and survey point unchanged', '*'], ['Model setup', 'Worksets named to the standard and elements on the right workset', '*'], ['Model setup', 'Unused families, views and imports purged', '*'], ['Model setup', 'Warnings reviewed and critical ones resolved', '*'],
    ['Geometry', 'No duplicate or overlapping elements', '*'], ['Geometry', 'Elements hosted to the correct levels', '*'], ['Geometry', 'Walls joined and room bounding set correctly', 'arc'], ['Geometry', 'Doors and windows hosted with correct swing and sill', 'arc'], ['Geometry', 'Columns and framing connected with no gaps', 'str'], ['Geometry', 'Slab edges and openings match the architectural model', 'str'], ['Geometry', 'Systems connected end to end with no open connectors', 'mep'], ['Geometry', 'Insulation and clearance zones modelled', 'mep'], ['Geometry', 'Corridor regions rebuilt with no gaps at transitions', 'civ'], ['Geometry', 'Surfaces checked for spikes and missing breaklines', 'civ'],
    ['Data', 'Required parameters filled for the stage', '*'], ['Data', 'Classification codes applied', '*'], ['Data', 'Rooms placed, named and numbered', 'arc'], ['Data', 'Structural material and grade parameters set', 'str'], ['Data', 'System names, flow and sizes populated', 'mep'], ['Data', 'Pipe network inverts and materials populated', 'civ'],
    ['Documentation', 'Views use the agreed view templates', '*'], ['Documentation', 'Sheets numbered and title blocks complete', '*'], ['Documentation', 'Revisions and status codes match the CDE', '*'], ['Documentation', 'Tags read from model data, no overridden text', '*'],
    ['Coordination', 'Latest linked models loaded and pinned', '*'], ['Coordination', 'Clash tests run against the agreed matrix', '*'], ['Coordination', 'Open issues assigned in the coordination log', '*'], ['Coordination', 'IFC export checked in a viewer before issue', '*']
  ];
  const NAMES = { arc: 'Architecture', str: 'Structural', mep: 'MEP', civ: 'Civil' };
  const cl = B.checklist({ id: 'qaqc', mount: '#list', titleFn: () => NAMES[f.disc.value] + ' model QA/QC' });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const cats = B.$$('input[name=c]:checked', f).map(i => i.value); if (!cats.length) { B.toast('Pick at least one review category.'); return; }
    const s = B.get('tool:qaqc', {}); if (s.items && Object.values(s.done || {}).some(Boolean) && !confirm('Replace your current checklist and its ticks?')) return;
    cl.generate(ALL.filter(r => cats.includes(r[0]) && (r[2] === '*' || r[2] === f.disc.value)).map((r, i) => ({ id: 'i' + i, sec: r[0], t: r[1], tag: r[2] === '*' ? '' : NAMES[r[2]] + ' specific' })));
  });
  cl.render();
})();
}
