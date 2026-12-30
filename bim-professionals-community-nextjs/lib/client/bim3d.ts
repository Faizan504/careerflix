// @ts-nocheck
/* BIM Professionals Community: real-time 3D BIM scenes (three.js, MIT).
   BIM3D.mount(element, kind) turns a figure into a looping, pausable 3D animation.
   Kinds: federate, lod, clash, scan, sequence. Returns false when WebGL is unavailable. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry,
  ExtrudeGeometry, Shape, EdgesGeometry, LineSegments, LineBasicMaterial, MeshStandardMaterial, MeshBasicMaterial, PlaneGeometry,
  Points, PointsMaterial, BufferGeometry, Float32BufferAttribute, HemisphereLight, DirectionalLight, GridHelper, Vector3, SRGBColorSpace, DoubleSide
} from 'three';

/* ---------- colours come from the site's CSS tokens ---------- */
const probe = (() => { const c = document.createElement('canvas'); c.width = c.height = 1; return c.getContext('2d', { willReadFrequently: true }); })();
function token(el, name, fallback) {
  const v = getComputedStyle(el).getPropertyValue(name).trim() || fallback;
  probe.clearRect(0, 0, 1, 1); probe.fillStyle = fallback; probe.fillStyle = v; probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  return new Color().setRGB(d[0] / 255, d[1] / 255, d[2] / 255, SRGBColorSpace);
}
function palette(el) {
  return {
    bg: token(el, '--stage-bg', '#18223a'), grid: token(el, '--stage-grid', '#3a4760'), line: token(el, '--stage-line', '#d5dbe6'),
    arch: token(el, '--stage-arch', '#e4e8ef'), struct: token(el, '--stage-struct', '#9aa6ba'), mep: token(el, '--stage-mep', '#8fc0e0'),
    pipe: token(el, '--stage-pipe', '#c9dcec'), glass: token(el, '--stage-glass', '#a9c2dc'), accent: token(el, '--stage-accent', '#f08a3c'), ok: token(el, '--stage-ok', '#5cc48a')
  };
}

/* ---------- timing helpers ---------- */
const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const seg = (t, a, b) => ease((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;

/* ---------- a discipline = shared fill + edge materials, so a whole layer fades together ---------- */
function layer(color, line, o) {
  o = o || {};
  const fill = new MeshStandardMaterial({ color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0.05, transparent: true, opacity: 1, ...(o.side ? { side: o.side } : {}), polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const edge = new LineBasicMaterial({ color: line, transparent: true, opacity: o.edge ?? 0.55 });
  const L = { fill, edge, base: o.opacity ?? 1, baseEdge: o.edge ?? 0.55, set(k) { fill.opacity = L.base * k; edge.opacity = L.baseEdge * k; fill.depthWrite = fill.opacity > 0.6; fill.visible = edge.visible = k > 0.002; } };
  return L;
}
function solid(geo, L, edges) {
  const m = new Mesh(geo, L.fill);
  if (edges !== false) m.add(new LineSegments(new EdgesGeometry(geo, 25), L.edge));
  return m;
}
/* a box whose origin sits on its base (grows upward) or at one end (grows along x or z) */
function box(w, h, d, L, anchor) {
  const g = new BoxGeometry(w, h, d);
  if (anchor === 'base') g.translate(0, h / 2, 0);
  if (anchor === 'x') g.translate(w / 2, 0, 0);
  if (anchor === 'z') g.translate(0, 0, d / 2);
  return solid(g, L);
}
function tube(r, len, L, axis, seg) {
  const g = new CylinderGeometry(r, r, len, seg || 14, 1);
  if (axis === 'x') { g.rotateZ(Math.PI / 2); g.translate(len / 2, 0, 0); }
  else if (axis === 'z') { g.rotateX(Math.PI / 2); g.translate(0, 0, len / 2); }
  else g.translate(0, len / 2, 0);
  return solid(g, L, false);
}

/* ---------- the stage: renderer, camera orbit, timeline, controls ---------- */
const scenes = {};
function mount(el, kind) {
  const def = scenes[kind]; if (!def || el.dataset.bim3dOn) return false;
  let renderer;
  try {
    const probeCanvas = document.createElement('canvas');
    if (!(probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl'))) return false;
    renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  } catch (e) { return false; }
  el.dataset.bim3dOn = '1';
  const C = palette(el);
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new Scene(); scene.background = C.bg.clone();
  const camera = new PerspectiveCamera(32, 4 / 3, 0.5, 400);
  scene.add(new HemisphereLight(0xffffff, C.bg, 1.55));
  const sun = new DirectionalLight(0xffffff, 1.9); sun.position.set(14, 26, 10); scene.add(sun);
  const fillLight = new DirectionalLight(0xffffff, 0.45); fillLight.position.set(-16, 8, -12); scene.add(fillLight);
  const S = def(C, scene);
  const grid = new GridHelper(S.grid || 60, (S.grid || 60) / 2, C.grid, C.grid); grid.material.transparent = true; grid.material.opacity = 0.55; grid.position.y = S.gridY || 0; scene.add(grid);
  scene.fog = new Fog(C.bg, S.cam.r * 1.1, S.cam.r * 2.6);
  const total = S.steps.reduce((n, s) => n + s[1], 0) + (S.tail || 0);
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* controls, written once; only the progress fill and caption change while playing */
  el.classList.add('stage'); el.classList.remove('artbox');
  el.innerHTML = '<div class="stage__view"></div><div class="stage__bar"><p class="stage__cap" aria-live="off"><span class="stage__n"></span><span class="stage__t"></span></p>' +
    '<div class="stage__steps" aria-hidden="true">' + S.steps.map(() => '<span><i></i></span>').join('') + '</div>' +
    '<button class="stage__btn" type="button" aria-label="Pause animation"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="i-pause" d="M4 3h3v10H4zM9 3h3v10H9z"/><path class="i-play" d="M4 2.5v11l9-5.5z"/></svg></button></div>' +
    '<p class="visually-hidden">' + S.alt + '</p>';
  const view = el.querySelector('.stage__view'); view.appendChild(renderer.domElement); renderer.domElement.setAttribute('aria-hidden', 'true');
  const cn = el.querySelector('.stage__n'), ct = el.querySelector('.stage__t'), bars = [...el.querySelectorAll('.stage__steps i')], btn = el.querySelector('.stage__btn');

  let t = reduce ? (S.still ?? total - (S.tail || 0) - 0.01) : 0, playing = !reduce, visible = false, raf = 0, last = 0, shownStep = -1, shownText = '';
  function frame(now) {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    if (playing) t = (t + dt) % total;
    draw();
    if (playing && visible && !document.hidden) raf = requestAnimationFrame(frame); else last = 0;
  }
  function draw() {
    let acc = 0, i = 0, p = 1;
    for (; i < S.steps.length; i++) { const d = S.steps[i][1]; if (t < acc + d) { p = (t - acc) / d; break; } acc += d; }
    if (i >= S.steps.length) { i = S.steps.length - 1; p = 1; }
    const a = S.cam.a0 + t * S.cam.speed + (S.cam.sway ? Math.sin(t * 0.35) * S.cam.sway : 0);
    const r = S.cam.r * (S.cam.zoom ? S.cam.zoom(t) : 1);
    camera.position.set(S.cam.target.x + Math.cos(a) * r, S.cam.target.y + S.cam.h * (S.cam.zoom ? S.cam.zoom(t) : 1), S.cam.target.z + Math.sin(a) * r);
    camera.lookAt(S.cam.target);
    S.update(t, total);
    renderer.render(scene, camera);
    const text = S.label ? S.label(t, i) : S.steps[i][0];
    if (i !== shownStep || text !== shownText) { cn.textContent = String(i + 1).padStart(2, '0'); ct.textContent = text; shownStep = i; shownText = text; }
    bars.forEach((b, k) => { b.style.transform = 'scaleX(' + (k < i ? 1 : k === i ? clamp(p) : 0).toFixed(3) + ')'; });
  }
  function kick() { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
  function size() {
    const w = view.clientWidth, h = view.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < 1.1 ? 40 : 32; camera.updateProjectionMatrix(); draw();
  }
  btn.addEventListener('click', () => {
    playing = !playing; el.classList.toggle('is-paused', !playing);
    btn.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation'); kick();
  });
  if (!playing) { el.classList.add('is-paused'); btn.setAttribute('aria-label', 'Play animation'); }
  new ResizeObserver(size).observe(view);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }, { rootMargin: '80px' }).observe(el);
  document.addEventListener('visibilitychange', kick);
  size();
  return true;
}

/* ============ 1. Federated model: structure, architecture and MEP come together ============ */
scenes.federate = (C, scene) => {
  const root = new Group(); scene.add(root);
  const ST = layer(C.struct, C.line), AR = layer(C.arch, C.line, { edge: 0.4 }), GL = layer(C.glass, C.line, { opacity: 0.42, edge: 0.5, side: DoubleSide, rough: 0.2, metal: 0.1 });
  const ME = layer(C.mep, C.line, { edge: 0.35 }), PI = layer(C.pipe, C.line, { edge: 0.3 }), HI = layer(C.accent, C.accent, { edge: 0.8 });
  const W = 18, D = 11, H = 3.6, N = 3, xs = [-9, -3, 3, 9], zs = [-5.5, 0, 5.5];
  const cols = [], slabs = [], panels = [], ducts = [], pipes = [];
  const base = box(W + 1.2, 0.35, D + 1.2, ST, 'base'); base.position.y = -0.35; root.add(base);
  for (let l = 0; l < N; l++) {
    xs.forEach(x => zs.forEach(z => { const c = box(0.45, H - 0.3, 0.45, ST, 'base'); c.position.set(x, l * H, z); root.add(c); cols.push([c, l]); }));
    const s = box(W + 0.6, 0.3, D + 0.6, ST, 'base'); s.position.y = (l + 1) * H - 0.3; root.add(s); slabs.push([s, l]);
    /* curtain wall, one panel per bay, on all four sides */
    for (let i = 0; i < 3; i++) for (const side of [-1, 1]) {
      const p = box(5.9, H - 0.4, 0.08, GL, 'base'); p.position.set(xs[i] + 3, l * H + 0.05, side * (D / 2 + 0.3)); p.userData = { out: new Vector3(0, 0, side * 2.2), l }; root.add(p); panels.push(p);
    }
    for (let i = 0; i < 2; i++) for (const side of [-1, 1]) {
      const p = box(0.08, H - 0.4, 5.4, GL, 'base'); p.position.set(side * (W / 2 + 0.3), l * H + 0.05, zs[i] + 2.75); p.userData = { out: new Vector3(side * 2.2, 0, 0), l }; root.add(p); panels.push(p);
    }
    /* MEP below each slab: a supply main, branches, two pipes and a cable tray */
    const y = (l + 1) * H - 0.95;
    const main = box(15, 0.55, 1.0, ME, 'x'); main.position.set(-7.5, y, 1.8); root.add(main); ducts.push([main, l, 0]);
    [-4.5, 0, 4.5].forEach((x, k) => { const b = box(0.55, 0.38, 3.2, ME, 'z'); b.position.set(x, y - 0.05, 2.3); root.add(b); ducts.push([b, l, 0.25 + k * 0.12]); });
    [-2.2, -2.8].forEach((z, k) => { const p = tube(0.11, 15, PI, 'x'); p.position.set(-7.5, y + 0.15, z); root.add(p); pipes.push([p, l, k * 0.1]); });
    const tray = box(15, 0.1, 0.6, PI, 'x'); tray.position.set(-7.5, y + 0.3, -4.1); root.add(tray); pipes.push([tray, l, 0.2]);
  }
  /* risers through the core */
  const core = box(3.2, N * H + 1.2, 3.2, AR, 'base'); core.position.set(-6, 0, -2.5); root.add(core);
  const riser = box(0.9, N * H, 0.9, ME, 'base'); riser.position.set(-4.0, 0, 0.6); root.add(riser);
  const roof = box(W + 0.6, 0.9, 0.2, AR, 'base'); roof.position.set(0, N * H, D / 2 + 0.2); root.add(roof);
  const roof2 = roof.clone(); roof2.position.z = -(D / 2 + 0.2); root.add(roof2);
  const plant = box(4.5, 1.6, 3, AR, 'base'); plant.position.set(4, N * H, -1); root.add(plant);
  panels.forEach(p => { p.userData.home = p.position.clone(); });
  const glow = box(15.2, 0.6, 1.1, HI, 'x'); glow.position.set(-7.6, 0, 1.8); root.add(glow);

  const steps = [['Structure', 4.2], ['Architecture', 3.6], ['MEP services', 3.8], ['Federated model', 5.4]];
  return {
    steps, tail: 0.9, still: 15.6, grid: 70, cam: { target: new Vector3(0, 4.6, 0), r: 38, h: 15, a0: 0.55, speed: 0.045, sway: 0.08 },
    alt: 'Animated 3D model: the structure of a three-storey building rises, the facade closes around it, then ducts, pipes and cable trays run below each floor. The facade then turns see-through to show every discipline in one federated model.',
    update(t, total) {
      const out = 1 - seg(t, total - 0.9, total);
      cols.forEach(([c, l]) => { c.scale.y = Math.max(0.001, seg(t, 0.2 + l * 1.1, 1.0 + l * 1.1)); });
      slabs.forEach(([s, l]) => { const k = seg(t, 0.8 + l * 1.1, 1.4 + l * 1.1); s.position.y = (l + 1) * H - 0.3 + (1 - k) * 3; s.visible = k > 0; });
      base.scale.y = Math.max(0.001, seg(t, 0, 0.4));
      const tA = 4.2;
      panels.forEach((p, i) => { const d = tA + p.userData.l * 0.7 + (i % 10) * 0.06, k = seg(t, d, d + 0.9); p.visible = k > 0; p.position.copy(p.userData.home).addScaledVector(p.userData.out, 1 - k); });
      [core, roof, roof2, plant].forEach((m, i) => { m.scale.y = Math.max(0.001, seg(t, tA + 0.3 + i * 0.25, tA + 1.6 + i * 0.25)); });
      const tM = 7.8;
      ducts.forEach(([d, l, dl]) => { const k = seg(t, tM + l * 0.75 + dl, tM + 1.3 + l * 0.75 + dl); if (d.geometry.parameters.width > 2) d.scale.x = Math.max(0.001, k); else d.scale.z = Math.max(0.001, k); });
      pipes.forEach(([p, l, dl]) => { p.scale.x = Math.max(0.001, seg(t, tM + 0.4 + l * 0.75 + dl, tM + 1.6 + l * 0.75 + dl)); });
      riser.scale.y = Math.max(0.001, seg(t, tM, tM + 2.2));
      /* the duct being placed glows in the accent colour */
      const gl = Math.floor(clamp((t - tM) / 2.25) * 3 - 0.0001);
      const gk = t > tM && t < tM + 3 ? Math.sin(((t - tM) % 0.75) / 0.75 * Math.PI) : 0;
      glow.position.y = (Math.max(0, gl) + 1) * H - 0.97; glow.scale.x = Math.max(0.001, seg(t, tM + gl * 0.75, tM + 1.3 + gl * 0.75)); HI.set(gk * 0.55 * out);
      /* federated view: facade and architecture go see-through */
      const f = seg(t, 11.8, 13.2);
      GL.set(lerp(1, 0.22, f) * out); AR.set(lerp(1, 0.28, f) * out); ST.set(out); ME.set(out); PI.set(out);
    }
  };
};

/* ============ 2. LOD 100 to LOD 400 on an air handling unit and its ductwork ============ */
scenes.lod = (C, scene) => {
  const root = new Group(); root.position.x = -3; scene.add(root);
  const MS = layer(C.glass, C.line, { opacity: 0.3, edge: 0.75, side: DoubleSide }), G2 = layer(C.arch, C.line, { edge: 0.5 });
  const AH = layer(C.arch, C.line, { edge: 0.45 }), AH2 = layer(C.struct, C.line, { edge: 0.45 }), DU = layer(C.mep, C.line, { edge: 0.4 }), PI = layer(C.pipe, C.line, { edge: 0.3 });
  const FB = layer(C.accent, C.accent, { edge: 0.9 }), HG = layer(C.struct, C.line, { edge: 0.4 });
  const L1 = new Group(), L2 = new Group(), L3 = new Group(), L4 = new Group(); root.add(L1, L2, L3, L4);
  /* LOD 100: one massing volume for the plant and its route */
  L1.add(box(6, 2.6, 2.8, MS, 'base'), (() => { const m = box(9, 1.2, 1.6, MS, 'x'); m.position.set(3, 1.4, 0); return m; })());
  /* LOD 200: generic objects at approximate size */
  L2.add(box(5.6, 2.3, 2.4, G2, 'base'));
  const d2 = box(9, 0.9, 1.2, G2, 'x'); d2.position.set(2.8, 1.5, 0); L2.add(d2);
  const p2 = box(0.4, 0.4, 3, G2, 'z'); p2.position.set(-1.6, 0.6, 1.2); L2.add(p2);
  /* LOD 300: accurate unit sections, duct with transition and drop, pipe connections */
  [[-2.8, 1.3, AH], [-1.5, 1.4, AH2], [-0.1, 1.2, AH], [1.2, 1.4, AH2]].forEach(([x, w, L]) => { const s = box(w - 0.06, 2.2, 2.3, L, 'base'); s.position.x = x + w / 2; s.position.y = 0.18; L3.add(s); });
  const plinth = box(5.8, 0.18, 2.5, HG, 'base'); plinth.position.x = 0; L3.add(plinth);
  const tr = new CylinderGeometry(0.62, 0.95, 1.2, 4, 1); tr.rotateZ(Math.PI / 2); tr.rotateX(Math.PI / 4); tr.translate(3.2, 1.5, 0);
  L3.add(solid(tr, DU));
  const da = box(4.4, 0.8, 1.0, DU, 'x'); da.position.set(3.8, 1.5, 0); L3.add(da);
  const dv = box(0.8, 1.4, 1.0, DU); dv.position.set(8.6, 2.0, 0); L3.add(dv);
  const db = box(3.4, 0.8, 1.0, DU, 'x'); db.position.set(8.2, 2.5, 0); L3.add(db);
  [[0.6, 0.18], [1.05, -0.18]].forEach(([y, dz]) => { const p = tube(0.09, 3.2, PI, 'z'); p.position.set(-1.0 + dz, y, 1.15); L3.add(p); const r = tube(0.09, 2.6, PI); r.position.set(-1.0 + dz, y, 4.35); L3.add(r); });
  /* LOD 400: hangers, flanges, a valve and spool tags for fabrication */
  const flanges = [];
  [4.2, 5.6, 7.0, 9.2, 10.6].forEach(x => { const y = x < 8.5 ? 1.5 : 2.5; const f = box(0.08, 1.0, 1.2, FB); f.position.set(x, y, 0); L4.add(f); flanges.push(f); });
  [4.9, 7.6, 10.0].forEach(x => {
    const y = x < 8.5 ? 1.5 : 2.5;
    const strut = box(0.12, 0.1, 1.6, HG); strut.position.set(x, y - 0.48, 0); L4.add(strut);
    [-0.72, 0.72].forEach(z => { const rod = tube(0.025, 4.2 - y, HG); rod.position.set(x, y - 0.48, z); L4.add(rod); });
  });
  const valve = box(0.3, 0.3, 0.3, FB); valve.position.set(-1.18, 0.6, 2.6); L4.add(valve);
  const wheel = new Mesh(new TorusGeometry(0.2, 0.03, 8, 20), FB.fill); wheel.position.set(-1.18, 0.95, 2.6); wheel.rotation.x = Math.PI / 2; L4.add(wheel);
  const ceiling = box(14, 0.05, 4, layer(C.arch, C.line, { opacity: 0.12, edge: 0.25 }), 'base'); ceiling.position.set(3.5, 4.2, 0); L4.add(ceiling);

  const steps = [['LOD 100: massing', 3.4], ['LOD 200: generic objects', 3.4], ['LOD 300: accurate geometry', 3.8], ['LOD 400: fabrication detail', 5]];
  return {
    steps, tail: 0.8, still: 15.4, grid: 50, cam: { target: new Vector3(1.4, 1.6, 0), r: 24, h: 9.5, a0: 0.75, speed: 0.04, sway: 0.12 },
    alt: 'Animated 3D model of an air handling unit and its ductwork. It starts as a massing block at LOD 100, becomes generic objects at LOD 200, accurate geometry at LOD 300, and gains hangers, flanges and a valve for fabrication at LOD 400.',
    update(t, total) {
      const out = 1 - seg(t, total - 0.8, total);
      const k1 = seg(t, 0, 0.8) * (1 - seg(t, 3.0, 3.8)), k2 = seg(t, 3.0, 3.8) * (1 - seg(t, 6.4, 7.2)), k3 = seg(t, 6.4, 7.4), k4 = seg(t, 10.6, 11.6);
      MS.set(k1); G2.set(k2); [AH, AH2, DU, PI].forEach(L => L.set(k3 * out)); HG.set(k4 * out);
      FB.set(k4 * out * (0.75 + 0.25 * Math.sin(t * 3)));
      L1.position.y = (1 - seg(t, 0, 0.8)) * 1.5;
      L4.children.forEach((m, i) => { m.visible = k4 > 0 && t > 10.6 + i * 0.05; });
    }
  };
};

/* ============ 3. Clash detection: found, assigned, resolved ============ */
scenes.clash = (C, scene) => {
  const root = new Group(); scene.add(root);
  const ST = layer(C.struct, C.line), SL = layer(C.arch, C.line, { opacity: 0.07, edge: 0.22, side: DoubleSide }), DU = layer(C.mep, C.line, { edge: 0.45 }), PI = layer(C.pipe, C.line, { edge: 0.3 });
  const HI = layer(C.accent, C.accent, { edge: 1 }), RG = layer(C.accent, C.accent, { edge: 1 }), OK = layer(C.ok, C.ok, { edge: 1 }), SW = layer(C.accent, C.accent, { opacity: 0.16, edge: 0.6, side: DoubleSide });
  const sGroup = new Group(), mGroup = new Group(); root.add(sGroup, mGroup);
  /* steel I-beam along z, columns, slab above */
  const I = new Shape(); const bf = 0.32, dd = 0.62, tf = 0.05, tw = 0.03;
  I.moveTo(-bf / 2, -dd / 2); I.lineTo(bf / 2, -dd / 2); I.lineTo(bf / 2, -dd / 2 + tf); I.lineTo(tw / 2, -dd / 2 + tf); I.lineTo(tw / 2, dd / 2 - tf); I.lineTo(bf / 2, dd / 2 - tf); I.lineTo(bf / 2, dd / 2);
  I.lineTo(-bf / 2, dd / 2); I.lineTo(-bf / 2, dd / 2 - tf); I.lineTo(-tw / 2, dd / 2 - tf); I.lineTo(-tw / 2, -dd / 2 + tf); I.lineTo(-bf / 2, -dd / 2 + tf); I.closePath();
  [0, -5.2, 5.2].forEach(x => { const g = new ExtrudeGeometry(I, { depth: 10, bevelEnabled: false }); g.translate(0, 3.4, -5); const b = solid(g, ST); b.position.x = x; sGroup.add(b); });
  [[-5.2, -5], [5.2, -5], [-5.2, 5], [5.2, 5], [0, -5], [0, 5]].forEach(([x, z]) => { const c = box(0.35, 3.7, 0.35, ST, 'base'); c.position.set(x, 0, z); sGroup.add(c); });
  const slab = box(11.4, 0.22, 10.4, SL, 'base'); slab.position.y = 3.72; sGroup.add(slab);
  /* duct along x at beam height: it runs straight through the middle beam */
  const dl = box(5.0, 0.55, 0.9, DU, 'x'); dl.position.set(-6.2, 3.35, 0.8); mGroup.add(dl);
  const dr = box(5.0, 0.55, 0.9, DU, 'x'); dr.position.set(1.2, 3.35, 0.8); mGroup.add(dr);
  const mid = box(2.4, 0.55, 0.9, DU, 'x'); mid.position.set(-1.2, 3.35, 0.8); mGroup.add(mid);
  const hot = box(0.9, 0.62, 0.96, HI); hot.position.set(0, 3.35, 0.8); mGroup.add(hot);
  /* the reroute drops under the beam flange */
  const rr = new Group(); mGroup.add(rr);
  const v1 = box(0.6, 0.95, 0.9, DU); v1.position.set(-0.9, 3.0, 0.8); const v2 = v1.clone(); v2.position.x = 0.9;
  const low = box(2.4, 0.55, 0.9, DU, 'x'); low.position.set(-1.2, 2.55, 0.8); rr.add(v1, v2, low);
  const pipe = tube(0.08, 12, PI, 'x'); pipe.position.set(-6, 2.6, -1.6); mGroup.add(pipe);
  const tray = box(12, 0.08, 0.5, PI, 'x'); tray.position.set(-6, 2.95, -3.0); mGroup.add(tray);
  /* clash test sweep and the issue marker */
  const sweep = new Mesh(new PlaneGeometry(10.5, 4.2), SW.fill); sweep.rotation.y = Math.PI / 2; sweep.position.y = 2.1; root.add(sweep);
  const ring = new Mesh(new TorusGeometry(0.75, 0.04, 10, 48), RG.fill); ring.position.set(0, 3.35, 0.8); ring.rotation.y = Math.PI / 2; root.add(ring);
  const ringOk = new Mesh(new TorusGeometry(0.75, 0.04, 10, 48), OK.fill); ringOk.position.copy(ring.position); ringOk.rotation.y = Math.PI / 2; root.add(ringOk);
  const pin = new Mesh(new SphereGeometry(0.16, 16, 12), HI.fill); root.add(pin);
  const stem = new Mesh(new CylinderGeometry(0.02, 0.02, 1.4, 6), HI.fill); root.add(stem);

  const steps = [['Federate the models', 3], ['Run the clash test', 3], ['Clash 0142: duct through beam', 3.4], ['Rerouted and resolved', 3.8]];
  return {
    steps, tail: 0.8, still: 12.6, grid: 40, cam: { target: new Vector3(-0.3, 2.7, 0.4), r: 17.5, h: 5.6, a0: 0.95, speed: 0.035, sway: 0.16, zoom: t => 1 - 0.16 * seg(t, 6, 7.2) * (1 - seg(t, 10.8, 12.4)) },
    alt: 'Animated 3D coordination model. A steel frame and an MEP model are federated, a clash test sweeps through, and a duct that runs through a steel beam is flagged as clash 0142. The duct is then rerouted under the beam and the issue turns green as resolved.',
    update(t, total) {
      const out = 1 - seg(t, total - 0.8, total);
      const a = seg(t, 0, 1.6), b = seg(t, 0.6, 2.4);
      sGroup.position.y = (1 - a) * 4; mGroup.position.x = (1 - b) * -9;
      ST.set(a * out); SL.set(a * out); DU.set(b * out); PI.set(b * out);
      const sx = lerp(-7, 7, clamp((t - 3) / 2.6)); sweep.position.x = sx; SW.set(t > 3 && t < 5.8 ? Math.sin(clamp((t - 3) / 2.6) * Math.PI) : 0);
      const found = t > 4.6 && t < 9.4, solved = seg(t, 9.6, 11.2);
      hot.visible = found; HI.set(found ? (0.7 + 0.3 * Math.sin(t * 7)) * out : 0);
      ring.visible = found; const pulse = ((t - 4.6) % 1.1) / 1.1; ring.scale.setScalar(0.6 + pulse * 1.1); RG.set(found ? (1 - pulse * 0.7) * out : 0);
      pin.visible = stem.visible = t > 6 && t < 9.6; const pk = seg(t, 6, 6.6); pin.position.set(0, 3.35 + 0.6 + pk * 0.9, 0.8); stem.position.set(0, 3.35 + 0.3 + pk * 0.45, 0.8); stem.scale.y = Math.max(0.01, pk);
      mid.visible = solved < 1; mid.scale.y = Math.max(0.001, 1 - solved); mid.position.y = 3.35 - solved * 0.4;
      rr.visible = solved > 0; rr.children.forEach((m, i) => { m.scale.setScalar(Math.max(0.001, seg(t, 9.8 + i * 0.25, 10.8 + i * 0.25))); });
      ringOk.visible = t > 10.8; OK.set(seg(t, 10.8, 11.4) * out); ringOk.scale.setScalar(1 + 0.08 * Math.sin(t * 2));
    }
  };
};

/* ============ 4. Scan to BIM: point cloud to model ============ */
scenes.scan = (C, scene) => {
  const root = new Group(); scene.add(root);
  const WA = layer(C.arch, C.line, { edge: 0.5 }), CO = layer(C.struct, C.line), FL = layer(C.struct, C.line, { opacity: 0.55, edge: 0.3 }), SC = layer(C.accent, C.accent, { edge: 1 });
  const RW = 11, RD = 7.5, RH = 3.3, T = 0.25;
  /* the room as it will be modelled: walls with window and door openings, two columns, a downstand beam */
  const parts = [];
  const add = (m, order) => { root.add(m); parts.push([m, order]); return m; };
  const fl = box(RW, 0.12, RD, FL, 'base'); fl.position.y = -0.12; add(fl, 0);
  const back = box(RW, RH, T, WA, 'base'); back.position.z = -RD / 2; add(back, 1);
  const left = box(T, RH, RD, WA, 'base'); left.position.x = -RW / 2; add(left, 2);
  [[-RW / 2 + 1.0, 2.0], [-1.2, 2.4], [3.8, 3.4]].forEach(([x, w], i) => { const p = box(w, RH, T, WA, 'base'); p.position.set(x, 0, RD / 2); add(p, 3); });
  [[-1.75, 1.6], [2.5, 1.2]].forEach(([x, w]) => { const s = box(w + 0.02, 0.9, T, WA, 'base'); s.position.set(x, 0, RD / 2); add(s, 3); const h = box(w + 0.02, 0.6, T, WA, 'base'); h.position.set(x, RH - 0.6, RD / 2); add(h, 3); });
  const right = box(T, RH, RD - 1.4, WA, 'base'); right.position.set(RW / 2, 0, -0.7); add(right, 4);
  [[-1.8, -0.8], [2.2, -0.8]].forEach(([x, z]) => { const c = box(0.45, RH, 0.45, CO, 'base'); c.position.set(x, 0, z); add(c, 5); });
  const beam = box(RW, 0.5, 0.35, CO, 'base'); beam.position.set(0, RH - 0.5, -0.8); add(beam, 6);
  /* sample points on the same surfaces, plus clutter and noise that registration removes */
  const pts = [], col = [], ang = [], noise = [], ncol = [];
  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const surf = (n, f) => { for (let i = 0; i < n; i++) { const p = f(rnd(), rnd()); p[0] += (rnd() - 0.5) * 0.03; p[1] += (rnd() - 0.5) * 0.03; p[2] += (rnd() - 0.5) * 0.03; pts.push(p); } };
  const openings = (x, y) => (x > -2.55 && x < -0.95 && y > 0.9 && y < RH - 0.6) || (x > 1.9 && x < 3.1 && y > 0.9 && y < RH - 0.6);
  surf(7000, (u, v) => [lerp(-RW / 2, RW / 2, u), 0, lerp(-RD / 2, RD / 2, v)]);
  surf(4200, (u, v) => [lerp(-RW / 2, RW / 2, u), v * RH, -RD / 2 + T / 2]);
  surf(3000, (u, v) => [-RW / 2 + T / 2, v * RH, lerp(-RD / 2, RD / 2, u)]);
  surf(2400, (u, v) => [RW / 2 - T / 2, v * RH, lerp(-RD / 2, RD / 2 - 1.4, u)]);
  for (let i = 0; i < 4200; i++) { const x = lerp(-RW / 2, RW / 2, rnd()), y = rnd() * RH; if (!openings(x, y) && !(x > -0.1 && x < 1.0 && y < 2.2)) pts.push([x, y, RD / 2 - T / 2]); }
  [[-1.8, -0.8], [2.2, -0.8]].forEach(([cx, cz]) => surf(900, (u, v) => { const s = Math.floor(u * 4), w = (u * 4) % 1, h = 0.225; const o = [[w * 0.45 - h, -h], [h, w * 0.45 - h], [h - w * 0.45, h], [-h, h - w * 0.45]][s]; return [cx + o[0], v * RH, cz + o[1]]; }));
  surf(1600, (u, v) => [lerp(-RW / 2, RW / 2, u), RH - 0.5 + (v < 0.5 ? 0 : (v - 0.5) * 1.0), -0.8 + (v < 0.5 ? (v * 2 - 0.5) * 0.35 : 0.175)]);
  pts.forEach(p => { const a = Math.atan2(p[2] - 0.6, p[0] - 0.4); ang.push(a); });
  const order = pts.map((p, i) => i).sort((a, b) => ang[a] - ang[b]);
  const pos = new Float32Array(pts.length * 3), cols = new Float32Array(pts.length * 3);
  order.forEach((idx, k) => { const p = pts[idx]; pos.set(p, k * 3); const s = 0.55 + rnd() * 0.45 - (p[1] < 0.05 ? 0.12 : 0); cols.set([C.line.r * s, C.line.g * s, C.line.b * s], k * 3); });
  const cg = new BufferGeometry(); cg.setAttribute('position', new Float32BufferAttribute(pos, 3)); cg.setAttribute('color', new Float32BufferAttribute(cols, 3));
  const cm = new PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 1, depthWrite: false });
  const cloud = new Points(cg, cm); root.add(cloud);
  for (let i = 0; i < 2600; i++) { const r = 6 + rnd() * 5, a = rnd() * Math.PI * 2; noise.push(Math.cos(a) * r, rnd() * 4, Math.sin(a) * r); ncol.push(C.line.r * 0.6, C.line.g * 0.6, C.line.b * 0.6); }
  for (let i = 0; i < 700; i++) { noise.push(lerp(-2, 2, rnd()) + 0.6, rnd() * 1.7, lerp(0.8, 2.4, rnd())); ncol.push(C.accent.r * 0.7, C.accent.g * 0.7, C.accent.b * 0.7); }
  const ng = new BufferGeometry(); ng.setAttribute('position', new Float32BufferAttribute(noise, 3)); ng.setAttribute('color', new Float32BufferAttribute(ncol, 3));
  const nm = new PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false }); const nz = new Points(ng, nm); root.add(nz);
  /* the scanner on its tripod */
  const scanner = new Group(); scanner.position.set(0.4, 0, 0.6); root.add(scanner);
  [0, 2.1, 4.2].forEach(a => { const leg = tube(0.025, 1.45, SC); leg.rotation.z = 0.32; leg.rotation.y = a; scanner.add(leg); });
  const head = box(0.26, 0.34, 0.26, SC, 'base'); head.position.y = 1.35; scanner.add(head);
  const beamLine = new Mesh(new BoxGeometry(6, 0.015, 0.015).translate(3, 0, 0), new MeshBasicMaterial({ color: C.accent, transparent: true, opacity: 0.85 })); beamLine.position.y = 1.5; scanner.add(beamLine);

  const steps = [['Laser scan on site', 4.2], ['Register and clean the cloud', 2.6], ['Model walls, columns and beam', 4.4], ['As-built model', 3]];
  return {
    steps, tail: 0.8, still: 13.6, grid: 44, cam: { target: new Vector3(0, 1.1, 0), r: 17.5, h: 10, a0: 1.05, speed: 0.035, sway: 0.1 },
    alt: 'Animated 3D Scan to BIM sequence. A laser scanner sweeps a room and builds a point cloud, stray points are cleaned away, then walls with window openings, two columns and a beam are modelled from the cloud until only the as-built model remains.',
    update(t, total) {
      const out = 1 - seg(t, total - 0.8, total);
      const sweepK = clamp(t / 4.0);
      cg.setDrawRange(0, Math.floor(pts.length * sweepK));
      scanner.rotation.y = -(-Math.PI + sweepK * Math.PI * 2) ; beamLine.visible = t < 4.1;
      SC.set(1 - seg(t, 4.2, 5.0)); scanner.visible = t < 5.1;
      nz.visible = t < 6.6; nm.opacity = 0.8 * Math.min(1, t * 2) * (1 - seg(t, 4.6, 6.4)); ng.setDrawRange(0, Math.floor(noise.length / 3 * sweepK));
      const m0 = 6.8;
      parts.forEach(([m, o]) => { m.scale.y = Math.max(0.001, seg(t, m0 + o * 0.5, m0 + o * 0.5 + 1)); m.visible = t > m0 + o * 0.5; });
      WA.set(out); CO.set(out); FL.set(out);
      cm.opacity = lerp(1, 0.45, seg(t, 7, 9)) * (1 - seg(t, 11.2, 12.4));
    }
  };
};

/* ============ 5. 4D sequence: foundations, frame, envelope, fit-out by week ============ */
scenes.sequence = (C, scene) => {
  const root = new Group(); scene.add(root);
  const FD = layer(C.struct, C.line, { edge: 0.4 }), ST = layer(C.struct, C.line), EN = layer(C.arch, C.line, { edge: 0.4 }), GL = layer(C.glass, C.line, { opacity: 0.5, edge: 0.45, side: DoubleSide, rough: 0.2 });
  const MP = layer(C.mep, C.line, { edge: 0.35 }), CR = layer(C.pipe, C.line, { edge: 0.5 }), NEW = layer(C.accent, C.accent, { edge: 1 });
  const W = 14, D = 9, H = 3.4, N = 5, xs = [-7, -2.33, 2.33, 7], zs = [-4.5, 0, 4.5];
  const items = []; /* [mesh, week, kind] */
  const put = (m, wk, how) => { root.add(m); items.push({ m, wk, how }); return m; };
  xs.forEach(x => zs.forEach(z => { const f = box(1.3, 0.6, 1.3, FD, 'base'); f.position.set(x, -0.6, z); put(f, 1 + ((xs.indexOf(x) * 3 + zs.indexOf(z)) % 6) * 0.38, 'y'); }));
  const gs = box(W + 1, 0.25, D + 1, FD, 'base'); put(gs, 3.6, 'y');
  for (let l = 0; l < N; l++) {
    const w0 = 5 + l * 2;
    xs.forEach((x, i) => zs.forEach(z => { const c = box(0.4, H - 0.28, 0.4, ST, 'base'); c.position.set(x, 0.25 + l * H, z); put(c, w0 + i * 0.12, 'y'); }));
    const s = box(W + 0.4, 0.28, D + 0.4, ST, 'base'); s.position.y = 0.25 + (l + 1) * H - 0.28; put(s, w0 + 1.2, 'drop');
    for (let i = 0; i < 3; i++) for (const side of [-1, 1]) { const p = box(4.5, H - 0.5, 0.08, i === 1 ? GL : EN, 'base'); p.position.set(xs[i] + 2.33, 0.35 + l * H, side * (D / 2 + 0.25)); put(p, 15 + l * 1.1 + i * 0.15, 'y'); }
    for (let i = 0; i < 2; i++) for (const side of [-1, 1]) { const p = box(0.08, H - 0.5, 4.3, EN, 'base'); p.position.set(side * (W / 2 + 0.25), 0.35 + l * H, zs[i] + 2.25); put(p, 15.4 + l * 1.1 + i * 0.15, 'y'); }
    const duct = box(11, 0.45, 0.8, MP, 'x'); duct.position.set(-5.5, 0.25 + (l + 1) * H - 0.85, 1.2); put(duct, 20.5 + l * 0.6, 'x');
  }
  const plant = box(4, 1.5, 3, EN, 'base'); plant.position.set(2.5, 0.25 + N * H, -1); put(plant, 23, 'y');
  /* tower crane */
  const crane = new Group(); crane.position.set(-11.5, 0, -8.5); root.add(crane);
  crane.add(box(0.7, 22, 0.7, CR, 'base'));
  const jib = new Group(); jib.position.y = 22; crane.add(jib);
  const arm = box(20, 0.5, 0.5, CR, 'x'); arm.position.x = -6; jib.add(arm); const cw = box(1.6, 1, 1, CR); cw.position.x = -8; jib.add(cw);
  const hook = tube(0.03, 7, CR); hook.position.set(9, -7, 0); jib.add(hook);
  const hi = box(1, 1, 1, NEW); hi.visible = false; root.add(hi);
  items.sort((a, b) => a.wk - b.wk);
  items.forEach(it => { it.home = it.m.position.clone(); });

  const WEEKS = 24, SEC = 0.62;
  const phases = [['Foundations', 1, 4], ['Frame', 5, 14], ['Envelope', 15, 20], ['Fit-out and plant', 21, 24]];
  const steps = phases.map(p => [p[0], (p[2] - p[1] + 1) * SEC]);
  return {
    steps, tail: 2.2, still: WEEKS * SEC + 1, grid: 70, cam: { target: new Vector3(0, 8.5, 0), r: 56, h: 20, a0: 0.6, speed: 0.03, sway: 0.08 },
    alt: 'Animated 4D construction sequence of a five-storey building over 24 weeks: footings and ground slab, then the frame floor by floor, then the facade, and finally ductwork and roof plant, with a tower crane turning above the site.',
    label(t) { const w = Math.min(WEEKS, Math.floor(t / SEC) + 1); const p = phases.find(p => w >= p[1] && w <= p[2]) || phases[3]; return 'Week ' + String(w).padStart(2, '0') + ' of ' + WEEKS + ': ' + p[0]; },
    update(t, total) {
      const wk = t / SEC + 1, out = 1 - seg(t, total - 0.8, total);
      [FD, ST, EN, GL, MP, CR].forEach(L => L.set(out));
      let active = null;
      items.forEach(it => {
        const k = clamp((wk - it.wk) / 1.2);
        it.m.visible = k > 0;
        if (it.how === 'y') it.m.scale.y = Math.max(0.001, ease(k));
        else if (it.how === 'x') it.m.scale.x = Math.max(0.001, ease(k));
        else { it.m.position.y = it.home.y + (1 - ease(k)) * 4; }
        if (k > 0 && k < 1) active = it;
      });
      jib.rotation.y = Math.sin(t * 0.25) * 0.7 + 0.5;
      if (active && active.how !== 'x') {
        const bb = active.m.geometry.parameters; hi.visible = true; hi.scale.set(bb.width + 0.05, bb.height + 0.05, bb.depth + 0.05);
        hi.position.copy(active.m.position); if (active.how === 'y' || active.how === 'drop') hi.position.y += (bb.height / 2) * (active.how === 'y' ? active.m.scale.y : 1);
        hi.scale.y *= active.how === 'y' ? Math.max(0.01, active.m.scale.y) : 1; NEW.set(0.5 * out);
      } else hi.visible = false;
    }
  };
};

window.BIM3D = { mount, kinds: Object.keys(scenes) };
document.dispatchEvent(new Event('bim3d:ready'));
