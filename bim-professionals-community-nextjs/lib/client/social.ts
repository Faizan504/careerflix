// @ts-nocheck
/* Ported from the static site's social.js; installed on window.BPC by lib/client/boot.ts */
export function install() {
/* Posts, polls, reactions and comments: used by the feed, group pages and member pages */
(function () {
  const B = BPC, D = B.D;
  const KINDS = ['Insight', 'Question', 'Project', 'Tutorial', 'Career', 'Poll', 'Win', 'Hiring', 'Referral', 'Resource'];
  const KIND_HINT = {
    Insight: 'Share something you learned on a project',
    Question: 'Ask a quick question (detailed technical questions work better in Q&A)',
    Project: 'Describe a project you worked on: scope, your role, what went well',
    Tutorial: 'Explain how to do something step by step. Tutorials are reviewed before they get the approved badge',
    Career: 'Share a career experience: a move, an interview, a lesson',
    Poll: 'Ask the community to vote',
    Win: 'Share a win: a certification, a promotion, a handover',
    Hiring: 'Share an opening. Full listings go on the job board',
    Referral: 'Ask for or offer a referral',
    Resource: 'Share a template, guide or file'
  };
  const REACTS = [['like', 'Like', 'heart'], ['helpful', 'Helpful', 'check'], ['insightful', 'Insightful', 'star']];
  const groupName = id => (B.allGroups().find(g => g.id === id) || {}).name || '';
  const plain = s => String(s || '').replace(/\s+/g, ' ').slice(0, 80);
  function comments(postId) {
    return B.list('comments').filter(c => c.post === postId).sort((a, b) => B.tsOf(a) - B.tsOf(b));
  }
  function pollHTML(p) {
    const mine = B.get('pollVotes', {})[p.id];
    const counts = p.poll.map(([, n], i) => (Number(n) || 0) + B.aggCount('pollVotes', p.id, i) + (mine === i ? 1 : 0));
    const total = counts.reduce((a, b) => a + b, 0);
    const voted = mine != null;
    return '<div class="poll" role="group" aria-label="Poll options">' + p.poll.map(([label], i) => {
      const pct = total ? Math.round(counts[i] / total * 100) : 0;
      return '<button type="button" class="poll__opt' + (mine === i ? ' is-mine' : '') + '" data-act="vote" data-id="' + p.id + '" data-i="' + i + '" aria-pressed="' + (mine === i) + '">' +
        (voted ? '<span class="poll__bar" style="--w:' + pct + '%"></span>' : '') + '<span class="poll__l">' + B.esc(label) + '</span>' + (voted ? '<span class="poll__n">' + pct + '%</span>' : '') + '</button>';
    }).join('') + '<p class="small muted">' + B.plural(total, 'vote') + (voted ? '. Tap your choice again to take your vote back.' : '. Vote to see the results.') + '</p></div>';
  }
  const othersReact = (id, k) => Object.values(B.pub('reacts')).filter(m => m && m[id] === k).length;
  function postHTML(p) {
    const r = B.get('reacts', {})[p.id];
    const cs = comments(p.id);
    const open = B.get('ui:open-comments', {})[p.id];
    const where = [p.group ? 'in ' + groupName(p.group) : '', B.timeAgo(B.tsOf(p))].filter(Boolean).join(', ');
    const saved = B.isSaved(p.id);
    const reported = B.get('reports', {})[p.id];
    const following = B.follows().includes(p.by);
    const badge = p.kind === 'Tutorial' ? (p.approved ? '<span class="tag tag--ok">' + B.icon('check') + 'Approved tutorial</span>' : p.by === 'me' ? '<span class="tag">Pending review</span>' : '') : '';
    return '<article class="post" id="post-' + p.id + '">' +
      '<div class="row row--between">' + B.byline(p.by, where) +
        '<div class="row">' + (p.by === 'me' ? '<button class="btn btn--ghost btn--xs" data-act="delete" data-id="' + p.id + '">Delete</button>' : '<button class="btn btn--ghost btn--xs" data-act="follow" data-by="' + B.esc(p.by) + '" aria-pressed="' + following + '">' + (following ? 'Following' : 'Follow') + '</button>') + '</div></div>' +
      '<div class="row"><span class="tag tag--kind">' + B.esc(p.kind || 'Post') + '</span>' + (p.topic ? '<a class="tag" href="/feed?topic=' + encodeURIComponent(p.topic) + '">' + B.esc(p.topic) + '</a>' : '') + badge + B.exBadge(p) + '</div>' +
      '<p class="post__body">' + B.esc(p.body) + '</p>' +
      (p.poll ? pollHTML(p) : '') +
      (p.file ? '<span class="file">' + B.icon('download') + B.esc(p.file) + '</span>' : '') +
      (p.link && B.safeUrl(p.link) ? '<a class="link small" href="' + B.esc(B.safeUrl(p.link)) + '" rel="nofollow noopener">Open the listing</a>' : '') +
      '<div class="post__foot">' +
        REACTS.map(([k, l, ic]) => {
          const n = (Number(k === 'like' ? p.likes : p[k]) || 0) + othersReact(p.id, k) + (r === k ? 1 : 0);
          return '<button class="react" type="button" data-act="react" data-r="' + k + '" data-id="' + p.id + '" aria-pressed="' + (r === k) + '">' + B.icon(ic) + '<span>' + l + '</span>' + (n ? '<span class="react__n">' + n + '</span>' : '') + '</button>';
        }).join('') +
        '<button class="react" type="button" data-act="comments" data-id="' + p.id + '" aria-expanded="' + !!open + '">' + B.icon('comment') + '<span>' + cs.length + '</span><span class="visually-hidden"> comments</span></button>' +
        '<button class="react" type="button" data-act="save" data-id="' + p.id + '" aria-pressed="' + saved + '">' + B.icon('bookmark') + (saved ? 'Saved' : 'Save') + '</button>' +
        '<button class="react" type="button" data-act="share" data-id="' + p.id + '">' + B.icon('share') + 'Copy link</button>' +
        (p.by !== 'me' ? '<button class="react" type="button" data-act="report" data-id="' + p.id + '" data-by="' + B.esc(p.by) + '"' + (reported ? ' disabled' : '') + '>' + B.icon('flag') + (reported ? 'Reported' : 'Report') + '</button>' : '') +
      '</div>' +
      (open ? '<div class="comments">' + cs.map(c => '<div class="comment">' + B.av(B.person(c.by), 'sm') + '<div><b>' + B.esc(B.label(B.person(c.by))) + '</b> <span class="muted">' + B.timeAgo(B.tsOf(c)) + '</span><p>' + B.esc(c.body) + '</p></div></div>').join('') +
        '<form class="comment" data-act="comment" data-id="' + p.id + '">' + (B.me() ? B.av(B.me(), 'sm') : '<span class="av av--sm t-crd">YOU</span>') + '<div class="row"><label class="visually-hidden" for="c-' + p.id + '">Write a comment</label><input class="input input--sm grow" style="flex:1 1 200px" id="c-' + p.id + '" name="body" placeholder="Write a comment" maxlength="600" required><button class="btn btn--sm" type="submit">Comment</button></div></form></div>' : '') +
      '</article>';
  }
  const find = id => B.list('posts').find(p => p.id === id) || {};
  function bind(root) {
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'FORM') return;
      const id = b.dataset.id, act = b.dataset.act;
      if (act === 'react') {
        if (!B.requireUser('Join to react to posts.')) return;
        const k = b.dataset.r;
        B.upd('reacts', {}, m => { if (m[id] === k) delete m[id]; else m[id] = k; return m; });
      }
      if (act === 'vote') {
        if (!B.requireUser('Join to vote in polls.')) return;
        const i = Number(b.dataset.i);
        B.upd('pollVotes', {}, m => { if (m[id] === i) delete m[id]; else m[id] = i; return m; });
      }
      if (act === 'follow') {
        if (!B.requireUser('Join to follow members.')) return;
        const on = B.toggleFollow(b.dataset.by);
        B.toast(on ? 'Following. Their posts show under Following.' : 'Unfollowed.');
      }
      if (act === 'save') {
        if (!B.requireUser('Join to save posts.')) return;
        const p = find(id);
        const on = B.toggleSave({ id, kind: 'Post', title: plain(p.body), href: '/feed#post-' + id });
        B.toast(on ? 'Saved to your bookmarks.' : 'Removed from bookmarks.');
      }
      if (act === 'comments') B.upd('ui:open-comments', {}, m => { m[id] = !m[id]; return m; });
      if (act === 'share') { const u = location.origin + location.pathname.replace(/[^/]*$/, '') + '/feed#post-' + id; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => B.toast('Link copied.'), () => B.toast(u)); }
      if (act === 'report') { const p = find(id); B.report({ id, kind: 'Post', title: plain(p.body), href: '/feed#post-' + id, by: b.dataset.by }); }
      if (act === 'delete') { if (confirm('Delete this post?')) B.upd('my:posts', [], l => l.filter(p => p.id !== id)); }
    });
    root.addEventListener('submit', e => {
      const f = e.target.closest('form[data-act="comment"]'); if (!f) return;
      e.preventDefault();
      const body = f.body.value.trim(); if (!body) return;
      if (!B.requireUser('Join to comment.')) return;
      B.upd('my:comments', [], l => l.concat({ id: B.uid('c'), post: f.dataset.id, by: 'me', ts: B.now(), body }));
    });
  }
  function composer(el, opts) {
    opts = opts || {};
    const groups = B.allGroups().filter(g => B.get('groups', []).includes(g.id));
    el.innerHTML = '<form class="composer" novalidate><div class="composer__row">' + (B.me() ? B.av(B.me()) : '<span class="av t-crd">YOU</span>') +
      '<div class="field"><label class="visually-hidden" for="cp-body">Share with the community</label><textarea class="input" id="cp-body" name="body" maxlength="2000" placeholder="' + (opts.placeholder || KIND_HINT.Insight) + '" required></textarea></div></div>' +
      '<div class="poll-edit" hidden><p class="small muted">Poll options: two to four.</p>' + [1, 2, 3, 4].map(i => '<label class="visually-hidden" for="cp-o' + i + '">Option ' + i + '</label><input class="input input--sm" id="cp-o' + i + '" name="o' + i + '" maxlength="60" placeholder="Option ' + i + (i > 2 ? ' (optional)' : '') + '">').join('') + '</div>' +
      '<div class="row row--between"><div class="row">' +
        '<label class="visually-hidden" for="cp-kind">Post type</label><select class="input input--sm" id="cp-kind" name="kind" style="width:auto">' + KINDS.map(k => '<option>' + k + '</option>').join('') + '</select>' +
        '<label class="visually-hidden" for="cp-topic">Topic</label><select class="input input--sm" id="cp-topic" name="topic" style="width:auto"><option value="">Topic</option>' + D.topics.map(t => '<option' + (opts.topic === t ? ' selected' : '') + '>' + B.esc(t) + '</option>').join('') + '</select>' +
        (opts.group ? '<input type="hidden" name="group" value="' + opts.group + '">' : '<label class="visually-hidden" for="cp-group">Group</label><select class="input input--sm" id="cp-group" name="group" style="width:auto"><option value="">Everyone</option>' + groups.map(g => '<option value="' + g.id + '">' + B.esc(g.name) + '</option>').join('') + '</select>') +
        '<label class="visually-hidden" for="cp-file">Attachment name</label><input class="input input--sm" id="cp-file" name="file" placeholder="Attachment file name (optional)" style="width:auto;flex:1 1 160px">' +
      '</div><button class="btn btn--sm" type="submit">Post</button></div><p class="status" role="status"></p></form>';
    const f = B.$('form', el);
    const pe = B.$('.poll-edit', f);
    f.kind.addEventListener('change', () => { pe.hidden = f.kind.value !== 'Poll'; f.body.placeholder = KIND_HINT[f.kind.value]; });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const body = f.body.value.trim();
      const st = B.$('.status', f);
      const fail = (m, el2) => { if (el2) el2.setAttribute('aria-invalid', 'true'); st.textContent = m; st.className = 'status is-error'; };
      if (body.length < 3) return fail('Write a little more before posting.', f.body);
      if (!f.topic.value) return fail('Pick a topic so people who follow it can find your post.', f.topic);
      const opts2 = [1, 2, 3, 4].map(i => f['o' + i].value.trim()).filter(Boolean);
      if (f.kind.value === 'Poll' && opts2.length < 2) return fail('A poll needs at least two options.', f.o1);
      if (!B.requireUser('Join to post in the feed.', () => f.requestSubmit())) return;
      const post = { id: B.uid('p'), by: 'me', kind: f.kind.value, topic: f.topic.value, group: f.group.value, body, file: f.file.value.trim(), ts: B.now(), likes: 0 };
      if (post.kind === 'Poll') post.poll = opts2.map(o => [o, 0]);
      B.upd('my:posts', [], l => [post].concat(l));
      f.reset(); pe.hidden = true; B.$$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
      st.textContent = post.kind === 'Tutorial' ? 'Posted. Moderators review tutorials before they get the approved badge.' : B.live() ? 'Posted. Everyone sees it within a few seconds.' : 'Posted. Other tabs update straight away.'; st.className = 'status is-ok';
    });
  }
  B.social = { postHTML, bind, composer, groupName, KINDS };
})();

}
