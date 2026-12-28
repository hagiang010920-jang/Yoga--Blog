// Hoa sen nhìn thẳng từ trên, vẽ bằng canvas 2D. Mỗi vòng cánh được vẽ sẵn một lần rồi xoay và phóng dần khi nở.
// few: bản ít cánh (22 đến 24 cánh), không thì bản nhiều cánh
// Kiểu: 'giay' (giấy trắng xếp lớp, có bóng đổ), 'mandala' (nét vàng chạm trổ), 'suong' (cánh trong mờ chồng lên nhau)
const TAU = Math.PI * 2;
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

// Cánh sen hướng lên, từ bán kính a đến b, nửa bề ngang w, đầu cánh thắt nhọn
function petal(c, a, b, w, k = 1) {
  const L = (b - a) * k, y0 = -(a + (b - a) * 0.42) + L * 0.42; w *= k;
  const y = (f) => y0 - L * f;
  c.beginPath();
  c.moveTo(0, y(0));
  c.bezierCurveTo(w * 0.62, y(0.08), w * 1.16, y(0.4), w * 0.84, y(0.66));
  c.bezierCurveTo(w * 0.6, y(0.84), w * 0.14, y(0.9), 0, y(1));
  c.bezierCurveTo(-w * 0.14, y(0.9), -w * 0.6, y(0.84), -w * 0.84, y(0.66));
  c.bezierCurveTo(-w * 1.16, y(0.4), -w * 0.62, y(0.08), 0, y(0));
  c.closePath();
}
// Gân toả từ gốc cánh, cong theo mép
function veins(c, a, b, w, n) {
  const L = b - a;
  for (let i = -n; i <= n; i++) {
    const f = i / (n + 0.6), top = 0.9 - 0.3 * Math.abs(f) ** 1.6;
    c.beginPath(); c.moveTo(w * f * 0.12, -(a + L * 0.05));
    c.bezierCurveTo(w * f * 0.8, -(a + L * 0.25), w * f * 1.12, -(a + L * 0.5), w * f * (0.74 - 0.35 * (1 - Math.abs(f))), -(a + L * top));
    c.stroke();
  }
}
const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const ring = (c, r) => { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); };
function gold(c, r) {
  const g = c.createLinearGradient(-r, -r, r, r);
  [[0, '#a37c4a'], [0.3, '#cfae77'], [0.48, '#9b7544'], [0.7, '#d3b27c'], [1, '#946e3f']].forEach(([o, h]) => g.addColorStop(o, h));
  return g;
}
const around = (c, n, off, fn) => { for (let i = 0; i < n; i++) { c.save(); c.rotate(((i + off) / n) * TAU); fn(i); c.restore(); } };
// Đài sen: hạt xếp theo góc vàng như hoa thật
function pod(c, r, R, line) {
  const g = c.createRadialGradient(-r * 0.3, -r * 0.3, 0, 0, 0, r);
  g.addColorStop(0, '#fbf1d9'); g.addColorStop(1, '#dfc592');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
  c.strokeStyle = gold(c, R); c.lineWidth = line; ring(c, r);
  c.fillStyle = '#a27c49';
  for (let i = 0; i < 19; i++) { const q = r * 0.8 * Math.sqrt((i + 0.35) / 19), a = i * 2.39996; dot(c, q * Math.cos(a), q * Math.sin(a), r * 0.062); }
}
function stamens(c, n, a, b, line) {
  c.lineWidth = line;
  around(c, n, 0, (i) => { const e = b - (i % 3) * (b - a) * 0.16; c.strokeStyle = '#c9a468'; c.beginPath(); c.moveTo(0, -a); c.lineTo(0, -e); c.stroke(); c.fillStyle = '#b1823f'; c.beginPath(); c.ellipse(0, -e, line * 1.5, line * 3, 0, 0, TAU); c.fill(); });
}

// Mỗi vòng: s..e là khoảng thời gian nở, tw là góc xoay khi khép, paint vẽ vòng đó với bán kính chuẩn R
const STYLES = {
  giay(R, few) {
    const u = R / 300;
    const sheet = (n, off, a, b, w, root, tip) => (c) => {
      const one = () => {
        petal(c, a * R, b * R, w * R);
        const g = c.createLinearGradient(0, -a * R, 0, -b * R);
        g.addColorStop(0, root); g.addColorStop(0.62, tip); g.addColorStop(1, tip);
        c.save(); c.shadowColor = 'rgba(84,66,42,.42)'; c.shadowBlur = 15 * u; c.shadowOffsetX = 2.5 * u; c.shadowOffsetY = 4 * u;
        c.fillStyle = g; c.fill(); c.restore();
        c.save(); petal(c, a * R, b * R, w * R); c.clip();
        // nếp gấp giữa cánh: một nửa sáng, một nửa hơi tối
        const f = c.createLinearGradient(0, 0, w * R, 0);
        f.addColorStop(0, 'rgba(120,98,66,.17)'); f.addColorStop(0.55, 'rgba(120,98,66,0)');
        c.fillStyle = f; c.fillRect(0, -b * R, w * R * 1.3, (b - a) * R * 0.94);
        c.restore();
        c.strokeStyle = gold(c, R); c.lineWidth = 1.25 * u; petal(c, a * R, b * R, w * R); c.stroke();
      };
      around(c, n, off, one);
      c.save(); c.rotate((off / n) * TAU); c.beginPath(); c.rect(-R, -R, R, R); c.clip(); one(); c.restore();
    };
    const heart = (c) => { stamens(c, 44, 0.1 * R, 0.2 * R, 1 * u); pod(c, 0.1 * R, R, 1.3 * u); };
    if (few) return [
      { s: 0, e: 0.66, tw: 0.7, paint: sheet(8, 0, 0.16, 0.95, 0.27, '#b9b2a6', '#e6e4df') },
      { s: 0.16, e: 0.84, tw: -0.6, paint: sheet(8, 0.5, 0.1, 0.74, 0.225, '#cbbb9d', '#f3f1ec') },
      { s: 0.34, e: 1, tw: 0.7, paint(c) { sheet(8, 0, 0.06, 0.5, 0.155, '#dac59d', '#ffffff')(c); heart(c); } },
    ];
    return [
      { s: 0, e: 0.6, tw: 0.8, paint: sheet(12, 0, 0.3, 0.95, 0.185, '#b5afa5', '#e3e1dc') },
      { s: 0.08, e: 0.7, tw: -0.6, paint: sheet(12, 0.5, 0.24, 0.81, 0.165, '#c4b8a4', '#eeece7') },
      { s: 0.18, e: 0.8, tw: 0.6, paint: sheet(12, 0, 0.17, 0.655, 0.138, '#cdbd9f', '#f7f5f1') },
      { s: 0.28, e: 0.9, tw: -0.7, paint: sheet(8, 0.5, 0.1, 0.5, 0.15, '#d6c3a0', '#fcfbf8') },
      { s: 0.4, e: 1, tw: 0.8, paint(c) {
        sheet(8, 0, 0.06, 0.35, 0.105, '#dcc79f', '#ffffff')(c);
        stamens(c, 44, 0.1 * R, 0.185 * R, 1 * u); pod(c, 0.095 * R, R, 1.3 * u);
      } },
    ];
  },
  mandala(R, few) {
    const u = R / 300, G = (c) => gold(c, R);
    const leaf = (c, n, off, a, b, w, fill, deco) => {
     const one = () => {
      petal(c, a * R, b * R, w * R);
      const g = c.createLinearGradient(0, -a * R, 0, -b * R); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]);
      c.fillStyle = g; c.fill(); c.strokeStyle = c.G; c.lineWidth = 1.7 * u; c.stroke();
      deco();
     };
     around(c, n, off, one);
     // vẽ lại nửa trái cánh đầu để cánh cuối cũng nằm dưới như mọi cánh khác
     c.save(); c.rotate((off / n) * TAU); c.beginPath(); c.rect(-R, -R, R, R); c.clip(); one(); c.restore();
    };
    const halo = { s: 0.5, e: 1, tw: -0.5, fade: true, paint(c) {
        c.strokeStyle = c.G; c.fillStyle = c.G; c.lineWidth = 0.9 * u;
        ring(c, 0.862 * R); ring(c, 0.846 * R);
        around(c, few ? 8 : 16, 0, () => { dot(c, 0, -0.975 * R, 3.1 * u); dot(c, 0, -0.945 * R, 1.7 * u); });
        around(c, 96, 0.5, () => dot(c, 0, -0.88 * R, 1.15 * u));
        around(c, 16, 0.5, () => { c.beginPath(); c.arc(0, -0.862 * R, 0.052 * R, Math.PI, TAU); c.stroke(); dot(c, 0, -0.893 * R, 2 * u); });
      } };
    const heart = (c) => { stamens(c, 40, 0.1 * R, 0.2 * R, 0.9 * u); pod(c, 0.105 * R, R, 1.4 * u); };
    const rings = few ? [
      halo,
      { s: 0, e: 0.66, tw: 0.8, paint(c) {
        leaf(c, 8, 0, 0.2, 0.93, 0.25, ['#cbb28a', '#f1e7d6'], () => {
          c.lineWidth = 0.7 * u; petal(c, 0.2 * R, 0.93 * R, 0.25 * R, 0.9); c.stroke();
          c.lineWidth = 0.6 * u; veins(c, 0.3 * R, 0.87 * R, 0.195 * R, 6);
        });
      } },
      { s: 0.16, e: 0.84, tw: -0.8, paint(c) {
        leaf(c, 8, 0.5, 0.12, 0.72, 0.205, ['#dac7a6', '#fdfaf4'], () => {
          c.lineWidth = 0.7 * u; petal(c, 0.12 * R, 0.72 * R, 0.205 * R, 0.88); c.stroke();
          c.fillStyle = c.G; petal(c, 0.46 * R, 0.63 * R, 0.026 * R); c.fill(); dot(c, 0, -0.435 * R, 1.8 * u); dot(c, 0, -0.41 * R, 1.3 * u);
        });
      } },
      { s: 0.34, e: 1, tw: 0.8, paint(c) {
        leaf(c, 8, 0, 0.08, 0.47, 0.14, ['#e4d3b4', '#ffffff'], () => {
          c.lineWidth = 0.7 * u; petal(c, 0.08 * R, 0.47 * R, 0.14 * R, 0.86); c.stroke();
          c.lineWidth = 0.6 * u; veins(c, 0.14 * R, 0.43 * R, 0.1 * R, 4);
        });
        heart(c);
      } },
    ] : [
      halo,
      { s: 0, e: 0.62, tw: 0.9, paint(c) {
        leaf(c, 16, 0, 0.3, 0.93, 0.135, ['#c8ae85', '#efe4d1'], () => {
          c.lineWidth = 0.7 * u; petal(c, 0.3 * R, 0.93 * R, 0.135 * R, 0.86); c.stroke();
          c.lineWidth = 0.6 * u; veins(c, 0.42 * R, 0.86 * R, 0.095 * R, 3);
        });
      } },
      { s: 0.12, e: 0.75, tw: -0.8, paint(c) {
        leaf(c, 16, 0.5, 0.2, 0.755, 0.118, ['#d8c4a2', '#fdfaf4'], () => {
          c.lineWidth = 0.7 * u; petal(c, 0.2 * R, 0.755 * R, 0.118 * R, 0.84); c.stroke();
          c.fillStyle = c.G; petal(c, 0.5 * R, 0.66 * R, 0.022 * R); c.fill(); dot(c, 0, -0.475 * R, 1.7 * u); dot(c, 0, -0.452 * R, 1.2 * u);
        });
      } },
      { s: 0.26, e: 0.88, tw: 0.8, paint(c) {
        leaf(c, 8, 0, 0.12, 0.575, 0.165, ['#e0cfb1', '#ffffff'], () => {
          c.lineWidth = 0.7 * u; petal(c, 0.12 * R, 0.575 * R, 0.165 * R, 0.88); c.stroke();
          c.lineWidth = 0.6 * u; veins(c, 0.16 * R, 0.52 * R, 0.13 * R, 5);
        });
      } },
      { s: 0.4, e: 1, tw: -0.9, paint(c) {
        leaf(c, 8, 0.5, 0.08, 0.4, 0.115, ['#e8d9bd', '#ffffff'], () => {
          c.lineWidth = 0.7 * u; petal(c, 0.08 * R, 0.4 * R, 0.115 * R, 0.84); c.stroke();
          c.lineWidth = 0.6 * u; petal(c, 0.16 * R, 0.35 * R, 0.045 * R); c.stroke();
        });
        stamens(c, 40, 0.1 * R, 0.19 * R, 0.9 * u);
        pod(c, 0.105 * R, R, 1.4 * u);
      } },
    ];
    return rings.map((x) => ({ ...x, paint: (c) => { c.G = G(c); x.paint(c); } }));
  },
  suong(R, few) {
    const u = R / 300;
    const veil = (n, off, a, b, w, tone, al) => (c) => around(c, n, off, (i) => {
      const j = Math.sin(i * 12.9 + n) * 0.5; // lệch nhẹ cho tự nhiên
      c.rotate(j * 0.07); const B = b * (1 + j * 0.045) * R, A = a * R, W = w * (1 + j * 0.08) * R;
      c.save(); petal(c, A, B, W); c.clip();
      const g = c.createLinearGradient(0, -A, 0, -B);
      g.addColorStop(0, `rgba(${tone},${al * 1.5})`); g.addColorStop(0.45, `rgba(255,255,255,${0.30 + al})`); g.addColorStop(0.85, `rgba(255,253,249,${0.42 + al})`); g.addColorStop(1, `rgba(${tone},${al * 2})`);
      c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R);
      for (let k = 0; k < 7; k++) { c.strokeStyle = `rgba(${tone},${al * 0.42})`; c.lineWidth = (3 + k * 5) * u; petal(c, A, B, W); c.stroke(); }
      c.strokeStyle = `rgba(${tone},${al * 1.5})`; c.lineWidth = 0.55 * u; veins(c, A, B, W, 8);
      c.restore();
      c.strokeStyle = 'rgba(166,130,82,.62)'; c.lineWidth = 0.9 * u; petal(c, A, B, W); c.stroke();
    });
    const GO = '186,154,92', GR = '140,146,150';
    if (few) return [
      { s: 0, e: 0.66, tw: 0.6, paint: veil(8, 0, 0.07, 0.97, 0.265, GR, 0.16) },
      { s: 0.16, e: 0.84, tw: -0.4, paint: veil(8, 0.5, 0.06, 0.79, 0.24, GO, 0.17) },
      { s: 0.34, e: 1, tw: 0.6, paint(c) { veil(6, 0.2, 0.05, 0.53, 0.185, GO, 0.17)(c); stamens(c, 54, 0.1 * R, 0.21 * R, 0.8 * u); pod(c, 0.095 * R, R, 1.1 * u); } },
    ];
    return [
      { s: 0, e: 0.6, tw: 0.7, paint: veil(9, 0, 0.08, 0.97, 0.235, GR, 0.15) },
      { s: 0.08, e: 0.7, tw: 0.5, paint: veil(9, 0.5, 0.07, 0.86, 0.225, GO, 0.17) },
      { s: 0.18, e: 0.8, tw: -0.4, paint: veil(8, 0.2, 0.06, 0.71, 0.2, GO, 0.17) },
      { s: 0.3, e: 0.9, tw: -0.6, paint: veil(8, 0.7, 0.05, 0.55, 0.165, GO, 0.17) },
      { s: 0.42, e: 1, tw: 0.6, paint(c) { veil(7, 0.1, 0.04, 0.39, 0.125, GO, 0.17)(c); stamens(c, 54, 0.1 * R, 0.2 * R, 0.8 * u); pod(c, 0.095 * R, R, 1.1 * u); } },
    ];
  },
};

export function createLotus(canvas, style = 'suong', few = true) {
  const ctx = canvas.getContext('2d');
  let rings = [], size = 0, last = 1;
  function build(px) {
    size = px;
    rings = STYLES[style](px * 0.485, few).map((r) => {
      const c = document.createElement('canvas'); c.width = c.height = px;
      const g = c.getContext('2d'); g.translate(px / 2, px / 2); g.lineJoin = 'round'; r.paint(g);
      return { ...r, img: c };
    });
  }
  function draw(t = last) {
    last = t;
    const d = Math.min(3, Math.max(2, devicePixelRatio || 1)), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (Math.min(w, h) !== size) build(Math.min(w, h));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingQuality = 'high';
    for (const r of rings) {
      const k = ease((t - r.s) / (r.e - r.s)), z = 0.24 + 0.76 * k, a = (1 - k) * r.tw + t * 0.12;
      if (r.fade && k < 0.01) continue;
      ctx.globalAlpha = r.fade ? k : 1;
      ctx.setTransform(z * Math.cos(a), z * Math.sin(a), -z * Math.sin(a), z * Math.cos(a), w / 2, h / 2);
      ctx.drawImage(r.img, -size / 2, -size / 2);
    }
    ctx.globalAlpha = 1;
  }
  new ResizeObserver(() => draw()).observe(canvas);
  return { draw, setStyle(n, f = few) { style = n; few = f; size = 0; draw(); } };
}

export { petal, veins, stamens, pod }; // dùng chung cho hoa của Hành trình 7 ngày
