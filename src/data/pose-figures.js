// Dáng người que cho từng tư thế. Góc: 0 lên, 90 phải (hướng mặt), 180 xuống, 270 trái.
// t/t2: thân dưới/thân trên; h: đầu; a/b: tay gần/xa [cánh tay, cẳng tay]; l/r: chân gần/xa [đùi, cẳng chân, bàn chân].
// front: nhìn chính diện. rot + top: nhìn từ trên xuống (tư thế nằm).
export const figures = {
  nui: { front: true, t: 0, a: [168, 176], b: [192, 184], l: [178, 180], r: [182, 180], focus: [] },
  'cho-up-mat': { t: 134, h: 150, a: [134, 134], b: [136, 136], l: [200, 200, 90], r: [202, 202, 90], focus: ['sau-dui', 'vai'] },
  'em-be': { t: 104, t2: 112, h: 150, a: [112, 98], b: [114, 98], l: [140, 270, 270], r: [140, 270, 270], focus: ['lung'] },
  meo: { t: 58, t2: 100, h: 165, a: [180, 180], b: [181, 181], l: [180, 270, 270], r: [181, 270, 270], focus: ['lung'] },
  bo: { t: 98, t2: 62, h: 40, a: [180, 180], b: [181, 181], l: [180, 270, 270], r: [181, 270, 270], focus: ['nguc'] },
  'goc-co-dinh': { front: true, t: 0, a: [176, 182], b: [184, 178], l: [104, 252], r: [256, 108], focus: ['hong'], props: [{ type: 'blanket', at: 'hip', dy: 2, w: 22 }] },
  'ngoi-xom': { front: true, t: 0, a: [160, 297], b: [200, 63], l: [62, 180], r: [298, 180], focus: ['hong'] },
  'lunge-thap': { t: 355, h: 0, a: [352, 354], b: [354, 356], l: [82, 180, 90], r: [219, 270, 270], focus: ['hong', 'dui'] },
  'chien-binh-2': { front: true, t: 0, gaze: 90, a: [90, 90], b: [270, 270], l: [92, 180], r: [240, 240], focus: ['hong'] },
  'chien-binh-1': { t: 0, h: 355, a: [2, 2], b: [4, 4], l: [96, 180, 90], r: [238, 238, 115], focus: ['hong', 'dui'] },
  'tam-giac': { front: true, t: 102, h: 102, gaze: 10, a: [180, 180], b: [0, 0], l: [146, 146], r: [214, 214], focus: ['sau-dui'] },
  cay: { front: true, t: 0, a: [12, 335], b: [348, 25], l: [122, 254], r: [180, 180], focus: ['hong'] },
  'bo-cau': { t: 0, h: 0, a: [178, 180], b: [182, 180], l: [112, 258, 250], r: [256, 266, 270], focus: ['hong'], props: [{ type: 'block', at: ['a', 'e'], h: 9 }] },
  'em-be-hanh-phuc': { t: 270, h: 270, a: [12, 8], b: [14, 10], l: [302, 0, 90], r: [304, 2, 90], focus: ['hong'] },
  'cay-cau': { t: 238, t2: 250, h: 268, a: [96, 90], b: [97, 90], l: [78, 172, 90], r: [80, 172, 90], focus: ['nguc', 'hong'] },
  'ran-ho-mang': { t: 62, t2: 30, h: 20, a: [170, 192], b: [172, 192], l: [266, 270, 270], r: [267, 270, 270], focus: ['nguc'] },
  'nhan-su': { t: 76, t2: 40, h: 8, a: [182, 90], b: [183, 90], l: [267, 270, 270], r: [268, 270, 270], focus: ['nguc', 'lung'] },
  'gap-nguoi-ngoi': { t: 48, t2: 62, h: 75, a: [112, 96], b: [113, 97], l: [90, 90, 0], r: [90, 90, 2], focus: ['sau-dui'] },
  'gap-nguoi-dung': { t: 138, t2: 176, h: 186, a: [176, 172], b: [178, 174], l: [184, 182, 90], r: [185, 182, 90], focus: ['sau-dui'] },
  'goc-co-dinh-nam': { t: 270, h: 270, a: [100, 92], b: [101, 92], l: [58, 196, 120], r: [60, 196, 120], focus: ['hong'], props: [{ type: 'bolster', at: 'mid', dy: 1, w: 30 }] },
  'chan-len-tuong': { t: 270, h: 270, a: [96, 92], b: [97, 92], l: [2, 0, 90], r: [3, 1, 90], focus: ['chan'], props: [{ type: 'wall', at: ['l', 'f'], dx: 1, y1: -6, y2: 50 }] },
  'xac-chet': { t: 270, h: 270, a: [96, 92], b: [97, 92], l: [90, 90, 40], r: [91, 90, 30], focus: [] },
  'ngoi-de': { front: true, t: 0, a: [172, 128], b: [188, 232], l: [104, 252], r: [256, 108], focus: ['lung'] },
  'mat-bo': { front: true, t: 0, a: [8, 188], b: [192, 12], l: [104, 252], r: [256, 108], focus: ['vai'] },
  'cun-con': { t: 118, t2: 110, h: 135, a: [97, 90], b: [98, 90], l: [180, 270, 270], r: [181, 270, 270], focus: ['vai', 'nguc'] },
  'van-xoan-ngoi': { front: true, t: 0, gaze: 270, a: [140, 214], b: [205, 175], l: [104, 252], r: [256, 108], focus: ['lung'] },
  ghe: { t: 24, h: 20, a: [16, 16], b: [18, 18], l: [104, 192, 90], r: [106, 192, 90], focus: ['dui'] },
  'van-xoan-nam': { front: true, top: true, rot: -90, t: 0, a: [90, 90], b: [270, 270], l: [215, 125], r: [180, 180], focus: ['lung'] },
};

// Dáng SAI hay gặp (ghi đè một phần lên dáng đúng), để so sánh trực quan.
export const wrongFigures = {
  'cho-up-mat': { t: 150, t2: 118, h: 115, a: [128, 128], b: [130, 130], l: [196, 196, 90], r: [198, 198, 90] },
  'gap-nguoi-ngoi': { t: 18, t2: 100, h: 140, a: [140, 120], b: [142, 122] },
  'ran-ho-mang': { t: 40, t2: 12, h: 345, a: [178, 178], b: [180, 180] },
  'lunge-thap': { l: [70, 150, 90], r: [228, 270, 270], t: 20, h: 20 },
  ghe: { t: 345, h: 0, a: [350, 350], b: [352, 352], l: [96, 150, 90], r: [98, 150, 90] },
  'chien-binh-1': { t: 340, t2: 330, h: 320, l: [70, 150, 90] },
};
