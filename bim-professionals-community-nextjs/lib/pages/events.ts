// @ts-nocheck
/* Behaviour of the /events page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D;
  let when = 'Upcoming', kind = 'All', view = 'List', month = new Date(); month.setDate(1);
  const reg = () => B.get('registered', []);
  const att = () => B.get('attended', []);
  const end = e => B.eventStart(e) + e.mins * B.MIN;
  function card(e) {
    const t = B.now(), s = B.eventStart(e), past = end(e) < t, live = s <= t && !past, r = reg().includes(e.id), a = att().includes(e.id), host = B.person(e.host), g = B.allGroups().find(x => x.id === e.group);
    const gst = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Dubai' }).format(s);
    const acts = past ?
      '<button class="btn btn--sm ' + (a ? 'btn--quiet' : '') + '" type="button" data-att="' + e.id + '" aria-pressed="' + a + '">' + (a ? B.icon('check') + 'You attended' : 'I attended') + '</button><span class="small muted">Self-reported. Counts toward your achievements.</span>' :
      '<button class="btn btn--sm ' + (r ? 'btn--quiet' : '') + '" type="button" data-reg="' + e.id + '">' + (r ? 'Cancel registration' : 'Register') + '</button><button class="btn btn--ghost btn--sm" type="button" data-ics="' + e.id + '">' + B.icon('calendar') + 'Add to calendar</button>' + (r ? '<span class="small muted">' + B.icon('bell') + ' Reminder in your notifications 3 days before</span>' : '');
    const after = past ? (e.after && e.after.length ? '<div class="card card--tint stack-sm"><h3 class="card__title">After the event</h3><ul class="small stack-sm">' + e.after.map(([l, f]) => '<li><b>' + B.esc(l) + ':</b> ' + B.esc(f) + '</li>').join('') + '</ul><p class="small muted">Files are attached for registered members on the live platform.</p></div>' : '<p class="small muted">The host has not posted resources for this session yet.</p>') : '';
    return '<li class="card evrow" id="' + e.id + '"><div class="evdate"><b>' + new Date(s).getDate() + '</b><span>' + new Date(s).toLocaleDateString(undefined, { month: 'short' }) + '</span></div>' +
      '<div class="stack-sm"><div class="row"><span class="badge badge--accent">' + B.esc(e.kind) + '</span>' + B.exBadge(e) + (live ? '<span class="badge badge--ok">Live now</span>' : '') + (r ? '<span class="badge badge--ok">' + B.icon('check') + 'Registered</span>' : '') + '</div>' +
      '<h2 class="card__title">' + B.esc(e.title) + '</h2><p class="muted">' + B.esc(e.about) + '</p>' +
      '<p class="card__meta"><span>' + B.icon('clock') + ' ' + B.fmtDay(s) + ', ' + B.fmtTime(s) + ' your time (' + gst + ' in Dubai), ' + e.mins + ' min</span><span>' + B.icon('pin') + ' ' + B.esc(e.where) + '</span></p>' +
      '<p class="small">Hosted by <a class="link" href="/bim-professionals/' + host.id + '">' + B.esc(B.label(host)) + '</a>' + (g ? ' for <a class="link" href="/bim-community-groups/' + g.id + '">' + B.esc(g.name) + '</a>' : '') + '</p>' + after + '</div>' +
      '<div class="stack-sm evact">' + acts + '</div></li>';
  }
  function calendar(evs) {
    const y = month.getFullYear(), m = month.getMonth(), first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7, today = new Date();
    const byDay = {}; evs.forEach(e => { const d = new Date(B.eventStart(e)); if (d.getFullYear() === y && d.getMonth() === m) (byDay[d.getDate()] = byDay[d.getDate()] || []).push(e); });
    let cells = ''; for (let i = 0; i < lead; i++) cells += '<div class="cal__d is-out" aria-hidden="true"></div>';
    for (let d = 1; d <= days; d++) {
      const isT = today.getFullYear() === y && today.getMonth() === m && today.getDate() === d, es = byDay[d] || [];
      cells += '<div class="cal__d' + (isT ? ' is-today' : '') + '"><span class="cal__n">' + d + '</span>' + es.map(e => '<a class="cal__e' + (reg().includes(e.id) ? ' is-reg' : '') + '" href="#' + e.id + '" data-jump="' + e.id + '">' + B.fmtTime(B.eventStart(e)) + ' ' + B.esc(e.title) + '</a>').join('') + '</div>';
    }
    const label = first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    return '<div class="cal"><div class="row row--between cal__bar"><button class="btn btn--ghost btn--sm" type="button" data-mon="-1" aria-label="Previous month">' + B.icon('arrow') + '</button><h2 class="h-sm" aria-live="polite">' + label + '</h2><button class="btn btn--ghost btn--sm" type="button" data-mon="1" aria-label="Next month">' + B.icon('arrow') + '</button></div>' +
      '<div class="cal__grid">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => '<div class="cal__h">' + d + '</div>').join('') + cells + '</div><p class="small muted">Shown in your time zone. Events you registered for are highlighted.</p></div>';
  }
  function render() {
    const t = B.now(), evs = B.list('events');
    B.$('#ev-when').innerHTML = ['Upcoming', 'Registered', 'Past'].map(k => '<button class="chip" type="button" data-w="' + k + '" aria-pressed="' + (k === when) + '">' + k + '</button>').join('');
    B.$('#ev-kind').innerHTML = ['All', 'Webinar', 'Workshop', 'Community session', 'Meetup'].map(k => '<button class="chip" type="button" data-k="' + k + '" aria-pressed="' + (k === kind) + '">' + k + '</button>').join('');
    B.$('#ev-view').innerHTML = ['List', 'Calendar'].map(k => '<button class="chip" type="button" data-v="' + k + '" aria-pressed="' + (k === view) + '">' + k + '</button>').join('');
    const byKind = evs.filter(e => kind === 'All' || e.kind === kind);
    const list = byKind.filter(e => when === 'Past' ? end(e) < t : when === 'Registered' ? reg().includes(e.id) : end(e) >= t)
      .sort((a, b) => when === 'Past' ? B.eventStart(b) - B.eventStart(a) : B.eventStart(a) - B.eventStart(b));
    B.$('#ev-cal').hidden = view !== 'Calendar';
    B.$('#ev-list').hidden = view === 'Calendar';
    B.$('#ev-when').hidden = view === 'Calendar';
    if (view === 'Calendar') { B.$('#ev-cal').innerHTML = calendar(byKind); B.$('#ev-meta').textContent = B.plural(byKind.length, 'event') + (kind !== 'All' ? ' of type ' + kind : ''); }
    else {
      B.$('#ev-meta').textContent = B.plural(list.length, 'event');
      B.$('#ev-list').innerHTML = list.length ? list.map(card).join('') : '<li class="empty"><h3>' + (when === 'Registered' ? 'You have not registered for anything' : 'No events here') + '</h3><p>' + (B.examples() ? 'Try another filter.' : 'Hosts publish sessions here. Propose one with the button above.') + '</p></li>';
    }
    next();
  }
  function next() {
    const t = B.now(), e = B.list('events').filter(e => B.eventStart(e) > t).sort((a, b) => B.eventStart(a) - B.eventStart(b))[0];
    const el = B.$('#next');
    if (!e) { el.innerHTML = '<p class="muted">No upcoming sessions yet.</p>'; return; }
    const ms = B.eventStart(e) - t, d = Math.floor(ms / B.DAY), h = Math.floor(ms % B.DAY / 3600000), m = Math.floor(ms % 3600000 / B.MIN);
    el.innerHTML = '<span class="small muted">Next session starts in</span><p class="countdown"><b>' + d + '</b>d <b>' + h + '</b>h <b>' + m + '</b>m</p><a class="link" href="#' + e.id + '" data-jump="' + e.id + '">' + B.esc(e.title) + '</a>';
  }
  function jump(id) {
    const e = B.list('events').find(x => x.id === id); if (!e) return;
    view = 'List'; when = end(e) < B.now() ? 'Past' : 'Upcoming'; kind = 'All'; render();
    const el = B.$('#' + id); if (el) { el.scrollIntoView({ block: 'center' }); el.style.borderColor = 'var(--color-accent)'; }
  }
  document.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (j) { e.preventDefault(); history.replaceState(null, '', '#' + j.dataset.jump); jump(j.dataset.jump); } });
  B.$('.toolbar').addEventListener('click', e => { const w = e.target.closest('[data-w]'), k = e.target.closest('[data-k]'), v = e.target.closest('[data-v]'); if (w) when = w.dataset.w; if (k) kind = k.dataset.k; if (v) view = v.dataset.v; if (w || k || v) render(); });
  B.$('#ev-cal').addEventListener('click', e => { const b = e.target.closest('[data-mon]'); if (b) { month.setMonth(month.getMonth() + Number(b.dataset.mon)); render(); } });
  B.$('#ev-list').addEventListener('click', e => {
    const r = e.target.closest('[data-reg]'), c = e.target.closest('[data-ics]'), a = e.target.closest('[data-att]');
    if (c) B.ics(B.list('events').find(x => x.id === c.dataset.ics));
    if (r) {
      if (!B.requireUser('Join to register for events. It is free.', () => r.click())) return;
      const id = r.dataset.reg, was = reg().includes(id), ev = B.list('events').find(x => x.id === id);
      B.upd('registered', [], l => was ? l.filter(x => x !== id) : l.concat(id));
      if (!was) B.notify('events', 'You registered for ' + ev.title + '. A reminder shows here 3 days before.', '/events#' + id);
      B.toast(was ? 'Registration cancelled.' : 'Registered. Add it to your calendar so you do not miss it.');
    }
    if (a) { if (!B.requireUser('Join to record attendance.')) return; const id = a.dataset.att; B.upd('attended', [], l => l.includes(id) ? l.filter(x => x !== id) : l.concat(id)); }
  });
  const dlg = B.$('#propose-dialog'), f = B.$('#propose-form');
  B.$('#propose-btn').addEventListener('click', () => { if (B.requireUser('Join to propose a session.', () => dlg.showModal())) dlg.showModal(); });
  f.addEventListener('submit', e => {
    e.preventDefault(); const s = B.$('.status', f);
    if (!B.validate(f)) { s.textContent = 'Add a title, a date and at least 30 characters about the session.'; s.className = 'status is-error'; return; }
    B.upd('my:proposals', [], l => l.concat({ id: B.uid('pr'), title: f.title.value, kind: f.kind.value, date: f.date.value, about: f.about.value, ts: B.now(), status: 'Pending review' }));
    f.reset(); s.textContent = B.live() ? 'Sent to the events team. You are notified when they review it.' : 'Saved as pending review. Admins see it in the portal. Nothing was sent: this form is not connected yet.'; s.className = 'status is-ok';
  });
  render(); setInterval(next, 30000);
  if (location.hash) setTimeout(() => jump(location.hash.slice(1)), 50);
  B.on(k => { if (/registered|attended|events|examples|user/.test(k)) render(); });
})();
}
