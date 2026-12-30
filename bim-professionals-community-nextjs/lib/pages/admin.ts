// @ts-nocheck
/* Behaviour of the /admin page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, C = B.careers, Lr = B.learn, esc = B.esc;
  if (B.live() && !B.isAdmin()) { B.$('#adm-note').textContent = 'Only administrators and moderators can use this page.'; B.$('#adm-body').innerHTML = '<div class="empty" style="grid-column:1/-1"><h2 class="h-sm">Administrators only</h2><p>' + (B.user() ? 'Your account does not have administrator access.' : 'Sign in with an administrator account.') + '</p><a class="btn btn--sm" href="' + (B.user() ? '/dashboard' : '/join?next=/admin#signin') + '">' + (B.user() ? 'Back to your dashboard' : 'Sign in') + '</a></div>'; return; }
  if (B.live()) B.$('#adm-note').textContent = 'Signed in as ' + B.user().name + ' (' + B.user().role + '). Every action here changes the live site and is written to the audit log.';
  /* in live mode the server notifies the member concerned; the preview notifies you, since you play both sides */
  const tell = (...a) => { if (!B.live()) B.notify(...a); };
  const ADM = () => (B.serverState() || {}).adm || { users: [], kv: {} };
  const AK = k => (ADM().kv || {})[k] || {};
  const sumAll = (k, f) => B.live() ? Object.values(AK(k)).reduce((s, v) => s + f(v || {}), 0) : f(B.get(k, {}) || {});
  const realOnly = l => l.filter(x => !x.ex);
  const SECTIONS = [['overview', 'Analytics'], ['members', 'Members'], ['moderation', 'Moderation queue'], ['qa', 'Q&A'], ['groups', 'Groups'], ['quotes', 'Quote requests'], ['partners', 'Delivery network'], ['cases', 'Projects'], ['jobs', 'Jobs and employers'], ['learning', 'Learning'], ['assessments', 'Assessments'], ['tools', 'Tools'], ['notify', 'Announcements'], ['audit', 'Audit log'], ['privacy', 'Privacy requests'], ['inbox', 'Contact messages']];
  let sec = (location.hash || '#overview').slice(1);
  if (!SECTIONS.some(s => s[0] === sec)) sec = 'overview';
  const audit = (action, target) => B.upd('admin:audit', [], l => [{ ts: B.now(), action, target, by: B.user() ? B.user().name : 'Admin' }].concat(l).slice(0, 300));
  const table = (head, rows) => rows.length ? '<div class="table-wrap"><table class="table"><thead><tr>' + head.map(h => '<th scope="col">' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div>' : '<p class="small muted">Nothing here.</p>';
  const btn = (act, id, label, q) => '<button class="btn ' + (q ? 'btn--quiet' : 'btn--ghost') + ' btn--xs" type="button" data-act="' + act + '" data-id="' + esc(id) + '">' + label + '</button>';
  const reports = () => Object.values(B.get('reports', {})).filter(r => r && typeof r === 'object');
  const counts = () => ({
    reports: reports().filter(r => r.status === 'Open').length,
    groups: B.get('my:groups', []).filter(g => g.status === 'Pending review').length,
    jobs: B.get('my:jobs', []).filter(j => j.status === 'Pending review').length + B.get('my:companies', []).filter(c => !c.verified).length,
    learning: B.get('my:resources', []).filter(r => r.status === 'Pending review').length + B.get('my:proposals', []).filter(p => p.status === 'Pending review').length + B.list('posts').filter(p => p.kind === 'Tutorial' && !p.approved && !p.rejected).length,
    assessments: Object.values(B.get('practical', {})).filter(p => p.status === 'Pending review').length,
    privacy: B.get('privacyRequests', []).filter(r => r.status === 'Open').length,
    inbox: B.get('contacts', []).filter(r => r.status === 'Open').length,
    quotes: B.get('my:quotes', []).filter(q => q.status === 'New').length,
    partners: B.get('my:partners', []).filter(a => a.status === 'Pending review').length
  });
  const nav = () => { const c = counts(), map = { moderation: c.reports, groups: c.groups, jobs: c.jobs, learning: c.learning, assessments: c.assessments, privacy: c.privacy, inbox: c.inbox, quotes: c.quotes, partners: c.partners }; B.$('#anav').innerHTML = SECTIONS.map(([k, l]) => '<button type="button" data-s="' + k + '" aria-pressed="' + (k === sec) + '"><span>' + l + '</span><span class="count">' + (map[k] ? map[k] : '') + '</span></button>').join(''); };

  function liveOverview(x) {
    const users = ADM().users || [], now = B.now(), act = AK('activeDays');
    const activeIn = (u, days) => (act[u.id] || []).some(d => now - new Date(d).getTime() < days * B.DAY) || (u.last && now - u.last < days * B.DAY);
    const m30 = users.filter(u => activeIn(u, 30)), m7 = users.filter(u => activeIn(u, 7));
    const profs = AK('profile'), comp = users.map(u => B.completeness(profs[u.id] || {}).pct), good = comp.filter(c => c >= 80).length;
    const posts = realOnly(B.list('posts')), ans = realOnly(B.list('answers')), com = realOnly(B.list('comments'));
    const doer = new Set(); posts.concat(ans, com).forEach(o => doer.add(B.realId(o.by)));
    B.get('applications', []).concat(B.get('ws:apps', [])).forEach(a => doer.add(B.realId(a.by)));
    ['attempts', 'progress'].forEach(k => Object.entries(AK(k)).forEach(([u, m]) => { if (m && Object.keys(m).length) doer.add(u); }));
    const north = m30.filter(u => doer.has(u.id)).length;
    const rep = reports(), removed = Object.keys(B.get('admin:removed', {})).length;
    const pc = n => users.length ? Math.round(n / users.length * 100) + '%' : '0%';
    const rows = [
      ['Registered members', users.length + ' accounts, ' + users.filter(u => u.verified).length + ' verified, ' + users.filter(u => u.status !== 'Active').length + ' restricted or suspended', 'Total verified professional accounts'],
      ['Monthly active members', m30.length + ' active in the last 30 days', 'Members performing meaningful actions'],
      ['Profile completion', good + ' of ' + users.length + ' members at 80% or more (' + pc(good) + ')', 'Share of members with sufficiently completed profiles'],
      ['Community engagement', posts.length + ' posts, ' + ans.length + ' answers, ' + com.length + ' comments, ' + x.solved + ' accepted solutions', 'Posts, answers, comments and accepted solutions'],
      ['Learning engagement', x.lessons + ' lessons done, ' + x.at + ' assessment attempts', 'Lessons completed and assessments attempted'],
      ['Tool usage', B.plural(x.tools, 'tool session'), 'Resume, portfolio and BIM tool sessions'],
      ['Agency pipeline', B.plural(B.get('my:quotes', []).length, 'quote request') + ', ' + B.get('my:quotes', []).filter(q => q.status === 'Won').length + ' won, ' + B.plural(Object.keys(B.get('admin:partners', {})).length, 'delivery partner'), 'Quote requests, proposals won and approved partners'],
      ['Job engagement', x.saves + ' saved jobs, ' + B.plural(x.apps, 'application'), 'Relevant job views, saves and applications'],
      ['Member retention', pc(m7.length) + ' active in 7 days, ' + pc(m30.length) + ' in 30 days', '7-day and 30-day returning-member rates'],
      ['Content quality', rep.length + ' reports, ' + removed + ' items removed', 'Moderation rates and useful-answer feedback'],
      ['Platform reliability', 'This page synced with the server just now. ' + (ADM().msgCount || 0) + ' messages stored.', 'Uptime, errors and background jobs']
    ];
    return '<h2 class="h-sm">Analytics</h2><p class="small muted">The ten success metrics from the scope, computed live from this site\'s database. Example content is not counted.</p>' +
      '<div class="card card--tint"><p class="small"><b>North-star metric:</b> monthly active professionals who complete at least one meaningful career, learning or community action: <b>' + north + '</b> of ' + m30.length + ' active members.</p></div>' +
      table(['KPI', 'Now', 'How it is measured'], rows.map(r => '<tr><th scope="row">' + r[0] + '</th><td>' + esc(r[1]) + '</td><td class="small muted">' + r[2] + '</td></tr>')) +
      '<div class="card stack-sm" style="margin-top:var(--space-lg)"><h3 class="card__title">Example content</h3><label class="switchrow"><span>Show the marked example people, jobs, posts and events to visitors by default. Each visitor can still switch it with the pill at the bottom of the page.</span><span class="switch"><input type="checkbox" id="ex-all"' + (B.get('admin:examples', true) !== false ? ' checked' : '') + '><span class="switch__track" aria-hidden="true"></span><span class="visually-hidden">Show examples</span></span></label></div>';
  }
  function liveMembers() {
    const q = (P.mq || '').toLowerCase(), meU = B.user();
    const us = (ADM().users || []).filter(u => !q || (u.name + ' ' + u.email + ' ' + (u.city || '') + ' ' + (u.country || '')).toLowerCase().includes(q)).sort((a, b) => b.joined - a.joined);
    return '<h2 class="h-sm">Members</h2><div class="toolbar"><label class="visually-hidden" for="mq">Search members</label><input class="input input--sm" id="mq" type="search" placeholder="Search by name, email, city or country" value="' + esc(P.mq || '') + '"></div>' +
      table(['Member', 'Joined and last seen', 'Role', 'Status', 'Actions'], us.map(u => { const self = u.email === meU.email; return '<tr><td style="max-width:18rem;overflow-wrap:anywhere"><a class="row" style="text-decoration:none" href="/bim-professionals/' + esc(self ? 'me' : u.id) + '">' + B.av(u, 'sm') + esc(u.name) + '</a> ' + (u.verified ? '<span class="badge badge--ok">Verified</span>' : '') + '<br><span class="small muted">' + esc(u.email) + '</span></td>' +
        '<td class="small">' + new Date(u.joined).toLocaleDateString() + '<br><span class="muted">' + (u.last ? B.timeAgo(u.last) : 'never') + '</span></td>' +
        '<td style="min-width:9rem">' + (self || meU.role !== 'admin' ? esc(u.role) : '<label class="visually-hidden" for="ro-' + esc(u.id) + '">Role</label><select class="input input--sm" id="ro-' + esc(u.id) + '" data-role="' + esc(u.id) + '">' + ['member', 'moderator', 'admin'].map(r => '<option' + (r === u.role ? ' selected' : '') + '>' + r + '</option>').join('') + '</select>') + '</td>' +
        '<td><span class="badge ' + (u.status === 'Active' ? 'badge--plain' : 'badge--warn') + '">' + esc(u.status) + '</span></td>' +
        '<td><div style="display:flex;flex-direction:column;align-items:flex-start;gap:var(--space-2xs)">' + (u.verified ? btn('u-unverify', u.id, 'Unverify', 1) : btn('u-verify', u.id, 'Verify')) + (self ? '' : (u.status === 'Active' ? btn('u-restrict', u.id, 'Restrict', 1) + btn('u-suspend', u.id, 'Suspend', 1) : btn('u-reinstate', u.id, 'Reinstate')) + btn('u-pass', u.id, 'Set password', 1)) + '</div></td></tr>'; })) +
      '<p class="small muted">Restricted members can read but not post. Suspended members are signed out and cannot sign in. Set password gives a member a temporary password when they are locked out; tell them in person or by phone. Every change is written to the audit log.</p>';
  }
  const P = {
    overview() {
      const people = B.allPeople(), comp = B.completeness().pct;
      const posts = B.list('posts'), qs = B.list('questions'), ans = B.list('answers'), com = B.list('comments');
      const solved = qs.filter(q => ans.some(a => a.q === q.id && (a.accepted || B.get('accepted', {})[q.id] === a.id))).length;
      const lessons = sumAll('progress', m => Object.values(m).reduce((s, l) => s + (Array.isArray(l) ? l.length : 0), 0)), at = sumAll('attempts', m => Object.values(m).reduce((s, l) => s + (Array.isArray(l) ? l.length : 0), 0));
      const tools = sumAll('usage:tools', m => Object.values(m).reduce((a, b) => a + (Number(b) || 0), 0));
      const apps = B.get('applications', []).length + (B.live() ? B.get('ws:apps', []).length : 0), saves = B.live() ? Object.values(AK('savedJobs')).reduce((s, l) => s + (Array.isArray(l) ? l.length : 0), 0) : B.get('savedJobs', []).length;
      if (B.live()) return liveOverview({ lessons, at, tools, apps, saves, solved });
      const days = B.get('activeDays', []), now = B.now();
      const d7 = days.filter(d => now - new Date(d).getTime() < 7 * B.DAY).length, d30 = days.filter(d => now - new Date(d).getTime() < 30 * B.DAY).length;
      const rep = reports(), removed = Object.keys(B.get('admin:removed', {})).length;
      const live = D.LIVE.counts || {};
      const rows = [
        ['Registered members', (live.publicProfiles != null ? live.publicProfiles + ' public profile on the live site on 14 December 2026; ' : '') + people.length + ' profiles in this preview', 'Total verified professional accounts'],
        ['Monthly active members', d30 ? 'You were active on ' + B.plural(d30, 'day') + ' in the last 30' : 'No activity yet', 'Members performing meaningful actions'],
        ['Profile completion', 'Your profile: ' + comp + '%', 'Share of members with sufficiently completed profiles'],
        ['Community engagement', posts.length + ' posts, ' + ans.length + ' answers, ' + com.length + ' comments, ' + solved + ' accepted solutions', 'Posts, answers, comments and accepted solutions'],
        ['Learning engagement', lessons + ' lessons done, ' + at + ' assessment attempts', 'Lessons completed and assessments attempted'],
        ['Tool usage', B.plural(tools, 'tool session'), 'Resume, portfolio and BIM tool sessions'],
        ['Agency pipeline', B.plural(B.get('my:quotes', []).length, 'quote request') + ', ' + B.get('my:quotes', []).filter(q => q.status === 'Won').length + ' won, ' + B.plural(Object.keys(B.get('admin:partners', {})).length, 'delivery partner'), 'Quote requests, proposals won and approved partners'],
        ['Job engagement', saves + ' saved, ' + B.plural(apps, 'application'), 'Relevant job views, saves and applications'],
        ['Member retention', d7 + ' of the last 7 days, ' + d30 + ' of the last 30', '7-day and 30-day returning-member rates'],
        ['Content quality', rep.length + ' reports, ' + removed + ' items removed', 'Moderation rates and useful-answer feedback'],
        ['Platform reliability', 'Measured by monitoring on the live platform', 'Uptime, errors and background jobs']
      ];
      return '<h2 class="h-sm">Analytics</h2><p class="small muted">The ten success metrics from the scope, computed from what is stored in this browser: the examples plus your own activity. Live numbers come from the database once it is connected.</p>' +
        '<div class="card card--tint"><p class="small"><b>North-star metric:</b> monthly active professionals who complete at least one meaningful career, learning or community action. In this preview: ' + (d30 && (apps + at + B.get('my:posts', []).length + B.get('my:answers', []).length) ? '1 (you)' : '0') + '.</p></div>' +
        table(['KPI', 'In this preview', 'How it is measured'], rows.map(r => '<tr><th scope="row">' + r[0] + '</th><td>' + esc(r[1]) + '</td><td class="small muted">' + r[2] + '</td></tr>'));
    },
    members() {
      if (B.live()) return liveMembers();
      const st = B.get('admin:members', {}), q = (P.mq || '').toLowerCase();
      const ppl = B.allPeople().filter(p => !q || (B.label(p) + ' ' + (p.city || '') + ' ' + (p.country || '')).toLowerCase().includes(q));
      return '<h2 class="h-sm">Members</h2><div class="toolbar"><label class="visually-hidden" for="mq">Search members</label><input class="input input--sm" id="mq" type="search" placeholder="Search by name, city or country" value="' + esc(P.mq || '') + '"></div>' +
        table(['Member', 'Where', 'Status', 'Actions'], ppl.map(p => { const s = st[p.id] || {}; const status = s.status || 'Active'; return '<tr><td><a class="row" style="text-decoration:none" href="/bim-professionals/' + p.id + '">' + B.av(p, 'sm') + esc(B.label(p)) + '</a> ' + (s.verified || (p.id === 'me' && B.user().verified) ? '<span class="badge badge--ok">Verified</span>' : '') + (p.ex ? B.exBadge(p) : '') + '</td><td class="small">' + esc([p.city, p.country].filter(Boolean).join(', ')) + '</td><td><span class="badge ' + (status === 'Active' ? 'badge--plain' : 'badge--warn') + '">' + status + '</span></td><td><div class="row">' + (s.verified ? '' : btn('m-verify', p.id, 'Verify')) + (status === 'Active' ? btn('m-restrict', p.id, 'Restrict') + btn('m-suspend', p.id, 'Suspend') : btn('m-reinstate', p.id, 'Reinstate', 1)) + '</div></td></tr>'; })) +
        '<p class="small muted">Restricted members can read but not post or message. Suspended members cannot sign in. Every change is written to the audit log.</p>';
    },
    moderation() {
      const rs = reports().sort((a, b) => (a.status === 'Open' ? 0 : 1) - (b.status === 'Open' ? 0 : 1) || b.ts - a.ts);
      return '<h2 class="h-sm">Moderation queue</h2><p class="small muted">Reported posts, comments, questions, answers, profiles, jobs and conversations. For conversations, only the reported messages are visible to moderators.</p>' +
        table(['Reported', 'Reason', 'When', 'Status', 'Actions'], rs.map(r => '<tr><td><span class="tag">' + esc(r.kind || 'Item') + '</span> ' + (r.href ? '<a class="link" href="' + esc(r.href) + '">' + esc(r.title || r.id) + '</a>' : esc(r.title || r.id)) + (r.detail ? '<br><span class="small muted">' + esc(r.detail) + '</span>' : '') + '</td><td class="small">' + esc(r.reason) + '</td><td class="small muted">' + B.timeAgo(r.ts) + '</td><td><span class="badge ' + (r.status === 'Open' ? 'badge--warn' : 'badge--plain') + '">' + esc(r.status) + '</span></td><td><div class="row">' + (r.status === 'Open' ? btn('r-remove', r.id, r.kind === 'Message' ? 'Warn member' : 'Remove content') + btn('r-dismiss', r.id, 'Dismiss', 1) : '') + '</div></td></tr>')) +
        '<p class="small muted">Nothing reported yet? Use Report on any post, answer or job while signed in, then come back here.</p>';
    },
    qa() {
      const ans = B.list('answers'), dis = B.get('admin:disputed', []);
      const qs = B.list('questions');
      return '<h2 class="h-sm">Q&amp;A</h2><p class="small muted">Remove off-topic or unsafe questions, and flag answers whose technical claims need checking. Flagged answers show a moderator note to readers.</p>' +
        table(['Question', 'Answers', 'Actions'], qs.map(q => { const as = ans.filter(a => a.q === q.id); return '<tr><td><a class="link" href="/bim-qa/' + q.id + '">' + esc(q.title) + '</a>' + (as.length ? '<ul class="small stack-sm" style="margin-top:var(--space-xs)">' + as.map(a => '<li class="row row--between"><span>' + esc(B.label(B.person(a.by))) + ': ' + esc(a.body.slice(0, 70)) + '...</span>' + (dis.includes(a.id) ? btn('qa-undispute', a.id, 'Clear flag', 1) : btn('qa-dispute', a.id, 'Flag claim')) + '</li>').join('') + '</ul>' : '') + '</td><td class="num">' + as.length + '</td><td>' + btn('qa-remove', q.id, 'Remove') + '</td></tr>'; }));
    },
    groups() {
      const pend = B.get('my:groups', []), mods = B.get('admin:groupMods', {});
      const ppl = B.allPeople();
      return '<h2 class="h-sm">Groups</h2><h3 class="card__title">Proposed groups</h3>' +
        table(['Group', 'Type', 'Status', 'Actions'], pend.map(g => '<tr><td><b>' + esc(g.name) + '</b><br><span class="small muted">' + esc(g.desc) + '</span></td><td>' + esc(g.kind) + '</td><td><span class="badge badge--plain">' + esc(g.status) + '</span></td><td><div class="row">' + (g.status === 'Pending review' ? btn('g-approve', g.id, 'Approve') + btn('g-reject', g.id, 'Reject', 1) : '') + '</div></td></tr>')) +
        '<h3 class="card__title" style="margin-top:var(--space-xl)">Moderators and categories</h3>' +
        table(['Group', 'Category', 'Moderator'], B.allGroups().filter(g => g.status !== 'Pending review').map(g => '<tr><td><a class="link" href="/bim-community-groups/' + g.id + '">' + esc(g.name) + '</a></td><td><label class="visually-hidden" for="gk-' + g.id + '">Category</label><select class="input input--sm" id="gk-' + g.id + '" data-gkind="' + g.id + '">' + ['Discipline', 'Region', 'Software', 'Project collaboration', 'Topic', 'Career stage'].map(k => '<option' + ((B.get('admin:groupKinds', {})[g.id] || g.kind) === k ? ' selected' : '') + '>' + k + '</option>').join('') + '</select></td><td><label class="visually-hidden" for="gm-' + g.id + '">Moderator</label><select class="input input--sm" id="gm-' + g.id + '" data-gmod="' + g.id + '"><option value="">None</option>' + ppl.map(p => '<option value="' + p.id + '"' + (mods[g.id] === p.id ? ' selected' : '') + '>' + esc(B.label(p)) + '</option>').join('') + '</select></td></tr>'));
    },
    jobs() {
      const js = B.get('my:jobs', []), cos = B.get('my:companies', []);
      return '<h2 class="h-sm">Jobs and employers</h2><h3 class="card__title">Employer verification</h3>' +
        table(['Company', 'Website and email', 'Status', 'Actions'], cos.map(c => '<tr><td><a class="link" href="/companies/' + c.id + '">' + esc(c.name) + '</a></td><td class="small">' + esc(c.web || '') + '<br>' + esc(c.email || '') + '</td><td><span class="badge ' + (c.verified ? 'badge--ok' : 'badge--warn') + '">' + (c.verified ? 'Verified' : 'Pending') + '</span></td><td>' + (c.verified ? btn('c-unverify', c.id, 'Remove verification', 1) : btn('c-verify', c.id, 'Verify')) + '</td></tr>').concat(D.companies.map(c => '<tr><td><a class="link" href="/companies/' + c.id + '">' + esc(c.name) + '</a> ' + B.exBadge({ ex: true }) + '</td><td class="small muted">Example company</td><td><span class="badge ' + (c.verified ? 'badge--ok' : 'badge--plain') + '">' + (c.verified ? 'Verified' : 'Not verified') + '</span></td><td></td></tr>'))) +
        '<h3 class="card__title" style="margin-top:var(--space-xl)">Job review</h3>' +
        table(['Role', 'Company', 'Salary', 'Status', 'Actions'], js.filter(j => j.co).map(j => '<tr><td><b>' + esc(j.title) + '</b><br><span class="small muted">' + esc(j.city) + ', ' + esc(j.country) + ', ' + esc(j.mode) + '</span></td><td>' + esc(B.company(j.co).name) + (B.company(j.co).verified ? '' : '<br><span class="small muted">Company not verified</span>') + '</td><td class="small">' + (j.salary ? esc(B.salaryText(j.salary)) : 'Not published') + '</td><td><span class="badge badge--plain">' + esc(j.status) + '</span></td><td><div class="row">' + (j.status === 'Pending review' ? btn('j-approve', j.id, 'Approve') + btn('j-reject', j.id, 'Reject', 1) : j.status === 'Live' ? btn('j-close', j.id, 'Take down', 1) : '') + '</div></td></tr>')) +
        '<p class="small muted">A role can only go live once its company is verified. Reported jobs appear in the moderation queue.</p>';
    },
    learning() {
      const rs = B.get('my:resources', []), pr = B.get('my:proposals', []), tut = B.list('posts').filter(p => p.kind === 'Tutorial');
      return '<h2 class="h-sm">Learning</h2><h3 class="card__title">Resource uploads</h3>' +
        table(['Resource', 'Type', 'Status', 'Actions'], rs.map(r => '<tr><td><b>' + esc(r.title) + '</b><br><span class="small muted">' + esc(r.desc || '') + '</span></td><td class="small">' + esc(r.cat) + ', ' + esc(r.ftype) + '</td><td><span class="badge badge--plain">' + esc(r.status) + '</span></td><td><div class="row">' + (r.status === 'Pending review' ? btn('res-approve', r.id, 'Publish') + btn('res-reject', r.id, 'Reject', 1) : '') + '</div></td></tr>')) +
        '<h3 class="card__title" style="margin-top:var(--space-xl)">Community tutorials</h3>' +
        table(['Tutorial', 'Author', 'Status', 'Actions'], tut.map(p => '<tr><td class="small">' + esc(p.body.slice(0, 120)) + '...</td><td class="small">' + esc(B.label(B.person(p.by))) + '</td><td><span class="badge ' + (p.approved ? 'badge--ok' : 'badge--plain') + '">' + (p.approved ? 'Approved' : p.rejected ? 'Not approved' : 'Pending review') + '</span></td><td>' + (!p.approved && !p.rejected && (B.live() ? !p.ex : p.by === 'me') ? '<div class="row">' + btn('t-approve', p.id, 'Approve') + btn('t-reject', p.id, 'Decline', 1) + '</div>' : '') + '</td></tr>')) +
        '<h3 class="card__title" style="margin-top:var(--space-xl)">Event proposals</h3>' +
        table(['Session', 'Type and date', 'Status', 'Actions'], pr.map(p => '<tr><td><b>' + esc(p.title) + '</b><br><span class="small muted">' + esc(p.about) + '</span></td><td class="small">' + esc(p.kind) + ', ' + esc(p.date) + '</td><td><span class="badge badge--plain">' + esc(p.status) + '</span></td><td><div class="row">' + (p.status === 'Pending review' ? btn('e-approve', p.id, 'Approve') + btn('e-reject', p.id, 'Decline', 1) : '') + '</div></td></tr>')) +
        '<p class="small muted">Courses and the official tutorials are published by the community team from the content system on the live platform.</p>';
    },
    assessments() {
      const as = D.assessments, pr = B.get('practical', {});
      const at = {}; (B.live() ? Object.values(AK('attempts')) : [B.get('attempts', {})]).forEach(m => Object.entries(m || {}).forEach(([k, l]) => { at[k] = (at[k] || []).concat(Array.isArray(l) ? l : []); }));
      return '<h2 class="h-sm">Assessments</h2><div class="card card--tint"><p class="small"><b>Result policy:</b> pass mark ' + B.get('admin:passMark', 70) + '%. Members can retake as often as they like; their best score shows on their profile only if they choose. <label for="pm">Pass mark</label> <input class="input input--sm" id="pm" type="number" min="50" max="100" value="' + B.get('admin:passMark', 70) + '" style="width:5rem"> <span class="muted">' + (B.live() ? 'Saved for the site. Assessments currently mark at 70%.' : 'Stored for the live platform; this preview marks at 70%.') + '</span></p></div>' +
        table(['Assessment', 'Type', 'Questions', 'Attempts'], as.map(a => '<tr><td><a class="link" href="/bim-assessments/' + a.id + '">' + esc(a.title) + '</a></td><td class="small">' + esc(a.type) + '</td><td class="num">' + (a.qs ? a.qs.length : a.rubric.length + ' rubric points') + '</td><td class="num">' + (at[a.id] || []).length + '</td></tr>')) +
        '<h3 class="card__title" style="margin-top:var(--space-xl)">Practical submissions</h3>' +
        table(['Assessment', 'File', 'Self-check', 'Status', 'Actions'], Object.entries(pr).map(([id, p]) => { const a = as.find(x => x.id === (p._k || id)) || {}; return '<tr><td>' + esc(a.title || id) + (B.live() ? '<br><span class="small muted">' + esc(B.label(B.person(p.by))) + '</span>' : '') + '</td><td class="small">' + esc(p.file) + '</td><td class="num">' + (p.ticks || []).length + '/' + (a.rubric || []).length + '</td><td><span class="badge badge--plain">' + esc(p.status) + '</span></td><td><div class="row">' + (p.status === 'Pending review' ? btn('p-pass', id, 'Passed') + btn('p-redo', id, 'Needs work', 1) : '') + '</div></td></tr>'; }));
    },
    tools() {
      const off = B.get('admin:toolsOff', []), lim = B.get('admin:toolLimits', {});
      const use = {}; (B.live() ? Object.values(AK('usage:tools')) : [B.get('usage:tools', {})]).forEach(m => Object.entries(m || {}).forEach(([k, n]) => { use[k] = (use[k] || 0) + (Number(n) || 0); }));
      return '<h2 class="h-sm">Tools</h2><p class="small muted">Switch a tool off for maintenance (members see a notice on it) and set daily limits for heavy tools. ' + (B.live() ? 'Limits are saved now and enforced with the full platform.' : 'Limits are stored for the live platform; this preview does not enforce them.') + '</p>' +
        table(['Tool', 'Sessions here', 'Daily limit per member', 'Enabled'], Object.entries(Lr.TOOL_NAMES).map(([k, n]) => '<tr><td><a class="link" href="' + B.route(k + '.html') + '">' + esc(n) + '</a></td><td class="num">' + (use[k] || 0) + '</td><td><label class="visually-hidden" for="tl-' + k + '">Daily limit for ' + esc(n) + '</label><input class="input input--sm" id="tl-' + k + '" type="number" min="0" placeholder="No limit" data-limit="' + k + '" value="' + (lim[k] || '') + '" style="width:7rem"></td><td><label class="switch"><input type="checkbox" data-tool="' + k + '"' + (off.includes(k) ? '' : ' checked') + '><span class="switch__track" aria-hidden="true"></span><span class="visually-hidden">' + esc(n) + ' enabled</span></label></td></tr>'));
    },
    notify() {
      const an = B.get('admin:announcements', []);
      return '<h2 class="h-sm">Announcements</h2><form id="an" class="card stack-md" novalidate><div class="field"><label for="an-t">Message to all members</label><textarea class="input" id="an-t" name="text" minlength="10" maxlength="400" required></textarea></div><div class="field" style="max-width:20rem"><label for="an-l">Link (optional)</label><input class="input" id="an-l" name="href" placeholder="/events"></div><label class="check"><input type="checkbox" name="email"> Also email members who chose email for account notices</label><div class="row"><button class="btn btn--sm" type="submit">Send announcement</button><span class="status" role="status"></span></div></form>' +
        '<h3 class="card__title">Sent</h3>' + table(['Message', 'When'], an.map(a => '<tr><td>' + esc(a.text) + '</td><td class="small muted">' + B.timeAgo(a.ts) + '</td></tr>')) +
        '<p class="small muted">Members control what reaches them in their notification settings. ' + (B.live() ? 'Announcements reach every member in their notifications within a few seconds. Email delivery comes with the full platform.' : 'In this preview the announcement arrives in your own notifications.') + '</p>';
    },
    audit() {
      const l = B.get('admin:audit', []);
      return '<h2 class="h-sm">Audit log</h2><p class="small muted">Every sensitive admin action: verifications, suspensions, removals, approvals and privacy requests. Entries cannot be edited.</p>' + table(['When', 'Action', 'Target', 'By'], l.map(a => '<tr><td class="small muted">' + B.timeAgo(a.ts) + '</td><td>' + esc(a.action) + '</td><td class="small">' + esc(a.target) + '</td><td class="small">' + esc(a.by) + '</td></tr>')) + (l.length ? '<button class="btn btn--quiet btn--sm" type="button" id="audit-csv">' + B.icon('download') + 'Export CSV</button>' : '');
    },
    quotes() {
      const l = B.get('my:quotes', []).slice().sort((a, b) => b.ts - a.ts), ST = ['New', 'Contacted', 'Proposal sent', 'Won', 'Lost'];
      const by = k => l.filter(q => q.status === k).length;
      const kv = (k, v) => v ? '<dt>' + k + '</dt><dd>' + esc(v) + '</dd>' : '';
      return '<h2 class="h-sm">Quote requests</h2><p class="small muted">From the quote form' + (B.live() ? ', including visitors who are not members' : ' in this preview') + '. Reply by email, then move each request along the pipeline. Members who sent a request see its status on the quote page.</p>' +
        '<div class="stats" style="--n:5;margin-block:var(--space-lg)">' + ST.map(k => '<div><b>' + by(k) + '</b><span>' + k + '</span></div>').join('') + '</div>' +
        '<div class="row" style="margin-bottom:var(--space-md)"><button class="btn btn--quiet btn--sm" type="button" id="quotes-csv">' + B.icon('download') + 'Download CSV</button></div>' +
        table(['Received', 'Client', 'Request', 'Status'], l.map(q => '<tr><td class="small muted">' + B.timeAgo(q.ts) + '</td><td style="min-width:11rem">' + esc(q.name) + (q.company ? '<br><span class="small">' + esc(q.company) + '</span>' : '') + '<br><a class="link small" href="mailto:' + esc(q.email) + '?subject=' + encodeURIComponent('Your BIM services request') + '">' + esc(q.email) + '</a>' + (q.phone ? '<br><span class="small muted">' + esc(q.phone) + '</span>' : '') + (q.nda ? '<br><span class="badge badge--warn">NDA requested</span>' : '') + '</td>' +
          '<td style="min-width:18rem"><div class="row" style="gap:var(--space-2xs)">' + (q.services || []).map(x => '<span class="tag">' + esc(B.svcName(x)) + '</span>').join('') + '</div><dl class="kv small" style="margin-top:var(--space-sm)">' + kv('Project', q.title || q.project) + kv('Sector', q.sector) + kv('Location', q.location) + kv('Stage', q.stage) + kv('Area', q.area) + kv('LOD', q.lod) + kv('Standard', q.standard) + kv('Start', q.start) + kv('Deadline', q.deadline) + kv('Budget', q.budget) + kv('Files', (q.inputs || []).join(', ')) + kv('Model', q.model) + '</dl><p class="small" style="white-space:pre-wrap;margin-top:var(--space-sm)">' + esc(q.msg) + '</p></td>' +
          '<td><label class="visually-hidden" for="qs-' + esc(q.id) + '">Status</label><select class="input input--sm" id="qs-' + esc(q.id) + '" data-qstatus="' + esc(q.id) + '">' + ST.map(k => '<option' + (k === q.status ? ' selected' : '') + '>' + k + '</option>').join('') + '</select></td></tr>'));
    },
    partners() {
      const l = B.get('my:partners', []).slice().sort((a, b) => b.ts - a.ts), N = BPC_AGENCY.partnerNeeds.length;
      const row = a => { const p = B.person(a.by), link = B.safeUrl(a.link || ''); return '<tr><td style="min-width:12rem"><a class="row" style="text-decoration:none" href="/bim-professionals/' + esc(a.by) + '">' + B.av(p, 'sm') + esc(B.label(p)) + '</a><br><span class="small muted">' + B.timeAgo(a.ts) + '</span></td>' +
        '<td style="min-width:16rem"><div class="row" style="gap:var(--space-2xs)">' + (a.services || []).map(x => '<span class="tag">' + esc(B.svcName(x)) + '</span>').join('') + '</div><dl class="kv small" style="margin-top:var(--space-sm)"><dt>Availability</dt><dd>' + esc(a.hours || '') + '</dd><dt>Location</dt><dd>' + esc([a.where, a.travel].filter(Boolean).join(', ')) + '</dd>' + (a.rate ? '<dt>Rate</dt><dd>' + esc(a.rate) + '</dd>' : '') + (link ? '<dt>Example</dt><dd><a class="link" rel="nofollow noopener" target="_blank" href="' + esc(link) + '">Open link</a></dd>' : '') + '</dl>' + (a.note ? '<p class="small" style="white-space:pre-wrap">' + esc(a.note) + '</p>' : '') + '</td>' +
        '<td class="small">' + ((a.met || []).length) + ' of ' + N + ' met' + BPC_AGENCY.partnerNeeds.map(([k, t]) => '<br><span class="' + ((a.met || []).includes(k) ? '' : 'muted') + '">' + ((a.met || []).includes(k) ? 'Yes: ' : 'No: ') + t + '</span>').join('') + '</td>' +
        '<td><span class="badge ' + (a.status === 'Approved' ? 'badge--ok' : a.status === 'Pending review' ? 'badge--warn' : 'badge--plain') + '">' + esc(a.status) + '</span>' + (a.feedback ? '<br><span class="small muted">' + esc(a.feedback) + '</span>' : '') + '</td><td><div style="display:flex;flex-direction:column;align-items:flex-start;gap:var(--space-2xs)">' +
        (a.status === 'Pending review' ? btn('pa-approve', a.id, 'Approve') + btn('pa-decline', a.id, 'Decline', 1) : a.status === 'Approved' ? btn('pa-remove', a.id, 'Remove from network', 1) : '') + '</div></td></tr>'; };
      return '<h2 class="h-sm">Delivery network</h2><p class="small muted">Members who applied to deliver client projects. Approving adds a Delivery partner badge to their profile and lists them on the delivery network page. Check the profile and assessment results before you approve.</p>' +
        table(['Member', 'Application', 'Requirements', 'Status', 'Actions'], l.map(row));
    },
    cases() {
      const l = B.get('my:cases', []), AG = BPC_AGENCY;
      return '<h2 class="h-sm">Projects</h2><p class="small muted">Publish case studies on the Projects page. Only publish work the client agreed to share, and describe the client without naming them unless they said yes.</p>' +
        table(['Project', 'Sector and place', 'Status', 'Actions'], l.map(c => '<tr><td><a class="link" href="/bim-projects/' + esc(c.id) + '">' + esc(c.title) + '</a></td><td class="small">' + esc(c.sector || '') + '<br>' + esc([c.city, c.country].filter(Boolean).join(', ')) + '</td><td><span class="badge ' + (c.status === 'Published' ? 'badge--ok' : 'badge--plain') + '">' + esc(c.status || 'Published') + '</span></td><td><div class="row">' + btn('cs-toggle', c.id, c.status === 'Draft' ? 'Publish' : 'Unpublish', 1) + btn('cs-del', c.id, 'Delete', 1) + '</div></td></tr>')) +
        '<form class="card stack-md" id="csf" style="margin-top:var(--space-xl)" novalidate><h3 class="card__title">Add a project</h3><div class="form-grid">' +
        '<div class="field full"><label for="cs-t">Title</label><input class="input" id="cs-t" name="title" required placeholder="For example: MEP coordination for a 400-bed hospital"></div>' +
        '<div class="field"><label for="cs-cl">Client description</label><input class="input" id="cs-cl" name="client" placeholder="For example: A main contractor"></div>' +
        '<div class="field"><label for="cs-se">Sector</label><select class="input" id="cs-se" name="sector">' + AG.sectors.map(x => '<option>' + x + '</option>').join('') + '</select></div>' +
        '<div class="field"><label for="cs-ci">City</label><input class="input" id="cs-ci" name="city" required></div><div class="field"><label for="cs-co">Country</label><input class="input" id="cs-co" name="country" required></div>' +
        '<div class="field"><label for="cs-y">Year</label><input class="input" id="cs-y" name="year" inputmode="numeric" value="' + new Date().getFullYear() + '"></div><div class="field"><label for="cs-l">LOD</label><input class="input" id="cs-l" name="lod" placeholder="LOD 350"></div>' +
        '<div class="field full"><span class="small" id="cs-sv">Services</span><div class="chips-check" role="group" aria-labelledby="cs-sv">' + AG.services.map(x => '<label><input type="checkbox" name="services" value="' + x.id + '">' + esc(x.name) + '</label>').join('') + '</div></div>' +
        '<div class="field full"><label for="cs-su">Summary (one or two sentences)</label><textarea class="input" id="cs-su" name="summary" rows="2" required></textarea></div>' +
        '<div class="field full"><label for="cs-ch">The challenge</label><textarea class="input" id="cs-ch" name="challenge" rows="3"></textarea></div>' +
        '<div class="field full"><label for="cs-ap">Approach, one step per line</label><textarea class="input" id="cs-ap" name="approach" rows="4"></textarea></div>' +
        '<div class="field"><label for="cs-de">Deliverables, one per line</label><textarea class="input" id="cs-de" name="deliverables" rows="4"></textarea></div><div class="field"><label for="cs-ou">Outcome, one per line</label><textarea class="input" id="cs-ou" name="outcome" rows="4"></textarea></div>' +
        '<div class="field"><label for="cs-te">Team, one role per line</label><textarea class="input" id="cs-te" name="team" rows="3" placeholder="2 BIM Coordinator"></textarea></div><div class="field"><label for="cs-so">Software</label><input class="input" id="cs-so" name="software" placeholder="Revit, Navisworks"></div>' +
        '<div class="field"><label for="cs-st">Status</label><select class="input" id="cs-st" name="status"><option>Published</option><option>Draft</option></select></div>' +
        '</div><p class="status" role="status"></p><button class="btn btn--sm" type="submit" style="justify-self:start">Add project</button></form>';
    },
    inbox() {
      const l = B.get('contacts', []);
      if (!B.live()) return '<h2 class="h-sm">Contact messages</h2><p class="small muted">Messages from the contact form arrive here once the site runs on its server.</p>';
      return '<h2 class="h-sm">Contact messages</h2><p class="small muted">From the contact form. Reply by email, then mark the message handled.</p>' +
        table(['From', 'Topic and message', 'Received', 'Status', 'Actions'], l.map(r => '<tr><td>' + esc(r.name) + '<br><a class="link small" href="mailto:' + esc(r.email) + '">' + esc(r.email) + '</a></td><td><span class="tag">' + esc(r.topic) + '</span>' + (r.extra ? ' <span class="small muted">' + esc(r.extra) + '</span>' : '') + '<p class="small" style="white-space:pre-wrap">' + esc(r.msg) + '</p></td><td class="small muted">' + B.timeAgo(r.ts) + '</td><td><span class="badge ' + (r.status === 'Open' ? 'badge--warn' : 'badge--ok') + '">' + esc(r.status) + '</span></td><td>' + (r.status === 'Open' ? btn('ct-done', r.id, 'Mark handled') : '') + '</td></tr>'));
    },
    privacy() {
      const l = B.get('privacyRequests', []);
      return '<h2 class="h-sm">Privacy requests</h2><p class="small muted">Data export, deletion, visibility and consent requests. Deletions must be completed within 30 days.</p>' +
        table(['Member', 'Request', 'Received', 'Status', 'Actions'], l.map(r => '<tr><td>' + esc(r.name || r.by) + '</td><td>' + esc(r.type) + '</td><td class="small muted">' + B.timeAgo(r.ts) + '</td><td><span class="badge ' + (r.status === 'Open' ? 'badge--warn' : 'badge--ok') + '">' + esc(r.status) + '</span></td><td>' + (r.status === 'Open' ? btn('pq-done', r.id, 'Mark completed') : '') + '</td></tr>')) +
        '<p class="small muted">Members make requests from Settings or the contact form.</p>';
    }
  };
  function render() { nav(); B.$('#apanel').innerHTML = P[sec](); }
  B.$('#anav').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { sec = b.dataset.s; history.replaceState(null, '', '#' + sec); render(); } });
  const setStatus = (key, id, fn) => B.upd(key, [], l => l.map(x => x.id === id ? fn(Object.assign({}, x)) : x));
  B.$('#apanel').addEventListener('click', e => {
    if (e.target.closest('#quotes-csv')) { B.download('quote-requests.csv', B.csv([['Received', 'Status', 'Name', 'Company', 'Email', 'Phone', 'Services', 'Project', 'Sector', 'Location', 'Stage', 'Area', 'LOD', 'Standard', 'Start', 'Deadline', 'Budget', 'Files', 'NDA', 'Message']].concat(B.get('my:quotes', []).map(q => [new Date(q.ts).toISOString(), q.status, q.name, q.company, q.email, q.phone, (q.services || []).map(B.svcName).join('; '), q.title || q.project, q.sector, q.location, q.stage, q.area, q.lod, q.standard, q.start, q.deadline, q.budget, (q.inputs || []).join('; '), q.nda ? 'Yes' : 'No', q.msg]))), 'text/csv'); return; }
    if (e.target.closest('#audit-csv')) { B.download('audit-log.csv', B.csv([['When', 'Action', 'Target', 'By']].concat(B.get('admin:audit', []).map(a => [new Date(a.ts).toISOString(), a.action, a.target, a.by]))), 'text/csv'); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = b.dataset.id, act = b.dataset.act, nm = id2 => B.label(B.person(id2));
    if (/^u-/.test(act)) {
      const u = (ADM().users || []).find(x => x.id === id) || { name: id };
      const run = (op, value, label) => B.call('admin-user', { id, op, value }).then(() => { audit(label, u.name); B.toast('Done.'); return B.pull(true); }).catch(er => B.toast(er.message));
      if (act === 'u-verify' || act === 'u-unverify') run('verify', act === 'u-verify', act === 'u-verify' ? 'Verified member' : 'Removed verification');
      if (act === 'u-restrict') run('status', 'Restricted', 'Restricted member');
      if (act === 'u-suspend') { if (!confirm('Suspend ' + u.name + '? They are signed out at once.')) return; run('status', 'Suspended', 'Suspended member'); }
      if (act === 'u-reinstate') run('status', 'Active', 'Reinstated member');
      if (act === 'u-pass') { const p = prompt('Temporary password for ' + u.name + ' (at least 8 characters). They should change it in Settings.'); if (p) run('password', p, 'Set a temporary password'); }
      return;
    }
    const mem = (fn, label) => { B.upd('admin:members', {}, m => { m[id] = fn(Object.assign({}, m[id])); return m; }); audit(label, nm(id)); };
    if (act === 'm-verify') mem(s => Object.assign(s, { verified: true }), 'Verified member');
    if (act === 'm-restrict') mem(s => Object.assign(s, { status: 'Restricted' }), 'Restricted member');
    if (act === 'm-suspend') { if (!confirm('Suspend ' + nm(id) + '?')) return; mem(s => Object.assign(s, { status: 'Suspended' }), 'Suspended member'); }
    if (act === 'm-reinstate') mem(s => Object.assign(s, { status: 'Active' }), 'Reinstated member');
    if (act === 'r-remove' || act === 'r-dismiss') {
      const r = B.get('reports', {})[id];
      B.upd('reports', {}, m => { m[id] = Object.assign({}, m[id], { status: act === 'r-remove' ? (r.kind === 'Message' ? 'Member warned' : 'Removed') : 'Dismissed' }); return m; });
      if (act === 'r-remove' && r.kind !== 'Message') B.upd('admin:removed', {}, m => { m[String(r.id || id).replace(/^job-/, '')] = true; return m; });
      audit(act === 'r-remove' ? 'Upheld report: ' + r.reason : 'Dismissed report', (r.kind || '') + ': ' + (r.title || id));
    }
    if (act === 'qa-remove') { if (!confirm('Remove this question?')) return; B.upd('admin:removed', {}, m => { m[id] = true; return m; }); audit('Removed question', id); }
    if (act === 'qa-dispute') { B.upd('admin:disputed', [], l => l.concat(id)); audit('Flagged technical claim', 'Answer ' + id); }
    if (act === 'qa-undispute') { B.upd('admin:disputed', [], l => l.filter(x => x !== id)); audit('Cleared technical claim flag', 'Answer ' + id); }
    if (act === 'g-approve' || act === 'g-reject') { setStatus('my:groups', id, g => Object.assign(g, { status: act === 'g-approve' ? 'Approved' : 'Not approved' })); tell('community', 'Your group proposal was ' + (act === 'g-approve' ? 'approved. It is now listed.' : 'not approved.'), '/bim-community-groups'); audit(act === 'g-approve' ? 'Approved group' : 'Rejected group', id); }
    if (act === 'c-verify' || act === 'c-unverify') { const v = act === 'c-verify'; B.upd('my:companies', [], l => l.map(c => c.id === id ? Object.assign({}, c, { verified: v, status: v ? 'Verified' : 'Pending verification' }) : c)); if (v) tell('jobs', 'Your company is verified. Its roles now show the verified badge.', '/workspace#company'); audit(v ? 'Verified employer' : 'Removed employer verification', id); }
    if (act === 'j-approve') {
      const j = B.get('my:jobs', []).find(x => x.id === id);
      if (!B.company(j.co).verified) { B.toast('Verify the company first. Roles from unverified employers cannot go live.'); return; }
      setStatus('my:jobs', id, x => Object.assign(x, { status: 'Live', pending: false, ts: B.now(), days: 0 })); tell('jobs', 'Your role "' + j.title + '" is live on the job board.', '/bim-jobs/' + id); audit('Approved job', j.title);
    }
    if (act === 'j-reject' || act === 'j-close') { setStatus('my:jobs', id, x => Object.assign(x, { status: act === 'j-reject' ? 'Not approved' : 'Taken down', pending: act === 'j-reject', closed: act === 'j-close' })); audit(act === 'j-reject' ? 'Rejected job' : 'Took down job', id); }
    if (act === 'res-approve' || act === 'res-reject') { setStatus('my:resources', id, r => Object.assign(r, { status: act === 'res-approve' ? 'Published' : 'Not approved' })); tell('learning', 'Your resource was ' + (act === 'res-approve' ? 'published in the library.' : 'not approved.'), '/resources'); audit(act === 'res-approve' ? 'Published resource' : 'Rejected resource', id); }
    if (act === 't-approve' || act === 't-reject') { setStatus('my:posts', id, p => Object.assign(p, act === 't-approve' ? { approved: true } : { rejected: true })); tell('community', act === 't-approve' ? 'Your tutorial was approved and now has the approved badge.' : 'Your tutorial was not approved. It stays in the feed as a regular post.', '/feed#post-' + id); audit(act === 't-approve' ? 'Approved tutorial' : 'Declined tutorial', id); }
    if (act === 'e-approve' || act === 'e-reject') { setStatus('my:proposals', id, p => Object.assign(p, { status: act === 'e-approve' ? 'Approved' : 'Not approved' })); tell('events', 'Your session proposal was ' + (act === 'e-approve' ? 'approved. The events team will schedule it with you.' : 'not approved this time.'), '/events'); audit(act === 'e-approve' ? 'Approved event proposal' : 'Declined event proposal', id); }
    if (act === 'p-pass' || act === 'p-redo') {
      const s = act === 'p-pass' ? 'Passed' : 'Needs work';
      B.upd('practical', {}, m => { m[id] = Object.assign({}, m[id], { status: s }); return m; });
      if (!B.live()) B.upd('attempts', {}, m => { m[id] = (m[id] || []).map((a, i, l) => i === l.length - 1 ? Object.assign({}, a, { status: s }) : a); return m; });
      const pk = (B.get('practical', {})[id] || {})._k || id;
      tell('learning', 'Your practical "' + ((D.assessments.find(a => a.id === pk) || {}).title || pk) + '" was reviewed: ' + s + '.', '/bim-assessments/' + pk); audit('Reviewed practical: ' + s, ((D.assessments.find(a => a.id === pk) || {}).title || pk));
    }
    if (act === 'pa-approve' || act === 'pa-decline' || act === 'pa-remove') {
      const a = B.get('my:partners', []).find(x => x.id === id); if (!a) return;
      const key = a.by === 'me' ? (B.realId('me') || 'me') : a.by;
      if (act === 'pa-approve') { setStatus('my:partners', id, x => Object.assign(x, { status: 'Approved', feedback: '' })); B.upd('admin:partners', {}, m => { m[key] = { since: B.now(), services: a.services || [] }; return m; }); tell('account', 'You are now a delivery partner. The badge is on your profile.', '/delivery-network'); audit('Approved delivery partner', nm(a.by)); B.toast('Approved. The badge appears on their profile.'); }
      else { const why = prompt(act === 'pa-remove' ? 'Why is this member leaving the network? They see this note.' : 'A short note for the member (optional). They see it.', '') ; if (why === null) return;
        setStatus('my:partners', id, x => Object.assign(x, { status: act === 'pa-remove' ? 'Removed' : 'Declined', feedback: why.trim() })); B.upd('admin:partners', {}, m => { delete m[key]; return m; }); audit(act === 'pa-remove' ? 'Removed delivery partner' : 'Declined delivery partner', nm(a.by)); }
    }
    if (act === 'cs-toggle') { setStatus('my:cases', id, x => Object.assign(x, { status: x.status === 'Draft' ? 'Published' : 'Draft' })); audit('Changed project status', id); }
    if (act === 'cs-del') { if (!confirm('Delete this project from the site?')) return; B.upd('my:cases', [], l => l.filter(x => x.id !== id)); audit('Deleted project', id); }
    if (act === 'ct-done') { setStatus('contacts', id, r => Object.assign(r, { status: 'Handled' })); audit('Handled contact message', id); }
    if (act === 'pq-done') { setStatus('privacyRequests', id, r => Object.assign(r, { status: 'Completed' })); tell('account', 'Your privacy request was completed.', '/settings#data'); audit('Completed privacy request', id); }
    render();
  });
  B.$('#apanel').addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.tool) { const k = t.dataset.tool; B.upd('admin:toolsOff', [], l => t.checked ? l.filter(x => x !== k) : l.concat(k)); audit(t.checked ? 'Enabled tool' : 'Disabled tool', Lr.TOOL_NAMES[k]); B.toast('Saved.'); }
    if (t.dataset.limit) { const k = t.dataset.limit; B.upd('admin:toolLimits', {}, m => { if (t.value) m[k] = Number(t.value); else delete m[k]; return m; }); audit('Set daily limit ' + (t.value || 'none'), Lr.TOOL_NAMES[k]); }
    if (t.dataset.gmod) { B.upd('admin:groupMods', {}, m => { m[t.dataset.gmod] = t.value; return m; }); audit('Assigned group moderator', t.dataset.gmod + ': ' + (t.value ? B.label(B.person(t.value)) : 'none')); B.toast('Saved.'); }
    if (t.dataset.gkind) { B.upd('admin:groupKinds', {}, m => { m[t.dataset.gkind] = t.value; return m; }); audit('Changed group category', t.dataset.gkind + ': ' + t.value); B.toast('Saved.'); }
    if (t.dataset.qstatus) { setStatus('my:quotes', t.dataset.qstatus, x => Object.assign(x, { status: t.value })); audit('Quote request: ' + t.value, t.dataset.qstatus); B.toast('Saved.'); }
    if (t.id === 'pm') { B.set('admin:passMark', Number(t.value)); audit('Changed pass mark', t.value + '%'); }
    if (t.id === 'ex-all') { B.set('admin:examples', t.checked); audit(t.checked ? 'Showed example content to everyone' : 'Hid example content for everyone', 'Site setting'); B.toast('Saved. Visitors see the change within a few seconds.'); }
    if (t.dataset.role) { const id = t.dataset.role, v = t.value; B.call('admin-user', { id, op: 'role', value: v }).then(() => { audit('Changed role to ' + v, B.label(B.person(id))); B.toast('Role changed.'); return B.pull(true); }).catch(er => { B.toast(er.message); render(); }); }
  });
  B.$('#apanel').addEventListener('input', e => { if (e.target.id === 'mq') { P.mq = e.target.value; const pos = e.target.selectionStart; render(); const n = B.$('#mq'); n.focus(); n.setSelectionRange(pos, pos); } });
  B.$('#apanel').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, st = B.$('.status', f);
    if (f.id === 'csf') {
      const sv = B.$$('input[name=services]:checked', f).map(i => i.value);
      if (!f.title.value.trim() || !f.city.value.trim() || !f.country.value.trim() || !f.summary.value.trim() || !sv.length) { st.textContent = 'Add a title, city, country, summary and at least one service.'; st.className = 'status is-error'; return; }
      const lines = v => v.split('\n').map(x => x.trim()).filter(Boolean);
      const c = { id: B.uid('cs'), title: f.title.value.trim(), client: f.client.value.trim(), sector: f.sector.value, city: f.city.value.trim(), country: f.country.value.trim(), year: Number(f.year.value) || '', lod: f.lod.value.trim(), services: sv, art: (BPC_AGENCY.services.find(x => x.id === sv[0]) || {}).art || 'model',
        summary: f.summary.value.trim(), challenge: f.challenge.value.trim(), approach: lines(f.approach.value), deliverables: lines(f.deliverables.value), outcome: lines(f.outcome.value),
        team: lines(f.team.value).map(t => { const m = t.match(/^(\d+)\s*x?\s*(.+)$/i); return m ? [m[2], Number(m[1])] : [t, 1]; }), software: f.software.value.trim(), status: f.status.value, ts: B.now() };
      B.upd('my:cases', [], l => [c].concat(l)); audit('Added project', c.title); B.toast(c.status === 'Draft' ? 'Saved as a draft.' : 'Published on the Projects page.');
      return;
    }
    if (f.id === 'an') { if (!B.validate(f)) { st.textContent = 'Write at least 10 characters.'; st.className = 'status is-error'; return; } const a = { text: f.text.value.trim(), href: f.href.value.trim(), ts: B.now(), email: f.email.checked }; B.upd('admin:announcements', [], l => [a].concat(l)); tell('account', 'Announcement: ' + a.text, a.href); audit('Sent announcement', a.text.slice(0, 60)); f.reset(); render(); }
  });
  render(); B.on(k => { if (!(document.activeElement && /^(mq|an-|tl-|pm)/.test(document.activeElement.id))) render(); });
})();
}
