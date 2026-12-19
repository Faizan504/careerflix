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
  const person = (color, hat = false, sc = 1) => { // simple figure: body, head, optional hard hat
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.28, .7, 4, 12), std(color)); body.position.y = .65; g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 16), std(0xd9b38c)); head.position.y = 1.4; g.add(head);
    if (hat) { const h = new THREE.Mesh(new THREE.SphereGeometry(.26, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(C.yellow)); h.position.y = 1.47; g.add(h); }
    g.scale.setScalar(sc); return g;
  };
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
    /* ---------- page-specific scenes ---------- */
    facade() { // Architectural BIM: stepped tower, curtain wall, terraces, landscape
      const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .22, side: THREE.DoubleSide, metalness: .3 });
      const mull = std(C.sand), green = std(0x5aa469);
      add(boxM(12, .5, 9, std(0x8d9aa4), 0, .25, 0));                       // podium plinth
      const tiers = [[8, 6, 4], [6.5, 5, 4], [5, 4, 3]]; let y = .5;
      tiers.forEach(([w, d, h], ti) => {
        const g = new THREE.Group();
        g.add(boxM(w, h, d, glass, 0, h / 2, 0));
        for (let f = 0; f <= h; f++) g.add(boxM(w + .08, .08, d + .08, std(C.clay), 0, f, 0));       // floor bands
        for (let x = -w / 2; x <= w / 2 + .01; x += w / 8) { g.add(boxM(.05, h, .05, mull, x, h / 2, d / 2)); g.add(boxM(.05, h, .05, mull, x, h / 2, -d / 2)); }
        for (let z = -d / 2; z <= d / 2 + .01; z += d / 6) { g.add(boxM(.05, h, .05, mull, w / 2, h / 2, z)); g.add(boxM(.05, h, .05, mull, -w / 2, h / 2, z)); }
        if (ti < 2) g.add(boxM(w - tiers[ti + 1][0], .15, d * .9, green, (w - (w - tiers[ti + 1][0])) / 2, h + .08, 0)); // roof terrace planting
        g.position.y = y; add(g); y += h;
      });
      for (let k = 0; k < 9; k++) { // trees
        const a = k / 9 * Math.PI * 2, t = new THREE.Group();
        t.add(boxM(.15, .8, .15, std(0x7a5a3a), 0, .4, 0));
        const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(.6, 0), std(0x5aa469, { flatShading: true })); crown.position.y = 1.2; t.add(crown);
        t.position.set(Math.cos(a) * 7.5, .5, Math.sin(a) * 6); add(t);
      }
      controls.target.set(0, 5, 0); camera.position.set(20, 13, 20);
    },
    disciplines() { // BIM Services hub: exploded model, structure / MEP / envelope breathing apart and together
      const str = new THREE.Group(), mep = new THREE.Group(), env = new THREE.Group();
      for (let f = 0; f < 4; f++) {
        str.add(boxM(7, .15, 5, std(C.clay), 0, f * 1.6, 0));
        [[-3.3, -2.3], [3.3, -2.3], [-3.3, 2.3], [3.3, 2.3], [0, -2.3], [0, 2.3]].forEach(([x, z]) => str.add(boxM(.22, 1.6, .22, std(C.clay), x, f * 1.6 + .8, z)));
        mep.add(boxM(6, .35, .5, std(C.blue), 0, f * 1.6 + 1.2, -1));
        mep.add(tube([[-3, f * 1.6 + 1.1, 1], [3, f * 1.6 + 1.1, 1]], .1, std(C.green)));
        mep.add(boxM(6, .06, .35, std(C.yellow), 0, f * 1.6 + 1.35, .2));
      }
      const shell = new THREE.Mesh(new THREE.BoxGeometry(7.4, 6.4, 5.4), new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .16, side: THREE.DoubleSide }));
      shell.position.y = 3.2; env.add(shell);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(shell.geometry), new THREE.LineBasicMaterial({ color: C.sand })); e.position.y = 3.2; env.add(e);
      [str, mep, env].forEach(g => add(g));
      tickers.push(t => { const k = (Math.sin(t * .8) + 1) / 2 * 3.2; if (t > 2.5) { mep.position.y = k; env.position.y = k * 2; } });
      controls.target.set(0, 6, 0); camera.position.set(20, 14, 20);
    },
    gantt4d() { // BIM Management & 4D/5D: building grows as a playhead sweeps the programme; cost bars rise
      const floors = [], bars = [], costs = [];
      for (let f = 0; f < 10; f++) {
        const g = new THREE.Group();
        g.add(boxM(4, .12, 4, std(C.clay), 0, 0, 0));
        g.add(boxM(3.8, .85, 3.8, new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .2 }), 0, .5, 0));
        g.position.set(-4, f * 1, 0); g.scale.y = .001; scene.add(g); floors.push(g);
        const b = boxM(1.2 + (f % 3) * .5, .35, .1, std(f % 2 ? C.blue : C.sand), 1.5 + f * .55, 9.5 - f * .7, -3); scene.add(b); bars.push(b);
        const c = boxM(.45, 1, .45, std(C.green), 1.5 + f * .55, 0, 2.5); c.scale.y = .001; scene.add(c); costs.push(c);
      }
      const head = boxM(.06, 7.6, .06, new THREE.MeshBasicMaterial({ color: C.red }), 1.5, 6, -2.95); scene.add(head);
      const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(7.4, 8)), new THREE.LineBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: .5 }));
      frame.position.set(4.3, 6, -3.06); scene.add(frame);
      tickers.push(t => {
        const k = (t % 9) / 7.5; head.position.x = 1.5 + Math.min(k, 1) * 5.8;
        floors.forEach((g, i) => { const on = Math.min(Math.max((k * 10 - i) * 2, 0), 1); g.scale.y = Math.max(on, .001); });
        costs.forEach((c, i) => { const h = Math.min(Math.max(k * 10 - i, 0), 1) * (1 + i * .45); c.scale.y = Math.max(h, .001); c.position.y = h / 2; });
        bars.forEach((b, i) => b.material.emissive?.setHex(k * 10 > i ? 0x331100 : 0));
      });
      controls.target.set(1, 4.5, 0); camera.position.set(16, 11, 20); controls.autoRotateSpeed = .4;
    },
    twin() { // Digital Engineering: wireframe building with asset tags floating out to data labels
      const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(8, 8, 6, 4, 4, 3)), new THREE.LineBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: .45 }));
      shell.position.y = 4; scene.add(shell);
      for (let f = 1; f < 4; f++) add(boxM(8, .06, 6, new THREE.MeshBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: .08 }), 0, f * 2, 0));
      const cols = [C.clay, C.green, C.yellow, C.blue];
      for (let i = 0; i < 12; i++) {
        const p = [(i % 4 - 1.5) * 1.8, 1 + Math.floor(i / 4) * 2.4, (i % 3 - 1) * 1.6];
        const asset = new THREE.Mesh(new THREE.OctahedronGeometry(.28), std(cols[i % 4], { flatShading: true })); asset.position.set(...p); scene.add(asset);
        const out = new THREE.Vector3(p[0] * 2.1, p[1] + 1.8, p[2] * 2.4 + (p[2] >= 0 ? 2.5 : -2.5));
        const tag = boxM(1.5, .5, .06, std(0x162733, { emissive: cols[i % 4], emissiveIntensity: .25 }), out.x, out.y, out.z); scene.add(tag);
        tag.add(boxM(1.1, .06, .07, new THREE.MeshBasicMaterial({ color: C.sand }), 0, .08, 0)); tag.add(boxM(.7, .06, .07, new THREE.MeshBasicMaterial({ color: 0x8a99a4 }), -.2, -.1, 0));
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([asset.position, out]), new THREE.LineBasicMaterial({ color: cols[i % 4], transparent: true, opacity: .5 })); scene.add(line);
        tickers.push(t => { asset.rotation.y = t * 2; tag.lookAt(camera.position); tag.position.y = out.y + Math.sin(t * 1.4 + i) * .15; });
      }
      controls.target.set(0, 4.5, 0); camera.position.set(18, 12, 20);
    },
    site() { // Onsite BIM Staffing: building under construction, tower crane, crew in hard hats
      add(boxM(16, .2, 12, std(0x8d7b68), 0, .1, 0));
      for (let f = 0; f < 4; f++) {
        add(boxM(7, .18, 5, std(0x9aa5ad), -1, .3 + f * 1.4, 0));
        [[-4.3, -2.3], [2.3, -2.3], [-4.3, 2.3], [2.3, 2.3], [-1, -2.3], [-1, 2.3]].forEach(([x, z]) => add(boxM(.22, 1.4, .22, std(0x9aa5ad), x, .3 + f * 1.4 + .7, z)));
      }
      [[-4.3, -2.3], [2.3, -2.3], [-4.3, 2.3], [2.3, 2.3]].forEach(([x, z]) => add(boxM(.08, 2, .08, std(C.yellow), x, 6.6, z))); // rebar starters
      const crane = new THREE.Group(); crane.position.set(5.5, 0, -3);
      const mast = boxM(.6, 12, .6, std(C.yellow), 0, 6, 0); crane.add(mast);
      crane.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.6, 12, .6, 1, 16, 1)), new THREE.LineBasicMaterial({ color: 0x5d4a00 })).translateY(6));
      const jib = new THREE.Group(); jib.position.y = 12;
      jib.add(boxM(12, .4, .4, std(C.yellow), -3.5, 0, 0)); jib.add(boxM(1.2, 1, .9, std(0x5d6872), 2.2, -.3, 0)); jib.add(boxM(.8, .8, .8, std(0x3b4a56), 0, .5, 0));
      const hook = new THREE.Group(); hook.position.x = -6;
      hook.add(boxM(.03, 5, .03, new THREE.MeshBasicMaterial({ color: 0x222222 }), 0, -2.5, 0)); hook.add(boxM(1.4, .3, .5, std(C.clay), 0, -5.1, 0));
      jib.add(hook); crane.add(jib); add(crane);
      tickers.push(t => { jib.rotation.y = Math.sin(t * .35) * 1.1; hook.position.x = -5 - Math.sin(t * .5) * 2; });
      for (let i = 0; i < 5; i++) {
        const p = person(i === 0 ? C.clay : [C.blue, C.green, C.sand, C.blue][i - 1], true); p.position.set(-6 + i * 1.6, .2, 4.5); scene.add(p);
        tickers.push(t => { p.position.x = -6 + i * 1.6 + Math.sin(t * .6 + i) * .8; p.rotation.y = Math.cos(t * .6 + i) > 0 ? Math.PI / 2 : -Math.PI / 2; });
      }
      controls.target.set(0, 5, 0); camera.position.set(20, 12, 22);
    },
    globe() { // Remote BIM Engineers: globe with connections converging on Dubai
      const R = 5, g = new THREE.Group(); g.position.y = 5.5; scene.add(g);
      g.add(new THREE.Mesh(new THREE.SphereGeometry(R * .98, 48, 32), new THREE.MeshStandardMaterial({ color: 0x0f2432, transparent: true, opacity: .85 })));
      g.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(R, 24, 16)), new THREE.LineBasicMaterial({ color: 0x2f7fb8, transparent: true, opacity: .35 })));
      const ll = (lat, lon, r = R) => { const p = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180; return new THREE.Vector3(-r * Math.sin(p) * Math.cos(th), r * Math.cos(p), r * Math.sin(p) * Math.sin(th)); };
      const dubai = ll(25.2, 55.3);
      const hub = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 16), new THREE.MeshBasicMaterial({ color: C.clay })); hub.position.copy(dubai); g.add(hub);
      const spots = [[24.7, 46.7], [25.3, 51.5], [23.6, 58.4], [29.4, 48], [26.2, 50.6], [30, 31.2], [19, 72.8], [12.9, 77.6], [51.5, -.1], [1.35, 103.8], [41, 29], [-26, 28]];
      spots.forEach(([la, lo], i) => {
        const s = ll(la, lo); const dot = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 12), new THREE.MeshBasicMaterial({ color: C.sand })); dot.position.copy(s); g.add(dot);
        const mid = s.clone().add(dubai).multiplyScalar(.5).setLength(R + 1 + s.distanceTo(dubai) * .25);
        const curve = new THREE.QuadraticBezierCurve3(s, mid, dubai);
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), new THREE.LineBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: .55 })));
        const pkt = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 8), new THREE.MeshBasicMaterial({ color: C.yellow })); g.add(pkt);
        tickers.push(t => pkt.position.copy(curve.getPoint(((t * .25 + i * .13) % 1))));
      });
      const face = -Math.atan2(dubai.x, dubai.z);
      tickers.push(t => { g.rotation.y = face + Math.sin(t * .25) * .6; g.rotation.x = .35; });
      controls.autoRotate = false; controls.target.set(0, 5.5, 0); camera.position.set(5, 9, 22);
    },
    team() { // Dedicated BIM Team: a team around a shared model
      add(new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, .2, 48), std(0x3b4a56))).position.y = 1.6;
      add(new THREE.Mesh(new THREE.CylinderGeometry(.4, .6, 1.6, 16), std(0x2a3d4b))).position.y = .8;
      const model = new THREE.Group(); model.position.y = 1.75; scene.add(model);
      for (let f = 0; f < 6; f++) { model.add(boxM(1.6, .06, 1.2, std(C.clay), 0, f * .38, 0)); model.add(boxM(1.5, .32, 1.1, new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .3 }), 0, f * .38 + .19, 0)); }
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, .03, 8, 64), new THREE.MeshBasicMaterial({ color: C.clay })); ring.rotation.x = Math.PI / 2; ring.position.y = 1.75; scene.add(ring);
      const cols = [C.clay, C.blue, C.green, C.yellow, C.sand, C.blue, C.green];
      cols.forEach((c, i) => {
        const a = i / cols.length * Math.PI * 2, p = person(c, false, 1.3); p.position.set(Math.cos(a) * 4.6, 0, Math.sin(a) * 4.6); p.lookAt(0, 0, 0); add(p);
        const beam = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(Math.cos(a) * 4.4, 2.6, Math.sin(a) * 4.4), new THREE.Vector3(0, 2.6, 0)]), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: .35 }));
        scene.add(beam);
      });
      tickers.push(t => { model.rotation.y = t * .5; ring.scale.setScalar(1 + Math.sin(t * 2) * .05); });
      controls.target.set(0, 2, 0); camera.position.set(11, 9, 12);
    },
    augment() { // Team Augmentation: in-house team plus new specialists sliding in, capacity rising
      const base = [], extra = [];
      for (let i = 0; i < 4; i++) { const p = person(0x8d9aa4); p.position.set(-4.5 + i * 1.5, 0, 0); add(p); base.push(p); }
      for (let i = 0; i < 3; i++) { const p = person(C.clay, false); scene.add(p); extra.push(p); }
      const bars = []; for (let i = 0; i < 7; i++) { const b = boxM(.9, 1, .9, std(i < 4 ? 0x5d6872 : C.clay), -4.5 + i * 1.5, 0, -3); b.scale.y = .001; scene.add(b); bars.push(b); }
      add(boxM(11.5, .06, .06, new THREE.MeshBasicMaterial({ color: C.yellow }), 0, 5, -3)); // deadline / demand line
      tickers.push(t => {
        const k = Math.min((t % 8) / 4, 1), e = 1 - Math.pow(1 - k, 3);
        extra.forEach((p, i) => { p.position.set(1.5 + i * 1.5 + (1 - e) * (8 + i * 2), 0, 0); p.rotation.y = e < 1 ? -Math.PI / 2 : 0; });
        bars.forEach((b, i) => { const h = i < 4 ? 3 + Math.sin(i) * .6 : 3 + Math.sin(i) * .6; const v = i < 4 ? h : h * e; b.scale.y = Math.max(v, .001); b.position.y = v / 2; });
      });
      controls.target.set(0, 2, -1); camera.position.set(6, 9, 16); controls.autoRotateSpeed = .5;
    },
    profiles() { // Hire BIM Engineers: anonymized profile cards orbiting, one shortlisted
      const ring = new THREE.Group(); ring.position.y = 4.5; scene.add(ring);
      const roles = [C.clay, C.blue, C.green, C.yellow, C.sand, C.blue, C.green, C.clay]; const cards = [];
      roles.forEach((c, i) => {
        const a = i / roles.length * Math.PI * 2, card = new THREE.Group();
        card.add(boxM(2.4, 3.2, .08, std(0xf4efe6), 0, 0, 0));
        card.add(boxM(2.4, .5, .1, std(c), 0, 1.35, 0));
        const av = new THREE.Mesh(new THREE.CircleGeometry(.45, 32), new THREE.MeshBasicMaterial({ color: 0x8d9aa4 })); av.position.set(0, .55, .06); card.add(av);  // silhouette: no personal photos
        for (let r = 0; r < 4; r++) card.add(boxM(1.8 - r * .3, .12, .1, new THREE.MeshBasicMaterial({ color: r ? 0xcfc5b4 : 0x0f1c26 }), -(r * .15), -.25 - r * .32, .02));
        [0, 1, 2].forEach(s => card.add(boxM(.45, .2, .1, new THREE.MeshBasicMaterial({ color: c }), -.6 + s * .6, -1.35, .02)));
        card.position.set(Math.sin(a) * 5, 0, Math.cos(a) * 5); card.rotation.y = a; ring.add(card); cards.push([card, a]);
      });
      const check = new THREE.Mesh(new THREE.TorusGeometry(.35, .07, 8, 32), new THREE.MeshBasicMaterial({ color: C.green })); scene.add(check);
      tickers.push(t => {
        ring.rotation.y = -t * .25;
        cards.forEach(([c, a]) => { const front = Math.cos(a - t * .25); const s = front > .92 ? 1.18 : 1; c.scale.lerp(new THREE.Vector3(s, s, s), .1); });
        const best = cards.reduce((m, x) => Math.cos(x[1] - t * .25) > Math.cos(m[1] - t * .25) ? x : m); best[0].getWorldPosition(check.position); check.position.y += 2.2;
      });
      controls.autoRotate = false; controls.target.set(0, 4.5, 0); camera.position.set(0, 7, 15);
    },
    milestones() { // Project Delivery: a path of milestone flags leading to the finished building
      const pts = [[-9, .1, 4], [-5, .1, -2], [0, .1, 3], [4, .1, -2], [8, .1, 1]].map(p => new THREE.Vector3(...p));
      const curve = new THREE.CatmullRomCurve3(pts);
      const road = new THREE.Mesh(new THREE.TubeGeometry(curve, 100, .35, 6, false), std(0x3b4a56)); road.scale.y = .3; scene.add(road);
      const labels = 6;
      for (let i = 0; i < labels; i++) {
        const p = curve.getPoint(i / (labels - 1) * .92), f = new THREE.Group();
        f.add(boxM(.08, 2.4, .08, std(C.sand), 0, 1.2, 0));
        const flag = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 2.4, 0), new THREE.Vector3(1.1, 2.1, 0), new THREE.Vector3(0, 1.8, 0)]), new THREE.MeshBasicMaterial({ color: C.clay, side: THREE.DoubleSide }));
        f.add(flag); f.position.copy(p); add(f);
      }
      const tower = new THREE.Group(); tower.position.set(10, 0, 1); scene.add(tower); const fl = [];
      for (let k = 0; k < 9; k++) { const g = new THREE.Group(); g.add(boxM(2.6, .1, 2.6, std(C.clay), 0, 0, 0)); g.add(boxM(2.4, .8, 2.4, new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .25 }), 0, .45, 0)); g.position.y = k * .9; tower.add(g); fl.push(g); }
      const ball = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 16), std(C.yellow, { emissive: C.yellow, emissiveIntensity: .4 })); scene.add(ball);
      tickers.push(t => { const k = (t % 10) / 8; ball.position.copy(curve.getPoint(Math.min(k, 1))); ball.position.y = .5; fl.forEach((g, i) => g.visible = k * 9 > i * .9 + 1); });
      controls.target.set(1, 2.5, 0); camera.position.set(5, 15, 26); controls.autoRotateSpeed = .45;
    },
    modular() { // BIM Modeling Outsourcing: model elements flying into place to form a villa
      const parts = [
        [10, .3, 7, 0x8d9aa4, 0, .15, 0], [6, 2.6, 5, C.sand, -1.5, 1.6, 0], [4, 2.6, 4, C.sand, 2.8, 1.6, -.5],
        [6.6, .25, 5.6, C.clay, -1.5, 3.05, 0], [4.6, .25, 4.6, C.clay, 2.8, 3.05, -.5], [4.5, 2.2, 3.8, C.sand, -2, 4.3, -.3], [5, .25, 4.4, C.clay, -2, 5.55, -.3],
        [3, .1, 2.2, 0x4fb3ff, 3, .32, 2.2], [1.6, 1.8, .1, 0x9fc4dc, -1.5, 1.4, 2.52], [1.6, 1.8, .1, 0x9fc4dc, 1, 1.4, 2.52], [2.4, 1.6, .1, 0x9fc4dc, -2, 4.3, 1.62],
        [.12, 1, 2.2, C.sand, 4.6, .8, 2.2]];
      const items = parts.map(([w, h, d, c, x, y, z], i) => {
        const m = boxM(w, h, d, c === 0x9fc4dc || c === 0x4fb3ff ? new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: .6 }) : std(c), 0, 0, 0);
        const edge = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0x0f1c26, transparent: true, opacity: .4 })); m.add(edge);
        scene.add(m); return { m, to: new THREE.Vector3(x, y, z), from: new THREE.Vector3((Math.random() - .5) * 30, 8 + Math.random() * 10, (Math.random() - .5) * 30), r: Math.random() * 6, i };
      });
      tickers.push(t => {
        const T = t % 11;
        items.forEach(o => { const k = Math.min(Math.max((T - o.i * .3) / 1.4, 0), 1), e = 1 - Math.pow(1 - k, 3), out = T > 9.5 ? (T - 9.5) / 1.5 : 0;
          o.m.position.lerpVectors(o.from, o.to, e - out * e); o.m.rotation.set(o.r * (1 - e), o.r * (1 - e) * .5, 0); });
      });
      controls.target.set(0, 2.5, 0); camera.position.set(14, 10, 16);
    },
    pipeline() { // Offshore BIM Production: production hub to Dubai hub, packages pass a QA gate
      const left = new THREE.Group(); left.position.set(-8, 0, 0); add(left);
      left.add(boxM(5, .3, 5, std(0x3b4a56), 0, .15, 0));
      for (let i = 0; i < 9; i++) { left.add(boxM(.9, .5, .6, std(0x5d6872), (i % 3 - 1) * 1.4, .55, (Math.floor(i / 3) - 1) * 1.4)); left.add(boxM(.5, .35, .05, std(0x4fb3ff, { emissive: 0x4fb3ff, emissiveIntensity: .5 }), (i % 3 - 1) * 1.4, 1, (Math.floor(i / 3) - 1) * 1.4 - .2)); }
      const right = new THREE.Group(); right.position.set(8, 0, 0); add(right);
      right.add(boxM(5, .3, 5, std(0x3b4a56), 0, .15, 0));
      for (let k = 0; k < 7; k++) right.add(boxM(1.6 - k * .12, 1, 1.6 - k * .12, new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .35 }), 0, .8 + k, 0));
      right.add(boxM(.1, 2, .1, std(C.sand), 0, 8.2, 0));
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-6, 1.5, 0), new THREE.Vector3(0, 7, 0), new THREE.Vector3(6, 1.5, 0));
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 60, .06, 6, false), new THREE.MeshBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: .5 })));
      const gate = new THREE.Mesh(new THREE.TorusGeometry(.9, .08, 8, 32), new THREE.MeshBasicMaterial({ color: C.yellow })); gate.position.copy(curve.getPoint(.75)); gate.rotation.y = Math.PI / 2 - .5; scene.add(gate);
      const pk = []; for (let i = 0; i < 8; i++) { const b = boxM(.55, .4, .55, std(C.clay), 0, 0, 0); scene.add(b); pk.push(b); }
      tickers.push(t => pk.forEach((b, i) => { const k = (t * .12 + i / 8) % 1; b.position.copy(curve.getPoint(k)); b.rotation.y = t + i; b.material.color.setHex(k > .75 ? C.green : C.clay); }));
      controls.target.set(0, 3, 0); camera.position.set(4, 11, 26); controls.autoRotateSpeed = .5;
    },
    audit() { // BIM QA: a scanning plane checks every element, passes go green, issues stay red
      const els = [];
      for (let f = 0; f < 6; f++) {
        els.push(boxM(7, .15, 5, std(0x8d9aa4), 0, f * 1.4, 0));
        [[-3.3, -2.3], [3.3, -2.3], [-3.3, 2.3], [3.3, 2.3]].forEach(([x, z]) => els.push(boxM(.25, 1.4, .25, std(0x8d9aa4), x, f * 1.4 + .7, z)));
        els.push(boxM(5, .3, .45, std(0x8d9aa4), 0, f * 1.4 + 1.1, -1));
      }
      els.forEach((m, i) => { m.userData.bad = [7, 19, 26, 33].includes(i); add(m); });
      const scan = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshBasicMaterial({ color: C.clay, transparent: true, opacity: .18, side: THREE.DoubleSide }));
      scan.rotation.x = -Math.PI / 2; scene.add(scan);
      const rim = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(10, 8)), new THREE.LineBasicMaterial({ color: C.clay })); rim.rotation.x = -Math.PI / 2; scene.add(rim);
      const ok = new THREE.Color(C.green), bad = new THREE.Color(C.red), raw = new THREE.Color(0x8d9aa4);
      tickers.push(t => {
        const y = ((t * .9) % 10) - .5; scan.position.y = rim.position.y = y;
        els.forEach(m => m.material.color.copy(m.position.y < y ? (m.userData.bad ? bad : ok) : raw));
      });
      controls.target.set(0, 4, 0); camera.position.set(16, 11, 18);
    },
    city() { // Industries: one block, many sectors
      add(boxM(22, .1, 16, std(0x2a3d4b), 0, .05, 0));
      add(boxM(22, .12, 1.6, std(0x3b4a56), 0, .1, 0)); add(boxM(1.6, .12, 16, std(0x3b4a56), 0, .1, 0));
      const glass = c => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: .55 });
      add(boxM(2.4, 10, 2.4, glass(0x9fc4dc), -6, 5, -4)); add(boxM(1.6, 3, 1.6, glass(0x9fc4dc), -6, 11.5, -4));            // commercial tower
      for (let i = 0; i < 3; i++) { add(boxM(1.6, 1, 1.4, std(C.sand), 3 + i * 2.3, .6, -5)); const r = new THREE.Mesh(new THREE.ConeGeometry(1.2, .8, 4), std(C.clay)); r.position.set(3 + i * 2.3, 1.5, -5); r.rotation.y = Math.PI / 4; add(r); } // villas
      add(boxM(6, 1.8, 3.6, std(0x8d9aa4), 6, 1, 4.5)); const roof = boxM(6.2, .2, 3.8, std(C.clay), 6, 2, 4.5); roof.rotation.x = .05; add(roof);            // warehouse
      add(boxM(4, 3, 3, std(0xf4efe6), -6, 1.6, 4.5)); add(boxM(1.4, .4, .1, std(C.red), -6, 2.4, 6.05)); add(boxM(.4, 1.4, .1, std(C.red), -6, 2.4, 6.06)); // hospital
      const hotel = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.9, 6, 24, 1, false, 0, Math.PI * 1.3), glass(0xe0562b)); hotel.position.set(-1.5, 3.1, -5.5); add(hotel); // hotel
      const arch = new THREE.Mesh(new THREE.TorusGeometry(3, .15, 8, 32, Math.PI), std(C.yellow)); arch.position.set(2.5, 0, 0); arch.rotation.y = Math.PI / 2; add(arch); // bridge over road
      add(boxM(.2, .3, 7, std(0x5d6872), 2.5, 1.3, 0));
      controls.target.set(0, 3.5, 0); camera.position.set(21, 16, 21);
    },
    portfolio() { // Projects: carousel of miniature project models on plinths
      const car = new THREE.Group(); add(car);
      const minis = [
        g => { for (let k = 0; k < 7; k++) g.add(boxM(1.1 - k * .06, .5, 1.1 - k * .06, new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .6 }), 0, .25 + k * .5, 0)); },
        g => { g.add(boxM(1.6, .7, 1.2, std(C.sand), 0, .35, 0)); const r = new THREE.Mesh(new THREE.ConeGeometry(1.2, .7, 4), std(C.clay)); r.position.y = 1.05; r.rotation.y = Math.PI / 4; g.add(r); },
        g => { g.add(boxM(2.4, .8, 1.4, std(0x8d9aa4), 0, .4, 0)); g.add(boxM(2.5, .1, 1.5, std(C.clay), 0, .85, 0)); },
        g => { const a = new THREE.Mesh(new THREE.TorusGeometry(1.1, .08, 8, 24, Math.PI), std(C.yellow)); g.add(a); g.add(boxM(2.4, .12, .5, std(0x5d6872), 0, .5, 0)); },
        g => { g.add(boxM(1.6, 1.2, 1.6, std(0xf4efe6), 0, .6, 0)); g.add(boxM(.6, .18, .05, std(C.red), 0, .9, .81)); g.add(boxM(.18, .6, .05, std(C.red), 0, .9, .82)); },
        g => { const d = new THREE.Mesh(new THREE.SphereGeometry(.9, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .6 })); g.add(d); g.add(boxM(2, .2, 2, std(C.sand), 0, 0, 0)); }];
      minis.forEach((fn, i) => {
        const a = i / minis.length * Math.PI * 2, g = new THREE.Group();
        g.add(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, 1.2, 32), std(0x1b2c39))); g.children[0].position.y = .6;
        const m = new THREE.Group(); m.position.y = 1.25; fn(m); g.add(m);
        g.position.set(Math.cos(a) * 6, 0, Math.sin(a) * 6); car.add(g);
        tickers.push(t => m.rotation.y = t * .8 + i);
      });
      tickers.push(t => car.rotation.y = t * .15);
      controls.autoRotate = false; controls.target.set(0, 1.5, 0); camera.position.set(0, 10, 20);
    },
    library() { // Resources: shelf of BIM knowledge, an insight floating above
      const cols = [C.clay, C.blue, C.green, C.yellow, C.sand, 0x5d6872];
      for (let s = 0; s < 3; s++) {
        add(boxM(9, .18, 2, std(0x3b4a56), 0, s * 2.6, 0));
        let x = -4.2;
        while (x < 4) { const w = .25 + Math.random() * .35, h = 1.4 + Math.random() * .9; const b = boxM(w, h, 1.5, std(cols[Math.floor(Math.random() * cols.length)]), x + w / 2, s * 2.6 + .09 + h / 2, 0); if (Math.random() > .88) b.rotation.z = -.25; add(b); x += w + .04; }
      }
      add(boxM(.18, 7.8, 2, std(0x3b4a56), -4.6, 3.9, 0)); add(boxM(.18, 7.8, 2, std(0x3b4a56), 4.6, 3.9, 0));
      const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(.9, 0), std(C.yellow, { flatShading: true, emissive: C.yellow, emissiveIntensity: .35 })); gem.position.set(0, 10, 0); scene.add(gem);
      const glow = new THREE.Mesh(new THREE.TorusGeometry(1.4, .04, 8, 48), new THREE.MeshBasicMaterial({ color: C.yellow, transparent: true, opacity: .6 })); gem.add(glow);
      tickers.push(t => { gem.rotation.y = t; gem.rotation.x = t * .5; gem.position.y = 10 + Math.sin(t * 1.5) * .3; });
      controls.target.set(0, 5, 0); camera.position.set(10, 9, 16);
    },
    ladder() { // Careers: a spiral staircase of growth, someone climbing it
      const steps = 14, pts = [];
      for (let i = 0; i < steps; i++) { const a = i * .5, r = 4; const s = boxM(2, .35, 1.2, std(i === steps - 1 ? C.clay : [0x5d6872, 0x8d9aa4][i % 2]), Math.cos(a) * r, .2 + i * .55, Math.sin(a) * r); s.rotation.y = -a; add(s); pts.push(s.position.clone()); }
      add(new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, steps * .55 + 1, 16), std(0x3b4a56))).position.y = (steps * .55 + 1) / 2;
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(.5), std(C.yellow, { emissive: C.yellow, emissiveIntensity: .4 })); star.position.copy(pts[steps - 1]).y += 1.8; scene.add(star);
      const p = person(C.clay, true); scene.add(p);
      tickers.push(t => { const k = (t * 1.6) % (steps + 3), i = Math.min(Math.floor(k), steps - 1), f = Math.min(k - Math.floor(k), 1);
        const a = pts[i], b = pts[Math.min(i + 1, steps - 1)]; p.position.lerpVectors(a, b, f); p.position.y += .2 + Math.sin(f * Math.PI) * .4; p.lookAt(b.x, p.position.y, b.z); star.rotation.y = t * 2; });
      controls.target.set(0, 4.5, 0); camera.position.set(15, 11, 15);
    },
    pin() { // Contact: GCC map with a Dubai pin and connections
      const map = new THREE.Mesh(new THREE.PlaneGeometry(22, 16, 22, 16), new THREE.MeshBasicMaterial({ color: 0x2f7fb8, wireframe: true, transparent: true, opacity: .25 })); map.rotation.x = -Math.PI / 2; map.position.y = .02; scene.add(map);
      const shape = new THREE.Shape([[-9, 5], [-4, 6.5], [0, 4], [2, 1], [4, 0], [6.5, -1], [7, -4], [3, -6], [-2, -6.5], [-7, -3], [-9.5, 1]].map(([x, y]) => new THREE.Vector2(x, y)));
      const land = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: .25, bevelEnabled: false }), std(0x1b2c39)); land.rotation.x = -Math.PI / 2; add(land);
      const city = { dubai: [3.6, -.2], abudhabi: [2.2, .8], riyadh: [-4, 1.5], doha: [-.6, -.8], manama: [-1.6, -2.2], muscat: [6.2, 1.6], kuwait: [-4.6, -4.4] };
      const at = ([x, z]) => new THREE.Vector3(x, .3, z);
      Object.entries(city).forEach(([n, xy]) => { if (n === 'dubai') return;
        const d = new THREE.Mesh(new THREE.SphereGeometry(.18, 12, 12), new THREE.MeshBasicMaterial({ color: C.sand })); d.position.copy(at(xy)); scene.add(d);
        const c = new THREE.QuadraticBezierCurve3(at(city.dubai), at(city.dubai).add(at(xy)).multiplyScalar(.5).setY(2.2), at(xy));
        scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(30)), new THREE.LineBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: .6 }))); });
      const pinG = new THREE.Group(); pinG.position.copy(at(city.dubai)); scene.add(pinG);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(.45, 1.5, 24), std(C.clay)); cone.rotation.x = Math.PI; cone.position.y = 1; pinG.add(cone);
      const head = new THREE.Mesh(new THREE.SphereGeometry(.6, 24, 24), std(C.clay)); head.position.y = 2; pinG.add(head);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); dot.position.set(0, 2.05, .45); pinG.add(dot);
      const rings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(.5, .6, 48), new THREE.MeshBasicMaterial({ color: C.clay, transparent: true, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.copy(at(city.dubai)); scene.add(r); return r; });
      tickers.push(t => { pinG.position.y = .3 + Math.abs(Math.sin(t * 2)) * .5; pinG.rotation.y = t;
        rings.forEach((r, i) => { const k = (t * .5 + i / 3) % 1; r.scale.setScalar(1 + k * 6); r.material.opacity = 1 - k; }); });
      controls.target.set(0, 1, 0); camera.position.set(4, 14, 16); controls.autoRotateSpeed = .5;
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
