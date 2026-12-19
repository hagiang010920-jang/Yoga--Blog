// Thư viện tư thế. Nội dung tóm lược và Việt hóa từ thư viện tư thế của Yoga Journal (nguồn ghi ở từng tư thế).
// Lưu ý cho mẹ bầu dựa trên Johns Hopkins Medicine (không tập nằm ngửa sau 3 tháng đầu, tránh hoạt động dễ ngã)
// và các ghi chú riêng trong từng trang Yoga Journal.
import { figures, wrongFigures } from './pose-figures.js';

const YJ = (s) => `https://www.yogajournal.com/poses/${s}/`;
export const HOPKINS = 'https://www.hopkinsmedicine.org/health/wellness-and-prevention/exercise-during-pregnancy';
export const ACOG = 'https://www.acog.org/womens-health/faqs/exercise-during-pregnancy';

// Vùng cơ thể (dùng để lọc thư viện)
export const areas = {
  hong: 'Hông, háng',
  lung: 'Lưng, cột sống',
  'co-vai': 'Cổ, vai',
  nguc: 'Ngực',
  chan: 'Chân, sau đùi',
  'can-bang': 'Thăng bằng',
  'thu-gian': 'Thư giãn',
  'suc-manh': 'Sức mạnh',
};

// bau: 'ok' (nguồn chưa có lưu ý riêng, vẫn hỏi bác sĩ) · 'can-than' (nguồn khuyên điều chỉnh) · 'tranh' (nguồn khuyên tránh)
const BACK = 'Nằm ngửa: Johns Hopkins khuyên không tập ở tư thế nằm ngửa sau 3 tháng đầu thai kỳ; ACOG khuyên tránh nằm ngửa lâu.';

export const poses = [
  {
    slug: 'nui', vi: 'Tư thế ngọn núi', sa: 'Tadasana', en: 'Mountain Pose', level: 1, areas: ['can-bang'],
    steps: [
      'Đứng hai bàn chân song song, ngón cái chạm nhau, gót hơi tách. Người mới có thể để hai chân rộng bằng hông cho vững.',
      'Nhấc và xòe các ngón chân rồi đặt xuống, dồn trọng lượng đều lên cả bàn chân.',
      'Xếp vai, hông, gối và cổ chân thành một đường thẳng.',
      'Hai tay thả lỏng hai bên, lòng bàn tay hướng ra trước.',
      'Mắt nhìn thẳng phía trước, thở đều.',
    ],
    mistakes: [
      { sai: 'Khóa cứng (duỗi quá) đầu gối.', sua: 'Giữ đầu gối hơi mềm, không bật thẳng ra sau.' },
      { sai: 'Vai căng, nhô lên gần tai hoặc tròn vai ra trước.', sua: 'Kéo bả vai xuống và về phía cột sống, nâng đỉnh đầu lên trần.' },
      { sai: 'Dồn lực ra mép ngoài hoặc mép trong bàn chân.', sua: 'Nhấn đều bốn góc bàn chân xuống sàn.' },
      { sai: 'Cố quặp xương cụt vào trong làm phẳng lưng dưới.', sua: 'Giữ đường cong tự nhiên, tưởng tượng một đường thẳng từ bàn chân lên đỉnh đầu.' },
    ],
    tips: ['Đứng tựa lưng vào tường để cảm nhận (không cần mọi điểm đều chạm tường).', 'Có thể tập phiên bản ngồi ghế: bàn chân dưới đầu gối, kéo dài đỉnh đầu lên trên.'],
    cautions: [],
    bau: 'ok', src: YJ('mountain-pose'),
  },
  {
    slug: 'cho-up-mat', vi: 'Chó úp mặt', sa: 'Adho Mukha Svanasana', en: 'Downward-Facing Dog', level: 1, areas: ['chan', 'co-vai', 'suc-manh'],
    steps: [
      'Vào tư thế bò bốn chân. Đặt tay hơi trước vai, xòe rộng ngón tay, nhấn các đốt ngón xuống thảm, co ngón chân.',
      'Thở ra, nhấc gối lên, đẩy hông lên cao và ra sau.',
      'Giữ gối hơi cong, đẩy mặt sau đùi về phía sau và hướng gót chân về thảm.',
      'Nhấn gốc ngón trỏ xuống. Thả lỏng cổ, đầu nằm giữa hai cánh tay. Thở đều.',
      'Để ra: thở ra, hạ gối xuống và về tư thế em bé.',
    ],
    mistakes: [
      { sai: 'Lưng gù tròn, người dồn ra trước (hay gặp khi vai hoặc sau đùi cứng).', sua: 'Co gối nhiều hơn, đẩy hông lên cao và đưa ngực về phía đùi để tay và lưng thành một đường thẳng.' },
      { sai: 'Sụp vai, vai rút lên tai (hay gặp ở người dẻo).', sua: 'Đẩy thảm ra xa, kéo bả vai rời khỏi tai, giữ khoảng rộng giữa hai bả vai.' },
      { sai: 'Duỗi quá khuỷu tay.', sua: 'Giữ khuỷu hơi mềm, ép nhẹ bắp tay trong ra xa nhau.' },
      { sai: 'Cố ép gót chạm sàn.', sua: 'Gót chưa chạm sàn là bình thường. Chỉ cần để gót nặng xuống tự nhiên.' },
    ],
    tips: ['Vai cứng: đặt tay rộng hơn vai một chút, xoay ngón tay hơi ra ngoài.', 'Sau đùi hoặc lưng dưới căng: giữ gối cong.'],
    cautions: ['Tránh nếu đang chấn thương cổ tay, vai hoặc cổ chân, hoặc bị cao huyết áp.'],
    bau: 'ok', src: YJ('downward-facing-dog'),
  },
  {
    slug: 'em-be', vi: 'Tư thế em bé', sa: 'Balasana', en: "Child's Pose", level: 1, areas: ['lung', 'thu-gian', 'hong'],
    steps: [
      'Quỳ xuống, hai ngón chân cái chạm nhau, ngồi lên gót. Tách gối rộng khoảng bằng hông.',
      'Thở ra, gập người, đặt thân nằm giữa hai đùi.',
      'Kéo dài xương cụt ra xa lưng, hơi thu cằm để gáy dài ra.',
      'Duỗi tay ra trước (em bé duỗi tay) hoặc để tay dọc thân, lòng bàn tay ngửa, vai thả rơi xuống sàn.',
      'Nghỉ từ 30 giây đến vài phút. Khi lên, kéo dài thân trước rồi hít vào nâng người dậy.',
    ],
    mistakes: [
      { sai: 'Cố ép mông chạm gót dù thấy căng gối, căng hông.', sua: 'Đây là tư thế nghỉ. Đau gối: kẹp chăn gấp vào nếp gối rồi mới ngồi về gót. Có thể tách gối rộng hơn.' },
      { sai: 'Gồng vai, cổ dù đang nghỉ.', sua: 'Đưa tay về dọc thân, để sức nặng của vai kéo bả vai giãn rộng.' },
    ],
    tips: ['Đừng ngại dùng gạch, chăn hoặc gối dài (bolster) đỡ trán và thân.', 'Muốn ép nhẹ phần thân trước: khép gối gần nhau hơn.', 'Tách gối rộng giúp có chỗ cho bụng hoặc ngực.', 'Đầu không chạm sàn: kê chăn gấp dưới trán.'],
    cautions: [],
    bau: 'ok', src: YJ('child-s-pose'),
  },
  {
    slug: 'meo-bo', vi: 'Mèo và Bò', sa: 'Marjaryasana – Bitilasana', en: 'Cat–Cow', level: 1, areas: ['lung', 'co-vai'], alt: 'bo', fig: 'meo',
    steps: [
      'Bò bốn chân: hông thẳng trên gối, tay hơi trước vai, rộng bằng vai, nếp cổ tay song song mép thảm.',
      'Mèo: thở ra, cong tròn lưng lên trần, thả đỉnh đầu và xương cụt xuống, hóp nhẹ bụng dưới.',
      'Đẩy sàn ra xa bằng hai tay để mở rộng vùng giữa hai bả vai.',
      'Bò: hít vào, hạ bụng, nâng cằm và xương ức, mở rộng xương đòn. Giữ gáy dài, bụng hơi siết.',
      'Đổi qua lại theo nhịp thở. Kết thúc ở lưng trung tính.',
    ],
    mistakes: [
      { sai: 'Cố ép cằm sát ngực (Mèo) hoặc ngửa cổ quá mức (Bò).', sua: 'Thả lỏng gáy, để đầu rơi tự nhiên; ở Bò giữ gáy dài.' },
      { sai: 'Vai rút lên tai.', sua: 'Mở rộng hai bả vai và kéo vai xa khỏi tai.' },
      { sai: 'Khuỷu tay cong, bè ra hai bên.', sua: 'Giữ tay thẳng, hông thẳng trên gối để chuyển động nằm ở cột sống. Bắt đầu cử động từ hông, không phải từ cổ.' },
    ],
    tips: ['Đau gối: kê chăn dưới gối.', 'Đau cổ tay: đặt cẳng tay lên gạch hoặc xuống sàn.', 'Có thể tập ngồi ghế: ngồi thẳng, thở ra cong lưng thu cằm, hít vào mở ngực.'],
    cautions: ['Tránh hoặc điều chỉnh động tác Bò nếu bị tách cơ thẳng bụng (diastasis recti).'],
    bau: 'can-than', bauNote: 'Yoga Journal lưu ý: tách cơ bụng rất hay gặp khi mang thai và sau sinh, nên tránh ưỡn lưng sâu ở động tác Bò. Hỏi bác sĩ trước.', srcs: [YJ('cat-pose'), YJ('cow-pose')], src: YJ('cat-pose'),
  },
  {
    slug: 'goc-co-dinh', vi: 'Ngồi bướm (Góc cố định)', sa: 'Baddha Konasana', en: 'Bound Angle Pose', level: 1, areas: ['hong'],
    steps: [
      'Ngồi trên chăn gấp, hai lòng bàn chân áp vào nhau, tay ôm cổ chân.',
      'Nhấn ngón chân cái và gót vào nhau, xoay mặt ngoài đùi xuống sàn, ngồi thẳng trên hai xương ngồi.',
      'Nâng đỉnh đầu, mở rộng xương đòn, kéo vai xuống dưới lưng.',
      'Tìm "ngưỡng" của bạn: giữ cột sống dài, không ưỡn, thở đều.',
    ],
    mistakes: [
      { sai: 'Lưng gù, ngực sụp.', sua: 'Kê thêm chăn dưới mông, hoặc ngồi tựa lưng vào tường.' },
      { sai: 'Cố ấn gối chạm sàn.', sua: 'Gối không chạm sàn là bình thường. Tôn trọng biên độ tự nhiên và giảm độ căng.' },
      { sai: 'Xương chậu ngả ra sau.', sua: 'Đẩy nhẹ mông ra sau để tìm lại đường cong tự nhiên của lưng dưới.' },
    ],
    tips: ['Gối nhạy cảm: đưa bàn chân ra xa háng hơn.', 'Lưng cứng: ngồi tựa tường.', 'Không so sánh với người khác. Kéo giãn không được gây đau.'],
    cautions: ['Nếu cảm giác căng trở nên quá mạnh hoặc đau, hãy dừng và điều chỉnh.'],
    bau: 'ok', src: YJ('bound-angle-pose'),
  },
  {
    slug: 'ngoi-xom', vi: 'Ngồi xổm (Vòng hoa)', sa: 'Malasana', en: 'Garland Pose', level: 2, areas: ['hong', 'chan'],
    steps: [
      'Ngồi xổm, hai bàn chân gần nhau nhất có thể. Giữ gót trên sàn nếu được; nếu không, kê gót lên thảm gấp.',
      'Tách hai đùi rộng hơn thân một chút. Thở ra, nghiêng thân ra trước, đặt vừa giữa hai đùi.',
      'Ép khuỷu tay vào mặt trong gối, chắp tay trước ngực, gối đẩy ngược lại vào khuỷu để kéo dài thân trước.',
      'Giữ 30 giây đến 1 phút. Hít vào, duỗi gối, đứng lên gập người.',
    ],
    mistakes: [
      { sai: 'Gót bị nhấc khỏi sàn, khó giữ thăng bằng.', sua: 'Kê gót lên mép chăn gấp hoặc chăn cuộn.' },
      { sai: 'Cố hạ mông xuống sàn dù hông, gối chưa cho phép.', sua: 'Ngồi lên gạch, nhấc gót hoặc mở chân rộng hơn. Chỉ xuống thấp tới mức hông và gối cho phép.' },
    ],
    tips: ['Ngồi xổm dựa lưng tường: đứng cách tường vài phân, trượt mông dọc tường xuống.', 'Nếu ngồi xổm khó: ngồi mép ghế, nghiêng thân ra trước giữa hai đùi.'],
    cautions: [],
    bau: 'ok', src: YJ('garland-pose'),
  },
  {
    slug: 'lunge-thap', vi: 'Tư thế lunge thấp', sa: 'Anjaneyasana', en: 'Low Lunge', level: 1, areas: ['hong', 'chan'], sides: true,
    steps: [
      'Từ chó úp mặt, bước chân phải lên giữa hai tay, đầu gối phải thẳng trên gót.',
      'Hạ gối trái xuống sàn, trượt gối trái ra sau đến khi thấy căng dễ chịu ở mặt trước đùi và háng trái. Mu bàn chân trái úp xuống sàn.',
      'Hít vào, nâng thân thẳng lên, đưa hai tay sang ngang rồi lên cao.',
      'Hạ xương cụt về phía sàn, nâng ngực. Nếu ngước nhìn lên, cẩn thận không gập gáy.',
      'Giữ khoảng 1 phút, hạ tay xuống, bước về chó úp mặt rồi đổi bên.',
    ],
    mistakes: [
      { sai: 'Đầu gối trước vượt xa qua mũi chân.', sua: 'Giữ đầu gối thẳng trên gót chân trước, trượt gối sau ra xa hơn.' },
      { sai: 'Ngửa cổ quá mức khi nhìn lên.', sua: 'Nâng ngực từ bả vai, giữ gáy dài; nhìn thẳng nếu thấy cổ khó chịu.' },
    ],
    tips: ['Tập đối diện tường để giữ thăng bằng: ngón chân cái chân trước chạm tường, tay vươn lên chạm tường.', 'Kê chăn dưới gối sau nếu đau gối.'],
    cautions: ['Thận trọng nếu có bệnh tim.'],
    bau: 'ok', src: YJ('low-lunge'),
  },
  {
    slug: 'chien-binh-2', vi: 'Chiến binh II', sa: 'Virabhadrasana II', en: 'Warrior II', level: 1, areas: ['hong', 'chan', 'suc-manh'], sides: true,
    steps: [
      'Quay mặt ra cạnh dài của thảm, dang hai tay ngang vai, hai chân mở rộng sao cho cổ chân gần thẳng dưới cổ tay.',
      'Xoay bàn chân và gối phải về phía đầu thảm, mũi chân trái hơi xoay vào trong.',
      'Gập gối phải, đặt gối thẳng trên cổ chân. Chia đều trọng lượng hai chân, nhấn mép ngoài bàn chân sau.',
      'Đầu thẳng trên xương chậu, vai thẳng trên hông. Vươn mạnh hai tay về hai phía, nhìn qua đầu ngón tay phải.',
      'Giữ 5 đến 10 nhịp thở, duỗi chân, đổi bên.',
    ],
    mistakes: [
      { sai: 'Gối trước đổ vào trong (về phía giữa thảm).', sua: 'Hướng gối về phía ngón út của bàn chân trước.' },
      { sai: 'Cố gập gối 90 độ bằng mọi giá.', sua: 'Không bắt buộc đùi song song sàn. Ưu tiên gối thẳng hướng và vững.' },
      { sai: 'Thân đổ về phía chân trước.', sua: 'Giữ vai thẳng trên hông, đỉnh đầu thẳng trên xương chậu.' },
    ],
    tips: ['Tập cạnh tường hoặc ngồi mép ghế nếu khó giữ thăng bằng.', 'Vai cứng hoặc đau: để tay ở hông hoặc chắp tay trước ngực.'],
    cautions: ['Tránh hoặc điều chỉnh nếu bị rách hay chấn thương cơ sau đùi, háng, chấn thương hông hoặc đã thay khớp hông.'],
    bau: 'ok', src: YJ('warrior-ii-pose'),
  },
  {
    slug: 'chien-binh-1', vi: 'Chiến binh I', sa: 'Virabhadrasana I', en: 'Warrior I', level: 2, areas: ['hong', 'chan', 'suc-manh'], sides: true,
    steps: [
      'Từ chó úp mặt, bước chân phải lên ngang đầu ngón tay, hơi lệch sang phải.',
      'Gập gối trước, gối thẳng trên cổ chân. Xoay gót trái xuống sàn, bàn chân trái tạo góc khoảng 45 độ.',
      'Đẩy đùi trái ra sau để gối sau thẳng.',
      'Hít vào, nâng thân và vươn hai tay lên, rộng bằng vai, lòng bàn tay hướng vào nhau.',
      'Giữ 5 đến 10 nhịp thở, hạ tay, về chó úp mặt rồi đổi bên.',
    ],
    mistakes: [
      { sai: 'Gập gối trước quá sâu làm lưng dưới bị ép, ưỡn cong.', sua: 'Giảm độ gập gối trước, nâng hai mấu hông trước để xương chậu thẳng hơn.' },
      { sai: 'Gối trước đổ vào trong.', sua: 'Siết nhẹ cơ mặt ngoài gối, hướng gối về mép thảm cùng bên.' },
      { sai: 'Quặp mạnh xương cụt.', sua: 'Không cần quặp mạnh: nó gây căng và làm hơi thở bị bó.' },
    ],
    tips: ['Đặt bàn chân trước lệch ra ngoài thêm một chút để vững hơn, hoặc vịn ghế.', 'Vai khó chịu: mở hai tay thành chữ V, hoặc chắp tay trước ngực.'],
    cautions: ['Tránh hoặc điều chỉnh nếu bị rách hay chấn thương cơ sau đùi, háng, chấn thương hông hoặc đã thay khớp hông.', 'Đau bàn chân, cổ chân hoặc gối sau: nhấc gót sau như tư thế lunge, hoặc đứng chân ngắn lại.'],
    bau: 'ok', src: YJ('warrior-i-pose'),
  },
  {
    slug: 'tam-giac', vi: 'Tam giác', sa: 'Utthita Trikonasana', en: 'Extended Triangle', level: 2, areas: ['chan', 'hong'], sides: true,
    steps: [
      'Từ ngọn núi, bước hai chân rộng khoảng 0,9 đến 1,2 mét. Dang hai tay ngang sàn.',
      'Xoay chân trái hơi vào trong, chân phải hướng về đầu thảm. Siết cơ đùi trước.',
      'Thở ra, vươn thân ra trước qua chân phải, gập từ khớp háng chứ không gập eo. Hông trái kéo về phía sau.',
      'Hạ tay phải xuống ống chân, gạch hoặc sàn; tay trái vươn lên trần. Hai tay thành một đường thẳng.',
      'Giữ hai bên sườn dài bằng nhau, thở đều rồi đổi bên.',
    ],
    mistakes: [
      { sai: 'Hai chân quá hẹp hoặc quá rộng.', sua: 'Thử khoảng cách đến khi thấy căng dễ chịu mà vẫn vững.' },
      { sai: 'Gập ở eo, sườn dưới bị gấp lại.', sua: 'Gập từ khớp háng, giữ hai bên sườn dài như nhau.' },
      { sai: 'Thân đổ ra trước.', sua: 'Tưởng tượng đầu, vai, mông đang áp vào một bức tường phía sau.' },
    ],
    tips: ['Không vững: tựa gót sau vào tường.', 'Đặt tay dưới lên gạch.', 'Cổ khó chịu khi nhìn lên: nhìn thẳng hoặc nhìn xuống.'],
    cautions: [],
    bau: 'ok', src: YJ('extended-triangle-pose'),
  },
  {
    slug: 'cay', vi: 'Tư thế cái cây', sa: 'Vrksasana', en: 'Tree Pose', level: 1, areas: ['can-bang', 'hong'], sides: true,
    steps: [
      'Đứng ngọn núi, xòe ngón chân, nhấn chân xuống thảm, siết nhẹ cơ chân.',
      'Nhìn vào một điểm cố định trước mặt. Đặt tay lên hông.',
      'Nâng bàn chân phải đặt lên đùi trong hoặc ống chân trái. Tránh đặt lên đầu gối.',
      'Ép bàn chân và chân trụ vào nhau. Giữ xương chậu cân và hướng thẳng ra trước.',
      'Khi vững, chắp tay trước ngực hoặc vươn tay lên cao. Giữ vài nhịp thở rồi đổi bên.',
    ],
    mistakes: [
      { sai: 'Đặt bàn chân lên đầu gối chân trụ.', sua: 'Đặt ở đùi trong hoặc ống chân, bất cứ đâu trừ đầu gối.' },
      { sai: 'Cố mở gối ra ngang khiến xương chậu xoay lệch.', sua: 'Giữ hông cân, hướng ra trước, dù gối không mở hết.' },
      { sai: 'Lắc lư, mất trục.', sua: 'Siết nhẹ cơ lõi và đùi trong chân trụ, tưởng tượng một dây dọi từ đỉnh đầu xuống sàn.' },
    ],
    tips: ['Đứng cách tường vài phân ở phía chân trụ để có chỗ vịn khi chao.', 'Chưa vững: đặt bàn chân thấp hơn (bắp chân), hoặc để ngón chân chạm sàn, gót đặt trên cổ chân kia.'],
    cautions: ['Không xoay bàn chân trụ ra ngoài; giữ ngón chân và gối chân trụ hướng thẳng.', 'Đau, tê hoặc nhói vai khi giơ tay: để tay ở hông.'],
    bau: 'ok', src: YJ('tree-pose-2'),
  },
  {
    slug: 'bo-cau', vi: 'Bồ câu (một chân)', sa: 'Eka Pada Rajakapotasana (chuẩn bị)', en: 'Pigeon Pose', level: 2, areas: ['hong'], sides: true,
    steps: [
      'Từ tư thế bò, trượt gối trái lên trước, đặt ống chân trái chéo dưới thân, bàn chân trái ở trước gối phải.',
      'Từ từ trượt chân phải ra sau, duỗi gối, mặt trước đùi nằm trên sàn.',
      'Hạ mông trái xuống sàn. Nhìn lại: chân phải duỗi thẳng ra sau từ hông.',
      'Nâng thân, kéo dài lưng dưới. Giữ vài nhịp thở.',
      'Có thể hạ thân xuống trên chân trái, trán đặt trên sàn hoặc cẳng tay. Lên bằng một hơi hít vào rồi đổi bên.',
    ],
    mistakes: [
      { sai: 'Chân sau lệch sang một bên, hông xoay.', sua: 'Nhìn lại để chân sau duỗi thẳng từ hông; kéo mấu hông phải hơi ra trước.' },
      { sai: 'Mông chân trước lơ lửng, dồn sức vào gối.', sua: 'Kê một hoặc hai chăn gấp dày dưới mông chân trước để hông cân và không dồn sức lên gối.' },
    ],
    tips: ['Khởi động kỹ bằng các tư thế gập người và mở hông trước.', 'Phiên bản nhẹ hơn: nằm ngửa, gác cổ chân lên đùi kia (tư thế số 4), kéo đùi dưới về phía ngực.'],
    cautions: ['Nếu có vấn đề ở đầu gối hoặc khớp cùng chậu, tốt nhất tránh tư thế này.', 'Nếu thấy cảm giác ở đầu gối chân trước, dừng lại và chuyển sang tư thế số 4 nằm ngửa.'],
    bau: 'ok', src: YJ('one-legged-king-pigeon-pose'), srcs: [YJ('one-legged-king-pigeon-pose'), YJ('pigeon-pose')],
  },
  {
    slug: 'em-be-hanh-phuc', vi: 'Em bé hạnh phúc', sa: 'Ananda Balasana', en: 'Happy Baby', level: 1, areas: ['hong', 'lung'],
    steps: [
      'Nằm ngửa. Thở ra, co hai gối về phía bụng.',
      'Hít vào, nắm mép ngoài bàn chân (hoặc vòng dây qua lòng bàn chân).',
      'Mở gối rộng hơn thân một chút rồi kéo gối về phía nách.',
      'Đặt cổ chân thẳng trên gối, ống chân vuông góc sàn, bàn chân gập (flex).',
      'Đẩy nhẹ bàn chân lên tay trong khi tay kéo xuống để tạo lực đối kháng.',
    ],
    mistakes: [
      { sai: 'Cố với bàn chân khiến vai và đầu nhấc khỏi sàn.', sua: 'Nắm gối, bắp chân hoặc cổ chân; hoặc dùng dây vòng qua giữa lòng bàn chân.' },
      { sai: 'Ống chân nghiêng, cổ chân không thẳng trên gối.', sua: 'Đưa cổ chân thẳng trên gối, ống chân vuông góc với sàn.' },
    ],
    tips: ['Thấy khó là bình thường. Dùng dây Yoga nếu tay chưa với tới bàn chân.'],
    cautions: [],
    bau: 'tranh', bauNote: BACK, src: YJ('happy-baby-pose'),
  },
  {
    slug: 'cay-cau', vi: 'Cây cầu', sa: 'Setu Bandha Sarvangasana', en: 'Bridge Pose', level: 1, areas: ['nguc', 'lung', 'suc-manh'],
    steps: [
      'Nằm ngửa, co gối, bàn chân đặt trên thảm rộng bằng hông, kéo gót gần mông.',
      'Tay dọc thân, lòng bàn tay úp.',
      'Hít vào, nhấn mạnh bàn chân, nâng hông lên. Ấn bắp tay xuống sàn.',
      'Mở rộng xương đòn, giữ hai đùi song song, rộng bằng hông.',
      'Thở ra, thả tay và từ từ hạ lưng xuống thảm.',
    ],
    mistakes: [
      { sai: 'Quay đầu sang bên khi đang ở trên cầu.', sua: 'Giữ đầu thẳng, mắt nhìn lên trần.' },
      { sai: 'Ép gáy xuống thảm.', sua: 'Giữ đường cong tự nhiên của cổ.' },
      { sai: 'Gối bè rộng ra hai bên.', sua: 'Kéo hai đùi về phía nhau, giữ gối rộng bằng hông. Có thể kẹp một viên gạch giữa hai đùi.' },
      { sai: 'Cố đan tay sau lưng dù vai cứng, khó chịu.', sua: 'Để tay dọc thân, lòng bàn tay úp.' },
    ],
    tips: ['Lưng yếu hoặc mỏi: đặt một viên gạch dưới xương cùng và tựa lên đó (cầu có hỗ trợ).'],
    cautions: ['Tránh nếu đang chấn thương cổ hoặc vai.'],
    bau: 'tranh', bauNote: BACK, src: YJ('bridge-pose'),
  },
  {
    slug: 'ran-ho-mang', vi: 'Rắn hổ mang', sa: 'Bhujangasana', en: 'Cobra Pose', level: 1, areas: ['nguc', 'lung'],
    steps: [
      'Nằm sấp, hai chân rộng bằng hông, tay đặt dưới hoặc hơi trước vai.',
      'Nhấn mu bàn chân xuống để siết đùi trước. Xoay nhẹ đùi trong lên trên.',
      'Ấn tay xuống, nâng đầu và ngực, kéo vai xuống. Gáy dài, nhìn ra trước và xuống.',
      'Nâng xương ức chứ không hất cằm. Duỗi dần tay nhưng giữ khuỷu hơi cong.',
      'Từ từ hạ người xuống thảm.',
    ],
    mistakes: [
      { sai: 'Lên quá cao, lưng dưới bị ép.', sua: 'Hạ thấp, tập trung dùng cơ lưng trên giữa hai bả vai. Hoặc chuyển sang tư thế nhân sư.' },
      { sai: 'Hất cằm, ngửa cổ.', sua: 'Nâng xương ức, gáy dài, mắt nhìn ra trước và xuống.' },
      { sai: 'Siết chặt mông.', sua: 'Thả lỏng mông, xoay đùi trong lên để kéo dài xương cụt.' },
      { sai: 'Duỗi thẳng khóa khuỷu, vai rút lên tai.', sua: 'Giữ khuỷu hơi cong, kéo vai xa khỏi tai.' },
    ],
    tips: ['Thấy ép hoặc đau lưng dưới: để hai chân rộng hơn hông, hoặc kê chăn gấp dưới hông.'],
    cautions: [],
    bau: 'ok', src: YJ('cobra-pose-2'),
  },
  {
    slug: 'nhan-su', vi: 'Nhân sư', sa: 'Salamba Bhujangasana', en: 'Sphinx Pose', level: 1, areas: ['nguc', 'lung'],
    steps: [
      'Nằm sấp, hai chân cạnh nhau. Kéo dài xương cụt về phía gót.',
      'Xoay nhẹ đùi vào trong (mặt ngoài đùi lăn xuống sàn) để lưng dưới rộng và dài.',
      'Đặt khuỷu dưới vai, cẳng tay song song trên sàn.',
      'Hít vào, nâng ngực và đầu lên thành một tư thế ưỡn nhẹ.',
      'Hơi nâng bụng dưới khỏi sàn như một vòm nhẹ, không hóp, không gồng.',
    ],
    mistakes: [
      { sai: 'Siết chặt mông, lưng dưới bị ép.', sua: 'Mông chắc nhưng không gồng; tiếp tục kéo dài xương cụt về phía gót.' },
      { sai: 'Vai rút lên tai, ngực sụp giữa hai vai.', sua: 'Ấn khuỷu xuống, đẩy ngực lên, kéo bả vai xa khỏi tai.' },
    ],
    tips: ['Cuộn một khăn thành hình chữ U đặt dưới bụng dưới để hỗ trợ nâng bụng.'],
    cautions: [],
    bau: 'ok', src: YJ('sphinx-pose'),
  },
  {
    slug: 'gap-nguoi-ngoi', vi: 'Gập người ngồi', sa: 'Paschimottanasana', en: 'Seated Forward Bend', level: 1, areas: ['chan', 'lung'],
    steps: [
      'Ngồi duỗi thẳng chân ra trước, gập bàn chân, đẩy gót ra xa.',
      'Hít vào ngồi thẳng. Thở ra, gập người từ khớp háng.',
      'Kéo dài cột sống thay vì cong lưng. Bò tay ra trước đến mức lưng và sau đùi còn thoải mái.',
      'Mỗi hít vào nâng và kéo dài ngực, mỗi thở ra thả sâu thêm một chút.',
      'Giữ 1 đến 3 phút. Hít vào ngồi lên chậm rãi.',
    ],
    mistakes: [
      { sai: 'Kéo đầu về đùi làm lưng gù tròn.', sua: 'Đưa ngực về phía ngón chân. Nếu thấy lưng tròn, ngồi lên một chút và kéo dài lại.' },
      { sai: 'Căng nhói ở sau gối.', sua: 'Nâng ngực lên một chút để giảm cường độ; cảm giác căng nên ở giữa bắp sau đùi.' },
    ],
    tips: ['Đau lưng dưới hoặc sau đùi căng: ngồi trên mép chăn gấp hoặc kê chăn cuộn dưới gối.', 'Đặt gối dài lên đùi và thả thân lên đó.'],
    cautions: ['Tránh hoặc điều chỉnh nếu chấn thương lưng dưới, cổ, cao huyết áp, tăng nhãn áp, thoát vị, hoặc đang mang thai.'],
    bau: 'can-than', bauNote: 'Yoga Journal ghi: tránh hoặc điều chỉnh tư thế này khi mang thai. Hỏi bác sĩ trước.', src: YJ('seated-forward-bend'),
  },
  {
    slug: 'gap-nguoi-dung', vi: 'Gập người đứng', sa: 'Uttanasana', en: 'Standing Forward Bend', level: 1, areas: ['chan', 'lung'],
    steps: [
      'Đứng ngọn núi ở đầu thảm, tay chống hông.',
      'Hơi chùng gối, gập thân xuống trên chân, gập từ khớp háng chứ không từ lưng dưới.',
      'Hít vào, kéo dài ngực và cột sống.',
      'Thở ra, nhẹ nhàng duỗi chân về phía thẳng mà không khóa gối.',
      'Kéo dài cổ, đỉnh đầu hướng xuống sàn, vai kéo về phía hông.',
    ],
    mistakes: [
      { sai: 'Cuộn lưng xuống thay vì gập háng.', sua: 'Coi hai chân như cột trụ; kéo dài cột sống rồi gập ra trước từ háng.' },
      { sai: 'Khóa cứng đầu gối.', sua: 'Đặt tay sau gối kiểm tra: khớp gối phải còn mềm.' },
      { sai: 'Gồng cổ, ngẩng đầu.', sua: 'Để đầu nặng xuống tự nhiên, mắt nhìn về chân.' },
    ],
    tips: ['Sau đùi căng: đặt tay lên một hoặc hai viên gạch, chùng gối tùy ý.', 'Nhẹ hơn: tựa cẳng tay lên mặt ghế.'],
    cautions: ['Đau lưng dưới: luôn chùng gối khi vào tư thế.', 'Loãng xương, phồng hoặc thoát vị đĩa đệm: tránh cong tròn lưng, hỏi bác sĩ trước.', 'Huyết áp cao hoặc thấp, bệnh tim, chóng mặt, bệnh mắt (như tăng nhãn áp): rất thận trọng hoặc tránh để đầu thấp hơn tim; dùng gạch để giữ đầu cao.', 'Tránh nếu đang rách cơ sau đùi.'],
    bau: 'can-than', bauNote: 'Yoga Journal: mở rộng hai chân để bụng có chỗ, vào tư thế thật cẩn thận vì trọng tâm thay đổi khi bụng lớn dần. Hỏi bác sĩ trước.', src: YJ('standing-forward-bend-2'),
  },
  {
    slug: 'goc-co-dinh-nam', vi: 'Bướm nằm', sa: 'Supta Baddha Konasana', en: 'Reclining Bound Angle', level: 1, areas: ['hong', 'thu-gian'],
    steps: [
      'Ngồi bướm (lòng bàn chân áp nhau).',
      'Thở ra, hạ lưng xuống sàn, trước tiên tựa lên tay rồi lên cẳng tay.',
      'Nằm hẳn xuống, kê đầu và cổ trên chăn cuộn hoặc gối dài nếu cần.',
      'Dùng tay xoay đùi trong ra ngoài, mở gối xa khỏi hông.',
      'Đặt hai tay trên sàn chếch khoảng 45 độ so với thân, lòng bàn tay ngửa.',
    ],
    mistakes: [
      { sai: 'Cố ấn gối xuống sàn để "giãn sâu hơn".', sua: 'Để gối rơi tự nhiên. Ấn gối khi háng còn cứng chỉ làm háng căng hơn.' },
      { sai: 'Căng mạnh ở háng trong.', sua: 'Kê gạch (có lót thảm) dưới mép ngoài bàn chân, hoặc chêm gối dưới đùi.' },
    ],
    tips: ['Khớp cứng: cuộn chăn kê dưới gối.', 'Để ra: dùng tay ép hai đùi lại, lăn sang một bên rồi chống tay ngồi dậy.'],
    cautions: [],
    bau: 'tranh', bauNote: BACK, src: YJ('reclining-bound-angle-pose'),
  },
  {
    slug: 'chan-len-tuong', vi: 'Gác chân lên tường', sa: 'Viparita Karani', en: 'Legs-Up-the-Wall', level: 1, areas: ['thu-gian', 'chan'],
    steps: [
      'Ngồi sát tường. Hạ vai và đầu xuống sàn, nằm nghiêng.',
      'Lăn sang nằm ngửa, duỗi chân lên tường, bàn chân rộng bằng hông hoặc tùy thoải mái.',
      'Dịch xương cụt về phía tường (không cần chạm tường).',
      'Tay thả hai bên, lòng bàn tay ngửa. Thả lỏng hoàn toàn chân, vai, tay.',
      'Thở và nghỉ (nguồn gợi ý ít nhất 10 phút). Để ra: co gối, lăn sang bên, nghỉ vài nhịp rồi dùng tay đẩy người ngồi dậy.',
    ],
    mistakes: [
      { sai: 'Hai chân bị bè ra, phải gồng để giữ.', sua: 'Vòng dây Yoga quanh ống chân hoặc đùi để giữ chân rộng bằng hông.' },
      { sai: 'Ngồi bật dậy ngay sau khi nằm lâu.', sua: 'Lăn sang bên, nghỉ vài nhịp thở rồi mới chống tay ngồi dậy.' },
    ],
    tips: ['Không cần mông chạm tường. Kê chăn gấp dưới hông nếu muốn.'],
    cautions: ['Khó chịu ở lưng dưới: ra khỏi tư thế, thử gác chân lên ghế thay vì lên tường.'],
    bau: 'tranh', bauNote: BACK, src: YJ('legs-up-the-wall-pose-2'),
  },
  {
    slug: 'xac-chet', vi: 'Thư giãn (Xác chết)', sa: 'Savasana', en: 'Corpse Pose', level: 1, areas: ['thu-gian'],
    steps: [
      'Ngồi co gối, ngả ra sau trên cẳng tay, duỗi chân rộng bằng hông hoặc hơn, bàn chân đổ sang hai bên.',
      'Kéo dài từ gáy đến xương cụt, mở rộng ngực.',
      'Thả tay xuống sàn chếch đều hai bên, mu bàn tay chạm sàn.',
      'Thả lỏng miệng, lưỡi, mắt, trán. Nhắm mắt.',
      'Nằm ít nhất 5 phút. Để ra: lăn sang một bên, thở 2 đến 3 nhịp, chống tay ngồi dậy.',
    ],
    mistakes: [
      { sai: 'Vai và cổ vẫn gồng.', sua: 'Dùng tay nâng nhẹ đáy hộp sọ để kéo dài gáy rồi mới đặt đầu xuống.' },
      { sai: 'Đau lưng dưới khi duỗi thẳng chân.', sua: 'Co gối, bàn chân đặt trên sàn, có thể để hai gối tựa vào nhau.' },
    ],
    tips: ['Khó tĩnh tâm: che mắt bằng túi chườm mắt hoặc vạt chăn.', 'Đặt chăn gấp ngang bụng dưới để thả lỏng bụng.'],
    cautions: [],
    bau: 'can-than', bauNote: 'Yoga Journal gợi ý mẹ bầu nằm nghiêng trái, hoặc ngả lưng lên gối dài kê cao đầu và ngực.', src: YJ('corpse-pose-2'),
  },
  {
    slug: 'ngoi-de', vi: 'Ngồi xếp bằng', sa: 'Sukhasana', en: 'Easy Pose', level: 1, areas: ['thu-gian', 'lung'],
    steps: [
      'Ngồi duỗi chân, rồi co và mở gối, bắt chéo ống chân.',
      'Luồn mỗi bàn chân xuống dưới gối đối diện, đưa ống chân về gần thân.',
      'Để mép ngoài bàn chân nghỉ thoải mái trên sàn, giữ khoảng trống giữa bàn chân và xương chậu.',
      'Xương chậu trung tính, không ngả trước hay sau. Kéo dài thân trên.',
      'Đặt tay chồng trong lòng hoặc úp trên gối. Nhớ đổi chân bắt chéo cho đều hai bên.',
    ],
    mistakes: [
      { sai: 'Ưỡn lưng dưới hoặc đẩy xương sườn ra trước.', sua: 'Giữ xương chậu trung tính, hạ xương cụt về sàn.' },
      { sai: 'Gối cao hơn hông, lưng gù.', sua: 'Ngồi lên chăn gấp để hông cao hơn gối.' },
    ],
    tips: ['Ngồi tựa lưng vào tường, chêm một viên gạch giữa tường và bả vai dưới.'],
    cautions: [],
    bau: 'ok', src: YJ('easy-pose-3'),
  },
  {
    slug: 'mat-bo', vi: 'Mặt bò (phần tay)', sa: 'Gomukhasana', en: 'Cow Face Pose', level: 2, areas: ['co-vai', 'hong'], sides: true,
    steps: [
      'Ngồi xếp chân (hoặc ngồi bắt chéo gối chồng lên nhau nếu được), ấn đều hai xương ngồi xuống sàn.',
      'Hít vào, đưa tay phải sang ngang, xoay lòng bàn tay ra sau. Thở ra, gập khuỷu, đưa tay phải ra sau lưng, mu bàn tay áp lưng.',
      'Hít vào, đưa tay trái lên cao, gập khuỷu, thả bàn tay xuống sau gáy.',
      'Đưa hai bàn tay về phía nhau; nắm tay hoặc ngón tay nếu chạm được.',
      'Thở ra, nhẹ nhàng thả tay, đổi bên.',
    ],
    mistakes: [
      { sai: 'Vai cứng, cố với cho hai tay nắm được nhau.', sua: 'Cầm dây Yoga giữa hai tay; tay trên kéo dây để đưa tay dưới lên cao dần.' },
      { sai: 'Hông cứng nên lưng gù.', sua: 'Ngồi lên mép chăn gấp hoặc một viên gạch.' },
    ],
    tips: ['Có thể ngồi trên ghế để tập phần tay.'],
    cautions: ['Tư thế xoay vai sâu: vào và ra khỏi tư thế thật cẩn thận.'],
    bau: 'ok', src: YJ('cow-face-pose'),
  },
  {
    slug: 'cun-con', vi: 'Cún con duỗi dài', sa: 'Uttana Shishosana', en: 'Extended Puppy Pose', level: 1, areas: ['co-vai', 'nguc', 'lung'],
    steps: [
      'Bò bốn chân, vai trên cổ tay, hông trên gối. Bò tay ra trước vài phân, co ngón chân.',
      'Thở ra, đưa mông lùi về khoảng nửa đường tới gót. Giữ tay hoạt động, khuỷu không chạm sàn.',
      'Đặt trán xuống sàn hoặc chăn, thả lỏng cổ. Giữ lưng dưới hơi cong tự nhiên.',
      'Ấn tay xuống, duỗi qua cánh tay trong khi kéo hông về phía gót.',
      'Thở vào lưng, giữ 30 giây đến 1 phút, rồi hạ mông xuống gót.',
    ],
    mistakes: [
      { sai: 'Khuỷu tay chạm sàn, vai sụp.', sua: 'Giữ cánh tay hoạt động, ấn lòng bàn tay xuống.' },
      { sai: 'Đầu không chạm sàn, cổ phải gồng.', sua: 'Kê gạch hoặc chăn gấp dưới trán.' },
    ],
    tips: ['Kê chăn cuộn hoặc gối dài giữa đùi và bắp chân để giữ lâu hơn, đỡ gối và lưng dưới.'],
    cautions: [],
    bau: 'ok', src: YJ('extended-puppy-pose'),
  },
  {
    slug: 'van-xoan-ngoi', vi: 'Vặn xoắn ngồi', sa: 'Bharadvajasana', en: "Bharadvaja's Twist", level: 1, areas: ['lung', 'co-vai'], sides: true,
    steps: [
      'Ngồi xếp bằng (phiên bản dễ) hoặc ngồi duỗi chân rồi đưa hai chân về bên trái hông.',
      'Luồn tay trái xuống dưới gối phải, tay phải chống sàn sau hông phải.',
      'Hít vào kéo dài cột sống; thở ra xoay thân sang phải, giữ xương ngồi bên trái nặng xuống.',
      'Mắt nhìn sang phải, xoay từ thân chứ không chỉ xoay cổ.',
      'Thở ra, xoay về giữa chậm rãi rồi đổi bên.',
    ],
    mistakes: [
      { sai: 'Nghiêng người, một bên mông nhấc khỏi sàn.', sua: 'Kê chăn gấp dày dưới mông bên đó; chủ động hạ cả hai xương ngồi.' },
      { sai: 'Chỉ xoay cổ, thân đứng yên.', sua: 'Xoay từ thân, cổ đi theo sau.' },
      { sai: 'Gù lưng khi xoay.', sua: 'Mỗi hít vào kéo dài cột sống trước, chỉ xoay khi thở ra.' },
    ],
    tips: ['Ngồi trên chăn gấp giúp lưng thẳng hơn.'],
    cautions: [],
    bau: 'ok', src: YJ('bharadvaja-s-twist'),
  },
  {
    slug: 'ghe', vi: 'Tư thế cái ghế', sa: 'Utkatasana', en: 'Chair Pose', level: 1, areas: ['suc-manh', 'chan'],
    steps: [
      'Đứng ngọn núi. Hít vào, đưa tay lên cao, bắp tay hơi trước tai.',
      'Thở ra, gập gối sao cho đùi gần song song sàn nhất có thể. Thân nghiêng nhẹ ra trước.',
      'Giữ hai đùi trong song song, ấn đầu xương đùi về phía gót.',
      'Ép bả vai vào lưng. Hạ xương cụt xuống để lưng dưới dài.',
      'Giữ 30 giây đến 1 phút. Hít vào duỗi gối, thở ra hạ tay về ngọn núi.',
    ],
    mistakes: [
      { sai: 'Dồn trọng lượng lên mũi chân, gót nhấc.', sua: 'Ấn đầu xương đùi về phía gót, nhấn gót xuống sàn.' },
      { sai: 'Ngửa cổ nhìn lên.', sua: 'Giữ đầu, cổ thẳng hàng với cột sống, mắt nhìn sàn cách vài bước phía trước.' },
      { sai: 'Cố đưa tay sát tai khi vai cứng.', sua: 'Chỉ đưa tay cao vừa sức, hoặc chắp tay trước ngực.' },
    ],
    tips: ['Tập trước với tay đặt ở nếp háng, đẩy đùi về phía gót.', 'Thấy hụt hơi: đưa tay thẳng ra trước, thả dọc thân hoặc chắp trước ngực.', 'Tựa lưng vào tường, bước chân ra rồi hạ người xuống; gối thẳng trên cổ chân.'],
    cautions: ['Chú ý đầu gối: dồn trọng lượng về phía gót để bảo vệ gối.'],
    bau: 'ok', src: YJ('chair-pose-2'),
  },
  {
    slug: 'van-xoan-nam', vi: 'Vặn xoắn nằm', sa: 'Supta Matsyendrasana (biến thể)', en: 'Reclining Twist', level: 1, areas: ['lung', 'thu-gian'], sides: true,
    steps: [
      'Nằm ngửa, co gối, bàn chân trên thảm. Kéo dài lưng, đưa bả vai xa khỏi tai, thở chậm vài nhịp.',
      'Ôm gối phải về phía sườn (có thể dùng dây quanh ống chân), lắc nhẹ sang hai bên để xoa lưng dưới. Có thể duỗi chân trái xuống thảm.',
      'Lăn sang nằm nghiêng trái, mang theo gối phải và hai tay, hông phải chồng lên hông trái.',
      'Nếu gối phải chưa chạm sàn, kê chăn gấp hoặc vài chiếc gối dưới gối để chân được đỡ hoàn toàn.',
      'Giữ nguyên phần hông, ngả phần thân từ lồng ngực trở lên về lại thảm, tay phải vươn sang phải, mắt nhìn theo nếu cổ thoải mái.',
      'Thả lỏng, để trọng lực làm việc. Khi muốn ra, nằm ngửa nghỉ rồi đổi bên.',
    ],
    mistakes: [
      { sai: 'Cố ép gối chạm sàn.', sua: 'Kê đỡ dưới gối. Cảm giác vững quan trọng hơn chân chạm sàn.' },
      { sai: 'Cố ép vai phải nằm sát thảm.', sua: 'Gập tay phải, đặt bàn tay lên sườn.' },
      { sai: 'Lăn người vội vàng, gắng sức.', sua: 'Dùng lực tay đẩy nhẹ khi xoay người.' },
    ],
    tips: ['Để hơi thở ra dài dần. Khi xoay, hơi thở có thể nông hơn: tưởng tượng thở vào bên sườn phải.'],
    cautions: [],
    bau: 'tranh', bauNote: BACK, src: 'https://www.yogajournal.com/practice/beginners/how-to/reclining-twist/',
  },
];

for (const p of poses) {
  p.figure = figures[p.fig || p.slug];
  if (p.alt) p.altFigure = figures[p.alt];
  if (wrongFigures[p.slug]) p.wrongFigure = { ...p.figure, ...wrongFigures[p.slug] };
}

export const poseBySlug = Object.fromEntries(poses.map((p) => [p.slug, p]));
export const bauLabel = { ok: 'Mẹ bầu: nguồn chưa có lưu ý riêng (hỏi bác sĩ)', 'can-than': 'Mẹ bầu: nguồn khuyên điều chỉnh', tranh: 'Mẹ bầu: nguồn khuyên tránh' };
export const levelLabel = { 1: 'Người mới', 2: 'Cơ bản', 3: 'Trung cấp' };
