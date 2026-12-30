// @ts-nocheck
/* Behaviour of the /bim-assessments page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, Lr = B.learn;
  const ROLES = ['BIM Architects', 'BIM Engineers', 'BIM Coordinators', 'BIM Managers', 'CAD professionals'];
  const TYPES = ['Software test', 'Skill test', 'Scenario test', 'Practical assessment'];
  let role = '', type = '';
  function render() {
    const as = B.list('assessments');
    const fl = (vals, cur, key, all) => '<button type="button" data-' + key + '="" aria-pressed="' + (!cur) + '"><span>' + all + '</span><span class="count">' + as.length + '</span></button>' + vals.map(v => '<button type="button" data-' + key + '="' + v + '" aria-pressed="' + (cur === v) + '"><span>' + v + '</span><span class="count">' + as.filter(a => key === 'role' ? (a.roles || []).includes(v) : a.type === v).length + '</span></button>').join('');
    B.$('#f-role').innerHTML = fl(ROLES, role, 'role', 'Everyone');
    B.$('#f-type').innerHTML = fl(TYPES, type, 'type', 'All types');
    const list = as.filter(a => (!role || (a.roles || []).includes(role)) && (!type || a.type === type));
    B.$('#a-meta').textContent = B.plural(list.length, 'assessment');
    B.$('#a-list').innerHTML = list.length ? list.map(a => {
      const best = Lr.bestOf(a.id), n = Lr.attempts(a.id).length, pr = (B.get('practical', {})[a.id] || {}).status;
      return '<a class="card card--link" href="/bim-assessments/' + a.id + '"><div class="row"><span class="tag tag--kind">' + B.esc(a.type) + '</span>' + B.exBadge(a) + '</div><h3 class="card__title">' + B.esc(a.title) + '</h3>' +
        '<p class="small muted">' + (a.practical ? 'Practical task, about ' + Math.round(a.minutes / 60) + ' hours, ' + a.rubric.length + ' rubric points' : a.qs.length + ' questions, about ' + a.minutes + ' minutes') + '</p><p class="small">For ' + B.esc((a.roles || []).join(', ')) + '</p>' +
        (a.practical ? (pr ? '<span class="badge badge--plain">' + B.esc(pr) + '</span>' : '<span class="link small">Read the brief</span>') : best >= 0 ? '<span class="small"><b>Best ' + best + '%</b>' + (n ? ', ' + B.plural(n, 'attempt') : '') + '</span>' : '<span class="link small">Start</span>') + '</a>';
    }).join('') : '<div class="empty"><h3>No assessments match</h3><p>Try another role or type.</p></div>';
    const at = B.get('attempts', {});
    const rows = Object.entries(at).flatMap(([id, l]) => l.map(x => Object.assign({ id }, x))).sort((a, b) => b.ts - a.ts);
    const name = id => (D.assessments.find(a => a.id === id) || {}).title || id;
    B.$('#hist').innerHTML = !B.user() ? '<p class="small muted"><a class="link" href="/join">Join</a> to keep a history of your attempts.</p>' : rows.length ?
      '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Assessment</th><th scope="col">Result</th><th scope="col">Time taken</th><th scope="col">When</th></tr></thead><tbody>' + rows.map(r => '<tr><td><a class="link" href="/bim-assessments/' + r.id + '">' + B.esc(name(r.id)) + '</a></td><td class="num">' + (r.pct != null ? r.pct + '%' + (r.pct >= 70 ? ' (pass)' : '') : B.esc(r.status || '')) + '</td><td class="num">' + (r.secs ? Math.max(1, Math.round(r.secs / 60)) + ' min' : '') + '</td><td class="small muted">' + B.timeAgo(r.ts) + '</td></tr>').join('') + '</tbody></table></div>' :
      '<p class="small muted">No attempts yet.</p>';
  }
  B.$('.aside').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('role' in b.dataset) role = b.dataset.role; if ('type' in b.dataset) type = b.dataset.type; render(); });
  render(); B.on(k => { if (/attempts|assess|practical|examples|user/.test(k)) render(); });
})();
}
