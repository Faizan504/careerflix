// @ts-nocheck
/* Behaviour of the /bim-coordination-checklist page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, f = B.$('#opts');
  const ALL = [
    ['Before the meeting', 'Model drop date was communicated and each discipline met it', '*'], ['Before the meeting', 'Each model checked for coordinates and units before federating', '*'], ['Before the meeting', 'Model file names, versions and dates recorded in the cycle log', '*'],
    ['Before the meeting', 'Clash tests run against the agreed clash matrix', '*'], ['Before the meeting', 'Tests use search sets by system, not whole files', '*'], ['Before the meeting', 'Hard and clearance tolerances set per test as agreed in the BEP', '*'],
    ['Before the meeting', 'Duplicates and false positives removed before grouping', '*'], ['Before the meeting', 'Clashes grouped by level, zone or system with a viewpoint and comment', '*'], ['Before the meeting', 'Actions from the last meeting checked for closure', '*'], ['Before the meeting', 'Agenda issued with the highest-impact issues per discipline', '*'],
    ['Before the meeting', 'Federate in an NWF so updated discipline files refresh the model', 'nw'], ['Before the meeting', 'Clash Detective tests saved and named to the matrix', 'nw'],
    ['Before the meeting', 'Coordination space shows the latest published package from every company', 'acc'], ['Before the meeting', 'Clash groups reviewed in the model coordination view before the meeting', 'acc'],
    ['Before the meeting', 'Rulesets for clearance, duplicates and component checks loaded alongside clash rules', 'sol'], ['Before the meeting', 'Results grouped into presentation slides by discipline', 'sol'],
    ['In the meeting', 'Model versions and dates stated at the start', '*'], ['In the meeting', 'Issues reviewed by zone, highest cost to change first', '*'], ['In the meeting', 'Every issue leaves with one owner and a due date', '*'],
    ['In the meeting', 'Decisions that change design scope flagged to the design leads', '*'], ['In the meeting', 'Maintenance and access clearances checked, not only hard clashes', '*'], ['In the meeting', 'Items that need an RFI or a client decision are logged as such', '*'], ['In the meeting', 'Next model drop and meeting dates confirmed', '*'],
    ['After the meeting', 'Minutes and the issue log issued within one working day', '*'], ['After the meeting', 'Issues assigned in the issue tracker or as BCF topics', '*'], ['After the meeting', 'Clash report saved to the CDE with the right status code', '*'],
    ['After the meeting', 'Closed clashes confirmed by re-running the tests next cycle', '*'], ['After the meeting', 'Counts updated: open, new, closed and overdue', '*'], ['After the meeting', 'Lessons for the BEP or clash matrix recorded', '*'],
    ['After the meeting', 'Clash report exported (HTML tabular or XML) for the issue log', 'nw'], ['After the meeting', 'Clashes assigned as issues to the responsible company', 'acc'], ['After the meeting', 'BCF exported so designers can open issues in their authoring tool', 'sol']
  ];
  const NAMES = { nw: 'Navisworks', acc: 'ACC and BIM Collaborate Pro', sol: 'Solibri', any: 'any platform' };
  const cl = B.checklist({ id: 'coordination', mount: '#list', titleFn: () => 'Coordination cycle, ' + NAMES[f.plat.value] });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const cats = B.$$('input[name=c]:checked', f).map(i => i.value); if (!cats.length) { B.toast('Pick at least one part of the cycle.'); return; }
    const s = B.get('tool:coordination', {}); if (s.items && Object.values(s.done || {}).some(Boolean) && !confirm('Replace your current checklist and its ticks?')) return;
    cl.generate(ALL.filter(r => cats.includes(r[0]) && (r[2] === '*' || r[2] === f.plat.value)).map((r, i) => ({ id: 'i' + i, sec: r[0], t: r[1], tag: r[2] === '*' ? '' : NAMES[r[2]] + ' specific' })));
  });
  cl.render();
})();
}
