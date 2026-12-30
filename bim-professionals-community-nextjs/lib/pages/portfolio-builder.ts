// @ts-nocheck
/* Behaviour of the /bim-portfolio-builder page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, e = B.esc;
  const VIS = { private: 'Only me', members: 'Members', public: 'Public' };
  let editing = null, img = null;
  const items = () => B.get('portfolio', []);
  function shareCard() {
    const p = B.get('profile', {}), pub = items().filter(x => x.consent && x.vis === 'public').length;
    B.$('#share-card').innerHTML = !B.user() ? '<h2 class="card__title">Your portfolio, your rules</h2><p class="small muted">Join free to build a portfolio. ' + (B.live() ? 'You choose which items are public.' : 'Items are saved in this browser for the preview.') + '</p><a class="btn btn--sm" href="/join">Join free</a>' :
      '<h2 class="card__title">Share link</h2><p class="small muted">' + (p.public ? B.plural(pub, 'public item') + ' on your profile.' : 'Your profile is private, so the link shows nothing to others yet.') + '</p><code class="codeline">bimprofessionals.community/professionals/' + e(p.slug || B.slug(p.name)) + '/</code><div class="row"><button class="btn btn--sm btn--quiet" type="button" id="copy">' + B.icon('share') + 'Copy link</button>' + (p.public ? '' : '<a class="btn btn--sm" href="/profile#sec-visibility">Make profile public</a>') + '</div>';
  }
  function render() {
    shareCard();
    const l = items();
    B.$('#meta').textContent = l.length ? B.plural(l.length, 'item') + ', ' + l.filter(x => x.consent && x.vis === 'public').length + ' public' : '';
    B.$('#items').innerHTML = l.length ? l.map((x, i) => '<li class="card pitem">' + (x.img ? '<img src="' + x.img + '" alt="' + e(x.alt || x.title) + '">' : '<div class="pitem__ph">' + B.icon('image') + '</div>') +
      '<div class="stack-sm"><div class="row"><span class="badge ' + (x.consent && x.vis !== 'private' ? 'badge--ok' : 'badge--plain') + '">' + (x.consent ? VIS[x.vis] : 'Only me: permission not confirmed') + '</span><span class="small muted">' + e([x.type, x.stage, x.year].filter(Boolean).join(', ')) + '</span></div><h2 class="card__title">' + e(x.title) + '</h2><p class="small"><b>' + e(x.role || '') + '</b>' + (x.software ? ' &nbsp;' + e(x.software) : '') + '</p><p class="small muted">' + e(x.desc) + '</p>' +
      '<div class="row no-print"><button class="btn btn--quiet btn--xs" type="button" data-edit="' + x.id + '">Edit</button><button class="btn btn--ghost btn--xs" type="button" data-move="' + i + '" data-dir="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="Move up">' + B.icon('up') + '</button><button class="btn btn--ghost btn--xs" type="button" data-move="' + i + '" data-dir="1"' + (i === l.length - 1 ? ' disabled' : '') + ' aria-label="Move down">' + B.icon('down') + '</button><button class="btn btn--ghost btn--xs" type="button" data-del="' + x.id + '">Delete</button></div></div></li>').join('')
      : '<li class="empty"><h3>Start with one project you are proud of</h3><p>Hiring managers look for one complete piece of work with your role on it more than a long list. Add an image, say what you did and what changed because of it.</p></li>';
  }
  function open(x) {
    if (!B.requireUser('Join to build a portfolio.', () => open(x))) return;
    editing = x ? x.id : null; img = x ? x.img : null;
    const f = B.$('#item-form'); f.reset();
    if (x) ['title', 'type', 'stage', 'role', 'year', 'software', 'desc', 'alt', 'vis'].forEach(k => { if (f[k]) f[k].value = x[k] || ''; });
    f.consent.checked = !!(x && x.consent);
    B.$('#it-prev').innerHTML = img ? '<img class="it-prev" src="' + img + '" alt="">' : '';
    B.$('.status', f).textContent = '';
    B.$('#item-dialog').showModal();
  }
  function shrink(file) {
    return new Promise((res, rej) => {
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return rej(new Error('Use a PNG, JPG or WebP image.'));
      if (file.size > 15 * 1024 * 1024) return rej(new Error('That image is over 15 MB. Export a smaller one.'));
      const r = new FileReader(); r.onerror = () => rej(new Error('Could not read the file.'));
      r.onload = () => { const im = new Image(); im.onload = () => { const w = Math.min(1200, im.width), h = Math.round(im.height * w / im.width); const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); let q = 0.78, out = c.toDataURL('image/jpeg', q); while (out.length > 420000 && q > 0.4) { q -= 0.1; out = c.toDataURL('image/jpeg', q); } res(out); }; im.onerror = () => rej(new Error('That file is not an image we can read.')); im.src = r.result; };
      r.readAsDataURL(file);
    });
  }
  B.$('#it-img').addEventListener('change', ev => {
    const f = ev.target.files[0]; if (!f) return; const st = B.$('#item-form .status');
    st.textContent = 'Resizing...'; st.className = 'status';
    shrink(f).then(d => { img = d; B.$('#it-prev').innerHTML = '<img class="it-prev" src="' + d + '" alt="">'; st.textContent = 'Image ready (' + Math.round(d.length * 0.75 / 1024) + ' KB).'; }, er => { st.textContent = er.message; st.className = 'status is-error'; ev.target.value = ''; });
  });
  B.$('#item-form').addEventListener('submit', ev => {
    ev.preventDefault(); const f = ev.target, st = B.$('.status', f);
    if (!B.validate(f)) { st.textContent = 'Add a title and at least a sentence about what you did.'; st.className = 'status is-error'; return; }
    if (img && !f.alt.value.trim()) { f.alt.setAttribute('aria-invalid', 'true'); f.alt.focus(); st.textContent = 'Describe the image for people who cannot see it.'; st.className = 'status is-error'; return; }
    const d = Object.fromEntries(new FormData(f)); delete d.file;
    const it = Object.assign({}, d, { id: editing || B.uid('pf'), img, consent: !!d.consent, vis: d.consent ? d.vis : 'private', ts: B.now() });
    const before = JSON.stringify(items());
    B.upd('portfolio', [], l => editing ? l.map(x => x.id === editing ? it : x) : l.concat(it));
    if (JSON.stringify(items()) === before) { st.textContent = 'This browser is out of storage space for images. Remove an item or use a smaller image.'; st.className = 'status is-error'; return; }
    B.$('#item-dialog').close(); B.toast(it.vis === 'private' ? 'Saved. Only you can see it.' : 'Saved and visible: ' + VIS[it.vis] + '.');
  });
  document.addEventListener('click', ev => {
    if (ev.target.closest('#add')) open(null);
    const ed = ev.target.closest('[data-edit]'); if (ed) open(items().find(x => x.id === ed.dataset.edit));
    const dl = ev.target.closest('[data-del]'); if (dl && confirm('Delete this portfolio item?')) B.upd('portfolio', [], l => l.filter(x => x.id !== dl.dataset.del));
    const mv = ev.target.closest('[data-move]'); if (mv) B.upd('portfolio', [], l => { const i = Number(mv.dataset.move), j = i + Number(mv.dataset.dir); [l[i], l[j]] = [l[j], l[i]]; return l; });
    if (ev.target.closest('#print')) print();
    if (ev.target.closest('#copy')) { const p = B.get('profile', {}); const url = 'https://bimprofessionals.community/professionals/' + (p.slug || B.slug(p.name)) + '/'; (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => B.toast('Link copied. It works once the live platform is connected.'), () => B.toast(url)); }
  });
  render(); B.on(k => { if (/portfolio|profile|user/.test(k)) render(); });
})();
}
