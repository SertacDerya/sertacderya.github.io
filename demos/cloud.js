/* A small point-cloud viewer: WebGL, no libraries.
   const c = new Cloud(canvas, {yaw, pitch, dist});
   c.set(positions, colors);  // Float32Array xyz (y up), Uint8Array rgb
   c.morph(newPositions);   // eases from what is on screen now to the new positions
   Drag (or arrow keys) to orbit; it sways gently until touched. */
class Cloud {
  constructor(canvas, o = {}) {
    this.cv = canvas; this.o = Object.assign({ yaw: 0, pitch: 0.12, dist: 2.6, sway: 0.32, fov: 0.85, size: 1.5, zoom: 1.75, target: [0, 0, 0], back: [0.2, 0.21, 0.235] }, o);
    const gl = this.gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) { this.dead = true; return; }
    const vs = `attribute vec3 a,b;attribute vec3 c;uniform mat4 m;uniform float t,s;varying vec3 v;
      void main(){gl_Position=m*vec4(mix(a,b,t),1.);gl_PointSize=clamp(s/gl_Position.w,1.,14.);v=c;}`;
    const fs = `precision mediump float;varying vec3 v;void main(){gl_FragColor=vec4(v,1.);}`;
    const p = this.p = gl.createProgram();
    for (const [k, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    }
    gl.linkProgram(p); gl.useProgram(p);
    this.loc = { a: gl.getAttribLocation(p, 'a'), b: gl.getAttribLocation(p, 'b'), c: gl.getAttribLocation(p, 'c'),
      m: gl.getUniformLocation(p, 'm'), t: gl.getUniformLocation(p, 't'), s: gl.getUniformLocation(p, 's') };
    this.buf = { a: gl.createBuffer(), b: gl.createBuffer(), c: gl.createBuffer() };
    gl.enable(gl.DEPTH_TEST); gl.clearColor(...this.o.back, 1);
    this.yaw = 0; this.pitch = 0; this.touched = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.t0 = performance.now(); this.k = 1; this.n = 0; this.visible = true; this.still = this.touched;
    this.bind();
    this.ro = new ResizeObserver(() => { this.dirty = true; }); this.ro.observe(canvas);
    this.io = new IntersectionObserver(e => { this.visible = e[0].isIntersecting; this.dirty = true; }); this.io.observe(canvas);
    const loop = now => { requestAnimationFrame(loop); this.frame(now); }; requestAnimationFrame(loop);
  }
  bind() {
    const cv = this.cv; let d = null;
    cv.tabIndex = 0;
    const turn = (x, y) => { this.yaw += x; this.pitch = Math.max(-0.9, Math.min(1.2, this.pitch + y)); this.touched = true; this.dirty = true; };
    cv.addEventListener('pointerdown', e => { this.hold(); d = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!d) return; turn((e.clientX - d[0]) * 0.006, (e.clientY - d[1]) * 0.005); d = [e.clientX, e.clientY]; });
    for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => { d = null; });
    cv.addEventListener('keydown', e => {
      const k = { ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[e.key];
      if (k) { e.preventDefault(); this.hold(); turn(...k); }
    });
  }
  hold() { if (!this.touched) { this.yaw += this.swayNow || 0; this.touched = true; } }
  up(name, data) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.buf[name]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); }
  set(pos, col) {
    if (this.dead) return;
    this.A = pos; this.B = pos; this.n = pos.length / 3; this.k = 1;
    this.up('a', pos); this.up('b', pos); this.up('c', col); this.dirty = true;
  }
  morph(pos, ms = 900) {
    if (this.dead) return;
    const e = this.ease(), A = this.A, B = this.B, now = new Float32Array(pos.length);
    for (let i = 0; i < now.length; i++) now[i] = A[i] + (B[i] - A[i]) * e;
    this.A = now; this.B = pos; this.up('a', now); this.up('b', pos);
    this.k = this.still ? 1 : 0; this.ms = ms; this.m0 = performance.now(); this.dirty = true;
  }
  // glide the camera so that everything in pos is in view
  fit(pos, now) {
    const n = pos.length / 3, st = Math.max(1, n / 4000 | 0), ax = [[], [], []];
    for (let i = 0; i < n; i += st) for (let a = 0; a < 3; a++) ax[a].push(pos[i * 3 + a]);
    const lo = [], hi = []; ax.forEach(v => { v.sort((a, b) => a - b); lo.push(v[v.length * 0.03 | 0]); hi.push(v[v.length * 0.97 | 0]); });
    const mid = lo.map((l, a) => (l + hi[a]) / 2), rad = Math.max((hi[0] - lo[0]) / 2, (hi[1] - lo[1]) * 0.8, (hi[2] - lo[2]) * 0.42);
    this.goal = { target: mid, dist: rad * this.o.zoom + (hi[2] - lo[2]) * 0.32 };
    if (now || this.still) { this.o.target = mid; this.o.dist = this.goal.dist; this.goal = null; }
    this.dirty = true;
  }
  recolor(col) { if (!this.dead) { this.up('c', col); this.dirty = true; } }
  ease() { const k = this.k; return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
  frame(now) {
    if (this.dead || !this.n || (!this.visible && this.drawn)) return;
    if (this.k < 1) { this.k = Math.min(1, (now - this.m0) / this.ms); this.dirty = true; }
    if (!this.touched) { this.swayNow = Math.sin((now - this.t0) / 3600) * this.o.sway; this.dirty = true; }
    if (this.goal) {
      const g = this.goal, o = this.o, e = 0.07; let left = Math.abs(g.dist - o.dist);
      o.dist += (g.dist - o.dist) * e; o.target = o.target.map((t, a) => { left += Math.abs(g.target[a] - t); return t + (g.target[a] - t) * e; });
      if (left < 0.002) this.goal = null; this.dirty = true;
    }
    if (!this.dirty) return; this.dirty = false;
    const gl = this.gl, cv = this.cv, dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const o = this.o, y = o.yaw + this.yaw + (this.touched ? 0 : this.swayNow || 0), p = o.pitch + this.pitch;
    const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p), T = o.target, asp = W / H;
    // rows of the view rotation (camera looks down -z, orbiting the target)
    const X = [cy, 0, -sy], Y = [-sy * sp, cp, -cy * sp], Z = [sy * cp, sp, cy * cp];
    const dist = o.dist * (asp < 1.4 ? Math.min(1.5, 1.4 / asp) : 1), f = 1 / Math.tan(o.fov / 2), n = 0.02, r = 80;
    const tx = -(X[0] * T[0] + X[1] * T[1] + X[2] * T[2]), ty = -(Y[0] * T[0] + Y[1] * T[1] + Y[2] * T[2]), tz = -(Z[0] * T[0] + Z[1] * T[1] + Z[2] * T[2]) - dist;
    const a = f / asp, c = (r + n) / (n - r), d = 2 * r * n / (n - r), m = new Float32Array(16);
    for (let i = 0; i < 3; i++) { m[i * 4] = a * X[i]; m[i * 4 + 1] = f * Y[i]; m[i * 4 + 2] = c * Z[i]; m[i * 4 + 3] = -Z[i]; }
    m[12] = a * tx; m[13] = f * ty; m[14] = c * tz + d; m[15] = -tz;
    const L = this.loc; gl.uniformMatrix4fv(L.m, false, m); gl.uniform1f(L.t, this.ease());
    gl.uniform1f(L.s, o.size * H / 224 * f * 0.5);
    for (const [k, ty_, nm] of [['a', gl.FLOAT, false], ['b', gl.FLOAT, false], ['c', gl.UNSIGNED_BYTE, true]]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buf[k]); gl.enableVertexAttribArray(L[k]); gl.vertexAttribPointer(L[k], 3, ty_, nm, 0, 0);
    }
    gl.drawArrays(gl.POINTS, 0, this.n); this.drawn = true;
  }
}
/* helpers */
const $ = id => document.getElementById(id);
const bin = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.arrayBuffer(); });
const pixels = (img, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; };
const picture = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
