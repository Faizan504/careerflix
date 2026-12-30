// @ts-nocheck
/* Behaviour of the /cover-letter page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, C = B.careers, e = B.esc, f = B.$('#cl');
  const J = C.jobs();
  f.job.innerHTML = J.map(j => '<option value="' + j.id + '">' + e(j.title + ', ' + B.company(j.co).name) + '</option>').join('') + '<option value="">Another role</option>';
  if (B.qs('job')) f.job.value = B.qs('job');
  const prof = () => B.get('profile', {});
  function projects() { const ps = (prof().projects || []).filter(x => x.name); f.proj.innerHTML = ps.length ? ps.map((x, i) => '<option value="' + i + '">' + e(x.name) + '</option>').join('') : '<option value="">No projects on your profile yet</option>'; }
  const toggle = () => { B.$('#manual').hidden = !!f.job.value; };
  f.job.addEventListener('change', toggle); toggle(); projects();
  const list = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  function draft() {
    const p = B.me(), pr = prof(), j = J.find(x => x.id === f.job.value);
    const title = j ? j.title : (f.title.value.trim() || '[role title]'), co = j ? B.company(j.co).name : (f.co.value.trim() || '[company]');
    const m = j ? C.match(j) : null, have = m ? m.have : (p.software || []).slice(0, 4);
    const x = (pr.projects || [])[Number(f.proj.value)];
    const yrs = pr.expSet ? pr.exp : null, role = pr.role || pr.headline || 'BIM professional';
    const tone = f.tone.value;
    const open = { Direct: 'I am applying for the ' + title + ' role at ' + co + '.', Warm: 'I was glad to see the ' + title + ' role at ' + co + ', and I would like to apply.', Formal: 'Please accept this letter as my application for the position of ' + title + ' at ' + co + '.' }[tone];
    const hello = tone === 'Formal' ? 'Dear Hiring Manager,' : 'Dear hiring team,';
    const close = { Direct: 'I would welcome a conversation about the role.', Warm: 'I would love to talk about how I could help the team.', Formal: 'I would welcome the opportunity to discuss my application with you.' }[tone];
    const paras = [hello, open + ' I work as ' + (/^[aeiou]/i.test(role) || /^(MEP|FM)\b/.test(role) ? 'an ' : 'a ') + role + (yrs != null ? ' with ' + B.plural(yrs, 'year') + ' in BIM' : '') + (have.length ? ', working daily with ' + list(have.slice(0, 4)) : '') + '.'];
    if (x) paras.push('Most recently, on ' + x.name + (x.type ? ' (' + x.type.toLowerCase() + ')' : '') + ', I was ' + (x.role ? 'the ' + x.role : 'part of the BIM team') + '. ' + (x.resp ? x.resp.replace(/\s+$/, '').replace(/([^.])$/, '$1.') : '') + ' [Add one result with a number: clashes closed, days saved, sheets issued.]');
    else paras.push('[Describe one project: your role, what you did and one result with a number.]');
    if (m && m.missing.length) paras.push('The role also asks for ' + list(m.missing.slice(0, 2)) + '. [Say honestly where you are with these, or what you are doing to learn them.]');
    paras.push(f.why.value.trim() ? 'I am interested in ' + co + ' because ' + f.why.value.trim().replace(/^because\s+/i, '').replace(/([^.])$/, '$1.') : '[Say why this company, in one sentence that only fits them.]');
    paras.push(close, (tone === 'Formal' ? 'Yours faithfully,' : 'Kind regards,') + '\n' + (p.name || '[Your name]'));
    return paras.join('\n\n');
  }
  function count() { const t = B.$('#cl-out').value; B.$('#cl-count').textContent = t ? (t.match(/\S+/g) || []).length + ' words' + ((t.match(/\[/g) || []).length ? ', ' + (t.match(/\[/g) || []).length + ' gaps to fill in brackets' : '') : ''; }
  function letters() { const L = B.get('letters', []); B.$('#letters').innerHTML = L.length ? '<h2 class="h-sm">Saved letters</h2><ul class="stack-sm">' + L.map((l, i) => '<li class="actrow small"><button class="linkbtn" type="button" data-open="' + i + '">' + e(l.title) + '</button><span class="muted">' + B.timeAgo(l.ts) + ' <button class="linkbtn" type="button" data-del="' + i + '">Delete</button></span></li>').join('') + '</ul>' : ''; }
  f.addEventListener('submit', ev => { ev.preventDefault(); if (!B.requireUser('Join so the letter can use your profile.', () => f.requestSubmit())) return; B.$('#cl-out').value = draft(); count(); B.$('#cl-out').focus(); });
  B.$('#cl-out').addEventListener('input', count);
  document.addEventListener('click', ev => {
    const t = B.$('#cl-out').value;
    if (ev.target.closest('#copy') && t) (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => B.toast('Copied.'), () => B.toast('Select the text and copy it.'));
    if (ev.target.closest('#dl') && t) B.download('cover-letter.txt', t);
    if (ev.target.closest('#save') && t) { if (!B.requireUser('Join to save letters.')) return; const j = J.find(x => x.id === f.job.value); B.upd('letters', [], l => [{ title: j ? j.title + ', ' + B.company(j.co).name : (f.title.value || 'Cover letter'), text: t, ts: B.now() }].concat(l).slice(0, 12)); B.toast('Saved. You can attach it when you apply.'); }
    const o = ev.target.closest('[data-open]'); if (o) { B.$('#cl-out').value = B.get('letters', [])[Number(o.dataset.open)].text; count(); }
    const d = ev.target.closest('[data-del]'); if (d) B.upd('letters', [], l => l.filter((x, i) => i !== Number(d.dataset.del)));
  });
  letters(); B.on(k => { if (k === 'letters') letters(); if (k === 'profile') projects(); });
})();
}
