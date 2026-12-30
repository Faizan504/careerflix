// @ts-nocheck
/* Behaviour of the /bim-interview-questions page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, e = B.esc;
  const ALL = 'all';
  const Q = [
    ['families', 'Technical', ['modeller', 'specialist', 'cad'], 'What is the difference between system, loadable and in-place families, and when would you avoid in-place?', ['System families such as walls, floors and roofs live only in the project', 'Loadable families are separate .rfa files you can reuse and version', 'In-place families are one-off geometry inside the project', 'Avoid in-place for anything repeated: they bloat the model and schedule badly', 'Give an example where you replaced in-place elements with a proper family']],
    ['params', 'Technical', ['modeller', 'specialist'], 'When do you use a type parameter and when an instance parameter?', ['Type parameters change every element of that type, such as a standard door width', 'Instance parameters vary element by element, such as a mark or an offset', 'Too many instance parameters make families hard to control', 'Mention how the choice shows up in schedules and type catalogues']],
    ['templates', 'Technical', ['modeller', 'specialist', 'coordinator'], 'How would you set up a view template for coordination views?', ['Filters by system or discipline with clear colours', 'Detail level, phase and view range set once', 'How linked models display', 'Which properties the template controls and which it leaves free', 'Applying it to many views and keeping it under version control']],
    ['health', 'Technical', ['specialist', 'manager'], 'How do you keep a Revit model healthy over a long project?', ['Review warnings regularly and give them owners', 'Avoid imported CAD inside families and limit in-place elements', 'Purge unused content carefully, after checking what is still needed', 'Audit and compact the central model on a schedule', 'Unload links and worksets you do not need, and keep views tidy']],
    ['priority', 'Technical', ['coordinator', 'vdc'], 'How do you decide which clash tests to run first?', ['Use the clash matrix agreed in the BEP', 'Start where changes cost most: structure against main services routes', 'Test by system pairs with search sets, not whole files', 'Agree tolerances so the report shows real problems', 'Line up the run with each model drop so results are current']],
    ['refuse', 'Technical', ['coordinator'], 'A discipline will not fix the clashes assigned to them. What do you do?', ['Check the responsibility matrix in the BEP for who owns the fix', 'Share evidence: viewpoints, the test and the model dates', 'Raise it in the meeting and record the owner and due date in the minutes', 'Escalate through the information manager if it keeps happening']],
    ['meeting', 'Technical', ['coordinator', 'manager'], 'How do you run a coordination meeting?', ['Send the agenda and the model versions in advance', 'Walk through issues by zone or level, highest impact first', 'Give every issue an owner and a due date', 'Issue the minutes and the updated issue log within a day']],
    ['ifccheck', 'Technical', ['coordinator', 'infra'], 'What do you check in an IFC before you add it to the federated model?', ['Position against the agreed coordinates and base point', 'Units and the IFC schema version', 'Elements exported to the right IFC classes, not all as proxies', 'Property sets and classification the project asked for', 'File size and geometry that will not slow the federation']],
    ['bep', 'Technical', ['manager'], 'How do you write a BEP the team actually follows?', ['Pre-appointment to win the work, post-appointment to run it', 'Keep it to decisions specific to this project', 'A responsibility matrix everyone has signed up to', 'Naming, CDE workflow and exchange formats agreed up front', 'An onboarding session and audits against it']],
    ['cde', 'Technical', ['manager'], 'How would you set up a CDE for a new project?', ['Work in progress, shared, published and archived states', 'Permissions by task team', 'Naming and metadata such as status and revision', 'Approval workflow before information is shared or published', 'Training, and an audit trail you actually review']],
    ['kpi', 'Technical', ['manager'], 'How do you show that BIM is working on a project?', ['Pick measures before the project starts', 'Warning and audit trends per model', 'Clash closure rate and time to close', 'Information delivered against the MIDP dates', 'Report monthly and act on what you find']],
    ['lod500', 'Technical', ['manager', 'asset'], 'A client asks for "LOD 500 at handover". What questions do you ask?', ['What the information is for: which operations and which systems', 'LOD 500 in the BIMForum specification means field-verified, so who verifies on site?', 'Which assets need which data: agree the level of information need per asset', 'How it maps to their asset information requirements or COBie']],
    ['dynsafe', 'Technical', ['computational'], 'How do you make a Dynamo graph safe for other people to run?', ['Group and label inputs, and run it from Dynamo Player', 'Document package names and versions', 'Test on a copy of a model first', 'Add notes for what it changes and how to undo it', 'Keep a sample model to retest after Revit upgrades']],
    ['python', 'Technical', ['computational'], 'When would you choose Python or the Revit API over Dynamo nodes?', ['Complex loops and conditions that get messy as nodes', 'Speed on large models', 'Functions no node exposes', 'Error handling and logging', 'Tools people run every day, packaged as buttons with pyRevit']],
    ['site4d', 'Technical', ['vdc'], 'What makes a 4D sequence useful to the site team?', ['Activities at a level of detail they plan at', 'Cranes, hoists, laydown and access shown, not only the permanent works', 'Look-ahead windows that match their planning meetings', 'Kept current when the programme changes', 'Visuals a foreman can read in a minute']],
    ['corridor', 'Technical', ['infra'], 'How do you coordinate a corridor model with utilities and structures?', ['One agreed coordinate system and survey datum', 'Export corridor solids for coordination, not only surfaces', 'Clearance tests between pipe networks and structures', 'Track design versions so everyone tests against the same alignment']],
    ['handover', 'Technical', ['asset'], 'What usually goes wrong with handover data, and how do you prevent it?', ['Requirements arrive late, so define them at the start', 'Check data at every stage, not only at the end', 'Consistent naming and classification across contractors', 'Make it clear who supplies manufacturer data', 'Test an import into the CAFM system before handover']],
    ['xrefs', 'Technical', ['cad'], 'How do you manage external references across a project team?', ['A fixed folder structure everyone uses', 'Overlay rather than attach where nesting would cause loops', 'Relative paths so folders can move', 'Bind or eTransmit when issuing', 'Check reference status before every issue']],
    ['story', 'Behavioural', ALL, 'Tell me about a coordination problem you solved.', ['Situation in two sentences: project, stage, who was involved', 'What you did, not what the team did', 'A number for the result: clashes, days, cost or rework', 'What you would do the same way next time']],
    ['pushback', 'Behavioural', ALL, 'Describe a time you pushed back on a deadline or a request.', ['Why the request was a problem, with facts', 'How you offered an alternative', 'How you kept the relationship', 'The outcome']],
    ['teach', 'Behavioural', ALL, 'How do you teach a colleague a new workflow?', ['Find out what they already know', 'Show it on their real task, not a demo file', 'Write down the steps they will forget', 'Check back after a week']],
    ['why', 'Behavioural', ALL, 'Why BIM rather than traditional design or drafting?', ['What you enjoy about information and coordination', 'An example of BIM catching a problem early', 'Where you want to grow next']],
    ['mistake', 'Behavioural', ALL, 'Tell me about a mistake in a model that reached site or a client.', ['Own it plainly', 'How it was found and fixed', 'What you changed so it cannot happen again', 'Keep it short and move to the lesson']]
  ];
  let role = B.get('ip:role', B.qs('role') || ALL), type = 'All', state = 'All';
  B.$('#ip-role').innerHTML = '<option value="all">Any role</option>' + D.roles.map(r => '<option value="' + r.id + '">' + e(r.title) + '</option>').join('');
  B.$('#ip-role').value = role;
  const rate = () => B.get('ip:rate', {}), notes = () => B.get('ip:notes', {});
  const visible = () => Q.filter(q => (role === ALL || q[2] === ALL || q[2].includes(role)) && (type === 'All' || q[1] === type) && (state === 'All' || (state === 'Not practised' ? !rate()[q[0]] : rate()[q[0]] === state)));
  function render() {
    const R = rate(), N = notes(), scope = Q.filter(q => role === ALL || q[2] === ALL || q[2].includes(role));
    const conf = scope.filter(q => R[q[0]] === 'Confident').length, work = scope.filter(q => R[q[0]] === 'Needs work').length;
    B.$('#ip-prog').innerHTML = '<div class="row row--between"><h2 class="h-sm">' + conf + ' of ' + scope.length + ' confident</h2><span class="small muted">' + work + ' to work on</span></div><div class="bar"><span style="--v:' + Math.round(conf / scope.length * 100) + '"></span></div>';
    B.$('#ip-type').innerHTML = ['All', 'Technical', 'Behavioural'].map(k => '<button type="button" data-t="' + k + '" aria-pressed="' + (k === type) + '"><span>' + k + '</span><span class="count">' + (k === 'All' ? scope.length : scope.filter(q => q[1] === k).length) + '</span></button>').join('');
    B.$('#ip-state').innerHTML = ['All', 'Not practised', 'Needs work', 'Confident'].map(k => '<button type="button" data-s="' + k + '" aria-pressed="' + (k === state) + '"><span>' + k + '</span></button>').join('');
    const L = visible();
    B.$('#ip-list').innerHTML = L.length ? L.map(q => '<li class="card iq" id="q-' + q[0] + '"><div class="row row--between"><span class="tag">' + q[1] + '</span>' + (R[q[0]] ? '<span class="badge ' + (R[q[0]] === 'Confident' ? 'badge--ok' : 'badge--warn') + '">' + R[q[0]] + '</span>' : '') + '</div><h2 class="card__title">' + e(q[3]) + '</h2>' +
      '<details><summary>What a strong answer covers</summary><ul class="small stack-sm" style="margin-top:var(--space-sm)">' + q[4].map(x => '<li>' + e(x) + '</li>').join('') + '</ul></details>' +
      '<label class="visually-hidden" for="n-' + q[0] + '">Your notes</label><textarea class="input input--sm" id="n-' + q[0] + '" data-note="' + q[0] + '" placeholder="Your example or notes">' + e(N[q[0]] || '') + '</textarea>' +
      '<div class="row"><span class="small muted">How did you do?</span><button class="btn btn--quiet btn--xs" type="button" data-rate="' + q[0] + '" data-v="Needs work" aria-pressed="' + (R[q[0]] === 'Needs work') + '">Needs work</button><button class="btn btn--quiet btn--xs" type="button" data-rate="' + q[0] + '" data-v="Confident" aria-pressed="' + (R[q[0]] === 'Confident') + '">Confident</button></div></li>').join('') : '<li class="empty"><h3>Nothing in this view</h3><p>Change the filters on the left.</p></li>';
  }
  let timer = null;
  function drill() {
    const pool = visible().length ? visible() : Q; const q = pool[Math.floor(Math.random() * pool.length)];
    let left = 120; clearInterval(timer);
    const body = B.$('#drill-body');
    body.innerHTML = '<div class="modal__head"><span class="tag">' + q[1] + '</span><button class="icon-btn" type="button" data-close aria-label="Close">' + B.icon('close') + '</button></div><h2 id="dr-q" style="font-size:var(--text-title)">' + e(q[3]) + '</h2><p class="timer" role="timer" aria-live="off"><b id="dr-t">2:00</b> to answer out loud</p><details><summary>What a strong answer covers</summary><ul class="small stack-sm">' + q[4].map(x => '<li>' + e(x) + '</li>').join('') + '</ul></details><div class="row"><button class="btn btn--quiet btn--sm" type="button" data-rate="' + q[0] + '" data-v="Needs work">Needs work</button><button class="btn btn--quiet btn--sm" type="button" data-rate="' + q[0] + '" data-v="Confident">Confident</button><button class="btn btn--sm" type="button" id="next">Next question</button></div>';
    B.$('[data-close]', body).addEventListener('click', () => B.$('#drill-dialog').close());
    timer = setInterval(() => { left--; const t = B.$('#dr-t'); if (!t) return clearInterval(timer); t.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); if (left <= 0) { clearInterval(timer); t.textContent = 'Time'; } }, 1000);
    if (!B.$('#drill-dialog').open) B.$('#drill-dialog').showModal();
  }
  B.$('#drill-dialog').addEventListener('close', () => clearInterval(timer));
  B.$('#ip-role').addEventListener('change', ev => { role = ev.target.value; B.set('ip:role', role); render(); });
  document.addEventListener('click', ev => {
    const t = ev.target.closest('[data-t]'); if (t) { type = t.dataset.t; render(); }
    const s = ev.target.closest('[data-s]'); if (s) { state = s.dataset.s; render(); }
    const r = ev.target.closest('[data-rate]'); if (r) { B.upd('ip:rate', {}, m => { m[r.dataset.rate] = m[r.dataset.rate] === r.dataset.v ? undefined : r.dataset.v; return m; }); if (ev.target.closest('#drill-dialog')) B.toast('Saved: ' + r.dataset.v); }
    if (ev.target.closest('#drill') || ev.target.closest('#next')) drill();
  });
  let nt; document.addEventListener('input', ev => { const n = ev.target.closest('[data-note]'); if (!n) return; clearTimeout(nt); nt = setTimeout(() => B.upd('ip:notes', {}, m => { m[n.dataset.note] = n.value; return m; }), 300); });
  render(); B.on(k => { if (k === 'ip:rate') render(); });
})();
}
