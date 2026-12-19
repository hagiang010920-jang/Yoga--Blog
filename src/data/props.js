// Tập với dụng cụ: các biến thể dùng gạch, dây, gối dài, chăn, ghế, tường.
// Mọi biến thể lấy từ mục "Variations", "Beginner tips", "Teacher tips" trong trang Yoga Journal của chính tư thế đó
// (link ở trường src của tư thế trong poses.js). Không thêm cách dùng nào không có trong nguồn.
import { figures } from './pose-figures.js';

export const tools = {
  gach: { name: 'Gạch Yoga', short: 'Gạch', product: 'gach-yoga' },
  day: { name: 'Dây Yoga', short: 'Dây', product: 'day-yoga' },
  goi: { name: 'Gối dài (bolster)', short: 'Gối dài', product: 'goi-bolster' },
  chan: { name: 'Chăn gấp, khăn', short: 'Chăn' },
  ghe: { name: 'Ghế chắc chắn', short: 'Ghế' },
  tuong: { name: 'Bức tường', short: 'Tường' },
};

const F = (slug, over) => ({ ...figures[slug], ...over });
const SIT = { t: 0, h: 0, l: [90, 180, 90], r: [92, 180, 90] };
const CHAIR = { type: 'chair', at: 'hip' };

// fig: dáng người que cho biến thể (nếu có). alt: dáng thứ hai (ví dụ Mèo rồi Bò).
export const variations = [
  // Ngọn núi
  { p: 'nui', id: 'tuong', tools: ['tuong'], name: 'Ngọn núi tựa tường',
    how: ['Áp mặt sau cơ thể vào tường, từ gót chân đến bả vai.', 'Không phải mọi điểm trên cơ thể đều chạm tường, như vậy là bình thường.'],
    fig: F('nui', { props: [{ type: 'wall', at: 'hip', dx: -15, y1: -42, y2: 48 }] }) },
  { p: 'nui', id: 'ghe', tools: ['ghe', 'gach', 'chan'], name: 'Ngọn núi trên ghế',
    how: ['Ngồi thoải mái trên ghế, bàn chân đặt ngay dưới đầu gối.', 'Kéo đỉnh đầu lên trần để cột sống ở vị trí trung tính, không ngồi sụp.', 'Lý tưởng là hông ngang gối. Người thấp: kê gạch dưới bàn chân và đặt gối sau lưng. Người cao: ngồi trên chăn gấp.'],
    fig: { ...SIT, a: [172, 150], b: [176, 150], props: [CHAIR] } },

  // Chó úp mặt
  { p: 'cho-up-mat', id: 'tuong', tools: ['tuong'], name: 'Chó úp mặt với tường',
    how: ['Đặt hai tay lên tường, rộng bằng vai.', 'Lùi chân ra sau đến khi hông gập khoảng 90 độ. Tay có thể ngang hông hoặc cao hơn trên tường.', 'Mắt nhìn thẳng xuống sàn.'],
    fig: { t: 90, h: 125, a: [90, 90], b: [91, 91], l: [180, 180, 90], r: [181, 181, 90], focus: ['vai', 'sau-dui'], props: [{ type: 'wall', at: ['a', 'e'], dx: 1, y1: -24, y2: 46 }] } },
  { p: 'cho-up-mat', id: 'tuong-got', tools: ['tuong', 'chan'], name: 'Chó úp mặt, gót tựa tường',
    how: ['Sau đùi căng: tựa gót chân vào tường, giữ gối hơi cong.', 'Trong lớp tập có thể đặt một chăn cuộn ở cuối thảm để đỡ gót.'] },

  // Em bé
  { p: 'em-be', id: 'goi', tools: ['goi', 'chan', 'gach'], name: 'Em bé trên gối dài',
    how: ['Bắt đầu ở tư thế bò. Đặt gối dài dọc giữa hai đùi trong rồi từ từ hạ người nằm lên.', 'Có thể kê thêm chăn cuộn hoặc gối giữa mặt sau đùi và bắp chân.', 'Đặt trán hoặc má lên gối dài. Nếu áp má, đổi sang má bên kia sau vài nhịp để cổ giãn đều.', 'Thân dài: kê gạch dưới trán hoặc má để cổ thẳng hàng với cột sống.', 'Thở sâu ít nhất 8 đến 10 nhịp, hoặc nằm lâu tùy thích.'],
    fig: F('em-be', { props: [{ type: 'bolster', at: 'mid', dy: 2, w: 24 }] }) },
  { p: 'em-be', id: 'gach', tools: ['gach', 'goi'], name: 'Em bé tựa trán lên gạch',
    how: ['Bắt đầu với cẳng tay và gối trên sàn.', 'Tựa trán lên gạch hoặc gối dài. Ngón chân có thể co hoặc duỗi.', 'Thở sâu ít nhất 8 đến 10 nhịp.'] },
  { p: 'em-be', id: 'chan', tools: ['chan'], name: 'Em bé với chăn',
    how: ['Đau gối: kẹp chăn gấp vào nếp gối rồi mới ngồi về phía gót, để mặt sau đùi tựa lên chăn, giảm ép gối.', 'Đầu không chạm sàn: kê chăn gấp dưới trán để cổ bớt căng.'] },

  // Mèo – Bò
  { p: 'meo-bo', id: 'gach', tools: ['gach'], name: 'Mèo – Bò với gạch',
    how: ['Đau cổ tay hoặc bàn tay: đặt cẳng tay lên gạch (hoặc xuống sàn ở động tác Bò).', 'Không có gạch: dùng gối cứng hoặc một chồng sách nhỏ.'] },
  { p: 'meo-bo', id: 'ghe', tools: ['ghe', 'chan', 'gach'], name: 'Mèo – Bò trên ghế',
    how: ['Ngồi ghế, bàn chân dưới gối, rộng bằng hông. Người cao ngồi trên chăn gấp; người thấp kê chăn hoặc gạch dưới chân để gối vuông góc.', 'Mèo: hít vào ngồi thật thẳng, thở ra cong tròn lưng, thả cằm về phía ngực.', 'Bò: hít vào ưỡn lưng, đưa xương ức ra trước, hơi nâng cằm.'],
    fig: { ...SIT, t: 8, t2: 30, h: 125, a: [150, 100], b: [152, 100], focus: ['lung'], props: [CHAIR] },
    alt: { ...SIT, t: 0, t2: 352, h: 345, a: [165, 100], b: [167, 100], focus: ['nguc'], props: [CHAIR] } },
  { p: 'meo-bo', id: 'chan', tools: ['chan'], name: 'Mèo – Bò, chăn dưới gối',
    how: ['Luồn một chăn gấp dưới hai gối để đỡ đầu gối.'] },

  // Ngồi bướm
  { p: 'goc-co-dinh', id: 'chan', tools: ['chan'], name: 'Ngồi bướm trên chăn',
    how: ['Lưng gù: kê một hoặc vài chăn gấp dưới hông để xương chậu và cột sống thẳng.'] },
  { p: 'goc-co-dinh', id: 'tuong', tools: ['tuong'], name: 'Ngồi bướm tựa tường',
    how: ['Khó ngồi thẳng: ngồi tựa lưng vào tường.'] },

  // Ngồi xổm
  { p: 'ngoi-xom', id: 'chan', tools: ['chan'], name: 'Ngồi xổm, chăn dưới gót',
    how: ['Gót khó chạm sàn: đứng với gót đặt trên mép chăn gấp hoặc chăn cuộn.', 'Giữ hai bàn chân gần nhau nhất có thể rồi ngồi xổm xuống.'] },
  { p: 'ngoi-xom', id: 'gach', tools: ['gach', 'chan'], name: 'Ngồi xổm trên gạch',
    how: ['Muốn có điểm tựa: ngồi lên một viên gạch, hoặc gạch kết hợp chăn gấp.', 'Tách bàn chân rộng tùy ý, xoay bàn chân và gối ra ngoài, chắp tay trước ngực.'],
    fig: F('ngoi-xom', { props: [{ type: 'block', at: 'hip', dy: 1, w: 10, h: 14 }] }) },
  { p: 'ngoi-xom', id: 'tuong', tools: ['tuong'], name: 'Ngồi xổm dựa tường',
    how: ['Đứng quay lưng vào tường, gót cách tường vài phân.', 'Trượt mông dọc theo tường để hạ người xuống. Tường giúp giữ thăng bằng.'] },
  { p: 'ngoi-xom', id: 'ghe', tools: ['ghe'], name: 'Ngồi mép ghế thay ngồi xổm',
    how: ['Ngồi mép ghế, đùi vuông góc với thân, gót trên sàn và hơi trước gối.', 'Nghiêng thân ra trước, nằm giữa hai đùi.'] },

  // Lunge thấp
  { p: 'lunge-thap', id: 'gach', tools: ['gach', 'chan'], name: 'Lunge thấp với gạch và chăn',
    how: ['Đặt hai viên gạch hai bên bàn chân trước và chống tay lên gạch.', 'Kê chăn gấp dưới gối sau: vừa đệm khớp gối, vừa dễ chỉnh gối gần hay xa tùy độ dài cơ sau đùi và đùi trước.'],
    fig: F('lunge-thap', { t: 38, h: 50, a: [180, 180], b: [181, 181], props: [{ type: 'blanket', at: ['r', 'j'], dy: 0.4, w: 12 }, { type: 'block', at: ['a', 'e'], w: 7, toGround: true }] }) },
  { p: 'lunge-thap', id: 'ghe', tools: ['ghe'], name: 'Ôm gối trên ghế',
    how: ['Ngồi thẳng, bàn chân trên sàn, rộng bằng hông.', 'Nhấc một chân, hai tay ôm gối hoặc bắp chân, kéo gối về phía thân. Đổi bên.'],
    fig: { ...SIT, a: [150, 50], b: [152, 52], l: [18, 165, 100], focus: ['hong'], props: [CHAIR] } },
  { p: 'lunge-thap', id: 'tuong', tools: ['tuong'], name: 'Lunge thấp trước tường',
    how: ['Để giữ thăng bằng, tập đối diện tường: ngón chân cái của chân trước chạm tường.', 'Vươn hai tay lên, đầu ngón tay chạm tường.'] },

  // Chiến binh II
  { p: 'chien-binh-2', id: 'tuong', tools: ['tuong', 'gach'], name: 'Chiến binh II cạnh tường',
    how: ['Đặt một viên gạch giữa ống chân trước và tường để giữ thăng bằng.', 'Gạch cũng giúp đầu gối không vượt ra trước cổ chân.'] },
  { p: 'chien-binh-2', id: 'ghe', tools: ['ghe'], name: 'Chiến binh II trên ghế',
    how: ['Ngồi mép ghế, đặt hai đùi vào thế Chiến binh II như hướng dẫn chính.', 'Nâng hai tay song song sàn, hoặc để tay ở hông.'] },

  // Chiến binh I
  { p: 'chien-binh-1', id: 'ghe-vin', tools: ['ghe'], name: 'Chiến binh I vịn ghế',
    how: ['Đứng đối diện lưng một chiếc ghế chắc, vịn nhẹ tay.', 'Bước một chân ra sau vào thế Chiến binh I.', 'Thử buông một hoặc hai tay trong vài giây để kiểm tra thăng bằng.'] },
  { p: 'chien-binh-1', id: 'ghe-ngoi', tools: ['ghe'], name: 'Chiến binh I ngồi ghế',
    how: ['Ngồi gần mép ghế, xoay người sang phải, dịch mông sát mép trái để ghế đỡ đùi phải.', 'Duỗi chân trái ra sau, thẳng nhất có thể. Thấy thoải mái thì co ngón chân sau như lunge, nếu không cứ để cả bàn chân trên sàn.', 'Nâng tay lên nếu thoải mái, hoặc để tay ở hông hay trên mặt ghế. Đổi bên.'] },

  // Tam giác
  { p: 'tam-giac', id: 'gach', tools: ['gach'], name: 'Tam giác với gạch',
    how: ['Nếu không chạm sàn được mà không xoay hay gù lưng: đặt gạch dưới vai, phía trong cổ chân trước.', 'Chỉnh độ cao của gạch đến mức thấy thoải mái.'],
    fig: F('tam-giac', { t: 76, h: 76, props: [{ type: 'block', at: ['a', 'e'], w: 7, toGround: true }] }) },
  { p: 'tam-giac', id: 'ghe', tools: ['ghe'], name: 'Tam giác chống tay lên ghế',
    how: ['Đặt tay dưới lên mặt ghế thay vì ống chân hoặc sàn để vững hơn.', 'Hoặc xoay ghế lại, đặt tay lên lưng ghế.'] },
  { p: 'tam-giac', id: 'tuong', tools: ['tuong'], name: 'Tam giác cạnh tường',
    how: ['Không vững: tựa gót chân sau vào tường.', 'Hoặc tập dọc theo tường và áp mặt sau cơ thể vào tường để giữ thẳng hàng.'] },

  // Cái cây
  { p: 'cay', id: 'tuong', tools: ['tuong'], name: 'Cái cây cạnh tường',
    how: ['Đứng cách tường vài phân ở phía chân trụ.', 'Dù không chạm, có tường bên cạnh giúp bạn yên tâm không bị ngã. Nếu chao, chỉ cần đưa tay chạm tường để lấy lại thăng bằng.'],
    fig: F('cay', { props: [{ type: 'wall', at: 'hip', dx: 15, y1: -48, y2: 48 }] }) },
  { p: 'cay', id: 'ghe', tools: ['ghe', 'gach'], name: 'Cái cây trên ghế',
    how: ['Ngồi phía trước một chiếc ghế chắc, không tay vịn.', 'Đưa một chân ra trước, gối gần thẳng. Mở gối chân kia sang bên để mở hông.', 'Kê gạch dưới bàn chân đang nâng, hoặc đặt cổ chân lên ống chân kia. Tay có thể giơ thành chữ V. Giữ vài nhịp rồi đổi bên.'] },

  // Bồ câu
  { p: 'bo-cau', id: 'chan', tools: ['chan'], name: 'Bồ câu có chăn đỡ hông',
    how: ['Nếu phần hông chân trước không chạm sàn, kê một hoặc hai chăn gấp dày bên dưới. Nguồn nhấn mạnh đây là điều rất quan trọng để tập an toàn.', 'Không có điểm đỡ, hông sẽ lệch hoặc dồn quá nhiều sức lên gối trước.'],
    fig: F('bo-cau', { props: [{ type: 'blanket', at: 'hip', dy: 0.5, w: 14 }, { type: 'blanket', at: 'hip', dy: 3.8, w: 14 }] }) },
  { p: 'bo-cau', id: 'day', tools: ['day'], name: 'Tư thế số 4 với dây (chuẩn bị cho Bồ câu)',
    how: ['Nằm ngửa, co gối, bàn chân rộng bằng hông. Gác cổ chân trái lên đùi phải, gập bàn chân trái.', 'Kéo gối phải về phía ngực. Nếu ôm ống chân phải mà vai bị nhấc khỏi sàn, hãy ôm mặt sau đùi hoặc dùng dây.', 'Giữ cổ và vai thả lỏng. Đổi bên.'] },

  // Em bé hạnh phúc
  { p: 'em-be-hanh-phuc', id: 'day', tools: ['day'], name: 'Em bé hạnh phúc với dây',
    how: ['Nếu tay chưa nắm được bàn chân: vòng dây qua giữa lòng mỗi bàn chân và giữ hai đầu dây.'],
    fig: F('em-be-hanh-phuc', { a: [30, 20], b: [32, 22], props: [{ type: 'strap', from: ['a', 'e'], to: ['l', 'f'] }] }) },

  // Cây cầu
  { p: 'cay-cau', id: 'gach-xuong-cung', tools: ['gach', 'chan'], name: 'Cầu có gạch đỡ (phục hồi)',
    how: ['Đặt một viên gạch ở độ cao thấp nhất hoặc vừa dưới xương cùng (phần phẳng ở lưng dưới). Có thể lót chăn lên gạch cho êm.', 'Nếu thấy dễ chịu hơn, ngửa lòng bàn tay.', 'Nằm lâu tùy thấy thoải mái. Lưng mỏi hoặc yếu: tựa hẳn sức nặng lên gạch, tập trung giữ gối rộng bằng hông.'],
    fig: { t: 255, t2: 262, h: 270, a: [96, 90], b: [97, 90], l: [70, 168, 90], r: [72, 168, 90], focus: ['hong'], props: [{ type: 'block', at: 'hip', dx: 1, dy: 0.8, w: 10, h: 7 }] } },
  { p: 'cay-cau', id: 'gach-dui', tools: ['gach'], name: 'Cầu kẹp gạch giữa đùi',
    how: ['Nếu gối hay bè sang hai bên: kẹp một viên gạch giữa hai đùi và ép nhẹ.', 'Cách này tăng sức cho cơ đùi trong.'] },
  { p: 'cay-cau', id: 'day', tools: ['day', 'gach'], name: 'Cầu với dây quanh đùi',
    how: ['Vòng dây quanh đùi, cài sao cho gối rộng khoảng bằng hông.', 'Phiên bản chủ động: đẩy gối ra chống lại dây để tăng sức đùi ngoài.', 'Phiên bản nghỉ: đặt thêm gạch dưới xương cùng và nằm lâu tùy thoải mái.'] },

  // Rắn hổ mang
  { p: 'ran-ho-mang', id: 'chan', tools: ['chan'], name: 'Rắn hổ mang có chăn dưới hông',
    how: ['Đặt chăn gấp dưới hông để bớt áp lực lên lưng dưới.', 'Nếu thấy ép hoặc đau lưng dưới, tách hai bàn chân rộng hơn.'] },
  { p: 'ran-ho-mang', id: 'tuong', tools: ['tuong'], name: 'Rắn hổ mang với tường',
    how: ['Đứng đối diện tường, bàn chân cách tường khoảng 30 cm.', 'Gập khuỷu, ép sát khuỷu vào thân, ấn hai bàn tay vào tường.', 'Hơi nâng cằm và ưỡn lưng nhẹ.'],
    fig: { t: 6, t2: 352, h: 345, a: [172, 50], b: [174, 50], l: [174, 180, 90], r: [175, 180, 90], focus: ['nguc'], props: [{ type: 'wall', at: ['a', 'e'], dx: 1, y1: -30, y2: 64 }] } },
  { p: 'ran-ho-mang', id: 'ghe', tools: ['ghe'], name: 'Rắn hổ mang trên ghế',
    how: ['Ngồi ghế, hai tay đặt trên đùi.', 'Ưỡn lưng nhẹ bằng cách đẩy ngực ra trước, hơi nâng cằm, mắt nhìn hơi lên phía trước.'],
    fig: { ...SIT, t: 0, t2: 350, h: 340, a: [160, 100], b: [162, 100], focus: ['nguc'], props: [CHAIR] } },

  // Nhân sư
  { p: 'nhan-su', id: 'chan', tools: ['chan'], name: 'Nhân sư có chăn dưới hông',
    how: ['Đặt chăn gấp dưới hông để đệm cho xương hông.', 'Hoặc cuộn khăn thành hình chữ U: đáy chữ U ngay trên xương mu, hai nhánh nằm dưới hai bên bụng, giúp nâng bụng dưới.'] },
  { p: 'nhan-su', id: 'tuong', tools: ['tuong'], name: 'Nhân sư với tường',
    how: ['Đứng sát tường, ngón chân cách tường vài phân.', 'Áp bàn tay và cẳng tay lên tường, khuỷu ngang vai.', 'Đẩy hông về phía tường, ưỡn lưng, nhìn hơi lên. Giữ vai kéo ra sau và xuống, xa tai.'] },

  // Gập người ngồi
  { p: 'gap-nguoi-ngoi', id: 'day', tools: ['day'], name: 'Gập người ngồi với dây',
    how: ['Khó gập người hoặc sau đùi căng: vòng dây qua lòng bàn chân.', 'Hít vào kéo dài cột sống, thở ra gập ra trước một chút. Giữ dây căng, kéo dây trong khi ấn bàn chân vào dây.', 'Viêm khớp hoặc đau cổ tay: để bàn tay nằm trong vòng dây thay vì nắm chặt.'],
    fig: F('gap-nguoi-ngoi', { t: 28, t2: 34, h: 50, a: [80, 88], b: [82, 89], props: [{ type: 'strap', from: ['a', 'e'], to: ['l', 'f'] }] }) },
  { p: 'gap-nguoi-ngoi', id: 'chan', tools: ['chan', 'goi'], name: 'Gập người ngồi với chăn, gối',
    how: ['Đau lưng dưới hoặc sau đùi căng: ngồi trên mép chăn gấp, hoặc kê chăn cuộn dưới gối để gối cong.', 'Có thể đặt gối dài hoặc vài chiếc gối lên đùi rồi thả thân trên lên đó.'],
    fig: F('gap-nguoi-ngoi', { l: [78, 102, 0], r: [78, 102, 2], props: [{ type: 'blanket', at: 'hip', dy: 0.4, w: 14 }, { type: 'bolster', at: ['l', 'j'], dy: 0.6, w: 8 }] }) },

  // Gập người đứng
  { p: 'gap-nguoi-dung', id: 'gach', tools: ['gach'], name: 'Gập người đứng với gạch',
    how: ['Sau đùi căng: đặt lòng bàn tay hoặc đầu ngón tay lên một hoặc hai viên gạch dựng cao, đặt trước bàn chân vài phân, ngay dưới vai.', 'Có thể chùng gối nhẹ.', 'Huyết áp hoặc chóng mặt: dùng gạch để giữ đầu cao hơn tim.'],
    fig: { t: 105, t2: 112, h: 125, a: [180, 180], b: [181, 181], l: [190, 176, 90], r: [191, 176, 90], focus: ['sau-dui'], props: [{ type: 'block', at: ['a', 'e'], w: 7, toGround: true }] } },
  { p: 'gap-nguoi-dung', id: 'ghe', tools: ['ghe'], name: 'Gập người đứng tựa ghế',
    fig: { t: 125, t2: 135, h: 150, a: [182, 92], b: [183, 92], l: [184, 180, 90], r: [185, 180, 90], focus: ['sau-dui'], props: [{ type: 'chair', at: ['a', 'j'], dx: 8, dy: 0, h: 20, flip: true }] },
    how: ['Phiên bản thư giãn hơn: tựa hai cẳng tay lên mặt ghế.'] },
  { p: 'gap-nguoi-dung', id: 'tuong', tools: ['tuong'], name: 'Gập người đứng tựa tường',
    how: ['Đứng gót cách tường khoảng 5 đến 7 cm, tựa xương cùng vào tường.', 'Chùng gối, gập người trên đùi, để đầu và tay rủ nặng xuống.', 'Từ từ nghiêng xương ngồi lên dọc tường đến khi thấy căng nhẹ sau đùi. Thở 3 đến 4 nhịp chậm, rồi chùng gối đủ để đặt tay xuống sàn hoặc gạch và đứng lên.'] },

  // Bướm nằm
  { p: 'goc-co-dinh-nam', id: 'chan', tools: ['chan'], name: 'Bướm nằm, chăn cuộn dưới gối',
    how: ['Khớp cứng làm tư thế mở hông khó: cuộn chăn và luồn dưới hai gối để đỡ.', 'Đây cũng là cách hay dùng trong Yoga phục hồi.'],
    fig: F('goc-co-dinh-nam', { props: [{ type: 'bolster', at: 'mid', dy: 1, w: 30 }, { type: 'bolster', at: ['l', 'j'], dy: 1, w: 9 }] }) },
  { p: 'goc-co-dinh-nam', id: 'gach', tools: ['gach'], name: 'Bướm nằm, gạch dưới bàn chân',
    how: ['Căng ở đùi trong và háng: nâng bàn chân lên một viên gạch có lót thảm, mép ngoài bàn chân đặt dọc theo mặt gạch.', 'Vẫn căng thì xoay gạch lên độ cao vừa.'] },
  { p: 'goc-co-dinh-nam', id: 'tuong', tools: ['tuong'], name: 'Bướm nằm với tường',
    how: ['Bắt đầu ở tư thế gác chân lên tường.', 'Co gối, đưa bàn chân về phía hông, mở gối sang hai bên và áp hai lòng bàn chân vào nhau.', 'Tay đặt lên đùi, gối, hoặc duỗi ra sàn.'] },

  // Gác chân lên tường
  { p: 'chan-len-tuong', id: 'do', tools: ['chan', 'gach', 'goi', 'day'], name: 'Gác chân có đỡ hông',
    fig: F('chan-len-tuong', { props: [{ type: 'wall', at: ['l', 'f'], dx: 1, y1: -6, y2: 50 }, { type: 'blanket', at: 'hip', dy: 0.3, w: 14 }, { type: 'strap', from: ['l', 'j'], to: ['r', 'j'] }] }),
    how: ['Nằm ngửa, co gối, bàn chân trên sàn. Nâng hông, đặt chăn gấp, gạch hoặc gối dài dưới xương cùng.', 'Đưa hai chân thẳng lên, tìm điểm cân bằng để các khớp chồng thẳng và giữ chân mà ít tốn sức nhất.', 'Vòng dây (hoặc áo khoác buộc tay) quanh ống chân hoặc đùi để thả lỏng hoàn toàn cơ chân.'] },
  { p: 'chan-len-tuong', id: 'ghe', tools: ['ghe', 'chan'], name: 'Gác chân lên ghế',
    how: ['Mỏi lưng dưới: gác chân lên ghế hoặc sofa thay vì lên tường. Xoay ngang ghế nếu lưng ghế vướng chân.', 'Có thể lót chăn gấp dưới chân cho êm, hoặc nếu độ cao đó dễ chịu hơn cho lưng.'],
    fig: { t: 270, h: 270, a: [96, 92], b: [97, 92], l: [0, 90, 0], r: [2, 90, 0], focus: ['chan'], props: [{ type: 'chair', at: ['l', 'e'], dx: -16, dy: 1, w: 18, h: 22, bh: 0 }] } },

  // Thư giãn
  { p: 'xac-chet', id: 'goi', tools: ['goi', 'chan'], name: 'Thư giãn, gối dưới gối',
    how: ['Lưng dưới, sau đùi hoặc gối đau cứng: kê gối dài, chăn cuộn hoặc thảm cuộn dưới gối để giảm căng mặt sau cơ thể.'],
    fig: F('xac-chet', { l: [84, 98, 40], r: [85, 98, 30], props: [{ type: 'bolster', at: ['l', 'j'], dy: 0.8, w: 12 }] }) },
  { p: 'xac-chet', id: 'ghe', tools: ['ghe', 'chan'], name: 'Thư giãn, gác cẳng chân lên ghế',
    how: ['Gác cẳng chân lên ghế (ở nhà có thể dùng sofa). Xoay ngang ghế nếu lưng ghế vướng chân.', 'Lót chăn gấp trên ghế cho êm. Để sức nặng của chân thả hẳn xuống ghế.'] },
  { p: 'xac-chet', id: 'chan', tools: ['chan'], name: 'Thư giãn với chăn',
    how: ['Đặt chăn gấp hoặc gối nằm ngang bụng dưới như một vật nặng nhẹ, giúp bụng thả lỏng.', 'Khó tĩnh tâm: che mắt bằng túi chườm mắt, tay áo hoặc mép chăn để chặn ánh sáng.'] },

  // Ngồi xếp bằng
  { p: 'ngoi-de', id: 'chan', tools: ['chan'], name: 'Ngồi xếp bằng trên chăn',
    how: ['Ngồi trên một hoặc vài chăn gấp để nâng hông, cho hông có thêm chỗ mở.'],
    fig: F('ngoi-de', { props: [{ type: 'blanket', at: 'hip', dy: 1.6, w: 26 }, { type: 'blanket', at: 'hip', dy: 4.9, w: 26 }] }) },
  { p: 'ngoi-de', id: 'goi', tools: ['goi', 'chan', 'gach'], name: 'Ngồi xếp bằng, đỡ hông và gối',
    how: ['Ngồi lên mép trước của chăn gấp hoặc gối dài, hơi nghiêng ra trước để xương chậu nghiêng nhẹ và cột sống trung tính hơn.', 'Nếu gối bị nhấc cao, kê gạch hoặc chăn gấp dưới gối để giảm áp lực lên hông và gối.'] },
  { p: 'ngoi-de', id: 'tuong', tools: ['tuong', 'gach'], name: 'Ngồi tựa tường với gạch',
    how: ['Ngồi quay lưng vào tường, cách tường ngắn hơn chiều dài viên gạch một chút.', 'Chêm đầu viên gạch giữa tường và phần dưới bả vai.'] },
  { p: 'ngoi-de', id: 'ghe', tools: ['ghe'], name: 'Ngồi thẳng trên ghế',
    how: ['Ngồi gần mép trước ghế, lưng không tựa vào lưng ghế.', 'Hạ xương cụt về sàn, áp bả vai vào lưng để kéo dài thân trên.', 'Bàn chân trên sàn, cổ chân dưới gối để chân thành góc vuông. Tay đặt trên đùi, gối hoặc trong lòng.'],
    fig: { ...SIT, a: [172, 150], b: [176, 150], props: [{ ...CHAIR, dx: -7 }] } },

  // Mặt bò
  { p: 'mat-bo', id: 'day', tools: ['day', 'gach'], name: 'Mặt bò với dây và gạch',
    how: ['Ngồi trên gạch hoặc gối để chân có thêm chỗ và lưng dưới về trung tính, không ngồi sụp.', 'Vai cứng: cầm dây giữa hai tay, vắt dây qua vai của tay dưới. Đưa tay dưới ra sau lưng, trượt cẳng tay lên cao, nắm đầu dưới của dây.', 'Tay trên vươn lên rồi gập xuống sau lưng nắm đầu kia. Tay trên kéo dây để đưa tay dưới lên cao dần.'] },
  { p: 'mat-bo', id: 'ghe', tools: ['ghe'], name: 'Mặt bò (phần tay) trên ghế',
    fig: { ...SIT, a: [338, 172], b: [205, 15], focus: ['vai'], props: [CHAIR] },
    how: ['Ngồi ghế thay vì ngồi sàn, có thể dùng thêm dây.', 'Hoặc giãn cơ tay sau trên ghế: giơ một tay lên, gập khuỷu để bàn tay thả xuống sau lưng, tay kia nắm khuỷu kéo nhẹ. Thở sâu vài nhịp rồi đổi bên.'] },

  // Cún con
  { p: 'cun-con', id: 'gach', tools: ['gach', 'chan', 'goi'], name: 'Cún con với gạch, chăn',
    how: ['Đầu không chạm sàn: đặt gạch, hoặc gạch kết hợp chăn gấp, trước mặt rồi tựa đầu lên, duỗi tay qua đầu.', 'Muốn giữ lâu và đỡ gối, lưng dưới: kẹp chăn cuộn hoặc gối dài giữa đùi và bắp chân.'] },
  { p: 'cun-con', id: 'gach-khuyu', tools: ['gach'], name: 'Cún con, khuỷu trên gạch',
    how: ['Muốn mở vai sâu hơn: đặt hai viên gạch rộng bằng vai phía trước.', 'Khi gập người vào tư thế, đặt khuỷu lên gạch, gập tay để hai bàn tay chắp lại hướng lên trần.'] },
  { p: 'cun-con', id: 'ghe', tools: ['ghe', 'chan'], name: 'Cún con với ghế',
    fig: { t: 92, t2: 96, h: 125, a: [90, 90], b: [91, 91], l: [180, 180, 90], r: [181, 181, 90], focus: ['vai', 'nguc'], props: [{ type: 'chair', at: ['a', 'e'], dx: 6, dy: 20, h: 24 }] },
    how: ['Đặt ghế trên thảm hoặc sát tường để không trượt. Đặt chăn gấp trên mặt ghế.', 'Đứng lùi lại khoảng 30 đến 60 cm, vươn về phía lưng ghế trong khi gập người ra trước.', 'Tựa đầu lên chăn và để hai tay nghỉ trên lưng ghế.'] },

  // Vặn xoắn ngồi
  { p: 'van-xoan-ngoi', id: 'chan', tools: ['chan'], name: 'Vặn xoắn ngồi trên chăn',
    how: ['Nếu bị nghiêng về phía mông bên xoay: kê chăn gấp dày dưới mông bên đó.', 'Chủ động hạ cả hai xương ngồi xuống sàn.'] },
  { p: 'van-xoan-ngoi', id: 'ghe', tools: ['ghe', 'chan', 'gach'], name: 'Vặn xoắn trên ghế',
    fig: { ...SIT, gaze: 270, a: [160, 95], b: [200, 185], focus: ['lung'], props: [CHAIR] },
    how: ['Ngồi ghế, bàn chân dưới gối, rộng bằng hông, đùi song song sàn (người cao ngồi trên chăn gấp, người thấp kê chăn hoặc gạch dưới chân).', 'Ngồi thẳng rồi xoay nhẹ sang một bên. Tay đặt hai bên đùi, cạnh ghế hoặc tay vịn ghế để giữ vững.', 'Thở sâu vài nhịp rồi đổi bên.'] },

  // Cái ghế
  { p: 'ghe', id: 'tuong', tools: ['tuong'], name: 'Tư thế cái ghế tựa tường',
    how: ['Đứng áp lưng vào tường, từ từ bước chân ra trước và hạ người vào tư thế.', 'Bàn chân rộng bằng hông. Đầu gối nằm ngay trên cổ chân, không vượt ra trước.', 'Giữ vài nhịp thở đến vài phút. Khi vững, có thể nâng tay thành chữ V.'],
    fig: { ...SIT, t: 0, a: [178, 178], b: [180, 180], focus: ['dui'], props: [{ type: 'wall', at: 'hip', dx: -3, y1: -44, y2: 26 }] } },
  { p: 'ghe', id: 'gach', tools: ['gach'], name: 'Tư thế cái ghế kẹp gạch',
    how: ['Kẹp một viên gạch giữa hai đùi để kích hoạt thêm cơ đùi trong.'] },

  // Vặn xoắn nằm
  { p: 'van-xoan-nam', id: 'chan', tools: ['chan', 'day'], name: 'Vặn xoắn nằm có đỡ',
    how: ['Khi ôm gối về ngực, có thể vòng dây quanh ống chân và giữ hai đầu dây.', 'Nếu gối trên chưa chạm sàn khi xoay, kê chăn gấp hoặc vài chiếc gối dưới gối và thả lỏng chân.'] },
];

for (const v of variations) v.key = `${v.p}~${v.id}`;
export const variationByKey = Object.fromEntries(variations.map((v) => [v.key, v]));
export const variationsOf = (slug) => variations.filter((v) => v.p === slug);
