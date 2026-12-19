// Gương AI: nhận dáng người qua camera ngay trên máy (MediaPipe Pose Landmarker, miễn phí),
// so góc các khớp với dáng mẫu và đưa ra lời nhắc chỉnh.
// BẢO MẬT: thư viện, bộ máy WASM và mô hình đều đặt ngay trên web này (/mediapipe), không gọi dịch vụ bên ngoài.
// Khung hình camera chỉ được xử lý trong bộ nhớ trình duyệt, không lưu, không gửi đi đâu.
const CDN = '/mediapipe';
const MODEL = '/mediapipe/pose_landmarker_lite.task';

const norm = (a) => ((a % 360) + 360) % 360;
const elev = (a) => { const e = norm(a); return e > 180 ? 360 - e : e; }; // 0 = hướng lên, 180 = hướng xuống
const diff = (a, b) => Math.abs(((b - a + 540) % 360) - 180);
const mid = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, visibility: Math.min(p.visibility ?? 1, q.visibility ?? 1) });

// Đặc trưng của dáng mẫu (từ góc vẽ người que)
export function targetFeatures(def) {
  const t = def.t ?? 0, t2 = def.t2 ?? t;
  const torso = norm(t + ((((t2 - t) + 540) % 360) - 180) / 2);
  const limb = (L) => (L ? { up: elev(L[0]), bend: diff(L[0], L[1] ?? L[0]) } : null);
  return { torso: elev(torso), arms: [limb(def.a), limb(def.b)], legs: [limb(def.l), limb(def.r)] };
}

// Đặc trưng của người thật (33 điểm BlazePose)
function userFeatures(lm, aspect) {
  const P = (i) => ({ x: lm[i].x * aspect, y: lm[i].y, visibility: lm[i].visibility ?? 1 });
  const ang = (p, q) => (Math.atan2(q.x - p.x, -(q.y - p.y)) * 180) / Math.PI;
  const ok = (...ps) => ps.every((p) => p.visibility > 0.45);
  const hip = mid(P(23), P(24)), sh = mid(P(11), P(12));
  const limb = (a, b, c) => {
    const A = P(a), B = P(b), C = P(c);
    if (!ok(A, B, C)) return null;
    const u = ang(A, B), l = ang(B, C);
    return { up: elev(u), bend: diff(u, l) };
  };
  return {
    torso: ok(hip, sh) ? elev(ang(hip, sh)) : null,
    arms: [limb(11, 13, 15), limb(12, 14, 16)],
    legs: [limb(23, 25, 27), limb(24, 26, 28)],
  };
}

const NAMES = { arms: ['tay'], legs: ['chân'] };

/** So sánh, trả về { score, tips[], bad: Set(segment keys) } */
export function compare(user, target) {
  const errs = [];
  if (user.torso != null) errs.push({ k: 'torso', e: user.torso - target.torso, w: 1.3 });
  for (const part of ['legs', 'arms']) {
    const [u1, u2] = user[part], [t1, t2] = target[part];
    if (!t1 || !t2) continue;
    // ghép tay/chân của người tập với dáng mẫu sao cho lệch ít nhất
    const cost = (u, t) => (u ? Math.abs(u.up - t.up) + Math.abs(u.bend - t.bend) : 0);
    const swap = cost(u1, t2) + cost(u2, t1) < cost(u1, t1) + cost(u2, t2);
    const pairs = swap ? [[u1, t2, 1], [u2, t1, 0]] : [[u1, t1, 0], [u2, t2, 1]];
    for (const [u, t, side] of pairs) {
      if (!u) continue;
      const w = part === 'arms' ? 0.6 : 1;
      errs.push({ k: `${part}-up-${side}`, part, kind: 'up', e: u.up - t.up, w, uIdx: pairs.indexOf(pairs.find((p) => p[0] === u)) });
      errs.push({ k: `${part}-bend-${side}`, part, kind: 'bend', e: u.bend - t.bend, w });
    }
  }
  if (!errs.length) return { score: 0, tips: [], bad: new Set(), seen: false };
  const mean = errs.reduce((s, x) => s + Math.abs(x.e) * x.w, 0) / errs.reduce((s, x) => s + x.w, 0);
  const score = Math.max(0, Math.min(100, Math.round(100 - mean * 1.25)));
  const TH = 18;
  const worst = errs.filter((x) => Math.abs(x.e) > TH).sort((a, b) => Math.abs(b.e) * b.w - Math.abs(a.e) * a.w);
  const tips = [], seen = new Set();
  for (const x of worst) {
    let msg;
    if (x.k === 'torso') msg = x.e > 0 ? 'Nâng thân lên, dựng lưng thẳng hơn' : 'Gập hoặc nghiêng thân thêm một chút';
    else if (x.kind === 'bend') msg = x.part === 'legs' ? (x.e < 0 ? 'Gập gối nhiều hơn' : 'Duỗi gối thẳng hơn') : (x.e < 0 ? 'Gập khuỷu tay thêm' : 'Duỗi thẳng tay hơn');
    else msg = x.part === 'legs' ? (x.e > 0 ? 'Nâng đùi cao hơn' : 'Hạ đùi thấp xuống') : (x.e > 0 ? 'Đưa tay lên cao hơn' : 'Hạ tay thấp xuống');
    if (!seen.has(msg)) { seen.add(msg); tips.push(msg); }
    if (tips.length >= 2) break;
  }
  return { score, tips, bad: new Set(worst.map((x) => x.k)), seen: true };
}

const BONES = [[11, 12], [11, 23], [12, 24], [23, 24], [11, 13], [13, 15], [12, 14], [14, 16], [23, 25], [25, 27], [24, 26], [26, 28]];

/** Bật camera và vòng nhận dáng. Trả về hàm dừng. */
export async function startMirror({ video, canvas, getTarget, onUpdate, onStatus }) {
  onStatus?.('Đang mở camera…');
  const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
  video.srcObject = stream;
  await video.play();
  onStatus?.('Đang tải bộ nhận dáng (lần đầu khoảng 6 MB)…');
  const { FilesetResolver, PoseLandmarker } = await import(/* @vite-ignore */ `${CDN}/vision_bundle.mjs`);
  const fs = await FilesetResolver.forVisionTasks(CDN);
  let lmk;
  try { lmk = await PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: MODEL, delegate: 'GPU' }, runningMode: 'VIDEO', numPoses: 1 }); }
  catch (e) { lmk = await PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: MODEL, delegate: 'CPU' }, runningMode: 'VIDEO', numPoses: 1 }); }
  onStatus?.('');
  const ctx = canvas.getContext('2d');
  let stop = false, last = -1, smooth = null;
  const loop = () => {
    if (stop) return;
    if (video.readyState >= 2 && video.currentTime !== last) {
      last = video.currentTime;
      const W = (canvas.width = video.videoWidth), H = (canvas.height = video.videoHeight);
      const res = lmk.detectForVideo(video, performance.now());
      ctx.clearRect(0, 0, W, H);
      const lm = res.landmarks && res.landmarks[0];
      if (lm) {
        const r = compare(userFeatures(lm, W / H), targetFeatures(getTarget()));
        smooth = smooth == null ? r.score : smooth * 0.8 + r.score * 0.2;
        // vẽ khung xương người tập: vàng = khớp, xám đứt = cần chỉnh
        const badJoint = new Set();
        for (const k of r.bad) { if (k === 'torso') [11, 12, 23, 24].forEach((i) => badJoint.add(i)); }
        ctx.lineCap = 'round';
        for (const [a, b] of BONES) {
          const A = lm[a], B = lm[b];
          if ((A.visibility ?? 1) < 0.45 || (B.visibility ?? 1) < 0.45) continue;
          const bad = badJoint.has(a) && badJoint.has(b);
          ctx.strokeStyle = bad ? 'rgba(160,160,165,.95)' : 'rgba(214,176,118,.95)';
          ctx.lineWidth = Math.max(4, W / 110);
          ctx.setLineDash(bad ? [10, 8] : []);
          ctx.beginPath(); ctx.moveTo(A.x * W, A.y * H); ctx.lineTo(B.x * W, B.y * H); ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.fillStyle = '#fffaf0';
        for (const i of [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28]) { const p = lm[i]; if ((p.visibility ?? 1) > 0.45) { ctx.beginPath(); ctx.arc(p.x * W, p.y * H, Math.max(4, W / 140), 0, 7); ctx.fill(); } }
        onUpdate?.({ score: Math.round(smooth), tips: r.tips, seen: true });
      } else onUpdate?.({ score: 0, tips: [], seen: false });
    }
    requestAnimationFrame(loop);
  };
  loop();
  return () => { stop = true; stream.getTracks().forEach((t) => t.stop()); try { lmk.close(); } catch (e) {} ctx.clearRect(0, 0, canvas.width, canvas.height); };
}
