/* BIM Professionals Community: shared behaviour for every page.
   State lives in this browser (localStorage) and syncs across open tabs (BroadcastChannel).
   Nothing is sent to a server in this build. */
(function () {
  'use strict';
  const D = window.BPC_DATA;
  const PFX = 'bpc:';
  const listeners = [];
  const chan = 'BroadcastChannel' in window ? new BroadcastChannel('bpc') : null;

  /* ---------- store ---------- */
  function get(k, d) {
    try { const v = localStorage.getItem(PFX + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
  }
  function set(k, v) {
    try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { toast('This browser blocked local storage, so changes will not be kept.'); }
    if (chan) chan.postMessage(k);
    fire(k);
  }
  function upd(k, d, fn) { const v = fn(get(k, d)); set(k, v); return v; }
  function fire(k) { listeners.forEach(fn => { try { fn(k); } catch (e) { console.error(e); } }); }
  if (chan) chan.onmessage = e => fire(e.data);
  window.addEventListener('storage', e => { if (e.key && e.key.indexOf(PFX) === 0 && !chan) fire(e.key.slice(PFX.length)); });
  function on(fn) { listeners.push(fn); }

  /* ---------- helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = p => (p || 'u') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const qs = k => new URLSearchParams(location.search).get(k);
  const now = () => Date.now();
  const MIN = 60000, DAY = 86400000;
  /* example items carry "ago" in minutes; your items carry "ts" */
  const tsOf = o => o.ts || (now() - (o.ago || 0) * MIN - (o.days || 0) * DAY);
  function timeAgo(t) {
    const m = Math.round((now() - t) / MIN);
    if (m < 1) return 'just now';
    if (m < 60) return m + ' min ago';
    const h = Math.round(m / 60); if (h < 24) return h + (h === 1 ? ' hour ago' : ' hours ago');
    const d = Math.round(h / 24); if (d < 30) return d + (d === 1 ? ' day ago' : ' days ago');
    return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }
  const fmtDay = t => new Date(t).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  const fmtTime = t => new Date(t).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const plural = (n, a, b) => n + ' ' + (n === 1 ? a : (b || a + 's'));
  function icon(n, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }

  /* ---------- examples switch ---------- */
  const examples = () => get('examples', true);

  /* ---------- people ---------- */
  const DISC = Object.fromEntries(D.LIVE.disciplines.map(d => [d.id, d]));
  function user() { return get('user', null); }
  function me() {
    const u = user(); if (!u) return null;
    const p = get('profile', {});
    return Object.assign({ id: 'me', name: u.name, city: u.city || '', country: u.country || '', disc: u.disc || 'crd', exp: 0, software: [], skills: [], bio: '', open: false, stage: u.stage || '' }, p, { id: 'me', name: p.name || u.name, me: true });
  }
  function allPeople() {
    const list = D.LIVE.publicProfiles.slice();
    if (examples()) list.push.apply(list, D.people);
    return list;
  }
  function person(id) {
    if (id === 'me') return me() || { id: 'me', name: 'You', disc: 'crd' };
    return D.LIVE.publicProfiles.concat(D.people).find(p => p.id === id) || { id, name: 'Member', disc: 'crd' };
  }
  function mono(p) {
    if (p.mono) return p.mono;
    if (p.ex) return (DISC[p.disc] || DISC.crd).code;
    return String(p.name || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }
  function label(p) { return p.ex ? p.name + (p.city ? ', ' + p.city : '') : p.name; }
  function av(p, size) {
    const d = DISC[p.disc] || DISC.crd;
    return '<span class="av ' + (size ? 'av--' + size + ' ' : '') + d.tint + '" aria-hidden="true">' + esc(mono(p)) + '</span>';
  }
  function byline(id, extra) {
    const p = person(id);
    const href = 'profile.html?id=' + encodeURIComponent(p.id);
    return '<div class="post__by">' + av(p) + '<div><a href="' + href + '"><b>' + esc(label(p)) + '</b></a><span class="post__where">' + esc(extra || (DISC[p.disc] || {}).name || '') + '</span></div></div>';
  }
  const exBadge = o => o && o.ex ? '<span class="badge badge--plain">Example</span>' : '';

  /* ---------- merged lists: live/real + examples (when on) + yours ---------- */
  function list(kind) {
    const mine = get('my:' + kind, []);
    const ex = examples() ? (D[kind] || []) : [];
    return mine.concat(ex);
  }

  /* ---------- events: dates are relative to today, times are Gulf Standard Time ---------- */
  function eventStart(e) {
    if (e.start) return e.start;
    const t = new Date(); t.setUTCHours(0, 0, 0, 0);
    return t.getTime() + e.day * DAY + ((e.h - 4) * 60 + e.m) * MIN;
  }
  function ics(e) {
    const s = eventStart(e), f = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BIM Professionals Community//Events//EN', 'BEGIN:VEVENT', 'UID:' + e.id + '@bimprofessionals.community', 'DTSTAMP:' + f(now()), 'DTSTART:' + f(s), 'DTEND:' + f(s + (e.mins || 60) * MIN), 'SUMMARY:' + e.title.replace(/[,;]/g, ' '), 'LOCATION:' + (e.where || 'Online').replace(/[,;]/g, ' '), 'DESCRIPTION:' + (e.about || '').replace(/[,;\n]/g, ' '), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    download(e.id + '.ics', txt, 'text/calendar');
  }

  /* ---------- files ---------- */
  function download(name, text, mime) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime || 'text/plain' }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const csv = rows => rows.map(r => r.map(c => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\r\n');

  /* ---------- toast ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3600);
  }

  /* ---------- join gate ---------- */
  let pendingAfterJoin = null;
  function requireUser(why, then) {
    if (user()) return true;
    pendingAfterJoin = then || null;
    const d = $('#join-dialog'); if (!d) { location.href = 'join.html'; return false; }
    $('#join-why', d).textContent = why || 'Join to take part. It is free for professionals.';
    d.showModal(); setTimeout(() => $('input', d).focus(), 30);
    return false;
  }
  function createUser(f) {
    const u = { id: 'me', name: f.name.trim(), email: f.email.trim(), disc: f.disc || 'crd', country: f.country || '', city: f.city || '', stage: f.stage || '', joined: now() };
    set('user', u); set('account', u);
    if (!get('profile', null)) set('profile', { name: u.name, disc: u.disc, country: u.country, city: u.city, stage: u.stage, privacy: { exp: true, skills: true, contact: false, cv: false } });
    return u;
  }
  function validate(form) {
    let ok = true;
    $$('[required]', form).forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)) || (i.minLength > 0 && i.value.length < i.minLength);
      i.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad && ok) { i.focus(); ok = false; }
    });
    return ok;
  }

  /* ---------- search index ---------- */
  function searchIndex() {
    const idx = [];
    const add = (t, href, kind, extra) => idx.push({ t, href, kind, s: (t + ' ' + (extra || '')).toLowerCase() });
    $$('#site-map a').forEach(a => add(a.textContent.trim(), a.getAttribute('href'), 'Page', a.dataset.k || ''));
    list('questions').forEach(q => add(q.title, 'question.html?id=' + q.id, 'Question', q.cat + ' ' + (q.tags || []).join(' ')));
    D.groups.forEach(g => add(g.name, 'group.html?id=' + g.id, 'Group', g.desc));
    list('events').forEach(e => add(e.title, 'events.html#' + e.id, 'Event', e.kind));
    if (examples()) {
      D.jobs.forEach(j => add(j.title + ' at ' + company(j.co).name, 'job.html?id=' + j.id, 'Job', j.city + ' ' + j.skills.join(' ')));
      D.companies.forEach(c => add(c.name, 'company.html?id=' + c.id, 'Company', c.type + ' ' + c.city));
      D.paths.forEach(p => add(p.title, 'path.html?id=' + p.id, 'Learning path', p.lessons.join(' ')));
      D.resources.forEach(r => add(r.title, 'resources.html#' + r.id, 'Resource', r.cat));
      D.challenges.forEach(c => add(c.title, 'challenges.html#' + c.id, 'Challenge', c.cat));
    }
    allPeople().forEach(p => add(label(p), 'profile.html?id=' + p.id, 'Professional', (p.skills || []).join(' ') + ' ' + (p.software || []).join(' ')));
    D.terms.forEach(t => add(t.abbr + ': ' + t.name, 'tool-dictionary.html#' + encodeURIComponent(t.id), 'Term', t.def));
    D.shortcuts.forEach(s => add(s.k + ' ' + s.cmd, 'tool-shortcuts.html?q=' + s.k, 'Revit shortcut'));
    return idx;
  }
  function company(id) { return D.companies.find(c => c.id === id) || get('my:companies', []).find(c => c.id === id) || { id, name: 'Company', mono: 'CO', disc: 'crd' }; }

  function initSearch() {
    const d = $('#search-dialog'); if (!d) return;
    const inp = $('#gsearch-input', d), out = $('#gsearch-results', d);
    let idx = null, sel = -1;
    function open() { idx = searchIndex(); d.showModal(); inp.value = ''; render(); setTimeout(() => inp.focus(), 20); }
    function render() {
      const q = inp.value.trim().toLowerCase();
      if (!q) { out.innerHTML = '<p>Search questions, groups, events, jobs, people, tools, terms and Revit shortcuts.</p>'; return; }
      const words = q.split(/\s+/);
      const hits = idx.filter(i => words.every(w => i.s.indexOf(w) > -1)).slice(0, 24);
      sel = hits.length ? 0 : -1;
      out.innerHTML = hits.length ? hits.map((h, i) => '<a href="' + esc(h.href) + '" role="option" aria-selected="' + (i === 0) + '"><span>' + esc(h.t) + '</span><small>' + esc(h.kind) + '</small></a>').join('') : '<p>Nothing matches "' + esc(inp.value) + '". Try a software name or a discipline.</p>';
    }
    inp.addEventListener('input', render);
    inp.addEventListener('keydown', e => {
      const items = $$('a', out); if (!items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach((a, i) => a.setAttribute('aria-selected', i === sel)); items[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && sel > -1) { e.preventDefault(); location.href = items[sel].getAttribute('href'); }
    });
    $$('[data-open-search]').forEach(b => b.addEventListener('click', open));
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
      else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); open(); }
    });
  }

  /* ---------- header account area ---------- */
  function renderAccount() {
    const box = $('#account'); if (!box) return;
    const u = user();
    const unread = get('my:unread', 0);
    if (!u) {
      box.innerHTML = '<a class="signin" href="join.html#signin">Sign in</a><a class="btn btn--sm btn--join" href="join.html">Join free</a>';
    } else {
      const p = me();
      box.innerHTML = '<a class="icon-btn" href="messages.html" aria-label="Messages">' + icon('mail') + '</a>' +
        '<details class="more user-menu"><summary aria-label="Your account">' + av(p, 'sm') + '</summary><div class="dropdown">' +
        '<a href="dashboard.html">Dashboard</a><a href="profile.html?id=me">My profile</a><a href="messages.html">Messages</a><a href="resume-builder.html">My resume</a><hr>' +
        '<button type="button" id="signout">Sign out</button></div></details>';
      $('#signout').addEventListener('click', () => { localStorage.removeItem(PFX + 'user'); if (chan) chan.postMessage('user'); fire('user'); toast('Signed out. Your saved items stay in this browser.'); });
    }
    void unread;
  }

  /* ---------- preview pill ---------- */
  function renderPill() {
    const p = $('#preview-pill'); if (!p) return;
    const on_ = examples();
    $('span', p).textContent = on_ ? 'Showing example content for design review' : 'Showing live data only';
    $('button', p).textContent = on_ ? 'Hide examples' : 'Show examples';
  }

  /* ---------- dialogs: close buttons, outside click ---------- */
  function initDialogs() {
    $$('dialog').forEach(d => {
      d.addEventListener('click', e => { if (e.target === d) d.close(); });
      $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
    });
    const jf = $('#join-quick');
    if (jf) jf.addEventListener('submit', e => {
      e.preventDefault(); if (!validate(jf)) return;
      createUser(Object.fromEntries(new FormData(jf)));
      $('#join-dialog').close(); toast('Welcome. Your account is saved in this browser for the preview.');
      if (pendingAfterJoin) { const f = pendingAfterJoin; pendingAfterJoin = null; f(); }
    });
  }

  /* ---------- reveal + loader ---------- */
  function initReveal() {
    const els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }
  function initLoader() {
    const l = $('#loader'); if (!l) return;
    if (sessionStorage.getItem('bpc-loaded')) return;
    sessionStorage.setItem('bpc-loaded', '1');
    l.classList.add('is-on');
    const steps = $$('[data-step]', l).map(s => s.textContent); const out = $('.loader__step', l); let i = 0;
    out.textContent = steps[0];
    const tick = setInterval(() => { i = (i + 1) % steps.length; out.textContent = steps[i]; }, 450);
    const t0 = performance.now();
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const loaded = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }));
    const lift = () => { clearInterval(tick); l.classList.add('is-done'); setTimeout(() => l.remove(), 900); };
    Promise.race([Promise.all([fonts, loaded]), new Promise(r => setTimeout(r, 3000))]).then(() => setTimeout(lift, Math.max(0, 1400 - (performance.now() - t0))));
  }

  /* ---------- live feed hook (to be connected to the platform API) ---------- */
  const LIVE_FEED = ''; /* e.g. 'https://bimprofessionals.community/api/public/stats' returning {members, jobs, questions} */
  function initLiveFeed() {
    const el = $('#live'); if (!el || !LIVE_FEED) return;
    const pull = () => fetch(LIVE_FEED, { headers: { accept: 'application/json' } }).then(r => r.ok ? r.json() : null).then(j => {
      if (!j) return; el.hidden = false;
      $$('[data-live]', el).forEach(n => { if (j[n.dataset.live] != null) n.textContent = Number(j[n.dataset.live]).toLocaleString(); });
    }).catch(() => {});
    pull(); setInterval(pull, 60000);
  }

  /* ---------- boot ---------- */
  function boot() {
    document.documentElement.classList.add('js');
    renderAccount(); renderPill(); initDialogs(); initSearch(); initReveal(); initLoader(); initLiveFeed();
    const mb = $('#menu-btn'), mn = $('#mnav');
    if (mb) mb.addEventListener('click', () => { const o = mn.hidden; mn.hidden = !o; mb.setAttribute('aria-expanded', String(o)); });
    const pill = $('#preview-pill button');
    if (pill) pill.addEventListener('click', () => { set('examples', !examples()); toast(examples() ? 'Example content is back on.' : 'Examples hidden. You are seeing only live data and your own activity.'); });
    document.addEventListener('click', e => { $$('details.more[open]').forEach(d => { if (!d.contains(e.target)) d.removeAttribute('open'); }); });
    on(k => { if (k === 'user' || k === 'profile' || k === 'my:unread') renderAccount(); if (k === 'examples') renderPill(); });
  }

  window.BPC = { D, get, set, upd, on, $, $$, esc, uid, qs, now, MIN, DAY, tsOf, timeAgo, fmtDay, fmtTime, plural, icon, examples, user, me, person, allPeople, label, av, byline, exBadge, DISC, list, company, eventStart, ics, download, csv, toast, requireUser, createUser, validate };
  boot();
})();
