/* BIM Ally — shared behaviour for inner pages */
(function () {
  if (window.lucide) lucide.createIcons();
  const hasGsap = !!window.gsap;
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* nav */
  const nav = document.getElementById('nav');
  const mm = document.getElementById('mobileMenu');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  document.querySelector('.burger')?.addEventListener('click', () => {
    const open = mm.classList.toggle('open'); nav.classList.toggle('open', open); document.querySelector('.burger').setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  /* reveals */
  const rv = document.querySelectorAll('.rv');
  if (hasGsap) {
    gsap.from('.phero .hero-in', { y: 36, opacity: 0, duration: .95, stagger: .1, ease: 'power3.out', delay: .1 });
    rv.forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    gsap.utils.toArray('.parallax img').forEach(img => gsap.fromTo(img, { scale: 1.15, yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentNode, scrub: true } }));
    document.querySelectorAll('.steps').forEach(wrap => {
      const steps = wrap.querySelectorAll('.step'), fill = wrap.querySelector('.steps-line b');
      gsap.to(fill, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top 78%', end: 'bottom 50%', scrub: true,
        onUpdate: s => steps.forEach((st, i) => st.classList.toggle('lit', s.progress >= i / Math.max(steps.length - 1, 1) - .02)) } });
    });
  } else rv.forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });

  /* 3D tilt */
  document.querySelectorAll('.imgcard,.tiltable').forEach(c => {
    c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`; });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });

  /* forms */
  document.querySelectorAll('.seg').forEach(seg => seg.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    seg.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    const h = seg.parentNode.querySelector('input[type=hidden]'); if (h) h.value = b.textContent;
  })));
  document.querySelectorAll('input[type=range]').forEach(r => { const o = r.parentNode.querySelector('output'); if (o) r.addEventListener('input', () => o.textContent = r.value); });
  document.querySelectorAll('input[type=date]').forEach(d => { if (!d.value) d.value = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10); });
  document.querySelectorAll('.form form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    for (const inp of f.querySelectorAll('input[type=file][data-max-mb]')) {
      const total = [...inp.files].reduce((n, x) => n + x.size, 0), max = +inp.dataset.maxMb * 1048576;
      if (total > max) { alert(`Files are too large: please keep uploads under ${inp.dataset.maxMb} MB, or send a download link in the notes.`); return; }
    }
    if (f.querySelector('.hp')?.value) return; // honeypot
    const box = f.closest('.form');
    const done = () => { box.classList.add('sent'); box.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (!window.bimAlly) return done();               // static preview
    // Give every field a usable name (labels → names), arrays for checkbox groups and files.
    f.querySelectorAll('input,select,textarea').forEach(el => {
      if (el.classList.contains('hp')) { el.name = 'website'; return; }
      if (el.type === 'file') { el.name = 'files[]'; return; }
      if (!el.name) {
        const lab = el.id && f.querySelector(`label[for="${el.id}"]`) || el.closest('div')?.querySelector('label,.label');
        const txt = lab && lab !== el.parentNode ? lab.textContent : (el.placeholder || 'field');
        el.name = txt.trim().toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'field';
      }
      if (el.type === 'checkbox' && !el.name.endsWith('[]') && f.querySelectorAll(`input[type=checkbox][name="${el.name}"]`).length > 1)
        f.querySelectorAll(`input[type=checkbox][name="${el.name}"]`).forEach(c => c.name = el.name + '[]');
    });
    const kind = f.dataset.form || ({ 'staffing-form': 'staffing', 'team-form': 'team', 'project-form': 'project', cv: 'cv' })[box.id]
      || (f.querySelector('input[type=file][accept*=".doc"]') && /cv|career/i.test(location.pathname) ? 'cv' : 'contact');
    const fd = new FormData(f);
    fd.append('action', 'bimally_enquiry'); fd.append('nonce', bimAlly.nonce); fd.append('form', kind); fd.append('page', location.href);
    const btn = f.querySelector('button[type=submit]'), label = btn.innerHTML; btn.disabled = true; btn.textContent = 'Sending…';
    fetch(bimAlly.ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' }).then(r => r.json()).then(j => {
      if (j && j.success) { done(); if (window.gtag) gtag('event', 'generate_lead', { form: kind }); }
      else { alert((j && j.data && j.data.message) || 'Sorry, something went wrong. Please try again or WhatsApp us.'); btn.disabled = false; btn.innerHTML = label; }
    }).catch(() => { alert('Network error. Please try again.'); btn.disabled = false; btn.innerHTML = label; });
  }));

  /* tabs */
  document.querySelectorAll('[data-tabs]').forEach(t => {
    const btns = t.querySelectorAll('.tabs button'), panes = t.querySelectorAll('.tabpane');
    const show = id => { btns.forEach(b => b.classList.toggle('on', b.dataset.t === id)); panes.forEach(p => p.classList.toggle('on', p.id === id)); };
    btns.forEach(b => b.addEventListener('click', () => { show(b.dataset.t); history.replaceState(null, '', '#' + b.dataset.t); }));
    if (location.hash && t.querySelector(location.hash + '.tabpane')) show(location.hash.slice(1));
  });

  /* filters */
  document.querySelectorAll('[data-filter]').forEach(fl => {
    const items = document.querySelectorAll(fl.dataset.filter);
    fl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      fl.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
      items.forEach(it => { const show = b.dataset.v === 'all' || it.dataset.cat.split(' ').includes(b.dataset.v);
        it.style.display = show ? '' : 'none'; if (show && hasGsap) gsap.fromTo(it, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5 }); });
      if (hasGsap) ScrollTrigger.refresh();
    }));
  });

  /* live: Dubai clock + office status + weather */
  const fmt = tz => Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
  function tickClock() {
    const p = fmt('Asia/Dubai'), mins = +p.hour * 60 + +p.minute, weekend = p.weekday === 'Sat' || p.weekday === 'Sun';
    const open = !weekend && mins >= 540 && mins < 1080;
    document.querySelectorAll('[data-live=clock]').forEach(e => e.textContent = `${p.hour}:${p.minute}`);
    document.querySelectorAll('[data-live=clocks]').forEach(e => e.textContent = `${p.hour}:${p.minute}:${p.second}`);
    document.querySelectorAll('[data-live=office]').forEach(e => e.textContent = open ? 'Dubai office open now' : 'Office closed · we reply next working day');
  }
  tickClock(); setInterval(tickClock, 1000);
  const wxEls = document.querySelectorAll('[data-live=weather]');
  if (wxEls.length) fetch('https://api.open-meteo.com/v1/forecast?latitude=25.2&longitude=55.27&current=temperature_2m,relative_humidity_2m,wind_speed_10m')
    .then(r => r.json()).then(j => wxEls.forEach(e => e.textContent = `${Math.round(j.current.temperature_2m)}°C · RH ${j.current.relative_humidity_2m}% · wind ${Math.round(j.current.wind_speed_10m)} km/h`))
    .catch(() => wxEls.forEach(e => e.textContent = 'weather unavailable'));
  document.querySelectorAll('[data-live=year]').forEach(e => e.textContent = new Date().getFullYear());
})();
