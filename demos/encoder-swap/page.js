/* Depth maps are real outputs of Depth Anything V2 with its middle-block features swapped.
   File order: own, then [rotation, free linear map] for each of the other encoders. */
const W = 280, H = 210, N = W * H, ROOMS = ['bedroom', 'dining', 'suite'];
const EYES = [ // name, note, share of depth quality kept in the experiment, index in the depth file, index in the feature file
  ['original', 'DINOv2', '100%', 0, 0], ['WebSSL', 'images only', '95%', 1, 1], ['MAE', 'images only', '88%', 3, 2],
  ['CLIP', 'images + text', '48%', 5, 3], ['SigLIP 2', 'images + text', '2%', 7, 4], ['untrained', 'random weights', '0%', 9, 5] ];
const FINE = [
  'The percentages come from my experiment on ten held-out scenes. 100% is the original encoder. 0% is replacing every patch with the average feature.',
  'The 3D views are new runs on three other rooms. In a small rerun for this page I got 94–98% for WebSSL and MAE, about 80% for CLIP and 23% for SigLIP 2, so the last two are higher than in the experiment.',
  'The features are replaced after block 12 of 24. The rotation and scale are fitted once per encoder on 12 scenes. Nothing is trained.',
  'At an earlier layer, a general linear map instead of a rotation brings SigLIP 2 to 90%.',
  'The rotation is in 1,024 dimensions. The animation is a 3D sketch of it, but the final positions are real.',
  'Model: <a href="https://github.com/DepthAnything/Depth-Anything-V2">Depth Anything V2</a> (Large). Rooms: <a href="https://github.com/apple/ml-hypersim">Hypersim</a> (CC BY-SA 3.0).' ];
$('fine').innerHTML = FINE.map(t => `<li>${t}</li>`).join('');

const cloud = new Cloud($('gl'), { pitch: 0.62, yaw: -0.62, size: 2.5, sway: 0.42, zoom: 1.6 }), feat = new Cloud($('gl2'), { pitch: 0.3, size: 3.4, sway: 0.5, back: [0.985, 0.985, 0.975] });
if (cloud.dead) $('wait').textContent = 'this demo needs WebGL';
let eye = 2, room = null, turned = 0, anim = 0; const cache = {};

async function load(n) {
  if (cache[n]) return cache[n];
  const [m, d, t, im] = await Promise.all([fetch(`data/${n}.json`).then(r => r.json()), bin(`data/${n}.bin`), bin(`data/${n}-tok.bin`), picture(`data/${n}.jpg`)]);
  const D = new Uint16Array(d), px = pixels(im, W, H), idx = [], z = i => D[i];
  for (let i = 0; i < N; i++) { const x = i % W, a = z(i); if (x && i >= W && Math.abs(z(i - 1) - a) < .05 * a && Math.abs(z(i - W) - a) < .05 * a) idx.push(i); }
  const col = new Uint8Array(idx.length * 3); idx.forEach((i, k) => { for (let a = 0; a < 3; a++) col[k * 3 + a] = px[i * 4 + a]; });
  const s = [...idx].map(z).sort((a, b) => a - b)[idx.length * .9 | 0] / 65535; // scale so that rooms have a similar size
  return cache[n] = { n, m, D, idx, col, s, T: new Int16Array(t) };
}
function room3d(r, k) {
  const p = new Float32Array(r.idx.length * 3), o = k * N, { tx, ty } = r.m;
  r.idx.forEach((i, j) => { const z = r.D[o + i] / 65535 / r.s * 2; p[j * 3] = ((i % W + .5) / W * 2 - 1) * tx * z; p[j * 3 + 1] = (1 - ((i / W | 0) + .5) / H * 2) * ty * z; p[j * 3 + 2] = -z; });
  return p;
}
function features() { // grey: what the depth model expects; blue: the borrowed features, before (turned = 0) or after (1) the rotation
  if (!room) return;
  const M = 1200, T = room.T, k = EYES[eye][4], p = new Float32Array(M * 6), c = new Uint8Array(M * 6), g = room.m.tok / 32767, q = (1 - turned) * 2.2, cs = Math.cos(q), sn = Math.sin(q), ax = [.48, .6, .64];
  for (let i = 0; i < M; i++) {
    const b = [0, 1, 2].map(a => T[k * M * 3 + i * 3 + a] * g), dt = b[0] * ax[0] + b[1] * ax[1] + b[2] * ax[2];
    const cr = [ax[1] * b[2] - ax[2] * b[1], ax[2] * b[0] - ax[0] * b[2], ax[0] * b[1] - ax[1] * b[0]];
    for (let a = 0; a < 3; a++) { p[i * 3 + a] = T[i * 3 + a] * g; p[(M + i) * 3 + a] = b[a] * cs + cr[a] * sn + ax[a] * dt * (1 - cs); }
    c.set([176, 175, 166], i * 3); c.set([39, 72, 160], (M + i) * 3);
  }
  feat.set(p, c);
}
function turn(to) {
  cancelAnimationFrame(anim); $('turn').textContent = to ? 'undo' : 'apply rotation'; $('turn').setAttribute('aria-pressed', !!to);
  const from = turned, t0 = performance.now(); if (feat.still) { turned = to; return features(); }
  const f = t => { const k = Math.min(1, (t - t0) / 1300), e = k * k * (3 - 2 * k); turned = from + (to - from) * e; features(); if (k < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f);
}
function pick(i, first) {
  eye = i; const [name, , kept, d] = EYES[i];
  [...$('eyes').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('kept').textContent = kept; $('who').textContent = name; if (!room) return;
  const p = room3d(room, d); first ? cloud.set(p, room.col) : cloud.morph(p); features();
}
async function show(n) {
  $('wait').hidden = false; try { room = await load(n); } catch (e) { $('wait').textContent = 'could not load this room'; return; }
  $('wait').hidden = true; $('photo').src = `data/${n}.jpg`; cloud.fit(room3d(room, 0), true); pick(eye, true);
  feat.o.dist = 3.1; [...$('scenes').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.n === n));
}
EYES.forEach(([n, s], i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'eye'; b.innerHTML = `<b>${n}</b><small>${s}</small>`; b.onclick = () => pick(i); $('eyes').append(b); });
ROOMS.forEach(n => { const b = document.createElement('button'); b.type = 'button'; b.dataset.n = n; b.setAttribute('aria-label', n); b.innerHTML = `<img src="data/${n}.jpg" alt="">`; b.onclick = () => show(n); $('scenes').append(b); });
$('turn').onclick = () => turn(turned > .5 ? 0 : 1);
pick(eye); show('bedroom');
