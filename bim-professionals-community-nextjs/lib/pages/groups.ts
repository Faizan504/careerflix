// @ts-nocheck
/* Behaviour of the /bim-community-groups page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D;
  let kind = 'All', q = '';
  const KINDS = ['All', 'Discipline', 'Region', 'Software', 'Project collaboration', 'Topic', 'Career stage'];
  const members = g => Array.from(new Set((B.examples() ? g.members || [] : []).concat(B.whoHas('groups', g.id), B.get('groups', []).includes(g.id) ? ['me'] : []))).filter(x => x !== 'me' || B.get('groups', []).includes(g.id));
  function render() {
    B.$('#g-kinds').innerHTML = KINDS.map(k => '<button class="chip" type="button" data-k="' + k + '" aria-pressed="' + (k === kind) + '">' + k + '</button>').join('');
    const joined = B.get('groups', []);
    B.$('#g-mine').textContent = joined.length ? 'You are in ' + B.plural(joined.length, 'group') + '.' : 'You have not joined a group yet.';
    const list = B.allGroups().filter(g => (kind === 'All' || g.kind === kind) && (g.name + ' ' + g.desc).toLowerCase().includes(q.toLowerCase()));
    B.$('#g-list').innerHTML = list.length ? list.map(g => {
      const m = members(g), j = joined.includes(g.id);
      if (g.status && g.status !== 'Approved') return '<article class="card card--tint"><div class="row"><span class="tag">' + B.esc(g.kind) + '</span><span class="badge badge--plain">' + B.esc(g.status) + '</span></div><h2 class="card__title">' + B.esc(g.name) + '</h2><p class="muted small">' + B.esc(g.desc) + '</p><p class="small">Only you can see this until a moderator approves it.</p></article>';
      return '<article class="card"><span class="tag" style="justify-self:start">' + B.esc(g.kind) + '</span><h2 class="card__title"><a href="/bim-community-groups/' + g.id + '">' + B.esc(g.name) + '</a></h2><p class="muted small">' + B.esc(g.desc) + '</p>' +
        '<div class="card__foot"><span class="row" style="gap:var(--space-xs)"><span class="stack">' + m.slice(0, 4).map(id => B.av(B.person(id), 'sm')).join('') + '</span><span class="small muted">' + (m.length ? B.plural(m.length, 'member') : 'No members yet') + '</span></span>' +
        '<button class="btn btn--sm ' + (j ? 'btn--quiet' : '') + '" type="button" data-join="' + g.id + '" aria-pressed="' + j + '">' + (j ? 'Joined' : 'Join') + '</button></div></article>';
    }).join('') : '<div class="empty"><h3>No groups match</h3><p>Try another type or search term.</p></div>';
  }
  B.$('#g-kinds').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; render(); } });
  B.$('#g-search').addEventListener('input', e => { q = e.target.value; render(); });
  B.$('#g-list').addEventListener('click', e => {
    const b = e.target.closest('[data-join]'); if (!b) return; const id = b.dataset.join;
    if (!B.requireUser('Join the community to join groups.', () => b.click())) return;
    const was = B.get('groups', []).includes(id);
    B.upd('groups', [], l => was ? l.filter(x => x !== id) : l.concat(id));
    B.toast(was ? 'You left the group.' : 'Joined. Its posts now show in your feed filter.');
  });
  const nd = B.$('#new-dialog'), nf = B.$('#new-form');
  B.$('#g-new').addEventListener('click', () => { if (!B.requireUser('Join to propose a group.', () => B.$('#g-new').click())) return; nd.showModal(); });
  nf.addEventListener('submit', e => {
    e.preventDefault(); const st = B.$('.status', nf);
    if (!B.validate(nf)) { st.textContent = 'Add a name and at least 30 characters about what the group is for.'; st.className = 'status is-error'; return; }
    const g = { id: 'mg-' + B.slug(nf.name.value) + '-' + Date.now().toString(36).slice(-4), name: nf.name.value.trim(), kind: nf.kind.value, desc: nf.desc.value.trim(), rules: nf.rules.value.trim() || 'Follow the community guidelines.', members: [], by: 'me', ts: B.now(), status: 'Pending review' };
    B.upd('my:groups', [], l => l.concat(g)); B.upd('groups', [], l => l.concat(g.id));
    nf.reset(); nd.close(); B.toast('Sent for approval. You can see it in the list; others will once a moderator approves it.');
  });
  render();
  B.on(k => { if (/groups|examples|user/.test(k)) render(); });
})();
}
