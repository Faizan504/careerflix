/* BIM Ally — homepage interactions + live GCC board. Generated from index.html. */
(function () {
if (!window.gsap || !document.querySelector('.hero')) return;
gsap.registerPlugin(ScrollTrigger);
/* hero intro */
gsap.from('.hero-in', { y: 40, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15 });
const sc = document.getElementById('scribble'); const L = sc.getTotalLength();
sc.style.strokeDasharray = L; sc.style.strokeDashoffset = L;
gsap.to(sc, { strokeDashoffset: 0, duration: 1.2, delay: 1.1, ease: 'power2.inOut' });

/* parallax on about photos */
gsap.to('.about-photos .p2', { yPercent: -18, scrollTrigger: { trigger: '.about', scrub: true } });
gsap.to('.about-photos .p1 img', { scale: 1.12, scrollTrigger: { trigger: '.about', scrub: true } });

/* 3D tilt cards */
document.querySelectorAll('.tilt').forEach(c => {
  c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; });
  c.addEventListener('mouseleave', () => c.style.transform = '');
});

/* services hover preview */
const pv = document.getElementById('svcPreview'), pvImg = pv.querySelector('img');
document.querySelectorAll('.svc').forEach(s => {
  s.addEventListener('mouseenter', () => { pvImg.src = `https://images.unsplash.com/${s.dataset.img}?w=600&q=70`; pv.classList.add('show'); });
  s.addEventListener('mouseleave', () => pv.classList.remove('show'));
  s.addEventListener('mousemove', e => { pv.style.left = e.clientX + 24 + 'px'; pv.style.top = e.clientY - 95 + 'px'; });
});

/* process line */
const steps = document.querySelectorAll('.step');
gsap.to('#stepsFill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 75%', end: 'bottom 45%', scrub: true,
  onUpdate: s => steps.forEach((st, i) => st.classList.toggle('lit', s.progress >= i / (steps.length - 1) - .02)) } });

/* industries horizontal drift */
gsap.to('#indTrack', { x: () => -(document.getElementById('indTrack').scrollWidth - innerWidth + 60), ease: 'none',
  scrollTrigger: { trigger: '.industries', start: 'top 70%', end: 'bottom 20%', scrub: 1, invalidateOnRefresh: true } });

/* form bits */
document.querySelectorAll('#seg button').forEach(b => b.onclick = () => { document.querySelectorAll('#seg button').forEach(x => x.classList.remove('on')); b.classList.add('on'); });
const qty = document.getElementById('qty'); qty.oninput = () => document.getElementById('qtyOut').textContent = qty.value;
const st = document.getElementById('start'); const d = new Date(Date.now() + 14 * 864e5); st.value = d.toISOString().slice(0, 10);

/* ---------- LIVE DATA: GCC clocks, site status, weather ---------- */
const CITIES = [
  { n: 'Dubai', c: 'UAE', tz: 'Asia/Dubai', lat: 25.20, lon: 55.27, wk: [6, 0], uae: true },
  { n: 'Abu Dhabi', c: 'UAE', tz: 'Asia/Dubai', lat: 24.45, lon: 54.38, wk: [6, 0], uae: true },
  { n: 'Riyadh', c: 'Saudi Arabia', tz: 'Asia/Riyadh', lat: 24.71, lon: 46.68, wk: [5, 6] },
  { n: 'Doha', c: 'Qatar', tz: 'Asia/Qatar', lat: 25.29, lon: 51.53, wk: [5, 6] },
  { n: 'Manama', c: 'Bahrain', tz: 'Asia/Bahrain', lat: 26.23, lon: 50.59, wk: [5, 6] },
  { n: 'Muscat', c: 'Oman', tz: 'Asia/Muscat', lat: 23.59, lon: 58.41, wk: [5, 6] },
  { n: 'Kuwait City', c: 'Kuwait', tz: 'Asia/Kuwait', lat: 29.38, lon: 47.99, wk: [5, 6] }
];
const WX = {};
const wxIcon = c => c === 0 ? '☀' : c < 3 ? '🌤' : c < 4 ? '☁' : c < 50 ? '🌫' : c < 70 ? '🌧' : c < 80 ? '❄' : '⛈';

function local(tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short', month: 'numeric', day: 'numeric', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { hm: `${p.hour}:${p.minute}`, hms: `${p.hour}:${p.minute}:${p.second}`, h: +p.hour, m: +p.minute, day: dayIdx, mon: +p.month, date: +p.day };
}
function siteStatus(city) {
  const t = local(city.tz), mins = t.h * 60 + t.m;
  if (city.wk.includes(t.day)) return ['closed', 'Weekend'];
  if (city.uae) {
    const summer = (t.mon > 6 && t.mon < 9) || (t.mon === 6 && t.date >= 15) || (t.mon === 9 && t.date <= 15);
    if (summer && mins >= 750 && mins < 900) return ['ban', 'Midday break'];
  }
  return mins >= 420 && mins < 1080 ? ['open', 'Site hours'] : ['closed', 'After hours'];
}
function renderBoard() {
  document.getElementById('boardStamp').textContent = local('Asia/Dubai').hms + ' GST';
  const fc = document.getElementById('footClock'); if (fc) fc.textContent = local('Asia/Dubai').hm;
  document.getElementById('cities').innerHTML = CITIES.map(c => {
    const t = local(c.tz), [cls, lbl] = siteStatus(c), w = WX[c.n];
    return `<div class="city"><span class="nm">${c.n}<small>${c.c}</small></span><span class="tm">${t.hm}</span><span class="wx">${w ? wxIcon(w.code) + ' ' + Math.round(w.t) + '°C' : '—'}</span><span class="status ${cls}">${lbl}</span></div>`;
  }).join('');
}
function renderTicker() {
  const items = CITIES.map(c => { const w = WX[c.n]; return `<span><span class="dot"></span><b>${c.n}</b> ${local(c.tz).hm}${w ? ` · ${Math.round(w.t)}°C · wind ${Math.round(w.wind)} km/h · RH ${w.rh}%` : ''}</span>`; });
  items.push(`<span><b>BIM Ally</b> · ${siteStatus(CITIES[0])[1] === 'Site hours' ? 'Dubai office open now' : 'Leave a message, we reply next working day'}</span>`);
  document.getElementById('ticker').innerHTML = items.join('') + items.join('');
}
async function loadWeather() {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${CITIES.map(c => c.lat).join(',')}&longitude=${CITIES.map(c => c.lon).join(',')}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
    const r = await fetch(url); const j = await r.json(); const arr = Array.isArray(j) ? j : [j];
    arr.forEach((x, i) => WX[CITIES[i].n] = { t: x.current.temperature_2m, rh: x.current.relative_humidity_2m, wind: x.current.wind_speed_10m, code: x.current.weather_code });
  } catch (e) { console.warn('Weather unavailable', e); }
  renderBoard(); renderTicker();
}
renderBoard(); renderTicker(); loadWeather();
setInterval(renderBoard, 1000);
setInterval(renderTicker, 60000);
setInterval(loadWeather, 600000);
})();
