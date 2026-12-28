// Hành trình 7 ngày cho người mới. Tư thế lấy từ poses.js (nguồn ghi ở từng tư thế), bài thiền từ meditation.js.
// Thứ tự các ngày và số nhịp thở do trang tự sắp xếp; trang có ghi rõ điều này.
import { poseBySlug } from './poses.js';
import { BREATH_SEC } from './sequences.js';

export const JOURNEY_SOURCES = {
  nhs: { short: 'NHS', name: 'Breathing exercises for stress', org: 'Dịch vụ Y tế Quốc gia Anh (NHS)', url: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/' },
  medline: { short: 'MedlinePlus', name: 'Yoga for health', org: 'Thư viện Y khoa Quốc gia Mỹ', url: 'https://medlineplus.gov/ency/patientinstructions/000876.htm' },
  nccih: { short: 'NCCIH', name: 'Yoga: Effectiveness and Safety', org: 'Trung tâm Sức khỏe Bổ sung và Tích hợp Quốc gia, thuộc Viện Y tế Quốc gia Mỹ (NIH)', url: 'https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety' },
  ucl: { short: 'UCL', name: 'How long does it take to form a habit?', org: 'Đại học College London, nghiên cứu của Phillippa Lally và cộng sự', url: 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit' },
};
const yj = (slug) => ({ short: 'Yoga Journal', url: poseBySlug[slug].src });

// quiet: phần tĩnh. kind 'tho' = thở đếm 1 đến 5 theo NHS; còn lại là mã bài trong PRACTICES.
export const DAYS = [
  {
    name: 'Gặp lại hơi thở', lead: 'Ngày đầu chỉ cần thở và làm quen với tấm thảm.',
    quiet: { kind: 'tho', min: 5 },
    items: [
      { p: 'ngoi-de', b: 6, note: 'Ngồi lên chăn gấp nếu gối cao hơn hông.' },
      { p: 'meo-bo', b: 6 },
      { p: 'xac-chet', b: 15 },
    ],
    tip: ['Để hơi thở xuống sâu trong bụng ở mức thấy dễ chịu, đừng cố ép.', JOURNEY_SOURCES.nhs],
  },
  {
    name: 'Đánh thức cột sống', lead: 'Cong, ưỡn, xoay thật chậm rồi nằm nghỉ.',
    items: [
      { p: 'meo-bo', b: 8 },
      { p: 'em-be', b: 6 },
      { p: 'nhan-su', b: 5 },
      { p: 'van-xoan-nam', b: 6 },
      { p: 'xac-chet', b: 20, note: 'Co gối nếu lưng dưới khó chịu.' },
    ],
    tip: ['Học chậm phần căn bản trước, đừng đẩy mình quá mức dễ chịu. Thấy đau hoặc mệt thì dừng lại nghỉ.', JOURNEY_SOURCES.medline],
  },
  {
    name: 'Thả vai, nhẹ cổ', lead: 'Dành cho đôi vai ngồi máy tính cả ngày.',
    quiet: { kind: 'tho', min: 5 },
    items: [
      { p: 'ngoi-de', b: 4 },
      { p: 'van-xoan-ngoi', b: 4 },
      { p: 'cun-con', b: 6 },
      { p: 'xac-chet', b: 15 },
    ],
    tip: ['Ở tư thế Cún con, nếu đầu chưa chạm sàn thì kê gạch hoặc chăn gấp dưới trán để cổ không phải gồng.', yj('cun-con')],
  },
  {
    name: 'Đứng cho vững', lead: 'Cảm nhận bàn chân, rồi thử giữ thăng bằng.',
    quiet: { kind: 'di-bo', min: 3 },
    items: [
      { p: 'nui', b: 5 },
      { p: 'cay', b: 4, note: 'Đứng cạnh tường để có chỗ vịn khi chao.' },
      { p: 'chien-binh-2', b: 5 },
      { p: 'em-be', b: 6 },
      { p: 'xac-chet', b: 15 },
    ],
    tip: ['Ở tư thế Cái cây, đặt bàn chân ở đùi trong hoặc ống chân, tránh đặt lên đầu gối. Chưa vững thì để ngón chân chạm sàn.', yj('cay')],
  },
  {
    name: 'Mở hông nhẹ nhàng', lead: 'Cho người ngồi nhiều, hông và háng cứng.',
    items: [
      { p: 'meo-bo', b: 6 },
      { p: 'lunge-thap', b: 5 },
      { p: 'goc-co-dinh', b: 8 },
      { p: 'em-be-hanh-phuc', b: 6 },
      { p: 'xac-chet', b: 20 },
    ],
    tip: ['Khi ngồi bướm, gối không chạm sàn là bình thường. Kéo giãn không được gây đau.', yj('goc-co-dinh')],
  },
  {
    name: 'Ngày nghỉ ngơi', lead: 'Hôm nay không cần cố gắng. Chỉ nằm xuống và để cơ thể được đỡ.',
    quiet: { kind: 'quet-co-the', min: 5 },
    items: [
      { p: 'em-be', b: 8 },
      { p: 'chan-len-tuong', b: 30, note: 'Nguồn gợi ý nằm ít nhất 10 phút nếu có thời gian.' },
    ],
    tip: ['Khi gác chân lên tường, mông không cần chạm tường. Muốn ra thì co gối, lăn sang bên, nghỉ vài nhịp rồi mới ngồi dậy.', yj('chan-len-tuong')],
  },
  {
    name: 'Bông sen của bạn', lead: 'Ghép những gì đã học thành một buổi tập trọn vẹn.',
    quiet: { kind: 'hoi-tho', min: 5 },
    items: [
      { p: 'nui', b: 5 },
      { p: 'meo-bo', b: 6 },
      { p: 'cho-up-mat', b: 4, note: 'Co gối thoải mái, gót chưa chạm sàn cũng không sao.' },
      { p: 'em-be', b: 6 },
      { p: 'chien-binh-2', b: 4 },
      { p: 'cay', b: 4 },
      { p: 'cay-cau', b: 4 },
      { p: 'xac-chet', b: 20 },
    ],
    tip: ['Trong nghiên cứu của UCL, một thói quen mới cần trung bình 66 ngày. Bảy ngày này là khởi đầu, bạn đừng sốt ruột.', JOURNEY_SOURCES.ucl],
  },
].map((d, i) => {
  const sec = d.items.reduce((t, it) => t + it.b * BREATH_SEC * (poseBySlug[it.p].sides ? 2 : 1) + 10, 0);
  const move = Math.max(1, Math.round(sec / 60));
  return { ...d, n: i + 1, url: `/hanh-trinh/ngay-${i + 1}`, move, minutes: move + (d.quiet?.min || 0) };
});
