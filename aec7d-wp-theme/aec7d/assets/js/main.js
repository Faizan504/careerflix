/* AEC7D shared UI: reveal, nav, forms, live Dubai time & weather */
(function(){
/* Local preview (file://): browsers don't open a folder's index.html, so point folder links at it. Servers keep clean URLs. */
if(location.protocol==='file:'){document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');
 if(/^(https?:|mailto:|tel:|#|data:)/.test(h))return;var m=h.match(/^([^?#]*)(.*)$/);
 if(m[1]===''||m[1].slice(-1)==='/')a.setAttribute('href',(m[1]||'./')+'index.html'+m[2]);
 else if(m[1]==='..'||/\/\.\.$/.test(m[1]))a.setAttribute('href',m[1]+'/index.html'+m[2])});}
var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
var prog=document.getElementById('prog');
if(prog)addEventListener('scroll',function(){prog.style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
if(!window.__aecReveal){window.__aecReveal=1;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 document.querySelectorAll('[data-r]').forEach(function(el){io.observe(el)});
 document.querySelectorAll('.cards,.inds,.roles2,.steps,.rels,.olist').forEach(function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i%4)*80+'ms'})});
}
document.querySelectorAll('input[type=file]').forEach(function(f){f.addEventListener('change',function(){var l=f.previousElementSibling&&f.previousElementSibling.querySelector('span');if(l&&f.files[0])l.textContent=f.files[0].name})});
window.aecSubmit=window.aecSubmit||function(f){
 /* TODO (developer): connect to secure server-side form processing per scope (no data is sent yet). */
 f.innerHTML='<div class="fsent"><i class="ph ph-check-circle"></i><h3 style="margin:12px 0 6px">Thank you</h3><p class="muted">Our Dubai team will reply within one working day.</p></div>';return false};
/* live Dubai time + real office hours (Mon–Fri 9am–6pm GST) */
var DAYS={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
function parts(tz){var o={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit',weekday:'short',hour12:false}).formatToParts(new Date()).forEach(function(x){o[x.type]=x.value});o.h=+o.hour%24;return o}
var CITIES=[{n:'Dubai',tz:'Asia/Dubai',lat:25.2048,lon:55.2708,hq:1,wk:[1,2,3,4,5]},{n:'Abu Dhabi',tz:'Asia/Dubai',lat:24.4539,lon:54.3773,wk:[1,2,3,4,5]},{n:'Riyadh',tz:'Asia/Riyadh',lat:24.7136,lon:46.6753,wk:[0,1,2,3,4]},{n:'Doha',tz:'Asia/Qatar',lat:25.2854,lon:51.531,wk:[0,1,2,3,4]},{n:'Manama',tz:'Asia/Bahrain',lat:26.2285,lon:50.586,wk:[0,1,2,3,4]},{n:'Muscat',tz:'Asia/Muscat',lat:23.588,lon:58.3829,wk:[0,1,2,3,4]},{n:'Kuwait City',tz:'Asia/Kuwait',lat:29.3759,lon:47.9774,wk:[0,1,2,3,4]}];
var box=document.querySelector('[data-cities]');
if(box){CITIES.forEach(function(c,i){box.insertAdjacentHTML('beforeend','<div class="cc"><div class="t"><b>'+c.n+'</b><span class="pill'+(c.hq?' hq':'')+'">'+(c.hq?'HQ':'Market')+'</span></div><div class="v"><span id="xt'+i+'">--:--</span><span id="xw'+i+'">--°C</span></div><div class="wk" id="xs'+i+'">—</div></div>')})}
function tick(){var d=parts('Asia/Dubai'),t=String(d.h).padStart(2,'0')+':'+d.minute,open=[1,2,3,4,5].indexOf(DAYS[d.weekday])>-1&&d.h>=9&&d.h<18;
 ['tbTime','gTime'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=t});
 ['officeSt','officeSt2'].forEach(function(id){var e=document.getElementById(id);if(e)e.classList.toggle('open',open)});
 var ot=document.getElementById('officeTxt');if(ot)ot.textContent=open?'Dubai office open now':'Office closed · opens Mon–Fri 9am GST';
 var on=document.getElementById('officeNow');if(on)on.textContent=open?'We are open now ('+t+' in Dubai).':'Currently closed ('+t+' in Dubai).';
 if(box)CITIES.forEach(function(c,i){var p=parts(c.tz),o=c.wk.indexOf(DAYS[p.weekday])>-1&&p.h>=9&&p.h<18;document.getElementById('xt'+i).textContent=String(p.h).padStart(2,'0')+':'+p.minute+' · '+p.weekday;document.getElementById('xs'+i).textContent=o?'● Business hours':'○ Outside business hours'})}
if(!document.getElementById('cities')||box){tick();setInterval(tick,15000)}
function wx(){var list=box?CITIES:[CITIES[0]];
 fetch('https://api.open-meteo.com/v1/forecast?latitude='+list.map(function(c){return c.lat})+'&longitude='+list.map(function(c){return c.lon})+'&current=temperature_2m').then(function(r){return r.json()}).then(function(a){a=Array.isArray(a)?a:[a];
  var tw=document.getElementById('tbWx');if(tw&&!tw.textContent.trim())tw.innerHTML='<i class="ph ph-sun"></i> '+Math.round(a[0].current.temperature_2m)+'°C Dubai';
  if(box)a.forEach(function(d,i){document.getElementById('xw'+i).textContent=Math.round(d.current.temperature_2m)+'°C'})}).catch(function(){})}
if(!document.getElementById('bim')||box)wx();
})();
