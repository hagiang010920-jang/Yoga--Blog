// Nội dung Góc thiền. Mỗi ý đều lấy từ một nguồn trong SOURCES; không thêm ý không có nguồn.
export const SOURCES = [
  { id: 'torbay', short: 'NHS Torbay', name: 'Mindfulness of Breathing: Instructions', org: 'Bệnh viện công Torbay and South Devon, NHS Anh', url: 'https://www.torbayandsouthdevon.nhs.uk/uploads/mindfulness-of-breath-instructions.pdf' },
  { id: 'emm', short: 'NHS Every Mind Matters', name: 'How to meditate for beginners', org: 'Dịch vụ Y tế Quốc gia Anh (NHS)', url: 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-meditate-for-beginners/' },
  { id: 'nhs', short: 'NHS', name: 'Mindfulness', org: 'Dịch vụ Y tế Quốc gia Anh (NHS)', url: 'https://www.nhs.uk/mental-health/self-help/tips-and-support/mindfulness/' },
  { id: 'mayo', short: 'Mayo Clinic', name: 'Mindfulness exercises', org: 'Mayo Clinic, Mỹ', url: 'https://www.mayoclinic.org/healthy-lifestyle/consumer-health/in-depth/mindfulness-exercises/art-20046356' },
  { id: 'nccih', short: 'NCCIH', name: 'Meditation and Mindfulness: Effectiveness and Safety', org: 'Trung tâm Sức khỏe Bổ sung và Tích hợp Quốc gia, thuộc Viện Y tế Quốc gia Mỹ (NIH)', url: 'https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety' },
  { id: 'who', short: 'WHO', name: 'Doing What Matters in Times of Stress', org: 'Tổ chức Y tế Thế giới (WHO), có bản tiếng Việt', url: 'https://www.who.int/publications/i/item/9789240003927' },
];

// Giọng dẫn: tạo bằng máy với VieNeu-TTS (Apache 2.0). Mỗi mã câu là một tệp trong thư mục này.
export const VOICE = '/am-thanh/thien/ngoc-linh';
// Nhạc nền: nhạc của Kevin MacLeod (CC BY 4.0, bắt buộc ghi tên), trích 8 phút, chỉnh âm lượng.
// Mỗi bản chia thành PARTS đoạn 64 giây, đoạn sau gối lên đoạn trước 4 giây để điện thoại chỉ phải tải dần.
// Tiếng suối: "Gentle Stream Natural Stream Sound" của BurghRecords, freesound.org/s/446019 (CC0), đã lọc bớt âm cao.
export const MUSIC_DIR = '/am-thanh/thien/nhac';
export const PARTS = 8;
export const MUSIC = [
  { id: 'piano', name: 'Piano êm', dir: 'piano', water: false },
  { id: 'piano-suoi', name: 'Piano và suối', dir: 'piano', water: true },
  { id: 'sao', name: 'Sáo và ghi-ta', dir: 'sao', water: false },
  { id: 'dan-hac-suoi', name: 'Đàn hạc và suối', dir: 'dan-hac', water: true },
];
export const MUSIC_CREDIT = {
  tracks: ['Peace of Mind', 'Healing', 'Ancient Winds'],
  author: 'Kevin MacLeod', site: 'https://incompetech.com', license: 'https://creativecommons.org/licenses/by/4.0/',
};

// cues: [thời điểm, mã câu, lời dẫn]. Thời điểm từ 0 đến 1 là phần của buổi ngồi; số âm là số giây trước khi hết giờ.
// more: câu nhắc thêm, chỉ dùng cho buổi từ 10 phút để khoảng lặng không quá dài.
export const PRACTICES = [
  {
    id: 'hoi-tho', name: 'Theo hơi thở', how: 'Ngồi yên, chú ý hơi thở vào và ra', src: ['torbay', 'emm'],
    cues: [
      [0, 'b1', 'Bạn hãy ngồi thật thoải mái. Lưng thẳng vừa đủ, hai vai thả lỏng.'],
      [0.1, 'b2', 'Nếu thấy dễ chịu, hãy nhẹ nhàng nhắm mắt lại.'],
      [0.18, 'b3', 'Cảm nhận những chỗ cơ thể đang chạm xuống sàn, xuống ghế.'],
      [0.28, 'b4', 'Bây giờ, đưa sự chú ý về hơi thở. Không cần thay đổi gì cả, cứ để hơi thở tự nhiên.'],
      [0.42, 'b5', 'Cảm nhận trọn một hơi thở vào. Rồi trọn một hơi thở ra.'],
      [0.56, 'b6', 'Tâm trí có thể đi lang thang. Đó là chuyện rất bình thường.'],
      [0.66, 'b7', 'Khi nhận ra, bạn chỉ cần nhẹ nhàng trở về với hơi thở.'],
      [0.8, 'b8', 'Nếu lại đi xa, cũng không sao. Mỗi lần trở về, chính là một lần luyện tập.'],
      [-20, 'b9', 'Buổi thiền sắp kết thúc. Hãy ngồi yên thêm một lát. Khi sẵn sàng, bạn từ từ mở mắt.'],
    ],
    more: [
      [0.35, 'br1', 'Cảm nhận hơi thở ở mũi, hoặc ở bụng.'],
      [0.49, 'br3', 'Chỉ cần ở đây, với hơi thở vào, và hơi thở ra.'],
      [0.73, 'br2', 'Nếu tâm trí vừa đi đâu đó, hãy nhẹ nhàng trở về với hơi thở.'],
      [0.88, 'br3', 'Chỉ cần ở đây, với hơi thở vào, và hơi thở ra.'],
    ],
  },
  {
    id: 'quet-co-the', name: 'Quét cơ thể', how: 'Nằm hoặc ngồi, đưa chú ý từ đầu xuống chân', src: ['mayo'],
    cues: [
      [0, 'q1', 'Bạn hãy nằm xuống, hoặc ngồi thật thoải mái. Hãy thở thật chậm, và thật sâu.'],
      [0.1, 'q2', 'Đưa sự chú ý lên đỉnh đầu, rồi đến khuôn mặt.'],
      [0.2, 'q3', 'Chậm rãi đi xuống cổ, và hai vai.'],
      [0.3, 'q4', 'Đi xuống hai cánh tay, đến từng ngón tay.'],
      [0.4, 'q5', 'Cảm nhận vùng ngực, và vùng bụng.'],
      [0.5, 'q6', 'Đi xuống lưng, và hai bên hông.'],
      [0.6, 'q7', 'Đi xuống hai đùi, xuống đầu gối, rồi đến cẳng chân.'],
      [0.7, 'q8', 'Đến bàn chân, và các ngón chân.'],
      [0.8, 'q9', 'Có thể bạn thấy ấm, hoặc mát, dễ chịu, hoặc không. Chỉ cần nhận biết, không cần phán xét.'],
      [-20, 'q10', 'Buổi thiền sắp kết thúc. Khi sẵn sàng, bạn từ từ mở mắt.'],
    ],
    more: [
      [0.25, 'qr2', 'Cứ thở chậm, và sâu.'],
      [0.45, 'qr3', 'Nếu có suy nghĩ hay cảm xúc nào đến, chỉ cần nhận biết, không phán xét.'],
      [0.65, 'qr2', 'Cứ thở chậm, và sâu.'],
      [0.9, 'qr2', 'Cứ thở chậm, và sâu.'],
    ],
  },
  {
    id: 'di-bo', name: 'Đi bộ chậm', how: 'Bước thật chậm, chú ý từng bước chân', src: ['mayo'],
    cues: [
      [0, 'w1', 'Hãy bước đi, thật chậm.'],
      [0.12, 'w2', 'Chú ý cảm giác của từng bước chân.'],
      [0.35, 'w3', 'Để ý bàn chân đang chuyển động, và giữ thăng bằng cho cơ thể.'],
      [0.58, 'w4', 'Bạn đang nhìn thấy gì? Và đang nghe thấy gì, ở xung quanh mình?'],
      [0.78, 'w5', 'Trở lại với cảm giác của từng bước chân.'],
      [-20, 'w6', 'Sắp hết giờ rồi. Hãy bước chậm lại, và dừng lại khi bạn sẵn sàng.'],
    ],
    more: [
      [0.23, 'w1', 'Hãy bước đi, thật chậm.'],
      [0.47, 'w5', 'Trở lại với cảm giác của từng bước chân.'],
      [0.68, 'w3', 'Để ý bàn chân đang chuyển động, và giữ thăng bằng cho cơ thể.'],
    ],
  },
];

export const MINUTES = [3, 5, 10, 20];

export const PREPARE = [
  ['Chọn chỗ ngồi', 'Trên ghế, trên giường hoặc xếp bằng dưới sàn đều được, miễn là thoải mái và lưng thẳng. Có thể dùng gối đệm.', 'emm'],
  ['Bắt đầu ngắn', 'Bắt đầu với 5 phút rồi tăng dần. Khi đã quen, NHS gợi ý khoảng 20 phút, nhưng không có quy định cứng.', 'torbay', 'emm'],
  ['Chọn một giờ quen', 'Đầu ngày và cuối ngày có thể hợp, nhưng giờ nào bạn giữ được đều tốt.', 'emm'],
  ['Kết thúc từ từ', 'Ngồi yên nhắm mắt thêm một lát, mở mắt nhẹ nhàng, rồi mới đứng dậy.', 'emm'],
];

export const RESEARCH = [
  ['Lo âu, trầm cảm', 'Có tín hiệu tốt', 'Tốt hơn không điều trị và ngang với các liệu pháp đã có bằng chứng, theo tổng hợp năm 2018 với hơn 12.000 người. Một tổng hợp khác năm 2021 không thấy hiệu quả kéo dài khi theo dõi quá 2 tháng.'],
  ['Giấc ngủ', 'Có thể giúp', 'Cải thiện chất lượng giấc ngủ hơn các chương trình giáo dục sức khỏe, và tương đương với tập thể dục, theo tổng hợp 18 nghiên cứu năm 2019.'],
  ['Cơn đau cấp tính', 'Chưa thấy giảm đau', 'Không có bằng chứng làm giảm mức độ đau sau mổ, chấn thương hay sinh nở, theo tổng hợp 19 nghiên cứu năm 2020.'],
];
