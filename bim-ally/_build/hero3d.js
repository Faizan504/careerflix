/* BIM Ally — procedural 3D hero scenes. <div class="stage" data-variant="tower|frame|mep|road|clash|sheets|scan|network"> */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const box = document.querySelector('.stage[data-variant]');
if (box) init(box);

function init(box) {
  const variant = box.dataset.variant;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, box.clientWidth / box.clientHeight, .1, 300);
  camera.position.set(20, 14, 22);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(box.clientWidth, box.clientHeight);
  box.prepend(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableZoom: false, enablePan: false, autoRotate: true, autoRotateSpeed: .9, minPolarAngle: .5, maxPolarAngle: 1.45 });
  controls.target.set(0, 4, 0);

  scene.add(new THREE.AmbientLight(0xffffff, .6));
  const sun = new THREE.DirectionalLight(0xffe2c4, 1.3); sun.position.set(10, 20, 8); scene.add(sun);
  const grid = new THREE.GridHelper(36, 36, 0x2f7fb8, 0x1d3242);
  grid.material.transparent = true; grid.material.opacity = .45; scene.add(grid);

  const C = { clay: 0xe0562b, sand: 0xf4efe6, blue: 0x4fb3ff, green: 0x3ddc84, red: 0xff3b30, yellow: 0xffc542 };
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...o });
  const pop = [];   // meshes to animate in
  const tickers = []; // per-frame callbacks
  const add = (m, parent = scene) => { parent.add(m); pop.push(m); return m; };
  const boxM = (w, h, d, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
  const tube = (pts, r, mat) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0), 64, r, 10, false), mat);
  const pulse = (pos, color = C.red) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 16), new THREE.MeshBasicMaterial({ color }));
    const ring = new THREE.Mesh(new THREE.RingGeometry(.3, .37, 32), new THREE.MeshBasicMaterial({ color, transparent: true, side: THREE.DoubleSide }));
    s.add(ring); s.position.set(...pos); s.visible = false; scene.add(s);
    setTimeout(() => s.visible = true, 2600);
    tickers.push(t => { const k = (Math.sin(t * 3 + pos[0]) + 1) / 2; ring.scale.setScalar(1 + k); ring.material.opacity = 1 - k; ring.lookAt(camera.position); });
  };

  const builders = {
    tower() {
      const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .14, side: THREE.DoubleSide });
      const edge = new THREE.LineBasicMaterial({ color: C.sand, transparent: true, opacity: .55 });
      for (let i = 0; i < 12; i++) {
        const k = 1 - i * .025, w = 6 * k, d = 5 * k, y = i;
        const g = new THREE.Group();
        g.add(boxM(w + .3, .12, d + .3, std(C.clay, { transparent: true, opacity: .8 }), 0, 0, 0));
        const sh = boxM(w, .92, d, glass, 0, .5, 0); g.add(sh);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(sh.geometry), edge); e.position.copy(sh.position); g.add(e);
        g.position.y = y; add(g);
      }
      controls.target.set(0, 6, 0);
    },
    frame() {
      const steel = std(C.clay, { metalness: .4 }), conc = std(0x8d9aa4);
      for (let lv = 0; lv < 5; lv++) {
        const y = lv * 2.2;
        add(boxM(10.4, .16, 7.4, std(0x5d6872, { transparent: true, opacity: .35 }), 0, y, 0));
        for (let x = -5; x <= 5; x += 2.5) for (let z = -3.5; z <= 3.5; z += 3.5) add(boxM(.3, 2.2, .3, lv < 2 ? conc : steel, x, y + 1.1, z));
        for (let z = -3.5; z <= 3.5; z += 3.5) add(boxM(10.3, .28, .2, steel, 0, y + 2.1, z));
        for (let x = -5; x <= 5; x += 2.5) add(boxM(.2, .28, 7.3, steel, x, y + 2.1, 0));
        // bracing
        const br = boxM(.12, 3.2, .12, std(C.sand), -3.75, y + 1.1, -3.5); br.rotation.z = .85; add(br);
      }
      controls.target.set(0, 5, 0);
    },
    mep() {
      const room = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(12, 6, 8)), new THREE.LineBasicMaterial({ color: C.sand, transparent: true, opacity: .35 }));
      room.position.y = 3; scene.add(room);
      add(boxM(11, .8, 1.2, std(C.blue), 0, 5, -2));                     // HVAC main duct
      for (let x = -4; x <= 4; x += 4) add(boxM(.6, .5, 3, std(C.blue), x, 5, -.1));
      add(tube([[-6, 4.2, 1], [-2, 4.2, 1], [0, 4.2, 2.5], [6, 4.2, 2.5]], .16, std(C.green)));  // plumbing
      add(tube([[-6, 4.6, 3], [6, 4.6, 3]], .12, std(C.red)));                                    // fire
      for (let x = -4.5; x <= 4.5; x += 3) add(tube([[x, 4.6, 3], [x, 3.6, 3]], .06, std(C.red)));
      add(boxM(11, .1, .6, std(C.yellow), 0, 5.6, 1.5));                  // cable tray
      add(tube([[3, 0, -3], [3, 6, -3]], .25, std(C.green)));            // riser
      pulse([0, 4.4, 2.4]); camera.position.set(12, 9, 13);
      controls.target.set(0, 3.5, 0);
    },
    road() {
      const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push(new THREE.Vector3(-14 + t * 28, 2.2 + Math.sin(t * Math.PI) * 1.4, Math.sin(t * Math.PI * 1.5) * 5)); }
      const curve = new THREE.CatmullRomCurve3(pts);
      const deck = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 1, 4, false), std(0x3b4a56)); deck.scale.y = .25; deck.position.y = 1.6; add(deck);
      const lane = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, .05, 6, false), new THREE.MeshBasicMaterial({ color: C.yellow })); lane.position.y = .1 + 2.2 * .25 + 1.15;
      for (let i = 1; i < 10; i++) { const p = curve.getPoint(i / 10); add(boxM(.6, p.y + .5, .6, std(C.clay), p.x, (p.y + .5) / 2, p.z)); }
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(36, 20, 30, 16), new THREE.MeshBasicMaterial({ color: 0x2f7fb8, wireframe: true, transparent: true, opacity: .25 }));
      ground.rotation.x = -Math.PI / 2; const pos = ground.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * .3) * .4 + Math.cos(pos.getY(i) * .4) * .3);
      scene.add(ground);
      add(tube([[-14, -.3, -6], [0, -.3, -7], [14, -.3, -5]], .2, std(C.green))); // utility line
      controls.target.set(0, 2, 0);
    },
    clash() {
      add(boxM(12, .9, .9, std(C.clay), 0, 4, 0));        // beam
      add(boxM(.9, 8, .9, std(C.clay), -5, 4, 0));
      add(boxM(.9, 8, .9, std(C.clay), 5, 4, 0));
      add(boxM(1.2, .8, 10, std(C.blue, { transparent: true, opacity: .85 }), 1.5, 4.1, 0)); // duct through beam
      add(tube([[-2, 4.2, -5], [-2, 4.2, 5]], .2, std(C.green)));
      add(tube([[-6, 3.2, 2], [6, 3.2, 2]], .12, std(C.red)));
      pulse([1.5, 4.6, 0]); pulse([-2, 4.6, 0]); camera.position.set(13, 9, 14);
      controls.target.set(0, 4, 0);
    },
    sheets() {
      const lineMat = new THREE.LineBasicMaterial({ color: 0x2f7fb8 });
      for (let i = 0; i < 6; i++) {
        const g = new THREE.Group();
        g.add(boxM(8.4, .04, 5.9, std(i % 2 ? 0xffffff : C.sand), 0, 0, 0));
        const pts = [];
        for (let k = 0; k < 9; k++) { const x = -3.6 + Math.random() * 7.2, z = -2.5 + Math.random() * 5; pts.push(new THREE.Vector3(x, .03, z), new THREE.Vector3(x + (Math.random() > .5 ? 1.6 : 0), .03, z + (Math.random() > .5 ? 0 : 1.6))); }
        g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
        g.add(boxM(2.2, .05, .9, std(C.clay), 2.9, .01, 2.3));   // title block
        g.position.y = i * .55 + .3; g.rotation.y = i * .09; add(g);
        tickers.push(t => g.rotation.y = i * .09 + Math.sin(t * .6 + i) * .05 * i);
      }
      controls.target.set(0, 1.8, 0); camera.position.set(14, 12, 14);
    },
    scan() {
      // point cloud that resolves into a room with a column and opening
      const N = 9000, pos = new Float32Array(N * 3), target = new Float32Array(N * 3), col = new Float32Array(N * 3);
      const c1 = new THREE.Color(C.blue), c2 = new THREE.Color(C.clay), tmp = new THREE.Color();
      for (let i = 0; i < N; i++) {
        let x, y, z; const f = Math.random();
        if (f < .25) { x = -6 + Math.random() * 12; y = 0; z = -4 + Math.random() * 8; }
        else if (f < .45) { x = -6; y = Math.random() * 6; z = -4 + Math.random() * 8; if (z > -1 && z < 1.5 && y < 4) { x = -6 + Math.random() * .1; z = -4; } }
        else if (f < .65) { x = -6 + Math.random() * 12; y = Math.random() * 6; z = -4; }
        else if (f < .8) { x = -6 + Math.random() * 12; y = 6; z = -4 + Math.random() * 8; }
        else { const a = Math.random() * Math.PI * 2; x = 2 + Math.cos(a) * .6; z = 0 + Math.sin(a) * .6; y = Math.random() * 6; }
        target.set([x + (Math.random() - .5) * .08, y, z + (Math.random() - .5) * .08], i * 3);
        pos.set([(Math.random() - .5) * 40, Math.random() * 20, (Math.random() - .5) * 40], i * 3);
        tmp.lerpColors(c1, c2, y / 6); col.set([tmp.r, tmp.g, tmp.b], i * 3);
      }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: .07, vertexColors: true }));
      scene.add(pts);
      const model = new THREE.Group();
      model.add(boxM(12, .1, 8, std(C.sand, { transparent: true, opacity: .0 }), 0, 0, 0));
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(12, 6, 8)), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
      wire.position.y = 3; model.add(wire); scene.add(model);
      const start = performance.now();
      tickers.push(() => {
        const k = Math.min((performance.now() - start) / 3200, 1), e = 1 - Math.pow(1 - k, 3);
        for (let i = 0; i < N * 3; i++) pos[i] += (target[i] - pos[i]) * .06 * e;
        geo.attributes.position.needsUpdate = true;
        wire.material.opacity = Math.max(0, (k - .6) * 1.6);
      });
      controls.target.set(0, 3, 0);
    },
    network() {
      const hub = add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), std(C.clay, { flatShading: true })));
      hub.position.y = 5;
      const colors = [C.sand, C.blue, C.green, C.yellow];
      const nodes = [];
      for (let i = 0; i < 26; i++) {
        const a = i / 26 * Math.PI * 2, r = 5 + (i % 3) * 2.2, y = 2 + (i % 5) * 1.6;
        const n = add(new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 16), std(colors[i % 4])));
        n.position.set(Math.cos(a) * r, y, Math.sin(a) * r); nodes.push(n);
      }
      const lp = []; nodes.forEach((n, i) => { if (i % 2 === 0) lp.push(hub.position.clone(), n.position.clone()); if (i % 3 === 0) lp.push(n.position.clone(), nodes[(i + 4) % nodes.length].position.clone()); });
      const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lp), new THREE.LineBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: .35 }));
      scene.add(lines);
      tickers.push(t => { hub.rotation.y = t * .5; hub.rotation.x = t * .3; nodes.forEach((n, i) => n.position.y += Math.sin(t * 1.5 + i) * .004); });
      controls.target.set(0, 4.5, 0);
    }
  };
  (builders[variant] || builders.tower)();

  // build-in animation
  pop.forEach((m, i) => {
    const y = m.position.y; m.position.y = y + 6; m.scale.setScalar(.001);
    if (window.gsap) { gsap.to(m.position, { y, duration: 1, delay: .3 + i * .05, ease: 'power3.out' }); gsap.to(m.scale, { x: 1, y: 1, z: 1, duration: .8, delay: .3 + i * .05, ease: 'back.out(1.5)' }); }
    else { m.position.y = y; m.scale.setScalar(1); }
  });

  if (window.ScrollTrigger) ScrollTrigger.create({ trigger: box, start: 'top 20%', end: 'bottom top', scrub: true, onUpdate: s => { scene.rotation.y = s.progress * 1.1; } });

  const clock = new THREE.Clock();
  (function loop() { const t = clock.getElapsedTime(); tickers.forEach(f => f(t)); controls.update(); renderer.render(scene, camera); requestAnimationFrame(loop); })();
  addEventListener('resize', () => { camera.aspect = box.clientWidth / box.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(box.clientWidth, box.clientHeight); });
}
