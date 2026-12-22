// Dựng 03_storyboard.json, 03_cast_prompts.md của ep50 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep50_bo_thua_co_ca_ro/assets/_cong_cu/sb50.mjs [-v]
// Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi). Tờ giấy cờ dựng bằng mã: AnimCaro.tsx.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const D = 'projects/meo_ham_hoc/episodes/ep50_bo_thua_co_ca_ro/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame;
const WE = (bl, i) => B[bl].words[i].end_frame;
const VOICE = tm.total_frames;
const TAIL = 14; // giữ hình cuối sau chữ "ván?"
const TOTAL = VOICE + TAIL;
const EXPECT = {B01: 9, B02: 10, B03: 12, B04: 9, B05: 11, B06: 7, B07: 13, B08: 9, B09: 4, B10: 11, B11: 7};
for (const [k, n] of Object.entries(EXPECT)) if (B[k].words.length !== n) throw new Error(`${k}: ${B[k].words.length} từ, cần ${n}`);

// ───── ván cờ (nguồn: tinh_co.mjs — máy tính, không vẽ tay) ─────
const co = JSON.parse(execFileSync(process.execPath, [D + 'assets/_cong_cu/tinh_co.mjs', '--json'], {encoding: 'utf8'}));
const VAN = co.van.map((v) => ({nuoc: v.nuoc.map((m) => [m[0], +m.slice(1)]), vach: v.vach}));
const HOA = ['X0', 'O4', 'X8', 'O1', 'X7', 'O6', 'X2', 'O5', 'X3'].map((m) => [m[0], +m[1]]);
{ // tự kiểm: 7 ván X thắng đúng nước cuối, ô O đầu tiên khác nhau và khác ô giữa; ván 8 đầy bàn, không ai thắng
  const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const win = (ms, w) => L.some((l) => l.every((c) => ms.some((m) => m[0] === w && m[1] === c)));
  const ok = VAN.length === 7 && new Set(VAN.map((v) => v.nuoc[1][1])).size === 7 && VAN.every((v) => v.nuoc[0][1] === 0 && v.nuoc[1][1] !== 4 && win(v.nuoc, 'X') && !win(v.nuoc.slice(0, -1), 'X') && !win(v.nuoc, 'O'));
  if (!ok || new Set(HOA.map((m) => m[1])).size !== 9 || win(HOA, 'X') || win(HOA, 'O')) throw new Error('ván cờ sai');
}

// ───── tờ giấy ─────
const US = [0.19, 0.5, 0.81], VS = [0.39, 0.7, 1.01], S = 0.25, RATIO = 1.2;
const slot = (i) => [US[i % 3], VS[Math.floor(i / 3)]];
const OLD = -99;
const all = (i, at = OLD) => VAN[i].nuoc.map(([w, c]) => [w, c, at]);
const lost = (i, o = {}) => ({at: slot(i), s: S, seed: `van${i}`, moves: all(i), dot: OLD, win: {line: VAN[i].vach, at: OLD}, ...o});
const draw = (o = {}) => ({at: slot(7), s: S, seed: 'van7', moves: HOA.map(([w, c]) => [w, c, OLD]), ...o});
const THUA = (at, o = {}) => ({stamp: {text: 'THUA', at, ...o}});
const score = (steps) => ({at: [0.463, 0.13], size: 0.16, left: 'BỐ', right: 'CON', steps});
const sheet = (o) => ({ratio: RATIO, light: [0.1, 0.0], seed: 'to-giay', ...o});
// tọa độ trên khung hình của điểm (u,v) trong tờ giấy đặt ở [x,y,w]
const at = ([x, y, w], u, v, ratio = RATIO) => [x + (u - 0.5) * w, y + ((v - ratio / 2) * w * 1080) / 1920];
const PL = [0.5, 0.41, 0.86];
const place = (p, rot = 0) => [[0, ...p, rot]];
const look = (f, i, z, dy = 0.075) => { const [x, y] = at(PL, ...slot(i)); return [f, z, +x.toFixed(4), +(y + dy / z).toFixed(4)]; };
const wide = (f, z = 1) => [f, z, 0.5, 0.5];
// bố cục câu đố: giấy phủ kín khung, bảy ván nhỏ ở trên, ván thứ tám lớn ở dưới
const Q = {p: [0.5, 0.5, 1.1], ratio: 1.75};
const qv = (y) => +((y * 1920 - 960) / (1.1 * 1080) + Q.ratio / 2).toFixed(4), qu = (x) => +((x - 0.5) / 1.1 + 0.5).toFixed(4);
const MINI = [[0.17, 0.205], [0.39, 0.205], [0.61, 0.205], [0.83, 0.205], [0.28, 0.31], [0.5, 0.31], [0.72, 0.31]].map(([x, y]) => [qu(x), qv(y)]);
const BIG = [qu(0.5), qv(0.555), 0.47];
const mini = (i, o = {}) => ({at: MINI[i], s: 0.125, seed: `van${i}`, moves: VAN[i].nuoc.slice(0, 2).map(([w, c]) => [w, c, OLD]), tint: [[VAN[i].nuoc[1][1], OLD]], pen: 0.13, ...o});
const qsheet = (o) => ({place: place(Q.p), ratio: Q.ratio, light: [0.2, 0.1], seed: 'to-lon', ...o});

const F = (n) => `assets/cast/${n}.png`;
const sx = (name, offset, gain) => ({name, offset_frames: Math.max(0, Math.round(offset)), gain_db: gain});
const NOTE = {source_note: 'Chuyện minh họa', source_note_y: 0.075, source_note_size: 26};
const HAND = {
  bo: (o) => ({file: F('tay_bo_but_xanh'), who: 'O', tip: [0.012, 0.012], h: 0.36, rest: [1.05, 1.35], ...o}),
  con: (o) => ({file: F('tay_con_but_do'), who: 'X', tip: [0.012, 0.012], h: 0.32, rest: [1.05, 1.35], ...o}),
};
const lamp = (x, y, r = 0.75, op = 0.3) => ({saw: {hide: true}, snake: {hide: true}, lamp: {at: [x, y], h: 0, r, op}});
const layer = (file, x, y, h, o = {}) => ({file: F(file), at: [x, y], h, bob: 'idle', enter: 'none', z: 6, ...o});

// ───── bảng cảnh: [khối, từ bắt đầu, nền, góc, hàm props, tiếng, chữ, ghi chú, khung bắt đầu riêng?] ─────
const N1 = 'N01_phong_cup_dien', N2 = 'N02_mat_ban', N3 = 'N03_buc_tuong', N4 = 'N04_cua_so_trang', N5 = 'N05_ngan_keo';
const TS = 'BỐ 0 – 7 CON';
// một ván thua diễn nhanh: con X góc có sẵn, bố vẽ O ở ô đầu, các nước sau tự chạy, vạch thắng, mộc
const play = (i, o1, rest, step) => VAN[i].nuoc.map(([w, c], k) => [w, c, k === 0 ? OLD : k === 1 ? o1 : rest + (k - 2) * step, k === 1 ? 6 : 3]);
const T = [
  ['B01', 0, N1, 'G-TOAN', (R, s) => ({
    ...NOTE, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.07, 0.52, 0.44]], ran: lamp(0.36, 0.53),
    caro: sheet({place: [[0, 0.57, 0.272, 0.54, -2], [8, 0.57, 0.262, 0.54, 2], [16, 0.57, 0.272, 0.54, -2], [24, 0.57, 0.262, 0.54, 2], [32, 0.57, 0.27, 0.54, -1]], z: 3, score: score([[OLD, 0, 7]]), boards: VAN.map((_, i) => lost(i))}),
    layers: [layer('con_gio_giay', 0.57, 0.775, 0.38, {z: 6, path: [[0, 0.57, 0.775], [8, 0.57, 0.765], [16, 0.57, 0.775], [24, 0.57, 0.765], [32, 0.57, 0.773]]}), layer('bo_om_dau', 0.2, 0.755, 0.34, {z: 8})],
    sfx_extra: [sx('be_cuoi_khuc_khich', 4, -20)],
  }), ['paper_flip', 0, -17], TS, 'KHUNG 0: tối mất điện, đèn dầu. Con gái giơ cao tờ giấy "BỐ 0 – 7 CON", bố ôm đầu mà mắt hé nhìn, khóe miệng cười trộm'],
  ['B01', 4, N1, 'G-VAT', (R, s) => {
    const a = (i) => 1 + i * 3.4;
    return {...NOTE, bg_blur: 14, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.05, 0.5, 0.45]], fx: [{kind: 'shake', from: 22, dur: 9}],
      caro: sheet({place: place([0.5, 0.41, 0.9], -1.5), score: score([[OLD, 0, 7]]), boards: VAN.map((_, i) => lost(i, THUA(a(i), {rot: -13 + (i % 3) * 6})))}),
      sfx_extra: VAN.map((_, i) => sx('stamp_thud', a(i), i === 6 ? -10 : -17))};
  }, null, TS, 'Cận tờ giấy: bảy ván thua, bảy dấu mộc THUA đóng dồn dập đúng nhịp "bảy ván cờ ca-rô liền"'],
  ['B02', 0, N2, 'G-CAO', (R, s) => ({
    ...NOTE, cam: [look(0, 0, 2.2), look(s.dur, 0, 2.45)],
    caro: sheet({place: place(PL), boards: [{at: slot(0), s: S, seed: 'van0', grid: [2, 17], grid_by: 'X', moves: [['X', 0, 22, 9]]}], hands: [HAND.con({rest: [0.5, 0.75]})]}),
  }), ['pencil_scratch', 0, -9], null, 'Nhìn từ trên xuống: tay con gái kẻ bàn cờ, đánh X vào góc trên trái'],
  ['B02', 7, N2, 'G-CAO', (R, s) => ({
    ...NOTE, cam: [[0, 1.12, 0.5, 0.46], [s.dur, 1.0, 0.5, 0.5]],
    caro: sheet({place: place(PL), score: score([[OLD, 0, 0]]), boards: VAN.map((_, i) => ({at: slot(i), s: S, seed: `van${i}`, in: i === 0 ? undefined : i * 1.6, moves: [['X', 0, OLD]], pulse: [[0, 2 + i * 1.6]]}))}),
    sfx_extra: [4, 8, 12].map((k) => sx('pop_soft', k, -15)),
  }), ['pop_soft', 0, -15], null, 'Cả bảy ván hiện ra, ván nào quân X đầu tiên cũng nằm đúng góc ấy'],
  ['B03', 0, N2, 'G-VAT', (R, s) => ({
    ...NOTE, cam: [look(0, 0, 2.5), look(s.dur, 0, 2.7)], fx: [{kind: 'shake', from: R(W('B03', 4)) + 5, dur: 6}],
    caro: sheet({place: place(PL), boards: [lost(0, {moves: play(0, R(W('B03', 2)) + 1, R(W('B03', 2)) + 8, 1.4), dot: 5, win: {line: VAN[0].vach, at: R(W('B03', 4)) + 1}, ...THUA(R(W('B03', 4)) + 5)})],
      hands: [HAND.bo({only: [0], touch: [[0, 'dot', 3, 3]], rest: [0.62, 0.8], to: R(W('B03', 2)) + 11, lead: 5})]}),
    sfx_extra: [sx('stamp_thud', R(W('B03', 4)) + 5, -7)],
  }), ['pencil_scratch', 0, -8], null, 'GÀI: bút bố chạm vào ô giữa, để lại một chấm nhỏ, rồi dời lên đánh ô cạnh trên. Thua, mộc THUA'],
  ['B03', 5, N2, 'G-VAT', (R, s) => ({
    ...NOTE, cam: [look(0, 1, 2.5), look(s.dur, 1, 2.7)], fx: [{kind: 'shake', from: R(W('B03', 7)) + 5, dur: 6}],
    caro: sheet({place: place(PL), boards: [lost(0, THUA(OLD)), lost(1, {moves: play(1, 2, 7, 1.2), win: {line: VAN[1].vach, at: R(W('B03', 7)) + 1}, ...THUA(R(W('B03', 7)) + 5, {rot: 9})})],
      hands: [HAND.bo({only: [1], rest: [0.8, 0.8], to: 11, lead: 3})]}),
    sfx_extra: [sx('stamp_thud', R(W('B03', 7)) + 5, -10)],
  }), ['pencil_scratch', 0, -9], null, 'Ván 2: bố đánh góc trên phải. Thua'],
  ['B03', 8, N2, 'G-CAO', (R, s) => {
    const a = (i) => (i === 2 ? 2 : R(W('B03', 10)) - 4 + (i - 3) * 3);
    const e = (i) => (i === 2 ? 11 : a(i) + 5);
    return {...NOTE, cam: [look(0, 2, 2.3), [R(W('B03', 10)) - 6, 2.1, 0.7, 0.36], [R(W('B03', 10)) + 4, 1.0, 0.5, 0.5]], fx: [{kind: 'shake', from: e(6), dur: 8}],
      caro: sheet({place: place(PL), score: score([[OLD, 0, 2], ...[2, 3, 4, 5, 6].map((i) => [i === 2 ? 8 : a(i), 0, i + 1])]), boards: VAN.map((_, i) => (i < 2 ? lost(i, THUA(OLD, {rot: i ? 9 : -13})) : lost(i, {in: i === 2 ? undefined : a(i) - 1, moves: i === 2 ? play(2, 2, 6, 1) : all(i, OLD), dot: i === 2 ? OLD : a(i), win: {line: VAN[i].vach, at: i === 2 ? 8 : a(i)}, ...THUA(e(i), {rot: -14 + (i % 4) * 7})})))}),
      sfx_extra: [2, 3, 4, 5, 6].map((i) => sx('stamp_thud', e(i), i === 6 ? -10 : -17))};
  }, null, TS, 'Máy lùi ra: ván 3 tới ván 7 thua liên tiếp, mỗi ván một ô khác nhau, tỉ số nhảy tới 0 – 7'],
  ['B04', 0, N1, 'G-TOAN', (R, s) => ({
    ...NOTE, cam: [[0, 1.12, 0.52, 0.55], [s.dur, 1.2, 0.56, 0.56]], ran: lamp(0.36, 0.53),
    layers: [layer('con_cuoi_chia_but', 0.7, 0.76, 0.35, {path: [[0, 0.7, 0.76], [6, 0.7, 0.75], [12, 0.7, 0.76], [18, 0.7, 0.75], [24, 0.7, 0.76], [30, 0.7, 0.75], [36, 0.7, 0.76]]}), layer('bo_tho_dai', 0.24, 0.77, 0.38, {z: 7})],
  }), ['be_cuoi_khuc_khich', 2, -13], null, 'Con gái cười nắc nẻ, bố thở dài'],
  ['B04', 5, N4, 'G-CAN', (R, s) => ({
    ...NOTE, bg_blur: 7, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.06, 0.55, 0.46]],
    layers: [layer('con_cuoi_chia_but', 0.58, 0.79, 0.52)],
  }), ['pop_soft', 2, -10], null, 'Cận con gái chìa cây bút đỏ, rủ ván nữa'],
  ['B05', 0, N2, 'G-VAT', (R, s) => {
    const o8 = [1, 2, 3, 4, 5, 6, 7, 8].map((c, k) => [c, R(W('B05', 1)) - 2 + k * 2.4]);
    return {...NOTE, cam: [look(0, 7, 2.45), look(s.dur, 7, 2.7)],
      caro: sheet({place: place(PL), score: score([[OLD, 0, 7]]), boards: [...VAN.map((_, i) => lost(i, THUA(OLD))), {at: slot(7), s: S, seed: 'van7', moves: [['X', 0, OLD]], pulse: o8}]}),
      sfx_extra: o8.filter((_, k) => k % 2 === 0).map(([, f]) => sx('pop_soft', f, -13))};
  }, ['pop_soft', 0, -14], null, 'Bàn cờ mới: X ở góc, tám ô trống lần lượt chớp sáng'],
  ['B05', 4, N2, 'G-CAO', (R, s) => {
    const p = (i) => 1 + i * 3.4;
    const t = R(W('B05', 8));
    return {...NOTE, cam: [[0, 1.05, 0.5, 0.48], [s.dur, 1.0, 0.5, 0.5]], fx: [{kind: 'shake', from: t + 12, dur: 8}],
      caro: sheet({place: place(PL), score: score([[OLD, 0, 7]]), boards: VAN.map((_, i) => lost(i, {keep: [0, 1], faint: [[0, 0.12]], dot: undefined, pulse: [[VAN[i].nuoc[1][1], p(i)]], tint: [[VAN[i].nuoc[1][1], t + i * 2]]}))}),
      sfx_extra: [...VAN.map((_, i) => sx('pop_soft', p(i), -12)), sx('stamp_thud', t + 12, -8)]};
  }, null, TS, 'Cả tờ giấy: chỉ còn quân O đầu tiên của bố sáng lên ở bảy ván, bảy ô khác nhau; tới "thua cả bảy" bảy ô ấy đỏ lên'],
  ['B06', 0, N2, 'G-VAT', (R, s) => {
    const q0 = R(W('B06', 2));
    return {...NOTE, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.045, 0.5, 0.53]],
      source_note_y: 0.036, caro: qsheet({boards: [...VAN.map((_, i) => mini(i, {in: undefined, path: [[0, ...slot(i), 0.24], [9 + i, ...MINI[i], 0.125]]})), {at: BIG.slice(0, 2), s: BIG[2], seed: 'van-lon', in: 13, moves: [['X', 0, OLD]], q: [1, 2, 3, 4, 5, 6, 7, 8].map((c, k) => [c, q0 + k * 1.5])}],
        notes: [{text: 'Ô nào cứu được bố?', at: [qu(0.5), qv(0.132)], size: 0.085, color: '#2563B8', from: q0}]}),
      sfx_extra: [sx('pop_soft', q0, -9), ...[0, 1, 2, 3].map((k) => sx('clock_tick', R(WE('B06', 6)) - 2 + k * 9, -7))]};
  }, ['whoosh_soft', 0, -10], 'Ô nào cứu được bố?', 'CÂU ĐỐ: bảy ván đã thử ở trên, ván thứ tám ở dưới, tám ô đều có dấu "?" giống nhau; tiếng tích tắc, để người xem kịp tìm'],
  ['B07', 0, N2, 'G-VAT', (R, s) => {
    const a = (i) => 1 + i * 3.2;
    return {...NOTE, cam: [[0, 1.045, 0.5, 0.53], [s.dur, 1.06, 0.5, 0.54]],
      source_note_y: 0.036, caro: qsheet({boards: [...VAN.map((v, i) => mini(i, {pulse: [[v.nuoc[1][1], a(i) + 1]]})), {at: BIG.slice(0, 2), s: BIG[2], seed: 'van-lon', moves: [['X', 0, OLD]], q: [1, 2, 3, 4, 5, 6, 7, 8].map((c) => { const i = VAN.findIndex((v) => v.nuoc[1][1] === c); return i < 0 ? [c, OLD, R(W('B07', 3))] : [c, OLD, a(i) + 4]; }), tint: VAN.map((v, i) => [v.nuoc[1][1], a(i) + 5])}]}),
      sfx_extra: VAN.map((_, i) => sx('pop_soft', a(i) + 5, -15))};
  }, null, null, 'Từng ván cũ chớp sáng, ô tương ứng ở ván thứ tám đỏ lên; còn đúng ô giữa có dấu hỏi'],
  ['B07', 3, N2, 'G-TRUOC', (R, s) => ({
    ...NOTE, source_note_y: 0.036, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.04, 0.5, 0.45]],
    caro: qsheet({place: [[0, ...Q.p, 0], [7, 0.5, 0.27, 1.1, 0]], boards: [...VAN.map((_, i) => mini(i)), {at: BIG.slice(0, 2), s: BIG[2], seed: 'van-lon', moves: [['X', 0, OLD]], q: [[4, OLD]], tint: VAN.map((v) => [v.nuoc[1][1], OLD]), pulse: [[4, 14], [4, 24]]}]}),
    layers: [layer('bo_tho_dai', 0.5, 0.93, 0.42, {path: [[0, 0.5, 1.4], [8, 0.5, 0.905], [11, 0.5, 0.915]]})],
  }), ['comic_pluck', 2, -8], null, 'Bố ngoi lên trước tờ giấy, nhún vai "hết ô để thua"; bàn cờ bảy ô đỏ vẫn còn trên hình, ô giữa chớp'],
  ['B07', 7, N2, 'G-VAT', (R, s) => {
    const g = R(W('B07', 9)), h = R(W('B07', 12));
    return {...NOTE, cam: [[0, 1.42, 0.5, 0.6], [g + 9, 1.42, 0.5, 0.6], [h, 1.12, 0.5, 0.56]], fx: [{kind: 'shake', from: h + 2, dur: 7}],
      source_note_y: 0.036, caro: qsheet({boards: [...VAN.map((_, i) => mini(i)), {at: BIG.slice(0, 2), s: BIG[2], seed: 'van-lon', moves: HOA.map(([w, c], k) => [w, c, k === 0 ? OLD : k === 1 ? g - 1 : g + 8 + (k - 2) * 1.3, k === 1 ? 8 : 2]), glow: [[4, 0, g + 8]], tint: VAN.map((v) => [v.nuoc[1][1], OLD]), stamp: {text: 'HÒA', at: h + 1, color: '#1E8E4A', size: 0.27, rot: -9, dy: 0.36}}],
        hands: [HAND.bo({only: [7], h: 0.4, rest: [0.78, 1.25], to: g + 12, lead: 9})]}),
      sfx_extra: [sx('pencil_scratch', g - 1, -8), sx('reveal_hit', h + 1, -9)]};
  }, ['shimmer', 0, -12], 'HÒA', 'Ô giữa tỏa sáng, bút xanh của bố khoanh vào; các nước còn lại chạy nốt cho đầy bàn, rồi mộc HÒA'],
  ['B08', 0, N4, 'G-CAN', (R, s) => ({
    ...NOTE, bg_blur: 7, cam: [[0, 1.0, 0.5, 0.5], [6, 1.1, 0.5, 0.45], [s.dur, 1.14, 0.5, 0.45]], layers: [layer('con_tron_mat', 0.52, 0.79, 0.52)], sfx_extra: [sx('night_crickets', 0, -12)],
  }), ['ha_ngac_nhien', 3, -8], null, 'NHẠC TẮT, chỉ còn tiếng dế. Con gái mắt tròn xoe'],
  ['B08', 4, N2, 'G-VAT', (R, s) => {
    const a = (i) => 2 + i * 4;
    return {...NOTE, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.1, 0.5, 0.47]],
      caro: sheet({place: place(PL), score: score([[OLD, 0, 7]]), boards: [...VAN.map((_, i) => lost(i, {keep: [99], faint: [[0, 0.5], [6, 0.22]], dot_glow: a(i)})), draw({keep: [99], faint: [[0, 0.5], [6, 0.22]]})]}),
      sfx_extra: [...VAN.map((_, i) => sx('ding_soft', a(i), -14)), sx('night_crickets', 0, -14)]};
  }, null, null, 'Con bé nhìn ra: ván nào ô giữa cũng có sẵn một chấm bút xanh của bố. Bảy chấm sáng dần'],
  ['B09', 0, N4, 'G-CAN', (R, s) => ({
    ...NOTE, bg_blur: 7, cam: [[0, 1.02, 0.5, 0.5], [s.dur, 1.08, 0.48, 0.46]], layers: [layer('bo_cuoi_hien', 0.48, 0.8, 0.55)],
  }), ['night_crickets', 0, -15], null, 'Bố cười hiền; tiếng đàn ấm bắt đầu'],
  ['B09', 3, N2, 'G-VAT', (R, s) => ({
    ...NOTE, cam: [look(0, 0, 3.0), look(s.dur, 0, 3.2)], fx: [{kind: 'flash', from: 0, dur: 9, color: '#FFE9B8', op: 0.6}],
    caro: sheet({place: place(PL), age: 0.25, boards: [{at: slot(0), s: S, seed: 'van0', moves: [['X', 0, OLD], ['O', 1, 20, 7]], dot: 5}], hands: [HAND.bo({touch: [[0, 'dot', 4, 8]], rest: [0.5, 0.75], lead: 4, stay: 4})]}),
    sfx_extra: [sx('pencil_scratch', 20, -11)],
  }), ['memory_chime', 0, -16], null, 'NHỚ LẠI ván đầu: bút bố đã chạm ô giữa, khựng lại, rồi cố ý dời sang ô khác', ],
  ['B10', 0, N1, 'G-TOAN', (R, s) => ({
    ...NOTE, cam: [[0, 1.22, 0.5, 0.56], [s.dur, 1.3, 0.5, 0.56]], ran: lamp(0.36, 0.53),
    layers: [layer('bo_cuoi_hien', 0.3, 0.77, 0.38, {z: 7}), layer('con_tron_mat', 0.7, 0.76, 0.32)],
  }), null, null, 'Hai bố con ngồi bên đèn, bố nói với con'],
  ['B10', 4, N3, 'G-THAP', (R, s) => ({
    ...NOTE, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.1, 0.5, 0.52]],
    layers: [layer('om_nhau', 0.47, 0.79, 0.44, {z: 7})],
  }), null, null, 'CÂU ĐÁNG NHỚ. Con gái ôm chầm lấy bố; hết lời vẫn giữ hình'],
  ['B10', 11, N2, 'G-CAO', (R, s) => ({
    ...NOTE, cam: [look(0, 8, 2.1), look(s.dur, 8, 2.25)],
    caro: sheet({place: place(PL), score: score([[OLD, 0, 7]]), boards: [...VAN.map((_, i) => lost(i)), draw(), {at: slot(8), s: S, seed: 'van8', grid: [1, 13], grid_by: 'X', moves: [['X', 0, 16, 7], ['O', 5, 29, 7]]}],
      hands: [HAND.con({only: [8], rest: [0.95, 1.4], stay: 1}), HAND.bo({only: [8], from: 20, touch: [[8, 'dot', 25, 1]], rest: [1.2, 1.4], stay: 6})]}),
    sfx_extra: [sx('pencil_scratch', 27, -11)],
  }), ['pencil_scratch', 0, -9], null, 'KHÔNG LỜI: con kẻ ngay ván thứ chín, đánh X vào góc; bút bố lướt qua ô giữa rồi lại đánh ô khác: chơi tiếp', 'HOLD'],
  ['B11', 0, N5, 'G-VAT', (R, s) => ({
    ...NOTE, cam: [[0, 1.0, 0.5, 0.5], [s.dur, 1.05, 0.5, 0.5]],
    caro: sheet({place: [[0, 0.5, 0.42, 0.74, 3], [s.dur, 0.5, 0.41, 0.76, 1.5]], age: 1, tape: true, light: [0.9, 0.0], score: score([[OLD, 0, 7]]), boards: [...VAN.map((_, i) => lost(i)), draw(), {at: slot(8), s: S, seed: 'van8', moves: [['X', 0, OLD], ['O', 5, OLD]]}]}),
    sfx_extra: [sx('soft_chime', 4, -12)],
  }), ['lat_trang', 0, -9], TS, 'NHIỀU NĂM SAU: đúng tờ giấy ấy, ngả vàng, có nếp gấp, nằm trong ngăn kéo cùng hai mẩu bút chì xanh đỏ. Xem lại là nối vào khung đầu'],
];

// ───── nền và nhân vật cần vẽ (Codex, sau G3) ─────
const NEG = 'No people, no characters, no animals, no text, no letters, no numbers, no flags with symbols, no watermark, no logo, no blood.';
const BGA = 'Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination).';
const IMG = {
  [N1]: ['Phòng khách nhà Việt tối mất điện, đèn dầu trên bàn thấp', '-', 'Eye-level wide shot of a cosy modest Vietnamese living room at night during a power cut. In the LOWER MIDDLE (around 58% to 66% of the image height) a LOW wooden tea table seen from the front, its top almost empty, with one small lit antique oil lamp (glass chimney, brass base) standing on the LEFT part of the table top at about 36% of the image width. The floor in front is covered by a woven sedge mat, empty. Behind: a plain wall glowing warm orange from the lamp, a window at the upper left showing a deep-blue night sky, a switched-off ceiling fan, a small wooden shelf with a plant. Deep blue shadows in the corners, warm golden pool of light around the table. Large empty space at the left and right of the table, ready for characters to be added later.'],
  [N2]: ['Mặt bàn gỗ nhìn thẳng từ trên xuống dưới ánh đèn dầu', N1, 'Straight top-down view (camera looking directly down) of a dark brown wooden table top at night, wood planks running vertically, lit by warm golden lamplight coming from the UPPER LEFT corner, where only the round brass base of an oil lamp is partly visible at the very edge. The whole centre is completely empty, ready for a sheet of paper to be added later. Soft dark vignette toward the lower right.'],
  [N3]: ['Bức tường trống ánh đèn dầu, chỗ cho bóng hai bố con', N1, 'Slightly low camera angle, the SAME living room as attached image 1: a large completely EMPTY plain plaster wall filling the upper three quarters of the image, lit by a strong warm golden oil-lamp glow coming from below, brightest in the middle, fading to deep blue-brown at the edges. At the bottom, from about 74% of the image height down, the woven sedge mat on the floor, empty. Nothing hangs on the wall.'],
  [N4]: ['Góc phòng có cửa sổ trăng, nền cho các cảnh cận mặt', N1, 'Medium shot in the SAME living room as attached image 1, another angle: a wooden window with a thin curtain at the upper right, deep-blue night sky with a full moon and stars outside, warm golden lamplight coming from the lower left on the wall and on the curtain, a blurry shelf with books at the far left. The lower half is an empty woven mat and wall, ready for a large character close-up to be added later.'],
  [N5]: ['Ngăn kéo gỗ cũ nhiều năm sau, ánh nắng ban ngày', N2, 'Straight top-down view of an open old wooden drawer in soft bright morning daylight, many years later. The large centre of the drawer is an empty flat wooden bottom, ready for an old sheet of paper to be added later. Keepsakes only along the edges: at the bottom edge a very short worn RED pencil stub and a very short worn BLUE pencil stub lying side by side, two small yellow hair ties at the right edge, a few glass marbles in the lower left corner, an old brass oil lamp burner at the top right corner. Warm nostalgic mood.'],
};
const STY = fs.readFileSync('projects/meo_ham_hoc/characters/char_chibi_2d_trong_3d.md', 'utf8').split('### STYLE_ANCHOR')[1].split('```')[1].trim();
const CUT = 'Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.';
const NC = 'Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.';
const HEAD = 'Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese family video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).';
const CON = 'THE DAUGHTER: a cheerful Vietnamese girl about 8 years old, black hair with a short fringe and TWO SHORT PIGTAILS tied with small yellow hair ties, light-tan skin, plain sunny-yellow short-sleeved T-shirt with no print, teal-green knee-length shorts, bare feet. Generic face, no likeness of any real person.';
const BO = 'THE FATHER: the SAME friendly Vietnamese dad as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers), about 40, barefoot. Generic face, no likeness of any real person.';
const EP = 'projects/meo_ham_hoc/episodes/';
const REF = {ref: EP + 'ep13_to_vinh_dien/assets/cast/_goc/C1.png', ref46C1: EP + 'ep46_on_thi_tu_hoi/assets/cast/_goc/C1.png', ref46C3: EP + 'ep46_on_thi_tu_hoi/assets/cast/_goc/C3.png', ref42P07: EP + 'ep42_meo_nho_cung_dien/assets/broll/P07_phong_ngu_toi.png'};
const CAST = {
  C1: ['Con gái', 'ref ref46C3', [['con_gio_giay', 'đứng, hai tay giơ thẳng lên quá đầu, reo to'], ['con_cuoi_chia_but', 'ngồi, cười tít mắt, chìa bút đỏ sang trái'], ['con_tron_mat', 'ngồi, mắt tròn xoe, hai tay ôm má']],
    `${HEAD}\n${STY}\nThe character, the same in all three poses — ${CON}\nPose 1: STANDING on tiptoe, front view, both arms raised straight up high above her head and slightly apart (wider than her head), both mitten hands closed as if gripping the bottom edge of something, but the hands hold NOTHING; mouth wide open cheering, eyes happy closed curves. Pose 2: SITTING cross-legged on the floor, front three-quarter view facing LEFT, laughing out loud with her eyes squeezed shut, one arm stretched out to the LEFT offering a red pencil. Pose 3: SITTING cross-legged on the floor, front view, frozen in surprise: very big round wide-open eyes, eyebrows raised high, tiny round open mouth, both mitten hands on her cheeks.\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C2: ['Bố', 'ref ref46C1', [['bo_om_dau', 'ngồi, hai tay ôm đầu, một mắt hé nhìn, cười trộm'], ['bo_tho_dai', 'ngồi, nhún vai, thở dài'], ['bo_cuoi_hien', 'ngồi, cười hiền, nhìn sang phải']],
    `${HEAD}\n${STY}\nThe character, the same in all three poses — ${BO}\nPose 1: SITTING cross-legged on the floor, front view, both mitten hands clutching the top of his head in comic pretend despair, eyebrows slanted in distress, one eye shut, the OTHER eye open and peeking sideways to the RIGHT, and a tiny secret smile at one corner of his mouth. Pose 2: SITTING cross-legged on the floor, front view, a big comic shrug with both mitten hands open at shoulder height, eyes looking up to the side, mouth in a small crooked sigh. Pose 3: SITTING cross-legged on the floor, front three-quarter view facing RIGHT, a warm gentle loving smile, soft eyes looking down to the right (toward a small child), eyebrows relaxed, one mitten hand reaching out a little to the right, palm up.\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C3: ['Hai bố con', 'ref C1 C2', [['om_nhau', 'con ôm chầm cổ bố, cả hai nhắm mắt cười']],
    `${HEAD}\n${STY}\nTwo characters TOGETHER in one single pose — the SAME daughter as in attached reference sheet 2 and the SAME father as in attached reference sheet 3 (same faces, same hair, same clothes, same colors).\nThe pose: the father sits cross-legged on the floor, front view; his little daughter kneels beside him and hugs him tightly around the neck with both arms, her cheek pressed against his cheek; he wraps one arm around her back; both have their eyes closed in happy curves and wide warm smiles. A tender family hug. Draw this one group large and complete, centred.\n${CUT.replace('wide clear magenta gaps between poses, ', '')}\n${NC}`],
  C4: ['Bàn tay cầm bút, nhìn từ trên', 'C1 C2', [['tay_con_but_do', 'tay con gái cầm bút đỏ, đầu bút chỉ góc trên trái'], ['tay_bo_but_xanh', 'tay bố cầm bút xanh, đầu bút chỉ góc trên trái']],
    `Create one image: a sticker sheet of two cartoon hands for a vertical Vietnamese family video, in the SAME flat 2D style as the attached reference sheets: flat solid colors, thick uniform dark-brown outlines, no shading, very few details.\nBoth are RIGHT hands seen from ABOVE, writing on a table: a simple rounded cartoon hand holding a pencil near its tip, the forearm coming from the LOWER RIGHT corner. In BOTH drawings the sharpened pencil TIP points to the UPPER LEFT and is the uppermost and leftmost point of the whole drawing.\nLeft item: a small chubby CHILD's hand, light-tan skin, holding a RED pencil, bare forearm ending in a short sunny-yellow sleeve cuff at the lower right. Right item: a bigger ADULT hand, warm medium-tan skin, holding a BLUE pencil, bare forearm ending in a light-blue sleeve cuff at the lower right.\n${CUT.replace('between poses', 'between the two items')}\nAvoid: 3D rendering, photorealism, shading, extra fingers, paper, text, letters, numbers, logos, watermark, magenta or pink on the hands.`],
};

// ───── xuất ─────
const HOLD = W('B10', 10) + 36; // sau câu "…chơi tiếp chứ": giữ cái ôm rồi mới sang ván thứ chín
const starts = T.map((r, i) => (i === 0 ? 0 : r[8] === 'HOLD' ? HOLD : r[1] === 0 ? B[r[0]].start_frame : W(r[0], r[1]) - 1));
const CHAP = {B01: 'Bảy ván thua', B02: 'Bảy ván thua', B03: 'Bảy ván thua', B04: 'Bảy ván thua', B05: 'Câu đố', B06: 'Câu đố', B07: 'Lời giải', B08: 'Vì sao', B09: 'Vì sao', B10: 'Vì sao', B11: 'Hồi bé'};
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
  notes: `${scenes.length} cảnh · ${TOTAL} khung = ${sec(TOTAL)} giây · timing measured (giọng Tony Hoang eleven_v4; lượt chọn ở assets/voice/_takes/CHON.md, chưa ai nghe bằng tai). Cụm gây tò mò "Bố thua con gái bảy ván" nghe từ giây ${sec(W('B01', 0))} tới giây ${sec(WE('B01', 5))}, cả câu trọn ở giây ${sec(WE('B01', 8))} (đo bằng words[]). Khung 0 kể được khi tắt tiếng: con gái giơ tờ giấy "BỐ 0 – 7 CON", bố ôm đầu. Câu đố hiện ${sec(starts[12] - starts[11])} giây, lời giải ở giây ${sec(W('B07', 9))}, câu đáng nhớ từ giây ${sec(W('B10', 0))}. Mọi cảnh dùng anim_scene vì kênh dùng nhân vật 2D tách lớp trên nền 3D; thế cờ do tinh_co.mjs tính và builder tự kiểm.`};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

const where = {};
for (const s of scenes) for (const f of [...(s.template_props.layers ?? []), ...(s.template_props.caro?.hands ?? [])]) (where[f.file.slice(12, -4)] ??= new Set()).add(s.scene_id);
let c = `---\nep_id: ep50_bo_thua_co_ca_ro\nfile: 03_cast_prompts\ngate: G3\nnote: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json"\nupdated: 2026-12-23\n---\n\n# Ảnh tách lớp — ep50_bo_thua_co_ca_ro\n\n> Vẽ sau G3 bằng Codex (ChatGPT), khối phong cách chép từ \`characters/char_chibi_2d_trong_3d.md\`. Hai bố con là nhân vật hư cấu; bố giữ mặt và áo như ep46. Tờ giấy, bàn cờ, quân cờ, tỉ số, dấu mộc do máy dựng (\`AnimCaro.tsx\`), không để AI vẽ.\n>\n> Tham chiếu: ${Object.entries(REF).map(([k, v]) => `\`${k}\` = \`${v}\``).join(' · ')} · \`C1\`, \`C2\` = tờ vừa vẽ của tập này.\n\n`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${[...(where[p[0]] ?? [])].join(', ')} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);
fs.writeFileSync(D + 'assets/_cong_cu/ve50.json', JSON.stringify({REF, bg: Object.fromEntries(Object.entries(IMG).map(([k, v]) => [k, {refs: v[1] === '-' ? ['ref42P07'] : [v[1]], prompt: `${BGA}\n${v[2]}\n${NEG}`}])), cast: Object.fromEntries(Object.entries(CAST).map(([k, v]) => [k, {refs: v[1].split(' '), names: v[2].map((p) => p[0]), prompt: v[3]}]))}, null, 1));
console.log('cảnh', scenes.length, '· tổng', TOTAL, '· cộng', scenes.reduce((a, s) => a + s.duration_frames, 0), '· chốt', sb.gate.status, '· tiếng', [...new Set(scenes.flatMap((s) => [s.sfx_cue?.name, ...(s.template_props.sfx_extra ?? []).map((x) => x.name)]).filter(Boolean))].join(' '));
if (process.argv.includes('-v')) for (const s of scenes) console.log(s.scene_id, s.script_ref, s.start_frame, s.duration_frames, s.notes.slice(0, 14), '|', s.voice_text);
