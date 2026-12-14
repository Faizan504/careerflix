/* Posts and comments: used by the feed and by group pages */
(function () {
  const B = BPC, D = B.D;
  const groupName = id => (D.groups.find(g => g.id === id) || {}).name || '';
  function comments(postId) {
    return B.list('comments').filter(c => c.post === postId).sort((a, b) => B.tsOf(a) - B.tsOf(b));
  }
  function postHTML(p) {
    const liked = !!B.get('likes', {})[p.id];
    const likes = (p.likes || 0) + (liked ? 1 : 0);
    const cs = comments(p.id);
    const open = B.get('ui:open-comments', {})[p.id];
    const where = [p.kind || 'Post', p.group ? 'in ' + groupName(p.group) : '', B.timeAgo(B.tsOf(p))].filter(Boolean).join(', ');
    return '<article class="post" id="post-' + p.id + '">' +
      '<div class="row row--between">' + B.byline(p.by, where) + (p.by === 'me' ? '<button class="btn btn--ghost btn--xs" data-act="delete" data-id="' + p.id + '">Delete</button>' : '') + '</div>' +
      '<p class="post__body">' + B.esc(p.body) + '</p>' +
      (p.file ? '<span class="file">' + B.icon('download') + B.esc(p.file) + '</span>' : '') +
      (p.link ? '<a class="link small" href="' + B.esc(p.link) + '">Open the listing</a>' : '') +
      '<div class="post__foot">' +
        '<button class="react" type="button" data-act="like" data-id="' + p.id + '" aria-pressed="' + liked + '">' + B.icon('heart') + '<span>' + likes + '</span><span class="visually-hidden"> likes</span></button>' +
        '<button class="react" type="button" data-act="comments" data-id="' + p.id + '" aria-expanded="' + !!open + '">' + B.icon('comment') + '<span>' + cs.length + '</span><span class="visually-hidden"> comments</span></button>' +
        '<button class="react" type="button" data-act="share" data-id="' + p.id + '">' + B.icon('share') + 'Copy link</button>' +
        (p.by !== 'me' ? '<button class="react" type="button" data-act="report" data-id="' + p.id + '">' + B.icon('flag') + (B.get('reports', {})[p.id] ? 'Reported' : 'Report') + '</button>' : '') +
      '</div>' +
      (open ? '<div class="comments">' + cs.map(c => '<div class="comment">' + B.av(B.person(c.by), 'sm') + '<div><b>' + B.esc(B.label(B.person(c.by))) + '</b> <span class="muted">' + B.timeAgo(B.tsOf(c)) + '</span><p>' + B.esc(c.body) + '</p></div></div>').join('') +
        '<form class="comment" data-act="comment" data-id="' + p.id + '">' + (B.me() ? B.av(B.me(), 'sm') : '<span class="av av--sm t-crd">YOU</span>') + '<div class="row"><label class="visually-hidden" for="c-' + p.id + '">Write a comment</label><input class="input input--sm grow" style="flex:1 1 200px" id="c-' + p.id + '" name="body" placeholder="Write a comment" maxlength="600" required><button class="btn btn--sm" type="submit">Comment</button></div></form></div>' : '') +
      '</article>';
  }
  function bind(root) {
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'FORM') return;
      const id = b.dataset.id, act = b.dataset.act;
      if (act === 'like') { if (!B.requireUser('Join to like posts and follow the conversation.')) return; B.upd('likes', {}, m => { m[id] = !m[id]; return m; }); }
      if (act === 'comments') B.upd('ui:open-comments', {}, m => { m[id] = !m[id]; return m; });
      if (act === 'share') { const u = location.origin + location.pathname.replace(/[^/]*$/, '') + 'feed.html#post-' + id; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => B.toast('Link copied.'), () => B.toast(u)); }
      if (act === 'report') { if (!B.requireUser('Join to report posts to the moderators.')) return; B.upd('reports', {}, m => { m[id] = true; return m; }); B.toast('Reported. In the live platform this goes to the moderators.'); }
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
    const kinds = ['Insight', 'Ask', 'Win', 'Resource', 'Hiring', 'Referral'];
    el.innerHTML = '<form class="composer" novalidate><div class="composer__row">' + (B.me() ? B.av(B.me()) : '<span class="av t-crd">YOU</span>') +
      '<div class="field"><label class="visually-hidden" for="cp-body">Share with the community</label><textarea class="input" id="cp-body" name="body" maxlength="1500" placeholder="' + (opts.placeholder || 'Share an insight, a win, a question or a file with the community') + '" required></textarea></div></div>' +
      '<div class="row row--between"><div class="row"><label class="visually-hidden" for="cp-kind">Post type</label><select class="input input--sm" id="cp-kind" name="kind" style="width:auto">' + kinds.map(k => '<option>' + k + '</option>').join('') + '</select>' +
      (opts.group ? '<input type="hidden" name="group" value="' + opts.group + '">' : '<label class="visually-hidden" for="cp-group">Group</label><select class="input input--sm" id="cp-group" name="group" style="width:auto"><option value="">No group</option>' + D.groups.map(g => '<option value="' + g.id + '">' + B.esc(g.name) + '</option>').join('') + '</select>') +
      '<label class="visually-hidden" for="cp-file">Attachment name</label><input class="input input--sm" id="cp-file" name="file" placeholder="Attachment file name (optional)" style="width:auto;flex:1 1 180px"></div>' +
      '<button class="btn btn--sm" type="submit">Post</button></div><p class="status" role="status"></p></form>';
    const f = B.$('form', el);
    f.addEventListener('submit', e => {
      e.preventDefault();
      const body = f.body.value.trim();
      const st = B.$('.status', f);
      if (body.length < 3) { f.body.setAttribute('aria-invalid', 'true'); st.textContent = 'Write a little more before posting.'; st.className = 'status is-error'; return; }
      if (!B.requireUser('Join to post in the feed.', () => f.requestSubmit())) return;
      B.upd('my:posts', [], l => [{ id: B.uid('p'), by: 'me', kind: f.kind.value, group: f.group.value, body, file: f.file.value.trim(), ts: B.now(), likes: 0 }].concat(l));
      f.reset(); st.textContent = 'Posted. Other tabs update straight away.'; st.className = 'status is-ok';
    });
  }
  B.social = { postHTML, bind, composer, groupName };
})();
