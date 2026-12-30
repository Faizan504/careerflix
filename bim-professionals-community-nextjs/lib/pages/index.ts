// @ts-nocheck
/* Behaviour of the / page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D;
  function feed() {
    const posts = B.list('posts').sort((a, b) => B.tsOf(b) - B.tsOf(a)).slice(0, 3);
    const el = B.$('#home-feed');
    if (!posts.length) { el.innerHTML = '<div class="empty"><h3>The feed is quiet</h3><p>Examples are hidden and nobody has posted from this browser yet.</p><a class="btn btn--sm" href="/feed">Write the first post</a></div>'; return; }
    el.innerHTML = '<p class="livebar"><span class="pulse"></span>Latest in the feed, updated as members post</p>' + posts.map((p, i) => '<article class="post post--lift" style="--i:' + i + '">' + B.byline(p.by, (p.kind || 'Post') + ', ' + B.timeAgo(B.tsOf(p))) + '<p class="post__title">' + B.esc(p.body.length > 150 ? p.body.slice(0, 147) + '...' : p.body) + '</p>' + (p.file ? '<span class="file">' + B.esc(p.file) + '</span>' : '') + '</article>').join('') + '<a class="link" href="/feed">Open the feed</a>';
  }
  function week() {
    const t = B.now();
    const ev = B.list('events').filter(e => B.eventStart(e) > t).sort((a, b) => B.eventStart(a) - B.eventStart(b))[0];
    const ch = B.list('challenges').find(c => { const s = t + c.start * B.DAY, e = t + c.end * B.DAY; return s <= t && e > t; });
    const q = B.list('questions').filter(q => !B.list('answers').some(a => a.q === q.id)).sort((a, b) => B.tsOf(b) - B.tsOf(a))[0];
    const card = (k, title, meta, href, cta) => '<a class="card card--link" href="' + href + '"><span class="badge badge--accent">' + k + '</span><h3 class="card__title">' + B.esc(title) + '</h3><p class="card__meta">' + meta + '</p><span class="link small">' + cta + '</span></a>';
    B.$('#home-week').innerHTML = [
      ev ? card('Next event', ev.title, B.fmtDay(B.eventStart(ev)) + ' at ' + B.fmtTime(B.eventStart(ev)) + ' your time, ' + B.esc(ev.where), '/events#' + ev.id, 'Save a seat') : card('Events', 'No sessions scheduled yet', 'Hosts publish webinars and clinics here.', '/events', 'See events'),
      ch ? card('Open challenge', ch.title, B.esc(ch.cat) + ', closes in ' + B.plural(ch.end, 'day'), '/challenges#' + ch.id, 'Enter or vote') : card('Challenges', 'No active challenges right now', 'New challenges are announced on the challenges page.', '/challenges', 'See challenges'),
      q ? card('Needs an answer', q.title, B.esc(q.cat) + ', asked ' + B.timeAgo(B.tsOf(q)), '/bim-qa/' + q.id, 'Answer it') : card('Q&A', 'No questions yet', 'The live Q&A has 0 questions. Ask the first one.', '/bim-qa#ask', 'Ask a question')
    ].join('');
  }
  function agency() {
    const AG = BPC_AGENCY, pick = ['bim-modelling', 'coordination', 'scan-to-bim', 'cad-to-bim', '4d', '5d', 'shop-drawings', 'consulting'];
    B.$('#home-svc').innerHTML = pick.map(id => AG.services.find(s => s.id === id)).map(s => '<a class="svc" href="/bim-services/' + s.id + '"><div class="artbox">' + BPC_ART(s.art, s.name) + '</div><h3>' + B.esc(s.name) + '</h3><p>' + B.esc(s.short) + '</p><span class="more-link">Scope and deliverables</span></a>').join('');
    const cs = B.list('cases').filter(c => c.status !== 'Draft').concat(B.examples() ? AG.cases : []).slice(0, 3);
    B.$('#home-cases-sec').hidden = !cs.length;
    B.$('#home-cases').innerHTML = cs.map(B.caseCard).join('');
  }
  function counts() {
    const L = D.LIVE.counts;
    const mine = k => B.get('my:' + k, []).filter(x => !/Pending|Not approved|Rejected/.test(x.status || '')).length;
    const items = [['Questions', L.questions + mine('questions')], ['Challenges', L.challenges], ['Learning paths', L.paths], ['Library resources', L.resources + mine('resources')], ['Public profiles', L.publicProfiles + B.members().filter(m => m.isPublic).length + (B.user() && (B.get('profile', {}).public) ? 1 : 0)], ['Skill assessments', L.assessments]];
    if (B.live()) items.unshift(['Members on this site', B.members().length + (B.user() ? 1 : 0)]);
    B.$('#home-counts').innerHTML = items.map(([l, n]) => '<div><b>' + n + '</b><span>' + l + '</span></div>').join('');
  }
  function clocks() {
    const el = B.$('#clocks');
    function tick() {
      const d = new Date();
      el.innerHTML = D.clocks.map(([city, country, tz]) => {
        const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: tz }).format(d));
        const wd = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: tz }).format(d);
        const fs = /Riyadh|Qatar|Bahrain|Cairo/.test(tz);
        const weekend = fs ? (wd === 'Fri' || wd === 'Sat') : (wd === 'Sat' || wd === 'Sun');
        const working = !weekend && h >= 8 && h < 18;
        const state = working ? 'Working now' : weekend && h >= 8 && h < 20 ? 'Weekend' : h >= 5 && h < 8 ? 'Morning' : h >= 18 && h < 23 ? 'Evening' : 'Night';
        return '<li class="' + (working ? 'is-working' : '') + '"><span class="c-name">' + city + '</span><span class="small muted">' + country + '</span><time>' + new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(d) + '</time><span class="c-state">' + state + '</span></li>';
      }).join('');
    }
    tick(); setInterval(tick, 15000);
  }
  function compare() {
    const rows = [['Read public discussions and answers', 1], ['Use every BIM tool and the resume score', 1], ['Browse public profiles, events and learning', 1], ['Ask, answer, post and share files', 0], ['Join groups and message professionals', 0], ['See jobs, save them and apply', 0], ['Enter challenges and save learning progress', 0]];
    const y = '<span class="yes">' + B.icon('check') + '<span>Yes</span></span>', n = '<span class="no"><svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 12h12"/></svg><span>No</span></span>';
    B.$('#compare-rows').innerHTML = rows.map(r => '<tr><th scope="row">' + r[0] + '</th><td>' + (r[1] ? y : n) + '</td><td>' + y + '</td></tr>').join('');
  }
  const f = B.$('#home-join');
  f.addEventListener('submit', e => {
    const st = B.$('#home-join-status');
    e.preventDefault(); if (!B.validate(f)) { st.textContent = 'Please add your name, a valid email, your country and a password of at least 8 characters.'; st.className = 'status is-error'; return; }
    B.signup(Object.fromEntries(new FormData(f))).then(() => { location.href = '/dashboard?welcome=1'; }).catch(er => { st.textContent = er.message; st.className = 'status is-error'; });
  });
  if (!B.live()) B.$('#home-join-note').textContent = 'Preview build: your account is saved in this browser so you can try every feature. Nothing is sent.';
  if (B.user()) { f.innerHTML = '<h3>You are a member</h3><p class="muted">Signed in as ' + B.esc(B.user().name) + (B.live() ? '' : ' in this browser') + '.</p><a class="btn" href="/dashboard">Go to your dashboard</a>'; }
  const h3 = B.$('#hero-3d'); h3.innerHTML = BPC_ART('model', 'A federated building model'); if (window.BIM3D) BIM3D.mount(h3, 'federate');
  feed(); week(); counts(); clocks(); compare(); agency();
  B.on(k => { if (/posts|examples|events|questions|answers|resources|user|profile/.test(k)) { feed(); week(); counts(); } if (/examples|my:cases/.test(k)) agency(); });
})();
}
