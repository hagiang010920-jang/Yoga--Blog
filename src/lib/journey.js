// Tiến độ Hành trình 7 ngày, chỉ lưu trên máy người tập (localStorage).
const KEY = 'yoga-hanh-trinh';
export const TOTAL = 7;
let memory = {}; // dùng tạm khi trình duyệt chặn localStorage

const dayStamp = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** { [ngày thứ mấy]: 'YYYY-MM-DD' lúc tập xong } */
export function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    return Object.fromEntries(Object.entries(raw).filter(([k]) => Number(k) >= 1 && Number(k) <= TOTAL));
  } catch { return { ...memory }; }
}
function write(v) { memory = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} }
export function mark(n) { const v = read(); v[n] ??= dayStamp(); write(v); }
export function reset() { write({}); }

export function status() {
  const done = read(), list = Object.keys(done).map(Number), last = Object.values(done).sort().at(-1);
  let next = null;
  for (let n = 1; n <= TOTAL; n++) if (!done[n]) { next = n; break; }
  const gap = last ? Math.round((new Date(dayStamp()) - new Date(last)) / 864e5) : 0;
  return { done, count: list.length, next, today: last === dayStamp(), gap };
}
