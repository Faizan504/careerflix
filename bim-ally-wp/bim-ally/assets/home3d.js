/* ---------- 3D tower: assembles floor by floor, discipline layers, clash markers ---------- */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const box = document.getElementById('tower');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, box.clientWidth / box.clientHeight, .1, 200);
camera.position.set(22, 16, 24);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(box.clientWidth, box.clientHeight);
box.prepend(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom = false; controls.enablePan = false;
controls.autoRotate = true; controls.autoRotateSpeed = .8;
controls.target.set(0, 7, 0);
controls.minPolarAngle = .6; controls.maxPolarAngle = 1.45;

scene.add(new THREE.AmbientLight(0xffffff, .55));
const sun = new THREE.DirectionalLight(0xffe2c4, 1.3); sun.position.set(10, 20, 8); scene.add(sun);

const layers = { arch: new THREE.Group(), str: new THREE.Group(), mep: new THREE.Group() };
Object.values(layers).forEach(g => scene.add(g));

// ground grid (blueprint feel)
const grid = new THREE.GridHelper(40, 40, 0x2f7fb8, 0x1d3242);
grid.material.transparent = true; grid.material.opacity = .45; scene.add(grid);

const FLOORS = 14, H = 1, W = 6, D = 5;
const floors = [];
const edgeMat = new THREE.LineBasicMaterial({ color: 0xf4efe6, transparent: true, opacity: .55 });
const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x9fc4dc, transparent: true, opacity: .14, roughness: .1, metalness: .2, side: THREE.DoubleSide });
const slabMat = new THREE.MeshStandardMaterial({ color: 0xe0562b, roughness: .7, transparent: true, opacity: .8 });
const colMat = new THREE.MeshStandardMaterial({ color: 0xc94a22 });
const ductMat = new THREE.MeshStandardMaterial({ color: 0x4fb3ff, emissive: 0x0b3a5c, roughness: .4 });

for (let i = 0; i < FLOORS; i++) {
  const taper = 1 - i * .022, w = W * taper, d = D * taper, y = i * H;
  const f = { str: new THREE.Group(), arch: new THREE.Group(), mep: new THREE.Group() };
  // slab
  const slab = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .12, d + .3), slabMat); slab.position.y = y; f.str.add(slab);
  // columns
  [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1]].forEach(([cx, cz]) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(.18, H, .18), colMat);
    c.position.set(cx * w / 2.1, y + H / 2, cz * d / 2.1); f.str.add(c);
  });
  // facade
  const shell = new THREE.Mesh(new THREE.BoxGeometry(w, H * .92, d), glassMat); shell.position.y = y + H / 2; f.arch.add(shell);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(shell.geometry), edgeMat); edges.position.copy(shell.position); f.arch.add(edges);
  // mullions
  for (let m = -2; m <= 2; m++) {
    const ml = new THREE.Mesh(new THREE.BoxGeometry(.03, H * .92, .03), new THREE.MeshBasicMaterial({ color: 0xf4efe6, transparent: true, opacity: .35 }));
    ml.position.set(m * w / 5, y + H / 2, d / 2 + .01); f.arch.add(ml);
  }
  // MEP: duct run + riser
  const duct = new THREE.Mesh(new THREE.BoxGeometry(w * .8, .14, .22), ductMat); duct.position.set(0, y + H - .2, d * .15); f.mep.add(duct);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, w * .7, 8), ductMat); pipe.rotation.z = Math.PI / 2; pipe.position.set(0, y + H - .38, -d * .2); f.mep.add(pipe);
  const riser = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, H, 10), ductMat); riser.position.set(w * .3, y + H / 2, -d * .3); f.mep.add(riser);

  for (const k in f) { f[k].position.y = 6; f[k].scale.setScalar(.001); layers[k].add(f[k]); }
  floors.push(f);
}

// clash markers (pulsing)
const clashes = [];
[3, 7, 11].forEach(i => {
  const s = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 16), new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true }));
  s.position.set(0.4, i * H + H - .28, d0(i) * .15); s.visible = false; scene.add(s); clashes.push(s);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.28, .34, 32), new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, side: THREE.DoubleSide }));
  s.add(ring); s.userData.ring = ring;
});
function d0(i) { return D * (1 - i * .022); }

// assemble animation
floors.forEach((f, i) => {
  ['str', 'arch', 'mep'].forEach((k, j) => {
    gsap.to(f[k].position, { y: 0, duration: 1.1, delay: .4 + i * .14 + j * .08, ease: 'power3.out' });
    gsap.to(f[k].scale, { x: 1, y: 1, z: 1, duration: .9, delay: .4 + i * .14 + j * .08, ease: 'back.out(1.6)' });
  });
});
setTimeout(() => clashes.forEach(c => c.visible = true), 3200);

// scroll: tilt camera + grow as hero leaves
ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true,
  onUpdate: s => { scene.rotation.y = s.progress * 1.2; camera.position.y = 16 + s.progress * 10; } });

// discipline toggles
document.querySelectorAll('.layer-toggle button').forEach(b => b.addEventListener('click', () => {
  b.classList.toggle('on'); layers[b.dataset.layer].visible = b.classList.contains('on');
  if (b.dataset.layer === 'mep') clashes.forEach(c => c.visible = b.classList.contains('on'));
}));

const clock = new THREE.Clock();
(function loop() {
  const t = clock.getElapsedTime();
  clashes.forEach((c, i) => { const k = (Math.sin(t * 3 + i) + 1) / 2; c.userData.ring.scale.setScalar(1 + k * .8); c.userData.ring.material.opacity = 1 - k; c.userData.ring.lookAt(camera.position); });
  controls.update(); renderer.render(scene, camera); requestAnimationFrame(loop);
})();
addEventListener('resize', () => { camera.aspect = box.clientWidth / box.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(box.clientWidth, box.clientHeight); });
