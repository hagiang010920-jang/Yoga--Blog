// Chuyển động mượt giữa các dáng người que (chạy trên trình duyệt)
import { stickSVG, lerpDef, lerpView, viewOf } from './stick.js';

const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Vẽ chuyển từ dáng A sang dáng B trong el. Trả về Promise khi xong. */
export function morph(el, A, B, { ms = 1100, mirror = false, gid = 'fg' + Math.random().toString(36).slice(2, 6) } = {}) {
  if (!A || reduce) { el.innerHTML = stickSVG(B, { mirror, gid }); return Promise.resolve(); }
  const v1 = viewOf(A), v2 = viewOf(B);
  return new Promise((done) => {
    const t0 = performance.now();
    const frame = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      el.innerHTML = stickSVG(lerpDef(A, B, k), { mirror, view: lerpView(v1, v2, k), gid });
      if (k < 1) requestAnimationFrame(frame); else { el.innerHTML = stickSVG(B, { mirror, gid }); done(); }
    };
    requestAnimationFrame(frame);
  });
}

/** Lặp vô hạn qua danh sách dáng (hình minh họa động). */
export function loop(el, defs, { hold = 1400, ms = 1200 } = {}) {
  let i = 0, stop = false;
  el.innerHTML = stickSVG(defs[0]);
  if (reduce) return () => {};
  const next = async () => {
    if (stop) return;
    const a = defs[i], b = defs[(i + 1) % defs.length];
    i = (i + 1) % defs.length;
    await morph(el, a, b, { ms });
    setTimeout(next, hold);
  };
  setTimeout(next, hold);
  return () => (stop = true);
}
