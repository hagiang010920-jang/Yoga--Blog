// Giáo án theo chủ đề. b = số nhịp thở giữ tư thế (mỗi bên nếu tư thế có 2 bên).
// core: có trong bản ngắn (khoảng 10 phút).
import { poseBySlug } from './poses.js';
import { variationByKey } from './props.js';

export const BREATH_SEC = 6; // ước lượng 1 nhịp thở chậm (hít vào + thở ra)

export const sequences = [
  {
    id: 'mo-hong', name: 'Mở hông nhẹ nhàng', emoji: 'hong',
    lead: 'Cho người ngồi nhiều, hông và háng cứng. Đi từ khởi động cột sống, sang tư thế đứng, rồi mở hông sâu dần trên sàn.',
    keys: ['mo hong', 'hong', 'hang', 'khop hang', 'ngoi lau', 'cung hong', 'buom', 'hip', 'mong', 'xuong chau', 'gian hang'],
    items: [
      { p: 'ngoi-de', b: 6, core: true, note: 'Ổn định hơi thở, ngồi trên chăn gấp.' },
      { p: 'meo-bo', b: 8, core: true, note: '8 vòng theo nhịp thở để làm ấm cột sống.' },
      { p: 'cho-up-mat', b: 5, note: 'Co gối thoải mái.' },
      { p: 'lunge-thap', b: 6, core: true },
      { p: 'chien-binh-2', b: 5 },
      { p: 'ngoi-xom', b: 8, note: 'Kê chăn dưới gót nếu gót nhấc, hoặc ngồi lên gạch.' },
      { p: 'goc-co-dinh', b: 10, core: true },
      { p: 'bo-cau', b: 8, note: 'Bỏ qua nếu đau gối hoặc khớp cùng chậu; thay bằng tư thế số 4 nằm ngửa.' },
      { p: 'em-be-hanh-phuc', b: 8, core: true },
      { p: 'goc-co-dinh-nam', b: 15 },
      { p: 'xac-chet', b: 30, core: true, note: 'Nguồn gợi ý nằm ít nhất 5 phút nếu có thời gian.' },
    ],
  },
  {
    id: 'lung-duoi', name: 'Thả lỏng lưng dưới', emoji: 'lung', therapy: true,
    lead: 'Chuỗi chậm, không có tư thế đứng, cử động cột sống nhẹ nhàng rồi nghỉ. Dừng lại nếu thấy đau.',
    keys: ['lung', 'dau lung', 'that lung', 'lung duoi', 'cot song', 'moi lung', 'cung lung', 'back', 'xuong cut'],
    items: [
      { p: 'meo-bo', b: 10, core: true },
      { p: 'em-be', b: 8, core: true },
      { p: 'cun-con', b: 6 },
      { p: 'nhan-su', b: 6, core: true, note: 'Nếu thấy ép lưng dưới, hạ thấp hoặc bỏ qua.' },
      { p: 'cay-cau', b: 6, note: 'Có thể đặt gạch dưới xương cùng (cầu có hỗ trợ).' },
      { p: 'em-be-hanh-phuc', b: 8 },
      { p: 'van-xoan-nam', b: 8, core: true },
      { p: 'xac-chet', b: 30, core: true, note: 'Co gối nếu lưng dưới khó chịu.' },
    ],
  },
  {
    id: 'co-vai-gay', name: 'Cổ vai gáy dân văn phòng', emoji: 'co-vai',
    lead: 'Mở vai, giãn ngực và lưng trên cho người ngồi máy tính nhiều. Phần đầu có thể tập ngay trên ghế.',
    keys: ['co', 'vai', 'gay', 'co vai gay', 'van phong', 'may tinh', 'dien thoai', 'moi vai', 'cung co', 'dau co', 'vai gay', 'shoulder', 'neck'],
    items: [
      { p: 'ngoi-de', b: 6, core: true, note: 'Thả vai, kéo dài gáy.' },
      { p: 'meo-bo', b: 8, core: true },
      { p: 'mat-bo', b: 5, core: true, note: 'Dùng dây hoặc khăn nếu hai tay chưa chạm.' },
      { p: 'cun-con', b: 6, core: true },
      { p: 'van-xoan-ngoi', b: 5 },
      { p: 'nhan-su', b: 6 },
      { p: 'em-be', b: 8 },
      { p: 'xac-chet', b: 20, core: true },
    ],
  },
  {
    id: 'ngu-ngon', name: 'Thư giãn trước khi ngủ', emoji: 'thu-gian',
    lead: 'Các tư thế chậm rãi mà Yoga Journal ghi là giúp thư giãn, dễ ngủ (như Mèo–Bò, gác chân lên tường). Để hơi thở ra dài dần.',
    keys: ['ngu', 'mat ngu', 'kho ngu', 'ngu ngon', 'buoi toi', 'thu gian', 'stress', 'cang thang', 'lo au', 'met moi', 'relax', 'tinh tam', 'xa stress'],
    items: [
      { p: 'em-be', b: 10, core: true },
      { p: 'meo-bo', b: 6 },
      { p: 'gap-nguoi-ngoi', b: 10, note: 'Đặt gối lên đùi và thả thân lên đó.' },
      { p: 'goc-co-dinh-nam', b: 15, core: true },
      { p: 'van-xoan-nam', b: 8, core: true },
      { p: 'chan-len-tuong', b: 30, core: true, note: 'Nguồn gợi ý nằm ít nhất 10 phút nếu có thời gian.' },
      { p: 'xac-chet', b: 30, core: true },
    ],
  },
  {
    id: 'buoi-sang', name: 'Đánh thức buổi sáng', emoji: 'suc-manh',
    lead: 'Chuỗi ngắn làm ấm toàn thân, đứng vững và tỉnh táo cho ngày mới.',
    keys: ['sang', 'buoi sang', 'thuc day', 'tinh tao', 'nang luong', 'khoi dong', 'uon deo', 'morning', 'ngai day'],
    items: [
      { p: 'nui', b: 5, core: true },
      { p: 'meo-bo', b: 6, core: true },
      { p: 'cho-up-mat', b: 5, core: true },
      { p: 'lunge-thap', b: 5, core: true },
      { p: 'chien-binh-1', b: 5 },
      { p: 'ghe', b: 5, core: true },
      { p: 'gap-nguoi-dung', b: 5 },
      { p: 'nui', b: 3 },
      { p: 'xac-chet', b: 10, core: true },
    ],
  },
  {
    id: 'sau-dui', name: 'Giãn sau đùi, nhẹ chân', emoji: 'chan',
    lead: 'Cho người đứng nhiều, chạy bộ hoặc cảm thấy chân nặng, sau đùi căng.',
    keys: ['chan', 'sau dui', 'gan kheo', 'bap chan', 'moi chan', 'nang chan', 'dung nhieu', 'chay bo', 'gap nguoi', 'dui', 'hamstring', 'cham ngon chan'],
    items: [
      { p: 'nui', b: 4, core: true },
      { p: 'gap-nguoi-dung', b: 6, core: true, note: 'Chùng gối, tay lên gạch.' },
      { p: 'cho-up-mat', b: 6, core: true },
      { p: 'lunge-thap', b: 5 },
      { p: 'tam-giac', b: 5 },
      { p: 'gap-nguoi-ngoi', b: 10, core: true },
      { p: 'chan-len-tuong', b: 20, core: true },
      { p: 'xac-chet', b: 20 },
    ],
  },
  {
    id: 'can-bang', name: 'Thăng bằng và tập trung', emoji: 'can-bang',
    lead: 'Xây nền chân vững, cơ lõi chắc và sự tập trung. Luôn tập gần tường.',
    keys: ['thang bang', 'can bang', 'tap trung', 'chan khoe', 'suc manh', 'co loi', 'balance', 'vung vang', 'tinh than'],
    items: [
      { p: 'nui', b: 6, core: true, note: 'Cảm nhận trọng lượng chia đều bốn góc bàn chân.' },
      { p: 'cay', b: 6, core: true },
      { p: 'chien-binh-2', b: 6, core: true },
      { p: 'chien-binh-1', b: 5 },
      { p: 'ghe', b: 6, core: true },
      { p: 'tam-giac', b: 5 },
      { p: 'em-be', b: 6 },
      { p: 'xac-chet', b: 20, core: true },
    ],
  },
  {
    id: 'mo-nguc', name: 'Mở ngực, đứng thẳng lưng', emoji: 'nguc',
    lead: 'Cho người hay khom lưng, gù vai. Mở dần vùng ngực và lưng trên bằng các tư thế ưỡn nhẹ.',
    keys: ['gu', 'gu lung', 'khom', 'nguc', 'mo nguc', 'tu the', 'dang dung', 'thang lung', 'lung tren', 'chest', 'ho hap'],
    items: [
      { p: 'ngoi-de', b: 6, core: true },
      { p: 'meo-bo', b: 8, core: true },
      { p: 'cun-con', b: 6, core: true },
      { p: 'nhan-su', b: 6, core: true },
      { p: 'ran-ho-mang', b: 4, note: 'Lên thấp, ưu tiên lưng trên.' },
      { p: 'cay-cau', b: 6 },
      { p: 'em-be', b: 6 },
      { p: 'xac-chet', b: 20, core: true },
    ],
  },
  {
    id: 'nguoi-moi', name: 'Buổi tập đầu tiên', emoji: 'nguoi-moi',
    lead: 'Tám tư thế nền tảng nhất. Tập chậm, ưu tiên hơi thở và cảm giác dễ chịu hơn là độ sâu.',
    keys: ['nguoi moi', 'moi bat dau', 'co ban', 'bat dau', 'lan dau', 'chua tap', 'de', 'beginner', 'nen tang'],
    items: [
      { p: 'nui', b: 5, core: true },
      { p: 'meo-bo', b: 6, core: true },
      { p: 'cho-up-mat', b: 4, core: true },
      { p: 'em-be', b: 6, core: true },
      { p: 'chien-binh-2', b: 4 },
      { p: 'cay', b: 4 },
      { p: 'cay-cau', b: 4 },
      { p: 'xac-chet', b: 20, core: true },
    ],
  },
  {
    id: 'yoga-bau', name: 'Yoga bầu nhẹ nhàng', emoji: 'yoga-bau', prenatal: true,
    lead: 'Chuỗi ngồi và đứng có tường hoặc ghế để vịn, không có tư thế nằm ngửa hay nằm sấp. Chỉ tập khi bác sĩ sản khoa đồng ý.',
    keys: ['bau', 'mang thai', 'thai ky', 'me bau', 'co thai', 'prenatal', 'tam ca nguyet', 'sap sinh', 'em be trong bung'],
    items: [
      { p: 'ngoi-de', b: 8, core: true, note: 'Ngồi trên chăn gấp, tựa tường nếu cần.' },
      { p: 'meo-bo', b: 6, core: true, note: 'Làm động tác Bò thật nhẹ hoặc chỉ tập Mèo (Yoga Journal lưu ý tách cơ bụng khi mang thai).' },
      { p: 'goc-co-dinh', b: 8, core: true, note: 'Không ép gối, ngồi tựa tường.' },
      { p: 'chien-binh-2', b: 4, note: 'Tựa lưng vào tường hoặc vịn ghế.' },
      { p: 'cay', b: 4, note: 'Đứng sát tường.' },
      { p: 'ngoi-xom', b: 5, note: 'Ngồi lên gạch, có thể tựa lưng vào tường.' },
      { p: 'em-be', b: 6, core: true, note: 'Tách gối rộng cho bụng có chỗ, có thể kê gối dài giữa hai đùi.' },
      { p: 'xac-chet', b: 30, core: true, note: 'Nằm nghiêng trái, hoặc ngả lưng lên gối dài kê cao đầu và ngực.' },
    ],
  },
  {
    id: 'yoga-tren-ghe', name: 'Yoga trên ghế giờ nghỉ', emoji: 'co-vai', props: ['ghe'],
    lead: 'Tập ngay cạnh bàn làm việc với một chiếc ghế chắc chắn. Mỗi động tác là một phiên bản trên ghế có trong hướng dẫn của Yoga Journal.',
    keys: ['ghe', 'tren ghe', 'van phong', 'nghi trua', 'ban lam viec', 'ngoi nhieu', 'khong co tham', 'chair', 'cong so'],
    items: [
      { p: 'ngoi-de', v: 'ghe', b: 6, core: true },
      { p: 'meo-bo', v: 'ghe', b: 8, core: true },
      { p: 'mat-bo', v: 'ghe', b: 5, core: true },
      { p: 'van-xoan-ngoi', v: 'ghe', b: 5, core: true },
      { p: 'lunge-thap', v: 'ghe', b: 5 },
      { p: 'ran-ho-mang', v: 'ghe', b: 4 },
      { p: 'cun-con', v: 'ghe', b: 6, core: true },
      { p: 'gap-nguoi-dung', v: 'ghe', b: 6 },
    ],
  },
  {
    id: 'phuc-hoi', name: 'Phục hồi với gối và chăn', emoji: 'thu-gian', props: ['goi', 'chan', 'gach'],
    lead: 'Nằm nghỉ lâu trên gối dài, chăn và gạch để cơ thể được đỡ hoàn toàn. Thời gian giữ lấy theo gợi ý của nguồn ở từng tư thế.',
    keys: ['phuc hoi', 'restorative', 'goi', 'bolster', 'chan', 'nghi ngoi', 'thu gian', 'met', 'chua lanh', 'nhe nhang', 'cuoi tuan'],
    items: [
      { p: 'em-be', v: 'goi', b: 10, core: true, note: 'Nguồn gợi ý ít nhất 8 đến 10 nhịp thở sâu.' },
      { p: 'cay-cau', v: 'gach-xuong-cung', b: 10, core: true, note: 'Nằm lâu tùy thấy thoải mái.' },
      { p: 'goc-co-dinh-nam', v: 'chan', b: 10, note: 'Nguồn gợi ý bắt đầu 1 phút, tăng dần lên 5 đến 10 phút.' },
      { p: 'chan-len-tuong', v: 'do', b: 50, core: true, note: 'Nguồn gợi ý ít nhất 10 phút nếu có thời gian.' },
      { p: 'xac-chet', v: 'goi', b: 50, core: true, note: 'Nguồn gợi ý nằm ít nhất 5 phút.' },
    ],
  },
  {
    id: 'gach-va-day', name: 'Người mới với gạch và dây', emoji: 'nguoi-moi', props: ['gach', 'day', 'tuong'],
    lead: 'Gạch đưa sàn lại gần tay, dây nối dài tầm với. Chuỗi này dùng chúng theo gợi ý của nguồn cho người có sau đùi, vai còn cứng.',
    keys: ['gach', 'day', 'dung cu', 'nguoi moi', 'chua deo', 'cung', 'block', 'strap', 'ho tro'],
    items: [
      { p: 'nui', v: 'tuong', b: 4, core: true },
      { p: 'cho-up-mat', v: 'tuong', b: 5, core: true },
      { p: 'lunge-thap', v: 'gach', b: 5 },
      { p: 'tam-giac', v: 'gach', b: 5, core: true },
      { p: 'gap-nguoi-dung', v: 'gach', b: 6, core: true },
      { p: 'gap-nguoi-ngoi', v: 'day', b: 8, core: true },
      { p: 'em-be-hanh-phuc', v: 'day', b: 6 },
      { p: 'cay-cau', v: 'gach-dui', b: 6 },
      { p: 'xac-chet', v: 'goi', b: 20, core: true },
    ],
  },
];

// Dáng và tên hiển thị của một mục trong giáo án (có thể là phiên bản dùng dụng cụ)
export const itemFigure = (it) => (it.v && variationByKey[`${it.p}~${it.v}`]?.fig) || poseBySlug[it.p].figure;
export const itemName = (it) => (it.v ? variationByKey[`${it.p}~${it.v}`].name : poseBySlug[it.p].vi);

export const seqById = Object.fromEntries(sequences.map((s) => [s.id, s]));

export function seqStats(seq, short = false) {
  const items = seq.items.filter((it) => !short || it.core);
  let sec = 0;
  for (const it of items) sec += it.b * BREATH_SEC * (poseBySlug[it.p].sides ? 2 : 1) + 10;
  return { count: items.length, minutes: Math.max(1, Math.round(sec / 60)) };
}

// Bỏ dấu tiếng Việt để tìm kiếm
export const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
