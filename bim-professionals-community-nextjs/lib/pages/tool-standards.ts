// @ts-nocheck
/* Behaviour of the /tools/standards page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, e = B.esc;
  const R = [
    ['Framework', 'Scope of the documents', 'Organisation and digitisation of information about buildings and civil engineering works (ISO 19650-1 concepts, -2 delivery, -3 operation, -4 exchange, -5 security, -6 health and safety)', 'BS 1192 for collaborative production; PAS 1192-2 delivery; PAS 1192-3 operation; PAS 1192-5 security; PAS 1192-6 health and safety', 'No single national equivalent in wide use; owner BIM requirements and guides are common'],
    ['Parties', 'Who is who', 'Appointing party, lead appointed party, appointed party, task team, delivery team', 'Employer, lead supplier, supplier, task team', 'Owner, design team, contractor, trade partners'],
    ['Requirements', 'Organisation\'s strategic needs', 'Organisational information requirements (OIR)', 'Organisational information requirements (OIR)', 'Owner requirements, usually in the owner\'s BIM guide'],
    ['Requirements', 'Needs for operating assets', 'Asset information requirements (AIR)', 'Asset information requirements (AIR), PAS 1192-3', 'Facility or asset data requirements'],
    ['Requirements', 'Needs for a project', 'Project information requirements (PIR)', 'Covered within the employer\'s requirements', 'Owner project requirements'],
    ['Requirements', 'Requirements for one appointment', 'Exchange information requirements (EIR)', 'Employer\'s information requirements (EIR)', 'Contract BIM requirements or exhibit'],
    ['Planning', 'How the team will deliver information', 'BIM execution plan, pre-appointment and post-appointment', 'BIM execution plan, pre-contract and post-contract', 'BIM project execution plan, often following the Penn State planning guide'],
    ['Planning', 'Delivery schedules', 'Master information delivery plan (MIDP) built from task information delivery plans (TIDPs)', 'MIDP and TIDPs', 'Model element tables and deliverable schedules'],
    ['Planning', 'Who does what', 'Responsibility matrix', 'Responsibility matrix', 'Model element authoring responsibility in the BEP'],
    ['Detail', 'How much detail and information', 'Level of information need: geometry, alphanumeric information and documentation per purpose (method in ISO 7817-1)', 'Levels of definition: level of model detail and level of model information', 'Level of Development (LOD 100, 200, 300, 350, 400, 500) per the BIMForum specification'],
    ['Environment', 'Shared information space', 'Common data environment with work in progress, shared, published and archived states', 'Common data environment with work in progress, shared, published and archive areas (BS 1192)', 'Project collaboration platform; terms vary by vendor'],
    ['Environment', 'Status of information', 'Status codes defined in national annexes (for example S1 suitable for coordination in the UK annex)', 'Suitability codes in BS 1192', 'Issue purpose labels set by the project'],
    ['Environment', 'File naming', 'Field-based naming defined by the project; the UK annex uses project, originator, volume or system, level or location, type, role, number', 'BS 1192 field-based naming', 'Project or owner naming conventions'],
    ['Models', 'Information models', 'Project information model (PIM) and asset information model (AIM)', 'PIM and AIM', 'Construction model and record model'],
    ['Exchange', 'Open data format', 'IFC (ISO 16739-1) referenced for open exchange', 'IFC and COBie (BS 1192-4 code of practice for COBie)', 'IFC and COBie, by owner requirement'],
    ['Security', 'Security-minded approach', 'ISO 19650-5', 'PAS 1192-5', 'Owner security requirements']
  ];
  let g = 'All';
  const groups = ['All'].concat([...new Set(R.map(r => r[0]))]);
  function render() {
    const q = B.$('#sc-q').value.trim().toLowerCase();
    B.$('#sc-g').innerHTML = groups.map(x => '<button class="chip" type="button" data-g="' + x + '" aria-pressed="' + (x === g) + '">' + x + '</button>').join('');
    const L = R.filter(r => (g === 'All' || r[0] === g) && (!q || r.join(' ').toLowerCase().includes(q)));
    B.$('#sc-rows').innerHTML = L.length ? L.map(r => '<tr><th scope="row"><span class="small muted">' + e(r[0]) + '</span><br>' + e(r[1]) + '</th><td>' + e(r[2]) + '</td><td>' + e(r[3]) + '</td><td>' + e(r[4]) + '</td></tr>').join('') : '<tr><td colspan="4" class="muted">Nothing matches. Try a shorter word.</td></tr>';
  }
  B.$('#sc-g').addEventListener('click', ev => { const b = ev.target.closest('[data-g]'); if (b) { g = b.dataset.g; render(); } });
  B.$('#sc-q').addEventListener('input', render);
  render();
})();
}
