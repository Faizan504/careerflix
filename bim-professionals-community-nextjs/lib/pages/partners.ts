// @ts-nocheck
/* Behaviour of the /delivery-network page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, AG = BPC_AGENCY, esc = B.esc;
  B.$('#hero-art').innerHTML = BPC_ART('team', 'A network of members connected to a project lead');
  function met() {
    const u = B.user(); if (!u) return {};
    const prof = B.get('profile', {}), at = B.get('attempts', {}), pf = B.get('portfolio', []);
    return {
      profile: B.completeness().pct >= 80,
      assessment: Object.values(at).some(l => (l || []).some(a => +a.pct >= 70)),
      evidence: (prof.projects || []).some(p => p.evidence) || pf.some(p => p.consent),
      public: !!prof.public
    };
  }
  function render() {
    const u = B.user(), m = met();
    B.$('#needs').innerHTML = AG.partnerNeeds.map(([k, t, h]) => '<div class="need' + (m[k] ? ' is-ok' : '') + '">' + B.icon(m[k] ? 'check' : 'clock') + '<span class="small">' + t + '</span>' + (u && !m[k] ? '<a class="link small" href="' + h + '">Do it</a>' : '<span></span>') + '</div>').join('');
    const mine = B.get('my:partners', []).filter(a => a.by === 'me').sort((a, b) => b.ts - a.ts)[0];
    if (!u) { B.$('#app').innerHTML = '<div class="empty"><h3>Join the community first</h3><p>The delivery network is open to members. Joining is free, and your profile becomes your application.</p><div class="row"><a class="btn btn--sm" href="/join?next=/delivery-network">Join free</a><a class="link small" href="/join?next=/delivery-network#signin">Sign in</a></div></div>'; }
    else if (mine && !['Declined', 'Withdrawn', 'Removed'].includes(mine.status)) {
      B.$('#app').innerHTML = '<div class="card stack-md"><div class="row row--between"><h3 class="card__title">Application sent ' + B.timeAgo(mine.ts) + '</h3><span class="badge ' + (mine.status === 'Approved' ? 'badge--ok' : 'badge--warn') + '">' + esc(mine.status) + '</span></div>' +
        '<p class="small">' + (mine.status === 'Approved' ? 'You are a delivery partner. The badge is on your profile, and you hear first when a project needs your skills.' : 'An administrator reviews it and you get a notification with the result. Keep improving your profile in the meantime: reviewers see the current version.') + '</p>' +
        (mine.feedback ? '<p class="small"><b>Reviewer note:</b> ' + esc(mine.feedback) + '</p>' : '') +
        '<dl class="kv small"><dt>Services</dt><dd>' + (mine.services || []).map(B.svcName).map(esc).join(', ') + '</dd><dt>Availability</dt><dd>' + esc(mine.hours || '') + '</dd></dl>' +
        (mine.status === 'Pending review' ? '<button class="btn btn--quiet btn--sm" type="button" id="withdraw">Withdraw application</button>' : '') + '</div>';
    } else {
      const prof = B.get('profile', {});
      B.$('#app').innerHTML = (mine && ['Declined', 'Removed'].includes(mine.status) ? '<p class="note">' + (mine.status === 'Removed' ? 'You were removed from the network' : 'Your last application was not approved') + (mine.feedback ? ': ' + esc(mine.feedback) : '.') + ' You can apply again.</p>' : '') +
        '<form class="formcard stack-md" id="pf" novalidate>' +
        '<div class="field"><span class="small" id="ps-l">Services you can deliver</span><div class="chips-check" role="group" aria-labelledby="ps-l">' + AG.services.map(s => '<label><input type="checkbox" name="services" value="' + s.id + '">' + esc(s.name) + '</label>').join('') + '</div></div>' +
        '<div class="form-grid"><div class="field"><label for="p-hours">Availability</label><select class="input" id="p-hours" name="hours"><option>Up to 10 hours a week</option><option>10 to 20 hours a week</option><option>20 to 40 hours a week</option><option>Full time for a project</option></select></div>' +
        '<div class="field"><label for="p-where">Where you work from</label><input class="input" id="p-where" name="where" value="' + esc([prof.city || u.city, prof.country || u.country].filter(Boolean).join(', ')) + '"></div>' +
        '<div class="field"><label for="p-travel">On-site work</label><select class="input" id="p-travel" name="travel"><option>Remote only</option><option>On site in my city</option><option>Can travel</option></select></div>' +
        '<div class="field"><label for="p-rate">Rate expectation (private)</label><input class="input" id="p-rate" name="rate" placeholder="For example: USD 25 per hour"><span class="hint">Only administrators see this.</span></div></div>' +
        '<div class="field"><label for="p-link">Best example of your work (optional)</label><input class="input" id="p-link" name="link" type="url" placeholder="https://"></div>' +
        '<div class="field"><label for="p-note">Anything else reviewers should know</label><textarea class="input" id="p-note" name="note" rows="4"></textarea></div>' +
        '<label class="check"><input type="checkbox" name="ok" required> Reviewers may read my full profile, including sections I keep private</label>' +
        '<p class="status" role="status"></p><button class="btn" type="submit" style="justify-self:start">Send application</button></form>';
    }
    const ap = B.get('admin:partners', {}), ex = B.examples() ? B.EX_PARTNERS : [];
    const ppl = B.allPeople().filter(p => ap[p.id] || ap[B.realId(p.id)] || ex.includes(p.id));
    B.$('#net-sec').hidden = !ppl.length;
    B.$('#net').innerHTML = ppl.map(p => '<li><a class="card card--link row" style="flex-wrap:nowrap" href="/bim-professionals/' + esc(p.id) + '">' + B.av(p, 'sm') + '<span class="stack-sm" style="gap:2px;min-width:0"><b class="small">' + esc(B.label(p)) + '</b><span class="small muted">' + esc([p.city, p.country].filter(Boolean).join(', ')) + '</span>' + B.exBadge(p) + '</span></a></li>').join('');
  }
  document.addEventListener('submit', e => {
    if (e.target.id !== 'pf') return; e.preventDefault();
    const f = e.target, st = B.$('.status', f), sv = B.$$('input[name=services]:checked', f).map(i => i.value);
    if (!sv.length) { st.textContent = 'Choose at least one service.'; st.className = 'status is-error'; return; }
    if (!f.ok.checked) { st.textContent = 'Tick the box so reviewers can read your profile.'; st.className = 'status is-error'; return; }
    if (f.link.value && !/^https?:\/\//i.test(f.link.value)) { st.textContent = 'The example link needs to start with https://'; st.className = 'status is-error'; return; }
    const m = met();
    B.upd('my:partners', [], l => [{ id: B.uid('pa'), by: 'me', name: B.user().name, services: sv, hours: f.hours.value, where: f.where.value.trim(), travel: f.travel.value, rate: f.rate.value.trim(), link: f.link.value.trim(), note: f.note.value.trim(), met: Object.keys(m).filter(k => m[k]), ts: B.now(), status: 'Pending review' }].concat(l));
    document.activeElement && document.activeElement.blur(); render();
    B.toast(B.live() ? 'Application sent. You get a notification with the result.' : 'Application saved in this preview. Review it in the admin portal under Delivery network.');
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#withdraw')) return;
    B.upd('my:partners', [], l => l.filter(a => !(a.by === 'me' && a.status === 'Pending review')));
    B.toast('Application withdrawn.');
  });
  render(); B.on(k => { if (/my:partners|admin:partners|profile|attempts|portfolio|user|examples|members/.test(k) && !(document.activeElement && document.activeElement.closest('#pf'))) render(); });
})();
}
