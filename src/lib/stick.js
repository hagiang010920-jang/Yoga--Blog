// Vẽ hình người que (stick figure) nét mảnh từ góc các khớp.
// Quy ước góc: 0 = hướng lên, 90 = sang phải (hướng mặt), 180 = xuống, 270 = sang trái.
// Hình nhìn từ bên cạnh, mặt quay sang phải. "a" là tay gần, "b" tay xa; "l" chân gần, "r" chân xa.

const LEN = { torso: 15, neck: 3, head: 6, upper: 15, fore: 15, thigh: 24, shin: 23, foot: 6 };
const rad = (d) => (d * Math.PI) / 180;
const step = (p, ang, len) => [p[0] + Math.sin(rad(ang)) * len, p[1] - Math.cos(rad(ang)) * len];

export function skeleton(def) {
  const t1 = def.t ?? 0;
  const t2 = def.t2 ?? t1;
  const hip = [0, 0];
  const mid = step(hip, t1, LEN.torso);
  const neck = step(mid, t2, LEN.torso);
  const hAng = def.h ?? t2;
  const head = step(neck, hAng, LEN.neck + LEN.head);
  const limb = (from, angs, l1, l2, footLen) => {
    if (!angs) return null;
    const j = step(from, angs[0], l1);
    const e = step(j, angs[1] ?? angs[0], l2);
    const f = angs[2] != null ? step(e, angs[2], footLen) : null;
    return { j, e, f };
  };
  const sh = step(neck, t2 + 180, 2); // vai thấp hơn cổ một chút
  // nhìn chính diện: vai và hông tách sang hai bên, vuông góc với thân
  const sw = def.front ? 7 : 0, hw = def.front ? 4 : 0;
  const shA = sw ? step(sh, t2 + 90, sw) : sh, shB = sw ? step(sh, t2 - 90, sw) : sh;
  const hpL = hw ? step(hip, t1 + 90, hw) : hip, hpR = hw ? step(hip, t1 - 90, hw) : hip;
  return {
    hip, mid, neck, head, sh, shA, shB, hpL, hpR,
    a: limb(shA, def.a, LEN.upper, LEN.fore, 3),
    b: limb(shB, def.b, LEN.upper, LEN.fore, 3),
    l: limb(hpL, def.l, LEN.thigh, LEN.shin, LEN.foot),
    r: limb(hpR, def.r, LEN.thigh, LEN.shin, LEN.foot),
  };
}

const f1 = (n) => Math.round(n * 10) / 10;
const pt = (p) => `${f1(p[0])} ${f1(p[1])}`;

/**
 * Trả về chuỗi SVG.
 * opts: { size, mirror, wrong, title, focus }
 * def.rot: xoay cả hình (độ) cho tư thế nhìn từ trên xuống; def.top = true: không vẽ mặt sàn.
 */
export function stickSVG(def, opts = {}) {
  const sk0 = skeleton(def);
  const sk = def.rot ? rotateSk(sk0, def.rot) : sk0;
  const hr = LEN.head;
  const pts = [sk.hip, sk.mid, sk.neck, sk.shA, sk.shB, sk.hpL, sk.hpR];
  for (const k of ['a', 'b', 'l', 'r']) if (sk[k]) pts.push(sk[k].j, sk[k].e, ...(sk[k].f ? [sk[k].f] : []));
  // Dụng cụ chạm sàn (toGround): tính chiều cao từ điểm neo xuống mặt sàn của cơ thể và các dụng cụ khác.
  const props0 = (def.props || []).map((p) => (p.toGround ? null : propShape(p, sk)));
  const floorY = Math.max(...pts.map((p) => p[1]), ...props0.filter(Boolean).flatMap((p) => p.box.map((q) => q[1])));
  const props = (def.props || []).map((p, i) => {
    if (!p.toGround) return props0[i];
    const at = typeof p.at === 'string' ? sk[p.at] : sk[p.at[0]][p.at[1] || 'e'];
    return propShape({ ...p, h: Math.max(3, floorY - at[1] - (p.dy || 0)) }, sk);
  });
  for (const p of props) pts.push(...p.box);
  const bodyMaxY = Math.max(...pts.map((p) => p[1]), sk.head[1] + hr * 0.55);
  pts.push([sk.head[0] - hr, sk.head[1] - hr], [sk.head[0] + hr, sk.head[1] + hr]);

  const minX = Math.min(...pts.map((p) => p[0])), maxX = Math.max(...pts.map((p) => p[0]));
  const minY = Math.min(...pts.map((p) => p[1])), maxY = Math.max(...pts.map((p) => p[1]));
  const groundY = bodyMaxY + 1.3;
  const w = maxX - minX, h = Math.max(groundY, maxY) - minY;
  let side = Math.max(w, h, 92) + 14;
  let cx = (minX + maxX) / 2;
  let vx = cx - side / 2;
  let vy = def.top ? (minY + maxY) / 2 - side / 2 : groundY + 6 - side;
  if (opts.view) { [vx, vy, side] = opts.view; cx = vx + side / 2; }
  if (opts.onlyView) return [vx, vy, side];

  const ink = opts.wrong ? '#8f959b' : '#3f4448';
  const far = def.front ? ink : opts.wrong ? '#c9ccd0' : '#b5b9bd';
  const gold = '#b8946a';
  const limbPath = (L, from) => `M${pt(from)}L${pt(L.j)}L${pt(L.e)}${L.f ? `L${pt(L.f)}` : ''}`;
  const ctrl = [2 * sk.mid[0] - (sk.hip[0] + sk.neck[0]) / 2, 2 * sk.mid[1] - (sk.hip[1] + sk.neck[1]) / 2];

  const g = [];
  if (opts.focus !== false) for (const f of def.focus || []) {
    const p = focusPoint(f, sk);
    if (p) g.push(`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="11" fill="url(#glow)" stroke="none"/>`);
  }
  if (!def.top) g.push(`<path d="M${f1(vx + 5)} ${f1(groundY)}H${f1(vx + side - 5)}" stroke="#d6c6aa" stroke-width="1" stroke-dasharray="1.6 3.2"/>`);
  for (const p of props.filter((p) => p.back)) g.push(p.svg);
  if (sk.r) g.push(`<path d="${limbPath(sk.r, sk.hpR)}" stroke="${far}"/>`);
  if (sk.b) g.push(`<path d="${limbPath(sk.b, sk.shB)}" stroke="${far}"/>`);
  g.push(`<path d="M${pt(sk.hip)}Q${pt(ctrl)} ${pt(sk.neck)}" stroke="${ink}"/>`);
  if (def.front) g.push(`<path d="M${pt(sk.shA)}L${pt(sk.shB)}M${pt(sk.hpL)}L${pt(sk.hpR)}" stroke="${ink}"/>`);
  g.push(`<circle cx="${f1(sk.head[0])}" cy="${f1(sk.head[1])}" r="${hr}" stroke="${ink}" fill="#fffdf9"/>`);
  if (def.gaze != null) {
    const ga = def.gaze + (def.rot || 0);
    const p1 = step(sk.head, ga, hr * 0.35), p2 = step(sk.head, ga, hr * 0.75);
    g.push(`<path d="M${pt(p1)}L${pt(p2)}" stroke="${gold}" stroke-width="1.6"/>`);
  }
  if (sk.l) g.push(`<path d="${limbPath(sk.l, sk.hpL)}" stroke="${ink}"/>`);
  if (sk.a) g.push(`<path d="${limbPath(sk.a, sk.shA)}" stroke="${ink}"/>`);
  for (const p of props.filter((p) => !p.back)) g.push(p.svg);
  g.push(`<circle cx="${f1(sk.hip[0])}" cy="${f1(sk.hip[1])}" r="1.7" fill="${gold}" stroke="none"/>`);

  const tf = opts.mirror ? ` transform="translate(${f1(2 * cx)} 0) scale(-1 1)"` : '';
  const size = opts.size ? ` width="${opts.size}" height="${opts.size}"` : '';
  const title = opts.title ? `<title>${esc(opts.title)}</title>` : '';
  const id = opts.gid || 'g' + Math.random().toString(36).slice(2, 8);
  return `<svg class="stick${opts.wrong ? ' is-wrong' : ''}" viewBox="${f1(vx)} ${f1(vy)} ${f1(side)} ${f1(side)}"${size} role="img" aria-label="${esc(opts.title || 'Hình minh họa tư thế')}" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${title}<defs><radialGradient id="${id}"><stop offset="0" stop-color="#e3bf85" stop-opacity=".8"/><stop offset=".6" stop-color="#ecd3a8" stop-opacity=".35"/><stop offset="1" stop-color="#f1e2c6" stop-opacity="0"/></radialGradient></defs><g${tf}>${g.join('').replaceAll('url(#glow)', `url(#${id})`)}</g></svg>`;
}

function rotateSk(sk, deg) {
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg));
  const R = (p) => (p ? [p[0] * c - p[1] * s, p[0] * s + p[1] * c] : p);
  const out = {};
  for (const [k, v] of Object.entries(sk)) {
    if (Array.isArray(v)) out[k] = R(v);
    else if (v) out[k] = { j: R(v.j), e: R(v.e), f: R(v.f) };
    else out[k] = v;
  }
  return out;
}

function focusPoint(name, sk) {
  switch (name) {
    case 'hong': return sk.hip;
    case 'lung': return sk.mid;
    case 'nguc': return [(sk.mid[0] + sk.neck[0]) / 2, (sk.mid[1] + sk.neck[1]) / 2];
    case 'vai': return sk.sh;
    case 'co': return [(sk.neck[0] + sk.head[0]) / 2, (sk.neck[1] + sk.head[1]) / 2];
    case 'dui': return sk.l ? [(sk.hip[0] + sk.l.j[0]) / 2, (sk.hip[1] + sk.l.j[1]) / 2] : null;
    case 'sau-dui': return sk.l ? [(sk.hip[0] + sk.l.j[0]) / 2, (sk.hip[1] + sk.l.j[1]) / 2] : null;
    case 'bung': return [(sk.hip[0] + sk.mid[0]) / 2, (sk.hip[1] + sk.mid[1]) / 2];
    case 'chan': return sk.l ? sk.l.j : null;
    default: return null;
  }
}

function propShape(p, sk) {
  const r = propShape0(p, sk);
  r.back = p.back !== false && p.type !== 'strap';
  return r;
}

function propShape0(p, sk) {
  const gold = '#b8946a';
  const at = typeof p.at === 'string' ? sk[p.at] || sk.hip : p.at && sk[p.at[0]] ? sk[p.at[0]][p.at[1] || 'e'] : sk.hip;
  const dx = p.dx || 0, dy = p.dy || 0;
  if (p.type === 'block') {
    const w = p.w || 7, hh = p.h || 10;
    const x = at[0] - w / 2 + dx, y = at[1] + dy;
    return { svg: `<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${hh}" rx="1" stroke="${gold}" stroke-width="1.3" fill="#f4ede1"/>`, box: [[x, y], [x + w, y + hh]] };
  }
  if (p.type === 'bolster') {
    const w = p.w || 26, hh = 6;
    const x = at[0] - w / 2 + dx, y = at[1] + dy;
    return { svg: `<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${hh}" rx="3" stroke="${gold}" stroke-width="1.3" fill="#f4ede1"/>`, box: [[x, y], [x + w, y + hh]] };
  }
  if (p.type === 'blanket') {
    const w = p.w || 18, hh = 3.2;
    const x = at[0] - w / 2 + dx, y = at[1] + dy;
    return { svg: `<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${hh}" rx="1.4" stroke="${gold}" stroke-width="1.1" fill="#f4ede1"/>`, box: [[x, y], [x + w, y + hh]] };
  }
  if (p.type === 'wall') {
    const x = at[0] + dx;
    const y1 = at[1] + (p.y1 ?? -40), y2 = at[1] + (p.y2 ?? 10);
    return { svg: `<path d="M${f1(x)} ${f1(y1)}V${f1(y2)}" stroke="${gold}" stroke-width="1.6"/><path d="M${f1(x)} ${f1(y1)}h3M${f1(x)} ${f1((y1 + y2) / 2)}h3M${f1(x)} ${f1(y2)}h3" stroke="#d9cbb3" stroke-width=".8"/>`, box: [[x, y1], [x + 3, y2]] };
  }
  if (p.type === 'chair') {
    // Ghế nhìn ngang: mặt ghế ngay dưới điểm neo, chân ghế xuống sàn, lưng ghế ở phía sau (flip: lưng ghế phía trước).
    const w = p.w || 16, legH = p.h ?? 24, backH = p.bh ?? 20, dir = p.flip ? -1 : 1;
    const x0 = at[0] + dx - dir * 6, x1 = x0 + dir * w, y = at[1] + dy + 1.6;
    const st = `stroke="${gold}" stroke-width="1.4"`;
    const svg = `<path d="M${f1(x0)} ${f1(y)}H${f1(x1)}" ${st}/><path d="M${f1(x0 + dir)} ${f1(y)}V${f1(y + legH)}M${f1(x1 - dir)} ${f1(y)}V${f1(y + legH)}M${f1(x0)} ${f1(y)}V${f1(y - backH)}" ${st}/>`;
    return { svg, box: [[Math.min(x0, x1), y - backH], [Math.max(x0, x1), y + legH]] };
  }
  if (p.type === 'strap') {
    const from = sk[p.from[0]][p.from[1] || 'e'], to = sk[p.to[0]][p.to[1] || 'f'] || sk[p.to[0]].e;
    return { svg: `<path d="M${pt(from)}L${pt(to)}" stroke="${gold}" stroke-width="1.2" stroke-dasharray="2.5 1.5"/>`, box: [from, to] };
  }
  return { svg: '', box: [] };
}

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

// Khung nhìn [x, y, cạnh] của một dáng (dùng để nội suy khi chuyển động)
export const viewOf = (def) => stickSVG(def, { onlyView: true });

const KEYS = ['t', 't2', 'h'];
const LIMBS = ['a', 'b', 'l', 'r'];
const angLerp = (x, y, k) => { let d = ((y - x + 540) % 360) - 180; return x + d * k; };
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

// Nội suy giữa hai dáng; k từ 0 đến 1. Hai dáng khác kiểu nhìn (nghiêng/chính diện) thì đổi ở giữa.
export function lerpDef(A, B, k) {
  const e = ease(k);
  if (!!A.front !== !!B.front || !!A.top !== !!B.top || (A.rot || 0) !== (B.rot || 0)) return e < 0.5 ? { ...A, props: [] } : { ...B, props: e > 0.98 ? B.props : [] };
  const out = { front: B.front, focus: e > 0.6 ? B.focus : A.focus, props: e > 0.98 ? B.props : [] };
  const ta = A.t ?? 0, tb = B.t ?? 0;
  out.t = angLerp(ta, tb, e);
  out.t2 = angLerp(A.t2 ?? ta, B.t2 ?? tb, e);
  out.h = angLerp(A.h ?? A.t2 ?? ta, B.h ?? B.t2 ?? tb, e);
  for (const L of LIMBS) {
    const x = A[L], y = B[L];
    if (!x || !y) { out[L] = (e < 0.5 ? x : y) || y || x; continue; }
    const n = Math.max(x.length, y.length);
    out[L] = [];
    for (let i = 0; i < n; i++) {
      const xi = x[i] ?? (i === 2 ? x[1] + 90 : x[i - 1]), yi = y[i] ?? (i === 2 ? y[1] + 90 : y[i - 1]);
      if (i === 2 && (x[2] == null || y[2] == null) && e < 0.98 && y[2] == null) continue;
      out[L].push(angLerp(xi, yi, e));
    }
  }
  if (B.gaze != null && e > 0.7) out.gaze = B.gaze;
  return out;
}
export const lerpView = (v1, v2, k) => { const e = ease(k); return v1.map((x, i) => x + (v2[i] - x) * e); };
