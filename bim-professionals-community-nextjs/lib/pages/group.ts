// @ts-nocheck
/* Behaviour of the /bim-community-groups page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, S = B.social, id = B.qs('id') || 'revit';
  const g = B.allGroups().find(x => x.id === id) || D.groups[0];
  let tab = 'posts';
  document.title = g.name + ' | Groups | BIM Professionals Community';
  B.$('#g-kind').textContent = g.kind; B.$('#g-name').textContent = g.name; B.$('#g-desc').textContent = g.desc;
  B.$('#g-mono').textContent = g.name.split(/\s+/).filter(w => /^[A-Z0-9]/.test(w)).map(w => w[0]).join('').slice(0, 3) || g.name.slice(0, 2).toUpperCase();
  const members = () => Array.from(new Set((B.examples() ? g.members || [] : []).concat(B.whoHas('groups', g.id), B.get('groups', []).includes(g.id) ? ['me'] : []))).filter(x => x !== 'me' || B.get('groups', []).includes(g.id));
  function render() {
    const j = B.get('groups', []).includes(g.id);
    const b = B.$('#g-join'); b.textContent = j ? 'Leave group' : 'Join group'; b.className = 'btn' + (j ? ' btn--quiet' : '');
    const m = members(), posts = B.list('posts').filter(p => p.group === g.id).sort((a, b) => B.tsOf(b) - B.tsOf(a));
    const evs = B.list('events').filter(e => e.group === g.id && B.eventStart(e) > B.now());
    B.$('#g-side').innerHTML = '<h2 class="card__title">At a glance</h2><dl class="kv"><dt>Type</dt><dd>' + g.kind + '</dd><dt>Members</dt><dd>' + m.length + '</dd><dt>Posts</dt><dd>' + posts.length + '</dd><dt>Upcoming</dt><dd>' + B.plural(evs.length, 'event') + '</dd></dl><p class="small muted">' + B.esc(g.rules) + '</p>';
    const P = B.$('#g-panel');
    if (tab === 'posts') {
      P.innerHTML = '<div class="stack-lg">' + (j ? '<div id="g-composer"></div>' : '<div class="note note--plain">Join the group to post here. Anyone can read.</div>') + '<div class="stack-md" id="g-posts">' + (posts.length ? posts.map(S.postHTML).join('') : '<div class="empty"><h3>No posts yet</h3><p>Start the conversation in ' + B.esc(g.name) + '.</p></div>') + '</div></div>';
      if (j) S.composer(B.$('#g-composer'), { group: g.id, placeholder: 'Post to ' + g.name });
    } else if (tab === 'events') {
      P.innerHTML = evs.length ? '<ul class="stack-md">' + evs.map(e => '<li class="card"><h3 class="card__title"><a href="/events#' + e.id + '">' + B.esc(e.title) + '</a></h3><p class="card__meta"><span>' + e.kind + '</span><span>' + B.fmtDay(B.eventStart(e)) + ', ' + B.fmtTime(B.eventStart(e)) + ' your time</span><span>' + B.esc(e.where) + '</span></p></li>').join('') + '</ul>' : '<div class="empty"><h3>No upcoming events</h3><p>Group hosts publish sessions on the events page.</p><a class="btn btn--sm btn--quiet" href="/events">See all events</a></div>';
    } else if (tab === 'members') {
      P.innerHTML = m.length ? '<ul class="grid grid-2">' + m.map(pid => { const p = B.person(pid); return '<li class="card"><div class="post__by">' + B.av(p) + '<div><a href="/bim-professionals/' + p.id + '"><b>' + B.esc(B.label(p)) + '</b></a><span class="post__where">' + B.esc((B.DISC[p.disc] || {}).name || '') + (p.exp ? ', ' + B.plural(p.exp, 'year') : '') + '</span></div></div></li>'; }).join('') + '</ul>' : '<div class="empty"><h3>No members yet</h3><p>Be the first to join.</p></div>';
    } else {
      P.innerHTML = '<div class="prose"><h2 style="margin-top:0">About</h2><p>' + B.esc(g.desc) + '</p><h2>Rules</h2><p>' + B.esc(g.rules) + '</p><p>The <a class="link" href="/trust#guidelines">community guidelines</a> apply in every group. Moderators remove spam, paid visa offers and posts that share client data.</p></div>';
    }
    B.$$('.tab').forEach(t => t.setAttribute('aria-selected', String(t.dataset.tab === tab)));
  }
  S.bind(B.$('#g-panel'));
  B.$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; render(); } });
  B.$('#g-join').addEventListener('click', () => {
    if (!B.requireUser('Join the community to join groups.', () => B.$('#g-join').click())) return;
    const was = B.get('groups', []).includes(g.id);
    B.upd('groups', [], l => was ? l.filter(x => x !== g.id) : l.concat(g.id));
  });
  render();
  B.on(k => { if (/groups|posts|comments|likes|reports|ui:open|examples|user|events/.test(k) && !(document.activeElement && document.activeElement.closest('#g-composer'))) render(); });
})();
}
