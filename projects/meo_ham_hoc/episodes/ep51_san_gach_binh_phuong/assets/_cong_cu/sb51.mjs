// Dựng 03_storyboard.json, 03_cast_prompts.md, ve51.json của ep51 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong/assets/_cong_cu/sb51.mjs [-v]
// Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi). Sân gạch dựng bằng mã: AnimGach.tsx.
import fs from 'node:fs';
const EP = 'ep51_san_gach_binh_phuong';
const D = `projects/meo_ham_hoc/episodes/${EP}/`;
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame;
const WE = (bl, i) => B[bl].words[i].end_frame;
const VOICE = tm.total_frames;
const TAIL = 40; // giữ câu hỏi 97 × 97 sau chữ "viên?"
const TOTAL = VOICE + TAIL;
const EXPECT = {B01: 8, B02: 5, B03: 8, B04: 18, B05: 6, B06: 12, B07: 18, B08: 10, B09: 15, B10: 14, B11: 5};
for (const [k, n] of Object.entries(EXPECT)) if (B[k].words.length !== n) throw new Error(`${k}: ${B[k].words.length} từ, cần ${n}`);
{ // tự kiểm số trên hình
  const ok = 44 * 50 === 2200 && 2200 + 9 === 47 * 47 && 47 * 47 === 2209 && 46 * 50 + 4 === 48 * 48 && 48 * 48 === 2304 && 94 * 100 + 9 === 97 * 97;
  if (!ok) throw new Error('phép tính sai');
}

const OLD = -99;
const F = (n) => `assets/cast/${n}.png`;
const sx = (name, offset, gain) => ({name, offset_frames: Math.max(0, Math.round(offset)), gain_db: gain});
const NOTE = {source_note: 'Chuyện minh họa', source_note_y: 0.075, source_note_size: 26};
const layer = (file, x, y, h, o = {}) => ({file: F(file), at: [x, y], h, bob: 'idle', enter: 'none', z: 6, ...o});
const still = {cam: [[0, 1, 0.5, 0.5]]}; // máy của sân khấu đứng yên, máy của sân gạch tự chuyển động
const txt = (text, x, y, size, o = {}) => ({text, at: [x, y], size, ...o});
const VANG = '#FFE27A';

// góc máy của sân (u, v, w, pitch, yaw, sx, sy)
const GOC = [40.5, 44, 17, 37, 0, 0.5, 0.575];           // nhìn chéo vào góc thủng (khung 0)
const TREN = (n, w = 1.2) => [n / 2, n / 2 + 1, n * w, 90, 0, 0.53, 0.475]; // nhìn thẳng từ trên, đủ cả sân
const k = (f, p) => [f, ...p];
const dimTop = (n, text, o = {}) => ({from: [0, -1.6], to: [n, -1.6], text, size: 0.105, ...o});
const dimLeft = (n, text, o = {}) => ({from: [-1.6, 0], to: [-1.6, n], text, size: 0.105, ...o});

const N1 = 'N01_san_truoc_nha', N2 = 'N02_nen_dat', N3 = 'N03_tuong_phan', N4 = 'N04_hang_rao', N5 = 'N05_dat_bac_hang_xom';
// [khối, từ bắt đầu, nền, góc, hàm props, tiếng, chữ, ghi chú]
const T = [
  ['B01', 0, N1, 'G-CHEO', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 47, hole: 3, cam: [k(0, GOC), k(s.dur, [41.5, 44.6, 14.5, 38, 0, 0.5, 0.575])], cam_ease: 'linear', texts: [txt('THIẾU 9 VIÊN?', 0.5, 0.165, 0.125, {style: 'card'})]},
    layers: [layer('bo_tim_thung', 0.3, 0.655, 0.33)],
  }), ['comic_pluck', 0, -13], 'THIẾU 9 VIÊN?', 'KHUNG 0: sân gạch đỏ kín mít, thủng đúng một lỗ vuông ở góc gần máy; bố thò tay vào thùng rỗng, mặt đơ ra'],
  ['B01', 3, N1, 'G-CAN', (R, s) => ({
    ...NOTE, ...still, bg_blur: 6,
    gach: {n: 47, hole: 3, cam: [k(0, [44.6, 45.2, 9.5, 48, 0, 0.5, 0.5]), k(s.dur, [45.4, 45.5, 6.6, 55, 0, 0.5, 0.5])], hole_pulse: [2, Math.max(2, (R(WE('B01', 6)) - 2) / 9)], texts: [txt('THIẾU 9 VIÊN?', 0.5, 0.165, 0.125, {style: 'card'})]},
    sfx_extra: Array.from({length: 9}, (_, i) => sx('pop_soft', 2 + i * Math.max(2, (R(WE('B01', 6)) - 2) / 9), -15)),
  }), ['whoosh_soft', 0, -14], 'THIẾU 9 VIÊN?', 'Lao vào lỗ thủng: chín ô đất 3 × 3 lần lượt nháy sáng'],
  ['B02', 0, N1, 'G-CAN', (R, s) => {
    const m = R(W('B02', 1));
    return {...NOTE, bg_blur: 7, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.08, 0.5, 0.42]],
      gach: {z: 9, n: 1, lay: [[0, 0]], cam: [[0, 0, 0, 40, 90, 0, -2, -2]], texts: [txt('HẾT GẠCH!', 0.5, 0.15, 0.12, {style: 'card', from: R(W('B02', 3)) - 1})]},
      layers: [layer('bo_doc_thung', 0.5, 0.72, 0.44, {rotate: [[0, 0], [m, 0], [m + 4, -3], [m + 8, 3], [m + 12, -3], [m + 16, 3], [m + 20, -2], [m + 24, 0]]})],
      sfx_extra: [sx('wood_creak', m, -11), sx('comic_pluck', R(W('B02', 3)), -8)]};
  }, null, 'HẾT GẠCH', 'Bố dốc ngược thùng gạch, lắc lắc, không rơi ra viên nào'],
  ['B03', 0, N2, 'G-TREN', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 47, grid_only: true, cam: [k(0, TREN(47, 1.42)), k(s.dur, TREN(47, 1.26))], cam_ease: 'out', dims: [dimTop(47, '47', {at: R(W('B03', 4)) - 2}), dimLeft(47, '47', {at: R(W('B03', 6)) - 2, dx: 0.01})]},
    sfx_extra: [sx('pop_soft', R(W('B03', 4)) - 2, -10), sx('pop_soft', R(W('B03', 6)) - 2, -10)],
  }), ['tape_rewind', 0, -15], '47 × 47', 'Quay về lúc sân còn trống, nhìn từ trên xuống; hai cạnh hiện số 47'],
  ['B04', 0, N3, 'G-NGANG', (R, s) => {
    const a = R(W('B04', 2)) - 2, b = R(W('B04', 4)) - 2, c = R(W('B04', 6)) - 2;
    return {...NOTE, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.06, 0.5, 0.4]],
      gach: {z: 4, n: 1, lay: [[0, 0]], cam: [[0, 0, 0, 40, 90, 0, -2, -2]], texts: [txt('47 − 3 = 44', 0.5, 0.17, 0.125, {from: a}), txt('47 + 3 = 50', 0.5, 0.265, 0.125, {from: b}), txt('44 × 50', 0.5, 0.375, 0.165, {from: c, color: VANG})]},
      layers: [layer('bo_dac_y', 0.5, 0.815, 0.365)],
      sfx_extra: [sx('chalk_write', a, -9), sx('chalk_write', b, -9), sx('chalk_write', c, -8)]};
  }, null, '44 × 50', 'Bố viết phấn thật to lên tường: 47 − 3 = 44, 47 + 3 = 50, rồi 44 × 50; mặt đắc ý'],
  ['B04', 12, N1, 'G-CHEO', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 47, hole: 3, cam: [k(0, [27, 38, 34, 38, 0, 0.5, 0.56]), k(s.dur, [30, 39, 30, 38, 0, 0.5, 0.56])], cam_ease: 'linear', lay: [[0, 0.06], [s.dur - 5, 1]], texts: [txt('MUA 2.200 VIÊN', 0.5, 0.165, 0.112, {style: 'paper', from: R(W('B04', 13)) - 2, rot: -3})]},
    layers: [layer('bo_gio_giay', 0.27, 0.72, 0.4)],
    sfx_extra: [0, 1, 2, 3, 4, 5, 6].map((i) => sx('cop_go', 3 + i * 5, -18)),
  }), ['paper_flip', 0, -10], 'MUA 2.200 VIÊN', 'Bố giơ tờ hóa đơn, gật gù; sau lưng gạch chạy ra kín sân'],
  ['B05', 0, N2, 'G-TREN', (R, s) => {
    const q = R(W('B05', 2)) - 1, e = R(WE('B05', 5));
    return {...NOTE, ...still,
      gach: {n: 47, hole: 3, cam: [k(0, TREN(47, 1.3)), k(s.dur, TREN(47, 1.22))], cam_ease: 'linear', hole_lit: [[0, 0], [q, 0], [q + 6, 1]], dims: [dimTop(47, '47'), dimLeft(47, '47', {dx: 0.01})], texts: [txt('BỐ MUA 44 × 50', 0.5, 0.143, 0.085, {style: 'paper'}), txt('?', 0.87, 0.6, 0.24, {from: q, style: 'chalk', color: '#FFFFFF', rot: 6})]},
      layers: [layer('bo_gai_dau', 0.145, 0.925, 0.235, {enter: 'up', enter_at: 2})],
      sfx_extra: [sx('pop_soft', q, -9), ...[0, 1, 2, 3, 4].map((i) => sx('clock_tick', e - 2 + i * 9, -7))]};
  }, null, 'BỐ QUÊN GÌ?', 'CÂU ĐỐ: sân 47 × 47, bố mua 44 × 50; cái lỗ ở góc đỏ rực với dấu hỏi; tích tắc, giữ khoảng một giây'],
  ['B06', 0, N1, 'G-CHEO', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 47, hole: 3, cam: [k(0, [38.5, 42, 19, 37, 0, 0.5, 0.56]), k(s.dur, [39.5, 41.5, 18, 40, 0, 0.5, 0.56])], cam_ease: 'linear', strip_lit: [[0, 0], [R(W('B06', 2)) - 1, 0], [R(W('B06', 2)) + 4, 0.95]]},
    layers: [layer('con_ngoi_chi', 0.34, 0.69, 0.33)],
    sfx_extra: [sx('shimmer', R(W('B06', 2)) - 1, -13)],
  }), ['pop_soft', 0, -11], null, 'Con bé ngồi cạnh lỗ, cầm phấn chỉ: ba cột gạch bên phải sáng vàng'],
  ['B06', 3, N2, 'G-TREN', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 47, hole: 3, cam: [k(0, TREN(47, 1.22)), k(s.dur, [23.5, 25.5, 47 * 1.26, 90, 0, 0.53, 0.475])], cam_ease: 'linear', strip_lit: [[0, 0.95]], strip: [[0, 0], [R(W('B06', 8)) - 4, 0], [s.dur - 6, 1]], dims: [{from: [44, -1.6], to: [47, -1.6], text: '3', at: 0, until: R(W('B06', 8)) - 4, size: 0.1, color: VANG}, {from: [42.4, 0], to: [42.4, 44], text: '44', at: 3, until: R(W('B06', 8)) - 4, size: 0.1, color: VANG, dx: -0.01}]},
    sfx_extra: [sx('whoosh_soft', R(W('B06', 8)) - 2, -9)],
  }), null, null, 'Nhìn thẳng từ trên: ba cột (mỗi cột 44 viên) nhấc lên, xoay quanh góc sân, hạ xuống thành ba hàng phía dưới'],
  ['B07', 0, N2, 'G-TREN', (R, s) => {
    const a = R(W('B07', 2)) - 1, b = R(W('B07', 5)) - 1;
    return {...NOTE, ...still, fx: [{kind: 'shake', from: 0, dur: 7}],
      gach: {n: 47, hole: 3, cam: [k(0, [23.5, 25.5, 47 * 1.26, 90, 0, 0.53, 0.475]), k(s.dur, [22.5, 25.5, 47 * 1.24, 90, 0, 0.53, 0.475])], strip_lit: [[0, 0.95]], strip: [[0, 1]], boxes: [{rect: [0, 0, 44, 50], at: 2, w: 10}], dims: [{from: [0, -1.8], to: [44, -1.8], text: '44', at: a, size: 0.105, color: VANG}, {from: [-1.8, 0], to: [-1.8, 50], text: '50', at: b, size: 0.105, color: VANG, dx: 0.01}], texts: [txt('44 × 50 = 2.200', 0.5, 0.143, 0.105, {style: 'card', from: R(W('B07', 5)) + 2})]},
      sfx_extra: [sx('pop_soft', a, -10), sx('pop_soft', b, -10)]};
  }, ['stamp_thud', 0, -7], '44 × 50 = 2.200', '"Cạch": khớp thành hình chữ nhật kín; hiện 44, 50 và 44 × 50 = 2.200'],
  ['B07', 8, N2, 'G-TREN', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 47, hole: 3, cam: [k(0, [22.5, 25.5, 47 * 1.24, 90, 0, 0.53, 0.475]), k(s.dur, [24, 25, 47 * 1.2, 90, 0, 0.51, 0.475])], strip_lit: [[0, 0.95]], strip: [[0, 1], [3, 1], [s.dur - 6, 0]], texts: [txt('44 × 50 = 2.200', 0.5, 0.143, 0.105, {style: 'card'})], hole_lit: [[s.dur - 7, 0], [s.dur - 3, 1]]},
    sfx_extra: [sx('whoosh_soft', 6, -10)],
  }), null, '44 × 50 = 2.200', 'Chạy ngược: ba hàng dựng lại thành ba cột, lộ góc trống'],
  ['B07', 13, N2, 'G-CAN', (R, s) => ({
    ...NOTE, ...still, fx: [{kind: 'shake', from: 0, dur: 7}],
    gach: {n: 47, hole: 3, strip_lit: [[0, 0.95]], cam: [k(0, [24, 25, 47 * 1.2, 90, 0, 0.51, 0.475]), k(12, [44.6, 44.8, 9, 90, 0, 0.5, 0.45]), k(s.dur, [44.8, 45, 8, 90, 0, 0.5, 0.45])], cam_ease: 'out', hole_lit: [[0, 1]], dims: [{from: [44, 43.55], to: [47, 43.55], text: '3', at: 8, size: 0.13}, {from: [43.55, 44], to: [43.55, 47], text: '3', at: 11, size: 0.13}], texts: [txt('44 × 50 = 2.200', 0.5, 0.143, 0.105, {style: 'card', until: R(W('B07', 14)) - 1}), txt('QUÊN 3 × 3!', 0.5, 0.165, 0.135, {style: 'card', from: R(W('B07', 14)) - 1})]},
    sfx_extra: [sx('reveal_hit', R(W('B07', 14)) - 1, -9)],
  }), ['whoosh_fast', 0, -11], 'QUÊN 3 × 3!', 'Lao vào góc: đúng lỗ 3 × 3 đỏ rực'],
  ['B08', 0, N1, 'G-CHEO', (R, s) => {
    const a = 2, step = 11;
    return {...NOTE, ...still, fx: [0, 1, 2].map((i) => ({kind: 'shake', from: a + i * step + 6, dur: 5})),
      gach: {n: 47, hole: 3, cam: [k(0, [43.8, 44.8, 10, 46, 0, 0.5, 0.52]), k(s.dur, [43.4, 44.4, 11.5, 44, 0, 0.5, 0.52])], cam_ease: 'linear', fill: {from: a, step, by: 'row', h: 6}, fill_lit: [[0, 0.9], [s.dur, 0.75]], texts: [txt('2.200 + 9', 0.5, 0.15, 0.125, {style: 'card', from: 0, until: R(W('B08', 2)) - 1}), txt('2.200 + 9 = 2.209', 0.5, 0.15, 0.102, {style: 'card', from: R(W('B08', 2)) - 1})]},
      sfx_extra: [0, 1, 2].map((i) => sx('stamp_thud', a + i * step + 6, -8))};
  }, null, '2.200 + 9 = 2.209', 'KHOẢNH KHẮC MẠNH NHẤT: chín viên rơi từng hàng ba viên, cạch, cạch, cạch, lấp kín lỗ'],
  ['B08', 8, N1, 'G-TOAN', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 47, hole: 3, cam: [k(0, [34, 40, 26, 40, 0, 0.5, 0.56]), k(s.dur, [23.5, 32, 54, 40, 0, 0.5, 0.5])], cam_ease: 'out', fill: {from: OLD, step: 0}, fill_lit: [[0, 0.75], [20, 0]], texts: [txt('47 × 47 = 2.209', 0.5, 0.15, 0.108, {style: 'card'})]},
    layers: [layer('om_nhau', 0.5, 0.73, 0.32, {z: 7})],
    sfx_extra: [sx('tada', R(WE('B08', 9)) - 3, -11), sx('be_cuoi_khuc_khich', R(WE('B08', 9)) + 10, -15)],
  }), null, '47 × 47 = 2.209', 'Máy lùi ra: sân trọn vẹn, hai bố con ôm nhau cười; giữ hình'],
  ['B09', 0, N2, 'G-TREN', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 48, hole: 2, cam: [k(0, TREN(48, 1.36)), k(s.dur, TREN(48, 1.24))], cam_ease: 'out', strip_lit: [[0, 0], [s.dur - 8, 0], [s.dur - 3, 0.95]], dims: [dimTop(48, '48', {at: 0}), dimLeft(48, '48', {at: 3, dx: 0.01})], texts: [txt('48 × 48 = ?', 0.5, 0.143, 0.115, {style: 'card', from: R(W('B09', 3)) - 2})]},
  }), ['pop_soft', 0, -10], '48 × 48 = ?', 'Làm lại với sân 48 × 48, thủng góc 2 × 2: nhanh gấp ba'],
  ['B09', 5, N2, 'G-TREN', (R, s) => {
    const e = R(W('B09', 8));
    return {...NOTE, ...still,
      gach: {n: 48, hole: 2, cam: [k(0, TREN(48, 1.24)), k(s.dur, [23, 25.5, 48 * 1.24, 90, 0, 0.53, 0.475])], strip_lit: [[0, 0.95]], strip: [[0, 0], [e, 1]], boxes: [{rect: [0, 0, 46, 50], at: e, w: 10}], dims: [{from: [0, -1.8], to: [46, -1.8], text: '46', at: e - 4, size: 0.105, color: VANG}, {from: [-1.8, 0], to: [-1.8, 50], text: '50', at: R(W('B09', 9)) - 1, size: 0.105, color: VANG, dx: 0.01}], texts: [txt('46 × 50', 0.5, 0.143, 0.125, {style: 'card', from: e - 4})]},
      sfx_extra: [sx('stamp_thud', e, -9)]};
  }, ['whoosh_soft', 0, -10], '46 × 50', 'Hai cột xoay xuống thành hai hàng: 46 × 50'],
  ['B09', 11, N1, 'G-CHEO', (R, s) => {
    const a = R(W('B09', 12)) - 5;
    return {...NOTE, ...still,
      gach: {n: 48, hole: 2, cam: [k(0, [45.2, 46, 9, 46, 0, 0.5, 0.52]), k(s.dur, [45, 45.8, 10, 45, 0, 0.5, 0.52])], cam_ease: 'linear', fill: {from: a, step: 4, by: 'tile', h: 8}, fill_lit: [[0, 0.9]], texts: [txt('46 × 50 + 4', 0.5, 0.15, 0.125, {style: 'card', until: R(WE('B09', 14))}), txt('46 × 50 + 4 = 2.304', 0.5, 0.15, 0.09, {style: 'card', from: R(WE('B09', 14))})]},
      sfx_extra: [0, 1, 2, 3].map((i) => sx('cop_go', a + i * 4 + 6, -13))};
  }, null, '46 × 50 + 4 = 2.304', 'Cộng hai nhân hai: bốn viên rơi vào góc'],
  ['B10', 0, N4, 'G-THAP', (R, s) => ({
    ...NOTE, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.08, 0.5, 0.38]],
    layers: [layer('bac_lo_dau', 0.5, 0.5, 0.36, {z: 3, shadow: false, bob: 'none', path: [[0, 0.5, 0.86], [4, 0.5, 0.86], [11, 0.5, 0.6], [15, 0.5, 0.615]]}), layer('hang_rao_truoc', 0.5, 1.0, 868 / 1920, {z: 5, shadow: false, bob: 'none'})],
    sfx_extra: [sx('sparkle_pop', 6, -10)],
  }), ['whoosh_soft', 0, -14], null, 'Đầu bác hàng xóm nhô lên sau hàng rào'],
  ['B10', 6, N5, 'G-CAO', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 97, grid_only: true, cam: [k(0, [48.5, 80, 70, 40, 0, 0.5, 0.56]), k(s.dur, [48.5, 52, 118, 46, 0, 0.5, 0.475])], cam_ease: 'out', dims: [{from: [0, 99.5], to: [97, 99.5], text: '97', at: R(W('B10', 10)) - 2, size: 0.13}, {from: [-2.5, 0], to: [-2.5, 97], text: '97', at: R(W('B10', 12)) - 2, size: 0.13, dx: 0.045}]},
    sfx_extra: [sx('reveal_hit', R(W('B10', 10)) - 2, -10), sx('pop_soft', R(W('B10', 12)) - 2, -9)],
  }), ['whoosh_fast', 0, -10], '97 × 97', 'Máy vút lên: bên kia rào là cái sân trống mênh mông, mỗi cạnh 97'],
  ['B11', 0, N5, 'G-CHEO', (R, s) => ({
    ...NOTE, ...still,
    gach: {n: 97, grid_only: true, cam: [k(0, [90, 93, 20, 26, 0, 0.5, 0.6]), k(s.dur, [90.6, 93.4, 17.5, 27, 0, 0.5, 0.6])], cam_ease: 'linear', texts: [txt('97 × 97 = ?', 0.5, 0.2, 0.165, {style: 'card', from: 0})]},
    layers: [layer('con_chia_phan', 0.5, 0.74, 0.44, {z: 7})],
    sfx_extra: [0, 1, 2].map((i) => sx('clock_tick', R(WE('B11', 4)) + 2 + i * 10, -9)),
  }), ['pop_soft', 0, -8], '97 × 97 = ?', 'Con bé chìa viên phấn cho người xem; góc máy giống khung 0, chưa lộ gợi ý lỗ thủng'],
];

// ───── nền và nhân vật cần vẽ (Codex, sau G3) ─────
const NEG = 'No people, no characters, no animals, no text, no letters, no numbers, no flags with symbols, no watermark, no logo, no blood.';
const BGA = 'Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination). Bright sunny morning.';
const IMG = {
  [N1]: ['Sân đất trống trước nhà quê, nhìn chéo từ trên cao', '-', 'High-angle view looking down at the empty front yard of a cosy modest Vietnamese countryside house. Only the TOP 20% of the image shows the bottom part of the house: the cream wall, a green wooden door, two low porch steps, some potted plants and an areca palm trunk. EVERYTHING below that, the lower 80% of the image, is one single large flat empty yard of smooth warm sandy-brown packed earth, evenly lit, with no objects at all, ready for a floor to be added later. A narrow strip of green grass only along the extreme left and right edges.'],
  [N2]: ['Nền đất nhìn thẳng từ trên', N1, 'Straight top-down view (camera looking directly down) of a flat smooth warm sandy-brown packed-earth ground, evenly lit and completely empty, subtle soft texture only. A border of short vivid green grass with a few tiny flowers only along the extreme outer edges of the image (outer 5%). The whole centre is empty.'],
  [N3]: ['Bức tường xi măng sẫm để viết phấn', N1, 'Eye-level front view of an outdoor side wall of the same house: a very large plain smooth dark slate-green plastered wall like a blackboard fills the upper 75% of the image, completely empty and clean, ready for chalk writing to be added later. At the bottom a strip of warm sandy-brown ground with two small potted plants at the far left and far right edges. Sunlight with soft leaf shadows only along the extreme top edge.'],
  [N4]: ['Hàng rào gỗ thấp, trời xanh', N1, 'Low camera angle, front view: a sturdy wooden plank garden fence painted warm yellow-ochre crosses the whole width of the image. The straight horizontal TOP EDGE of the fence is at exactly 55% of the image height from the top; the fence fills everything below it down to a strip of green grass at the bottom. Above the fence: a big empty bright blue sky with two soft white clouds and distant treetops just above the fence line at the far left and far right only. The centre above the fence is empty.'],
  [N5]: ['Mảnh đất trống mênh mông bên kia rào', N1, 'High-angle drone view of an enormous completely empty flat plot of warm sandy-brown packed earth that fills the lower 82% of the image. Only the TOP 18% shows a long yellow-ochre wooden fence, a tiny house with a red tiled roof, rows of small trees and green rice fields far away. Nothing at all stands on the earth.'],
};
const STY = fs.readFileSync('projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md', 'utf8').split('### STYLE_ANCHOR')[1].split('```')[1].trim();
const CUT = 'Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.';
const NC = 'Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.';
const HEAD = 'Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese family video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).';
const CON = 'THE DAUGHTER: the SAME girl as in the last attached reference sheet (same face, same black hair with a short fringe and two short pigtails tied with small yellow hair ties, light-tan skin, plain sunny-yellow short-sleeved T-shirt with no print, teal-green knee-length shorts, bare feet). Generic face, no likeness of any real person.';
const BO = 'THE FATHER: the SAME friendly Vietnamese dad as in the last attached reference sheet (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, barefoot), about 40. Generic face, no likeness of any real person.';
const E50 = 'projects/meo_ham_hoc/episodes/ep50_bo_thua_co_ca_ro/assets/';
const REF = {ref: 'projects/meo_ham_hoc/episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png', con50: E50 + 'cast/_goc/C1.png', bo50: E50 + 'cast/_goc/C2.png', nen50: E50 + 'broll/N05_ngan_keo.png'};
const CAST = {
  C1: ['Bố và thùng gạch', 'ref bo50', [['bo_tim_thung', 'quỳ, một tay thò vào thùng rỗng, mặt đơ ra'], ['bo_doc_thung_cu', 'không dùng: trông như đội thùng'], ['bo_dac_y', 'đứng, tay cầm phấn, tay chống hông, đắc ý']],
    `${HEAD}\n${STY}\nThe character, the same in all three poses — ${BO}\nPose 1: KNEELING on the floor, front three-quarter view facing RIGHT, one whole arm reaching deep inside an open EMPTY wooden crate standing right beside him on the right, but his face is turned to the viewer, frozen: big round wide eyes, tiny flat mouth, eyebrows up. Pose 2: STANDING, front view, holding the same wooden crate completely UPSIDE DOWN in front of his chest with both mitten hands, peering up under it with a worried crooked mouth; NOTHING falls out. Pose 3: STANDING, front view, chest out, one hand on his hip, the other mitten hand holding up a short stick of white chalk, eyes closed in smug happy curves, big proud smile.\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE. The crate is a simple open box of light wood planks with no marks.\n${CUT}\n${NC}`],
  C2: ['Bố giơ giấy, bố gãi đầu', 'ref bo50', [['bo_gio_giay', 'đứng, giơ cao một tờ giấy trắng trơn, cười đắc ý'], ['bo_gai_dau', 'đứng, gãi đầu, mắt nhìn lên phải, khó hiểu']],
    `${HEAD}\n${STY}\nThe character, the same in both poses — ${BO}\nPose 1: STANDING, front view, one hand on his hip, the other arm raised high holding a completely BLANK plain white sheet of paper (no writing, no lines), big proud smile. Pose 2: STANDING, front view, scratching the side of his head with one mitten hand, eyes looking up to the RIGHT, eyebrows uneven, small puzzled crooked mouth.\nDraw the 2 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C3: ['Con gái cầm phấn', 'ref con50', [['con_ngoi_chi', 'ngồi xổm, chỉ viên phấn sang phải'], ['con_chia_phan', 'đứng, chìa viên phấn về phía người xem']],
    `${HEAD}\n${STY}\nThe character, the same in both poses — ${CON}\nPose 1: SQUATTING on the ground, three-quarter view facing RIGHT, one arm stretched out to the RIGHT pointing with a short stick of white chalk, confident clever smile, bright eyes looking to the right. Pose 2: STANDING, front view, looking straight at the viewer, one arm stretched forward offering a short stick of white chalk to the viewer (the mitten hand a little larger because it is closer), the other hand on her hip, a playful challenging smile, one eyebrow raised.\nDraw the 2 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C5: ['Bố dốc thùng (vẽ lại theo góp ý soát bản dựng)', 'ref bo50', [['bo_doc_thung', 'đứng, dốc ngược thùng rỗng ở bên phải người, vài hạt bụi rơi ra']],
    `${HEAD}\n${STY}\nThe character: ${BO}\nThe pose: STANDING, front three-quarter view, on the LEFT side of the drawing. With both arms stretched out to the RIGHT he holds a wooden crate (simple open box of light wood planks, no marks) clearly AWAY from his body at chest height, tipped completely upside down: the open side faces straight DOWN to the ground, the solid flat bottom of the crate is on top. The crate does not touch or cover his head. Only four or five tiny brown dust crumbs fall straight down from the open side; no bricks. He bends a little and peers under the crate with big worried round eyes and a small crooked mouth. Draw this one group large and complete, centred.\n${CUT.replace('wide clear magenta gaps between poses, ', '')}\n${NC}`],
  C4: ['Bác hàng xóm', 'ref bo50', [['bac_lo_dau', 'nửa người trên, reo to, một tay đưa lên miệng làm loa']],
    `${HEAD}\n${STY}\nONE new character, different from the father in the reference: THE NEIGHBOUR: a jolly chubby Vietnamese man about 55, round face, short grey hair, a small grey moustache, warm tan skin, plain dark-green short-sleeved shirt with no logo, a woven straw sun hat pushed back on his head. Generic face, no likeness of any real person.\nThe pose: front view, ONLY the head and upper body down to the waist (the drawing ends in a clean straight horizontal cut at the waist), mouth wide open calling out loudly and cheerfully, one mitten hand cupped beside his mouth, the other mitten hand waving, happy raised eyebrows. Draw this one figure large, centred.\n${CUT.replace('wide clear magenta gaps between poses, ', '')}\n${NC}`],
};

// ───── xuất ─────
const starts = T.map((r, i) => (i === 0 ? 0 : r[1] === 0 ? B[r[0]].start_frame : W(r[0], r[1]) - 1));
const CHAP = {B01: 'Thiếu chín viên', B02: 'Thiếu chín viên', B03: 'Bố nhẩm', B04: 'Bố nhẩm', B05: 'Câu đố', B06: 'Lời giải', B07: 'Lời giải', B08: 'Lời giải', B09: 'Thử lại', B10: 'Sân bác hàng xóm', B11: 'Sân bác hàng xóm'};
const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const scenes = T.map((r, i) => {
  const [bl, w0, img, angle, fn, sfx, text, note] = r;
  const b = B[bl], next = T[i + 1], s0 = starts[i], dur = (next ? starts[i + 1] : TOTAL) - s0;
  if (dur < 14) throw new Error(`cảnh ${i + 1} chỉ ${dur} khung`);
  const tp = {subtitle_y: 0.76, ...fn((f) => f - s0, {dur})};
  if (text) tp.caption_hidden = true;
  const file = `assets/broll/${img}.png`;
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`, chapter: CHAP[bl], script_ref: bl, start_frame: s0, duration_frames: dur,
    start_sec: +(s0 / 30).toFixed(3), duration_sec: +(dur / 30).toFixed(3), template_type: 'anim_scene', template_props: tp,
    voice_text: b.words.slice(w0, next && next[0] === bl ? next[1] : undefined).map((w) => w.text).join(' '), on_screen_text: text,
    visual_asset_prompt: `${BGA}\n${IMG[img][2]}\n${NEG}`,
    asset: {kind: 'ai_image', generator: 'other', file, status: fs.existsSync(D + file) ? 'generated' : 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: LIC},
    camera_motion: 'static', sfx_cue: sfx ? sx(...sfx) : null, transition_in: 'cut', notes: `${img.slice(0, 3)} · ${angle} · ${note}`,
  };
});
sb.scenes = JSON.parse(JSON.stringify(scenes));
sb.timing_source = tm.timing_source ?? 'measured';
Object.assign(sb.audio, {voice_file: 'assets/voice/voice_full.wav', voice_frames: VOICE, total_frames: TOTAL, total_duration_sec: +(TOTAL / 30).toFixed(3)});
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, {music_file: 'assets/music/bed.wav', music_gain_db: 4});
const sec = (f) => (f / 30).toFixed(2).replace('.', ',');
const OLDG = sb.gate;
sb.gate = OLDG?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLDG : {gate: 'G3', status: 'review', approved_by: null, approved_at: null,
  notes: `${scenes.length} cảnh · ${TOTAL} khung = ${sec(TOTAL)} giây · timing measured (giọng Tony Hoang eleven_v4; lượt chọn ở assets/voice/_takes/CHON.md, chưa ai nghe bằng tai). Cụm gây tò mò "thiếu đúng chín viên gạch" nghe từ giây ${sec(W('B01', 3))} tới giây ${sec(WE('B01', 7))} (đo bằng words[]). Khung 0 kể được khi tắt tiếng: sân kín gạch thủng một lỗ vuông, bố thò tay vào thùng rỗng. Câu đố ở giây ${sec(W('B05', 0))}, lời giải "quên chín viên ở góc" ở giây ${sec(W('B07', 13))} (${Math.round((W('B07', 13) / TOTAL) * 100)}% phim), lỗ kín ở giây ${sec(W('B08', 8))}. Mọi cảnh dùng anim_scene vì kênh dùng nhân vật 2D tách lớp trên nền 3D; gạch vẽ đúng từng viên bằng mã, phép tính builder tự kiểm.`};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

const where = {};
for (const s of scenes) for (const f of s.template_props.layers ?? []) (where[f.file.slice(12, -4)] ??= new Set()).add(s.scene_id);
let c = `---\nep_id: ${EP}\nfile: 03_cast_prompts\ngate: G3\nnote: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json"\nupdated: 2026-12-23\n---\n\n# Ảnh tách lớp — ${EP}\n\n> Vẽ sau G3 bằng Codex (ChatGPT), khối phong cách chép từ \`characters/char_chibi_2d_trong_3d.md\`. Hai bố con giữ mặt và áo của ep50; \`om_nhau.png\` chép từ ep50. Gạch, số, vạch đo do máy dựng (\`AnimGach.tsx\`), không để AI vẽ.\n>\n> Tham chiếu: ${Object.entries(REF).map(([a, v]) => `\`${a}\` = \`${v}\``).join(' · ')}.\n\n`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${[...(where[p[0]] ?? [])].join(', ')} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);
fs.writeFileSync(D + 'assets/_cong_cu/ve51.json', JSON.stringify({REF, bg: Object.fromEntries(Object.entries(IMG).map(([a, v]) => [a, {refs: v[1] === '-' ? ['nen50'] : [v[1]], prompt: `${BGA}\n${v[2]}\n${NEG}`}])), cast: Object.fromEntries(Object.entries(CAST).map(([a, v]) => [a, {refs: v[1].split(' '), names: v[2].map((p) => p[0]), prompt: v[3]}]))}, null, 1));
console.log('cảnh', scenes.length, '· tổng', TOTAL, '· cộng', scenes.reduce((a, s) => a + s.duration_frames, 0), '· chốt', sb.gate.status, '· tiếng', [...new Set(scenes.flatMap((s) => [s.sfx_cue?.name, ...(s.template_props.sfx_extra ?? []).map((x) => x.name)]).filter(Boolean))].join(' '));
if (process.argv.includes('-v')) for (const s of scenes) console.log(s.scene_id, s.script_ref, s.start_frame, s.duration_frames, s.notes.slice(0, 14), '|', s.voice_text);
