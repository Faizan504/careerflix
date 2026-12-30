// @ts-nocheck
/* Behaviour of the /feed page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, S = B.social;
  let kind = 'All', group = '', scope = 'all';
  let topic = B.qs('topic') || '';
  const tsel = B.$('#f-topic');
  tsel.innerHTML = '<option value="">All topics</option>' + D.topics.map(t => '<option' + (t === topic ? ' selected' : '') + '>' + B.esc(t) + '</option>').join('');
  tsel.addEventListener('change', () => { topic = tsel.value; history.replaceState(null, '', topic ? '?topic=' + encodeURIComponent(topic) : location.pathname); render(); });
  S.composer(B.$('#composer'), { topic });
  S.bind(B.$('#feed'));
  function contributors() {
    const score = {};
    const add = (id, n) => { if (id) score[id] = (score[id] || 0) + n; };
    B.list('posts').forEach(p => add(p.by, 1));
    B.list('answers').forEach(a => add(a.by, a.accepted ? 3 : 2));
    return Object.entries(score).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }
  function render() {
    const posts = B.list('posts');
    const fol = B.follows(), joined = B.get('groups', []);
    B.$('#scope').innerHTML = [['all', 'Everyone'], ['following', 'People I follow'], ['groups', 'My groups'], ['mine', 'My posts']].map(([k, l]) => '<button type="button" data-s="' + k + '" aria-pressed="' + (k === scope) + '">' + l + '</button>').join('');
    const inScope = p => scope === 'all' || (scope === 'following' && fol.includes(p.by)) || (scope === 'groups' && joined.includes(p.group)) || (scope === 'mine' && p.by === 'me');
    const base = posts.filter(p => inScope(p) && (!topic || p.topic === topic) && (!group || p.group === group));
    B.$('#kinds').innerHTML = ['All'].concat(S.KINDS).map(k => {
      const n = k === 'All' ? base.length : base.filter(p => p.kind === k).length;
      return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === kind) + '"><span>' + k + '</span><span class="count">' + n + '</span></button>';
    }).join('');
    B.$('#mygroups').innerHTML = (joined.length ? '<button type="button" data-g="" aria-pressed="' + (group === '') + '">All groups</button>' + joined.map(id => '<button type="button" data-g="' + id + '" aria-pressed="' + (group === id) + '">' + B.esc(S.groupName(id)) + '</button>').join('') : '<p class="small muted">You have not joined a group yet. <a class="link" href="/bim-community-groups">Browse groups</a></p>');
    B.$('#top').innerHTML = contributors().map(([id, n]) => { const p = B.person(id); return '<li class="row row--between"><a class="row" href="/bim-professionals/' + id + '">' + B.av(p, 'sm') + '<span class="small">' + B.esc(B.label(p)) + '</span></a><span class="small muted">' + n + ' pts</span></li>'; }).join('') || '<li class="small muted">No contributions yet.</li>';
    const list = base.filter(p => kind === 'All' || p.kind === kind).sort((a, b) => B.tsOf(b) - B.tsOf(a));
    B.$('#feed-meta').textContent = B.plural(list.length, 'post') + (kind !== 'All' ? ' of type ' + kind : '') + (topic ? ' in ' + topic : '') + (group ? ' in ' + S.groupName(group) : '');
    const why = scope === 'following' && !fol.length ? 'You are not following anyone yet. Use Follow on a post or a profile.' : scope === 'mine' ? 'You have not posted yet. Use the box above.' : B.examples() ? 'No posts match these filters.' : 'Examples are hidden and nobody has posted here yet. Write the first post above.';
    B.$('#feed').innerHTML = list.length ? list.map(S.postHTML).join('') : '<div class="empty"><h3>Nothing here yet</h3><p>' + why + '</p></div>';
    if (location.hash && !render.jumped) { const t = B.$(location.hash); if (t) { render.jumped = true; t.scrollIntoView(); t.classList.add('post--lift'); } }
  }
  B.$('#scope').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { scope = b.dataset.s; render(); } });
  B.$('#kinds').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; render(); } });
  B.$('#mygroups').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { group = b.dataset.g; render(); } });
  render();
  B.on(k => { if (/posts|comments|reacts|pollVotes|bookmarks|followPeople|reports|ui:open|examples|groups|user|profile|blocked|admin:removed/.test(k)) render(); });
  B.on(k => { if (k === 'user') S.composer(B.$('#composer'), { topic }); });
})();
}
