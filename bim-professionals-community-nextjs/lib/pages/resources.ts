// @ts-nocheck
/* Behaviour of the /resources page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, D = B.D, L = D.LIVE;
  let cat = '';
  B.$('#u-c').innerHTML = '<option value="">Choose a category</option>' + L.resourceCats.map(c => '<option>' + c + '</option>').join('');
  B.$('#r-sort').innerHTML = L.resourceSort.map(s => '<option>' + s + '</option>').join('');
  const nRatings = r => (Number(r.ratings) || 0) + B.agg('ratings', r.id).n + (B.get('ratings', {})[r.id] ? 1 : 0);
  const rating = r => { const mine = B.get('ratings', {})[r.id] || 0, o = B.agg('ratings', r.id), base = (Number(r.rating) || 0) * (Number(r.ratings) || 0), n = nRatings(r); return n ? (base + o.sum + mine) / n : 0; };
  const dls = r => (Number(r.downloads) || 0) + B.agg('downloads', r.id) + (B.get('downloads', {})[r.id] || 0);
  function render() {
    const all = B.list('resources').filter(r => r.status !== 'Pending review' && r.status !== 'Not approved' && r.vetted !== false), bm = B.get('bookmarks', []);
    const opt = (sel, label, vals) => { const v = B.$(sel).value; B.$(sel).innerHTML = '<option value="">' + label + '</option>' + vals.map(x => '<option' + (x === v ? ' selected' : '') + '>' + x + '</option>').join(''); };
    opt('#r-sw', 'Any software', [...new Set(all.map(r => r.software))].sort()); opt('#r-ft', 'Any file type', [...new Set(all.map(r => r.ftype))].sort());
    B.$('#r-cat').innerHTML = ['All'].concat(L.resourceCats).map(c => '<button type="button" data-c="' + (c === 'All' ? '' : c) + '" aria-pressed="' + (cat === (c === 'All' ? '' : c)) + '"><span>' + c + '</span><span class="count">' + (c === 'All' ? all.length : all.filter(r => r.cat === c).length) + '</span></button>').join('');
    const q = B.$('#r-q').value.toLowerCase(), sw = B.$('#r-sw').value, ft = B.$('#r-ft').value, only = B.$('#r-bm').checked, s = B.$('#r-sort').value;
    const list = all.filter(r => (!cat || r.cat === cat) && (!sw || r.software === sw) && (!ft || r.ftype === ft) && (!only || bm.some(b => b.id === r.id)) && (r.title + r.desc).toLowerCase().includes(q))
      .sort({ 'Newest': (a, b) => B.tsOf(b) - B.tsOf(a), 'Most downloaded': (a, b) => dls(b) - dls(a), 'Best rated': (a, b) => rating(b) - rating(a), 'Title A to Z': (a, b) => a.title.localeCompare(b.title) }[s]);
    B.$('#r-meta').textContent = B.plural(list.length, 'resource');
    B.$('#r-list').innerHTML = list.length ? list.map(r => {
      const mine = B.get('ratings', {})[r.id] || 0, saved = bm.some(b => b.id === r.id);
      return '<article class="card" id="' + r.id + '"><div class="row"><span class="tag">' + B.esc(r.cat) + '</span><span class="file">' + r.ftype + ', ' + r.size + '</span>' + B.exBadge(r) + '</div><h3 class="card__title">' + B.esc(r.title) + '</h3><p class="small muted">' + B.esc(r.desc) + '</p>' +
        '<p class="card__meta"><span>' + B.esc(r.software) + '</span><span>' + dls(r) + ' downloads</span><span>' + (nRatings(r) ? rating(r).toFixed(1) + ' of 5' : 'Not rated yet') + '</span><span>by ' + B.esc(B.label(B.person(r.by))) + '</span></p>' +
        '<div class="stars" role="group" aria-label="Rate ' + B.esc(r.title) + '">' + [1, 2, 3, 4, 5].map(n => '<button type="button" data-rate="' + r.id + '" data-n="' + n + '" aria-label="' + n + ' of 5" aria-pressed="' + (n <= mine) + '">' + B.icon('star', n <= mine ? 'ic--fill' : '') + '</button>').join('') + '</div>' +
        '<div class="card__foot"><button class="btn btn--sm" type="button" data-dl="' + r.id + '">' + B.icon('download') + 'Download</button><button class="btn btn--ghost btn--sm" type="button" data-bm="' + r.id + '" aria-pressed="' + saved + '">' + B.icon('bookmark') + (saved ? 'Bookmarked' : 'Bookmark') + '</button></div></article>';
    }).join('') : '<div class="empty"><h3>' + (all.length ? 'No resources match' : 'The library is just getting started') + '</h3><p>' + (all.length ? 'Clear a filter or search for something else.' : 'Be the first to share a family, script or template.') + '</p><a class="btn btn--sm" href="#upload">Upload a resource</a></div>';
  }
  B.$('#r-cat').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; render(); } });
  B.$$('.toolbar input, .toolbar select').forEach(i => i.addEventListener(i.type === 'search' ? 'input' : 'change', render));
  B.$('#r-list').addEventListener('click', e => {
    const d = e.target.closest('[data-dl]'), r = e.target.closest('[data-rate]'), b = e.target.closest('[data-bm]');
    if (d) { if (!B.requireUser('Join to download from the library. It is free.', () => d.click())) return; const res = B.list('resources').find(x => x.id === d.dataset.dl); B.upd('downloads', {}, m => { m[res.id] = (m[res.id] || 0) + 1; return m; }); B.download(res.title.replace(/[^\w]+/g, '-').toLowerCase() + '-README.txt', res.title + '\r\n' + res.cat + ', ' + res.software + ', ' + res.ftype + '\r\n\r\n' + res.desc + '\r\n\r\nThis is the design-approval preview of BIM Professionals Community. The real ' + res.ftype + ' file is served once the library is connected.\r\n'); }
    if (r) { if (!B.requireUser('Join to rate resources.')) return; B.upd('ratings', {}, m => { m[r.dataset.rate] = Number(r.dataset.n); return m; }); }
    if (b) { if (!B.requireUser('Join to bookmark resources.')) return; const res = B.list('resources').find(x => x.id === b.dataset.bm); B.upd('bookmarks', [], l => l.some(x => x.id === res.id) ? l.filter(x => x.id !== res.id) : l.concat({ type: 'resource', id: res.id, title: res.title, href: '/resources#' + res.id })); }
  });
  const f = B.$('#up-form');
  f.addEventListener('submit', e => {
    e.preventDefault(); const st = B.$('.status', f);
    if (!B.validate(f) || !f.rights.checked) { st.textContent = 'Fill every field, choose a file and confirm you can share it.'; st.className = 'status is-error'; return; }
    if (!B.requireUser('Join to share resources.', () => f.requestSubmit())) return;
    const file = f.file.files[0], ext = (file.name.split('.').pop() || 'file').toUpperCase(), kb = file.size / 1024;
    B.upd('my:resources', [], l => [{ id: B.uid('r'), title: f.title.value.trim(), cat: f.cat.value, software: f.software.value.trim(), desc: f.desc.value.trim(), ftype: ext, size: kb > 1024 ? (kb / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(kb)) + ' KB', by: 'me', ts: B.now(), downloads: 0, ratings: 0, status: 'Pending review' }].concat(l));
    f.reset(); st.textContent = 'Saved as pending review. It appears on your dashboard until a moderator approves it. Nothing was uploaded: this form is not connected yet.'; st.className = 'status is-ok';
  });
  render(); B.on(k => { if (/resources|ratings|downloads|bookmarks|examples/.test(k)) render(); });
  if (location.hash && location.hash !== '#upload') setTimeout(() => { const t = B.$(location.hash); if (t) { t.scrollIntoView({ block: 'center' }); t.style.borderColor = 'var(--color-accent)'; } }, 60);
})();
}
