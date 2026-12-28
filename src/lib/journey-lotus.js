// Hoa sen của Hành trình 7 ngày: cùng kiểu cánh trong mờ với hoa ở Góc thiền, 7 cánh ngoài ứng với 7 ngày.
import { petal, veins, stamens, pod } from './lotus.js';

const N = 7, TAU = Math.PI * 2, GOLD = '186,154,92', GREY = '140,146,150';
const ease = (x) => x * x * (3 - 2 * x);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function veil(c, R, a, b, w, tone, al) {
  const u = R / 300, A = a * R, B = b * R, W = w * R;
  c.save(); petal(c, A, B, W); c.clip();
  const g = c.createLinearGradient(0, -A, 0, -B);
  g.addColorStop(0, `rgba(${tone},${al * 1.5})`); g.addColorStop(0.45, `rgba(255,255,255,${0.3 + al})`);
  g.addColorStop(0.85, `rgba(255,253,249,${0.42 + al})`); g.addColorStop(1, `rgba(${tone},${al * 2})`);
  c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R);
  for (let k = 0; k < 7; k++) { c.strokeStyle = `rgba(${tone},${al * 0.42})`; c.lineWidth = (3 + k * 5) * u; petal(c, A, B, W); c.stroke(); }
  c.strokeStyle = `rgba(${tone},${al * 1.5})`; c.lineWidth = 0.55 * u; veins(c, A, B, W, 8);
  c.restore();
  c.strokeStyle = 'rgba(166,130,82,.62)'; c.lineWidth = 0.9 * u; petal(c, A, B, W); c.stroke();
}

export function createJourneyLotus(canvas, { outline = true } = {}) {
  const ctx = canvas.getContext('2d');
  let size = 0, art = null, open = Array(N).fill(0), raf = 0;

  function build(px) {
    const R = px * 0.485, layer = (paint) => {
      const el = document.createElement('canvas'); el.width = el.height = px;
      const c = el.getContext('2d'); c.translate(px / 2, px / 2); c.lineJoin = 'round'; paint(c); return el;
    };
    const ringOf = (c, off, ...p) => { for (let i = 0; i < N; i++) { c.save(); c.rotate(((i + off) / N) * TAU); veil(c, R, ...p); c.restore(); } };
    size = px;
    art = {
      leaf: layer((c) => veil(c, R, 0.07, 0.97, 0.3, GREY, 0.17)),
      ghost: layer((c) => { c.setLineDash([R * 0.012, R * 0.022]); c.strokeStyle = 'rgba(140,108,72,.6)'; c.lineWidth = R * 0.005; petal(c, 0.07 * R, 0.97 * R, 0.3 * R); c.stroke(); }),
      mid: layer((c) => ringOf(c, 0.5, 0.06, 0.76, 0.25, GOLD, 0.17)),
      heart: layer((c) => { ringOf(c, 0.2, 0.05, 0.52, 0.18, GOLD, 0.17); stamens(c, 54, 0.1 * R, 0.21 * R, R / 375); pod(c, 0.095 * R, R, R / 270); }),
    };
  }
  function draw() {
    const d = Math.min(3, Math.max(2, devicePixelRatio || 1)), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (Math.min(w, h) !== size) build(Math.min(w, h));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high';
    const put = (img, z, a, alpha = 1) => {
      ctx.globalAlpha = alpha;
      ctx.setTransform(z * Math.cos(a), z * Math.sin(a), -z * Math.sin(a), z * Math.cos(a), w / 2, h / 2);
      ctx.drawImage(img, -size / 2, -size / 2);
    };
    const all = open.reduce((x, y) => x + y, 0) / N;
    if (outline) open.forEach((k, i) => { if (k < 1) put(art.ghost, 1, (i / N) * TAU, 1 - k); });
    open.forEach((k, i) => put(art.leaf, 0.3 + 0.7 * k, (i / N) * TAU + (1 - k) * 0.5));
    put(art.mid, 0.36 + 0.64 * all, (1 - all) * -0.4);
    put(art.heart, 0.5 + 0.5 * all, (1 - all) * 0.6);
    ctx.globalAlpha = 1;
  }
  new ResizeObserver(draw).observe(canvas);

  /** done: danh sách ngày đã xong (1 đến 7). ms > 0 thì cánh mở dần. */
  function show(done, ms = 0) {
    cancelAnimationFrame(raf);
    const from = open.slice(), to = open.map((_, i) => (done.includes(i + 1) ? 1 : 0));
    if (!ms || calm()) { open = to; draw(); return; }
    let t0 = 0;
    const step = (now) => {
      t0 ||= now;
      const k = Math.min(1, (now - t0) / ms);
      open = to.map((v, i) => from[i] + (v - from[i]) * ease(k));
      draw();
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  return { show, draw };
}
