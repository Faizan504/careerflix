// @ts-nocheck
/* Behaviour of the /saved page: runs in the browser once the community data has loaded. */
export default function run(B) {
  const BPC = B;
(function () {
  const B = BPC, C = B.careers;
  if (!B.user()) { B.$('#bv').innerHTML = '<div class="empty"><h2 class="h-sm">Join to save things</h2><p>Use Save on posts, questions, resources, tutorials and jobs, and they collect here.</p><a class="btn btn--sm" href="/join">Join free</a></div>'; return; }
  const ICON = { Post: 'comment', Question: 'comment', Resource: 'download', Tutorial: 'book', Job: 'brief', Family: 'download' };
  let kind = 'All';
  function items() {
    const bm = B.get('bookmarks', []).map(b => Object.assign({}, b, { kind: b.kind || (b.type === 'question' ? 'Question' : b.type === 'resource' ? 'Resource' : 'Post') }));
    const jobs = B.get('savedJobs', []).map(id => C.jobs().concat(B.list('jobs')).find(j => j.id === id)).filter(Boolean).map(j => ({ id: j.id, kind: 'Job', title: j.title + ', ' + B.company(j.co).name, href: '/bim-jobs/' + j.id, job: true }));
    return bm.concat(jobs);
  }
  function render() {
    const all = items(), q = B.$('#b-q').value.trim().toLowerCase();
    const kinds = ['All'].concat([...new Set(all.map(i => i.kind))]);
    if (!kinds.includes(kind)) kind = 'All';
    B.$('#kinds').innerHTML = kinds.map(k => '<button type="button" data-k="' + k + '" aria-pressed="' + (k === kind) + '"><span>' + k + '</span><span class="count">' + (k === 'All' ? all.length : all.filter(i => i.kind === k).length) + '</span></button>').join('');
    const l = all.filter(i => (kind === 'All' || i.kind === kind) && (!q || (i.title || '').toLowerCase().includes(q))).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    B.$('#b-meta').textContent = B.plural(l.length, 'bookmark');
    B.$('#list').innerHTML = l.length ? l.map(i => '<li class="nrow"><span class="nrow__ic" aria-hidden="true">' + B.icon(ICON[i.kind] || 'bookmark') + '</span><div class="stack-sm"><p><a href="' + B.esc(i.href || '#') + '">' + B.esc(i.title || 'Saved item') + '</a></p><span class="small muted">' + B.esc(i.kind) + (i.ts ? ', saved ' + B.timeAgo(i.ts) : '') + '</span></div><button class="btn btn--ghost btn--xs" type="button" data-rm="' + B.esc(i.id) + '" data-job="' + (i.job ? 1 : '') + '">Remove</button></li>').join('') :
      '<li class="empty"><p>' + (all.length ? 'Nothing matches.' : 'Nothing saved yet. Look for Save on posts, questions, resources, tutorials and jobs.') + '</p></li>';
  }
  B.$('#kinds').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; render(); } });
  B.$('#b-q').addEventListener('input', render);
  B.$('#list').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (!b) return; if (b.dataset.job) B.upd('savedJobs', [], l => l.filter(x => x !== b.dataset.rm)); else B.upd('bookmarks', [], l => l.filter(x => x.id !== b.dataset.rm)); });
  render(); B.on(k => { if (/bookmarks|savedJobs|examples/.test(k)) render(); });
})();
}
