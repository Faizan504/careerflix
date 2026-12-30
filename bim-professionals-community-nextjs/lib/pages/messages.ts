// @ts-nocheck
/* Behaviour of the /messages page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC;
  if (!B.user()) { B.$('#mv').innerHTML = '<div class="empty"><h2 class="h-sm">Join to message members</h2><p>Messages stay between you and the other member. Contact details are never shown.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; B.$('#who').disabled = true; B.on(k => { if (k === 'user') location.reload(); }); return; }
  let cur = B.qs('to') ? 'with:' + B.qs('to') : null;
  let folder = 'inbox';
  B.$('#who').value = B.get('msgPrivacy', 'all');
  B.$('#who').addEventListener('change', e => { B.set('msgPrivacy', e.target.value); B.toast('Saved. New requests follow this rule.'); });
  function threads() {
    const mine = B.get('my:threads', {});
    const ex = B.examples() ? B.D.threads : [];
    const map = {};
    ex.forEach(t => map['with:' + t.with] = { with: t.with, msgs: t.msgs.map(m => Object.assign({ ts: B.now() - m.ago * B.MIN }, m)), ex: true, accepted: !!t.accepted });
    Object.entries(mine).forEach(([k, t]) => { map[k] = map[k] || { with: t.with, msgs: [] }; map[k].msgs = map[k].msgs.concat(t.msgs); });
    if (cur && !map[cur]) map[cur] = { with: cur.slice(5), msgs: [] };
    const acc = B.get('msgAccepted', []), fol = B.follows(), bl = B.blocked(), del = B.get('msgDeleted', []);
    const priv = B.get('msgPrivacy', 'all'), joined = B.get('groups', []);
    const shares = id => B.D.groups.some(g => joined.includes(g.id) && (g.members || []).includes(id));
    Object.entries(map).forEach(([k, t]) => {
      t.blocked = bl.includes(t.with);
      const started = t.msgs.length && t.msgs[0].me;
      t.request = t.msgs.length > 0 && !started && !t.accepted && !acc.includes(t.with) && !fol.includes(t.with) && !t.msgs.some(m => m.me);
      t.filtered = t.request && (priv === 'none' || (priv === 'groups' && !shares(t.with)));
      if (del.includes(k)) delete map[k];
    });
    return Object.entries(map).sort((a, b) => (b[1].msgs.slice(-1)[0] || { ts: B.now() }).ts - (a[1].msgs.slice(-1)[0] || { ts: B.now() }).ts);
  }
  const inFolder = t => folder === 'blocked' ? t.blocked : !t.blocked && (folder === 'requests' ? t.request : !t.request);
  function render() {
    const all = threads();
    const n = f => all.filter(([, t]) => (f === 'blocked' ? t.blocked : !t.blocked && (f === 'requests' ? t.request : !t.request))).length;
    B.$('#folders').innerHTML = [['inbox', 'Inbox'], ['requests', 'Requests'], ['blocked', 'Blocked']].map(([k, l]) => '<button class="tab" role="tab" type="button" data-f="' + k + '" aria-selected="' + (k === folder) + '">' + l + ' <span class="count">' + n(k) + '</span></button>').join('');
    const ts = all.filter(([, t]) => inFolder(t));
    if (!ts.some(x => x[0] === cur)) { const c = all.find(x => x[0] === cur); if (c && !inFolder(c[1])) folder = c[1].blocked ? 'blocked' : c[1].request ? 'requests' : 'inbox'; }
    const shown = all.filter(([, t]) => inFolder(t));
    if (!shown.some(x => x[0] === cur)) cur = shown.length ? shown[0][0] : null;
    B.$$('#folders [data-f]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.f === folder)));
    B.$('#threads').innerHTML = shown.length ? shown.map(([k, t]) => { const p = B.person(t.with), last = t.msgs.slice(-1)[0]; return '<button type="button" data-t="' + k + '" aria-current="' + (k === cur) + '">' + B.av(p) + '<span><b>' + B.esc(B.label(p)) + '</b><small>' + (t.filtered ? 'Hidden by your message setting' : last ? (last.me ? 'You: ' : '') + B.esc(last.body) : 'New conversation') + '</small></span></button>'; }).join('') :
      '<p class="small muted" style="padding:var(--space-lg)">' + ({ inbox: 'No conversations yet.', requests: 'No message requests.', blocked: 'You have not blocked anyone.' })[folder] + '</p>';
    const t = all.find(x => x[0] === cur);
    if (!t) { B.$('#chat').innerHTML = '<div class="empty" style="margin:var(--space-lg)"><h2 class="h-sm">' + (folder === 'inbox' ? 'Start a conversation' : 'Nothing selected') + '</h2><p>Find someone in the <a class="link" href="/bim-professionals">professionals directory</a> and use Message on their profile.</p></div>'; return; }
    const th = t[1], p = B.person(th.with);
    const head = '<div class="chat__head row row--between"><a class="row" style="text-decoration:none" href="/bim-professionals/' + p.id + '">' + B.av(p, 'sm') + '<b>' + B.esc(B.label(p)) + '</b></a><div class="row">' + (th.ex ? '<span class="badge badge--plain">Example conversation</span>' : '') +
      (th.blocked ? '<button class="btn btn--quiet btn--xs" type="button" data-do="unblock">Unblock</button>' : '<button class="btn btn--ghost btn--xs" type="button" data-do="block">Block</button>') +
      (th.msgs.some(m => !m.me) ? '<button class="btn btn--ghost btn--xs" type="button" data-do="report">' + B.icon('flag') + 'Report</button>' : '') +
      '<button class="btn btn--ghost btn--xs" type="button" data-do="delete">Delete</button></div></div>';
    let body;
    if (th.blocked) body = '<div class="chat__log"><p class="small muted">You blocked this member. They cannot message you, see that you blocked them, or find your posts in their feed. Unblock to read the conversation again.</p></div><div></div>';
    else {
      body = '<div class="chat__log" id="log">' + (th.msgs.length ? th.msgs.map(m => '<div class="bubble' + (m.me ? ' me' : '') + '">' + B.esc(m.body) + '<small>' + B.timeAgo(m.ts) + (m.me && !B.live() ? ', kept in this preview' : '') + '</small></div>').join('') : '<p class="small muted">Say hello. Introduce yourself and why you are getting in touch.</p>') +
        (th.msgs.some(m => m.me) && (!B.live() || th.ex || p.ex) ? '<p class="small muted" style="align-self:center;text-align:center">' + (B.live() ? 'This is an example member, so nobody will reply.' : 'Replies arrive once messaging is connected to the live platform. Nothing was sent.') + '</p>' : '') + '</div>';
      body += th.request ? '<div class="chat__send" style="grid-template-columns:minmax(0,1fr) auto auto"><p class="small">' + B.esc(B.label(p)) + ' wants to message you. Accept to reply; decline to remove the request.</p><button class="btn btn--sm" type="button" data-do="accept">Accept</button><button class="btn btn--quiet btn--sm" type="button" data-do="delete">Decline</button></div>' :
        '<form class="chat__send" id="send" novalidate><label class="visually-hidden" for="msg">Message</label><input class="input" id="msg" name="body" placeholder="Write a message" maxlength="1000" autocomplete="off"><button class="btn" type="submit">' + B.icon('send') + 'Send</button></form>';
    }
    B.$('#chat').innerHTML = head + body;
    const log = B.$('#log'); if (log) log.scrollTop = log.scrollHeight;
  }
  B.$('#folders').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { folder = b.dataset.f; cur = null; render(); } });
  B.$('#threads').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { cur = b.dataset.t; history.replaceState(null, '', '/messages?to=' + encodeURIComponent(cur.slice(5))); render(); const m = B.$('#msg'); if (m) m.focus(); } });
  B.$('#chat').addEventListener('click', e => {
    const b = e.target.closest('[data-do]'); if (!b || !cur) return;
    const w = cur.slice(5), name = B.label(B.person(w));
    if (b.dataset.do === 'accept') { B.upd('msgAccepted', [], l => l.concat(w)); folder = 'inbox'; B.toast('Accepted. You can reply now.'); }
    if (b.dataset.do === 'block') { if (!confirm('Block ' + name + '? They will not be told.')) return; B.block(w, true); folder = 'blocked'; B.toast('Blocked.'); }
    if (b.dataset.do === 'unblock') { B.block(w, false); folder = 'inbox'; B.toast('Unblocked.'); }
    if (b.dataset.do === 'delete') { if (!confirm('Remove this conversation from your inbox?')) return; B.upd('msgDeleted', [], l => l.concat(cur)); B.upd('my:threads', {}, m => { delete m[cur]; return m; }); cur = null; }
    if (b.dataset.do === 'report') B.report({ id: 'dm-' + w, kind: 'Message', title: 'Conversation with ' + name, href: '', by: w });
    render();
  });
  document.addEventListener('submit', e => {
    if (e.target.id !== 'send') return; e.preventDefault(); const v = B.$('#msg').value.trim(); if (!v) return;
    const w = cur.slice(5);
    B.upd('my:threads', {}, m => { m[cur] = m[cur] || { with: w, msgs: [] }; m[cur].msgs.push({ me: true, body: v, ts: B.now() }); return m; });
    setTimeout(() => B.$('#msg') && B.$('#msg').focus(), 0);
  });
  render(); B.on(k => { if (/threads|examples|blocked|msgAccepted|msgDeleted|msgPrivacy|followPeople/.test(k)) render(); });
})();
}
