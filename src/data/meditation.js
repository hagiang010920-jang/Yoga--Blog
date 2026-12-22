// Nội dung Góc thiền. Mỗi ý đều lấy từ một nguồn trong SOURCES; không thêm ý không có nguồn.
export const SOURCES = [
  { id: 'torbay', short: 'NHS Torbay', name: 'Mindfulness of Breathing: Instructions', org: 'Bệnh viện công Torbay and South Devon, NHS Anh', url: 'https://www.torbayandsouthdevon.nhs.uk/uploads/mindfulness-of-breath-instructions.pdf' },
  { id: 'emm', short: 'NHS Every Mind Matters', name: 'How to meditate for beginners', org: 'Dịch vụ Y tế Quốc gia Anh (NHS)', url: 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-meditate-for-beginners/' },
  { id: 'nhs', short: 'NHS', name: 'Mindfulness', org: 'Dịch vụ Y tế Quốc gia Anh (NHS)', url: 'https://www.nhs.uk/mental-health/self-help/tips-and-support/mindfulness/' },
  { id: 'mayo', short: 'Mayo Clinic', name: 'Mindfulness exercises', org: 'Mayo Clinic, Mỹ', url: 'https://www.mayoclinic.org/healthy-lifestyle/consumer-health/in-depth/mindfulness-exercises/art-20046356' },
  { id: 'nccih', short: 'NCCIH', name: 'Meditation and Mindfulness: Effectiveness and Safety', org: 'Trung tâm Sức khỏe Bổ sung và Tích hợp Quốc gia, thuộc Viện Y tế Quốc gia Mỹ (NIH)', url: 'https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety' },
  { id: 'who', short: 'WHO', name: 'Doing What Matters in Times of Stress', org: 'Tổ chức Y tế Thế giới (WHO), có bản tiếng Việt', url: 'https://www.who.int/publications/i/item/9789240003927' },
];

// cues: [thời điểm tính theo phần của buổi ngồi (0 đến 1), lời dẫn]
export const PRACTICES = [
  {
    id: 'hoi-tho', name: 'Theo hơi thở', how: 'Ngồi yên, chú ý hơi thở vào và ra', src: ['torbay', 'emm'],
    cues: [
      [0, 'Ngồi thoải mái, lưng thẳng vừa đủ, hai vai thả lỏng.'],
      [0.08, 'Nhắm mắt nếu thấy dễ chịu, hoặc nhìn vào một điểm trước mặt.'],
      [0.16, 'Cảm nhận chỗ cơ thể chạm vào sàn, vào ghế.'],
      [0.28, 'Đưa chú ý về hơi thở. Không cần thay đổi nhịp thở.'],
      [0.42, 'Theo trọn một hơi vào, rồi trọn một hơi ra.'],
      [0.56, 'Tâm trí đi lang thang là chuyện bình thường.'],
      [0.66, 'Nhận ra nó vừa đi đâu, rồi nhẹ nhàng trở về với hơi thở.'],
      [0.8, 'Đi nữa cũng không sao. Mỗi lần trở về chính là luyện tập.'],
      [0.94, 'Ngồi yên thêm một chút. Khi sẵn sàng, từ từ mở mắt.'],
    ],
  },
  {
    id: 'quet-co-the', name: 'Quét cơ thể', how: 'Nằm hoặc ngồi, đưa chú ý từ đầu xuống chân', src: ['mayo'],
    cues: [
      [0, 'Nằm xuống hoặc ngồi thoải mái. Thở chậm và sâu.'],
      [0.1, 'Đưa chú ý lên đầu và khuôn mặt.'],
      [0.22, 'Chậm rãi xuống cổ và hai vai.'],
      [0.34, 'Xuống hai cánh tay, đến từng ngón tay.'],
      [0.46, 'Xuống ngực và bụng.'],
      [0.58, 'Xuống lưng và hông.'],
      [0.7, 'Xuống đùi, đầu gối, cẳng chân.'],
      [0.82, 'Đến bàn chân và các ngón chân.'],
      [0.92, 'Ấm hay mát, dễ chịu hay không, chỉ nhận biết, không phán xét.'],
    ],
  },
  {
    id: 'di-bo', name: 'Đi bộ chậm', how: 'Bước thật chậm, chú ý từng bước chân', src: ['mayo'],
    cues: [
      [0, 'Bước đi thật chậm.'],
      [0.12, 'Chú ý cảm giác của từng bước chân.'],
      [0.35, 'Để ý bàn chân chuyển động và giữ thăng bằng cho cơ thể.'],
      [0.6, 'Bạn đang nhìn thấy gì, nghe thấy gì quanh mình?'],
      [0.8, 'Trở lại với cảm giác của từng bước chân.'],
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
