// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep40 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep40_can_chi_nam_sinh/assets/_cong_cu/sb40.mjs
// Mọi hình dựng bằng mã (template_props.math — studio_remotion/src/templates/AnimMath.tsx: tiles, wheel, calendar thêm 2026-12-17).
// Chỉ 12 hình con giáp vẽ bằng AI (2 tờ, Codex, sau G3). Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi).
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep40_can_chi_nam_sinh/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const TOTAL = tm.total_frames;

// ───── 12 con giáp: ảnh tách lớp (Codex, sau G3) ─────
const ZOD = [
  ['Tý', 'ty', 'a small round grey mouse (rat) sitting up, holding its tiny paws together'],
  ['Sửu', 'suu', 'a Vietnamese water buffalo, dark slate-grey, big backward-curving horns, standing calmly'],
  ['Dần', 'dan', 'a tiger, orange with dark stripes, sitting proudly'],
  ['Mão', 'mao', 'a CAT (the Vietnamese zodiac has a cat, not a rabbit): a tabby cat with a curly tail, sitting'],
  ['Thìn', 'thin', 'a friendly East Asian dragon, jade-green with a golden mane, its long body coiled in a compact S'],
  ['Tỵ', 'ti', 'a snake, bright green, coiled with its head raised, friendly'],
  ['Ngọ', 'ngo', 'a horse, chestnut brown with a dark mane, standing'],
  ['Mùi', 'mui', 'a goat, cream-white with small curved horns and a little beard, standing'],
  ['Thân', 'than', 'a monkey, brown, sitting and holding a banana'],
  ['Dậu', 'dau', 'a rooster, red comb and colourful tail feathers, standing'],
  ['Tuất', 'tuat', 'a dog, golden-yellow, sitting with its tongue out'],
  ['Hợi', 'hoi', 'a pig, pink and round, standing'],
];
const NODES = ZOD.map(([label, k], i) => ({label, img: `assets/cast/cg${String(i + 1).padStart(2, '0')}_${k}.png`}));
const ZSTY = 'Very simple flat 2D cartoon icons for a vertical Vietnamese educational video, matching the outline and blush style of the attached reference sheet: thick uniform dark-brown outlines, flat solid colours, no shading, very few details, a big head and a small body, round white eyes with small black dot pupils, and two small soft vermilion-red blush marks on the cheeks (the channel\'s signature). All six animals the same size, front or three-quarter view, cheerful.';
const ZCUT = 'Draw the 6 animals in ONE horizontal row, left to right in this exact order, evenly spaced, each complete and large, with wide clear magenta gaps between them. Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, 16:9 horizontal.';
const ZNEG = 'Avoid: realistic animals, 3D rendering, a rabbit or hare, text, letters, numbers, Chinese characters, symbols, frames or circles around the animals, magenta or pink on the animals (except the small vermilion blush), watermark, logo.';
const zSheet = (part) => `Create one image: a sheet of six zodiac animal icons.\n${ZSTY}\nThe six animals, left to right:\n${ZOD.slice(part * 6, part * 6 + 6).map((z, i) => `${i + 1}. ${z[2]}`).join('\n')}\n${ZCUT}\n${ZNEG}`;
const CAST = {
  Z1: ['Con giáp 1–6 (Tý → Tỵ)', zSheet(0), NODES.slice(0, 6)],
  Z2: ['Con giáp 7–12 (Ngọ → Hợi)', zSheet(1), NODES.slice(6)],
};

// ───── hình dựng bằng mã ─────
const CAN = [['4', 'GIÁP'], ['5', 'ẤT'], ['6', 'BÍNH'], ['7', 'ĐINH'], ['8', 'MẬU'], ['9', 'KỶ'], ['0', 'CANH'], ['1', 'TÂN'], ['2', 'NHÂM'], ['3', 'QUÝ']];
const CELLS = CAN.map(([top, bottom]) => ({top, bottom}));
const TILES = (o = {}) => ({type: 'tiles', cells: CELLS, cols: 5, cw: 0.148, ch: 0.19, gap: 0.018, size: 0.048, at: [0.5, 0.38], ...o});
const WHEEL = (o = {}) => ({type: 'wheel', nodes: NODES, at: [0.5, 0.46], r: 0.29, node: 0.075, ...o});
const TOP = (text, o = {}) => ({type: 'label', text, at: [0.5, 0.125], size: 0.03, color: '#FFFFFF', bg: '#D8392C', ...o});
const EQ = (parts, o = {}) => ({type: 'eq', parts, at: [0.5, 0.62], size: 0.05, style: 'card', ...o});
const CAL = (o = {}) => ({type: 'calendar', title: 'THÁNG 2 · 2008 · DƯƠNG LỊCH', first: 4, days: 29, at: [0.5, 0.37], w: 0.8, size: 0.026, ...o}); // 1/2/2008 là thứ Sáu; 2008 nhuận → 29 ngày
const ONE = (at) => ({day: 1, at, ring: '#D8392C'});
const TET = (at) => ({day: 7, at, fill: '#D8392C', text: 'TẾT'});
const sx = (name, offset, gain) => ({name, offset_frames: offset, gain_db: gain});
// ô của bảng can theo chữ số cuối: 4 → 0, 5 → 1 … 3 → 9
const CI = (d) => (Number(d) + 6) % 10;

// Mỗi dòng: [khối, từ bắt đầu (0 = đầu khối), máy quay, (R) => props, tiếng [tên, lệch, dB] | null, chữ chính | null, ghi chú]
// R(khung tuyệt đối) = khung tính từ đầu cảnh.
const T = [
  // ── B01 · mở đầu: số 4 của 2004 bay vào ô GIÁP
  ['B01', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      TOP('CAN CHI NĂM SINH', {size: 0.034}),
      {type: 'digits', text: '200', at: [0.4, 0.29], size: 0.14, style: 'ink'},
      {type: 'digits', text: '4', size: 0.14, style: 'plain', colorize: true, path: [[0, 0.745, 0.29], [R(W('B01', 4)), 0.745, 0.29], [R(W('B01', 6)), 0.5, 0.5]], until: R(W('B01', 7)) + 1},
      TILES({cells: [CELLS[0]], cols: 1, cw: 0.34, ch: 0.4, size: 0.1, at: [0.5, 0.52], from: R(W('B01', 7)) - 2}),
    ]},
    sfx_extra: [sx('whoosh_fast', R(W('B01', 4)) + 2, -10)],
  }), ['sparkle_pop', 'B01:7', -6], 'CAN CHI NĂM SINH', 'KHUNG 0: nhãn CAN CHI NĂM SINH; số 2004 to (ba số đầu màu mực, chữ số 4 màu cam); đúng chữ "bốn" số 4 bay xuống, đúng chữ "Giáp" bật ô 4 / GIÁP [F5]'],
  // ── B02 · bảng 10 can
  ['B02', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      TOP('SỐ CUỐI = CAN'),
      TILES({from: 0, stagger: 2, dim: 0.5, lit: [[-30, 0], [R(W('B02', 1)), 1], [R(W('B02', 4)), 2], [R(W('B02', 6)), 3], [R(W('B02', 8)), 4], [R(W('B02', 10)), 5]]}),
    ]},
    sfx_extra: [1, 4, 6, 8, 10].map((w) => sx('pop_soft', R(W('B02', w)), -12)),
  }), null, 'SỐ CUỐI = CAN', 'Bảng 10 ô (4 5 6 7 8 / 9 0 1 2 3): đọc tới số nào, ô đó sáng; ô 4 GIÁP đã sáng sẵn [F1][F5]'],
  ['B02', 12, 'slow_zoom_out', (R) => ({
    math: {bg: 'paper', items: [
      TOP('SỐ CUỐI = CAN'),
      TILES({dim: 0.5, lit: [[-60, 0], [-50, 1], [-40, 2], [-30, 3], [-20, 4], [-10, 5], [R(W('B02', 13)), 6], [R(W('B02', 16)), 7], [R(W('B02', 18)), 8], [R(W('B02', 20)), 9]]}),
    ]},
    sfx_extra: [13, 16, 18, 20].map((w) => sx('pop_soft', R(W('B02', w)), -12)),
  }), ['ding_soft', 'B02:21', -10], 'SỐ CUỐI = CAN', 'Tiếp hàng dưới: 0 CANH, 1 TÂN, 2 NHÂM, 3 QUÝ; đọc xong cả bảng đứng yên ~0,9 giây để người xem dừng hình dò số của mình [F1][F5]'],
  // ── B03 · con giáp: chọn năm Tý gần nhất
  ['B03', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      TOP('NĂM TÝ: 1984 · 1996 · 2008 · 2020', {size: 0.026, from: R(W('B03', 5))}),
      WHEEL({from: 0, stagger: 2, hl: [[R(W('B03', 5)), 0]]}),
    ]},
    sfx_extra: [sx('card_flip', 2, -12)],
  }), ['ding_soft', 'B03:5', -10], 'NĂM TÝ: 1984 · 1996 · 2008 · 2020', 'Vòng 12 con giáp (Mão là con mèo), con chuột Tý ở đỉnh sáng lên đúng chữ "Tý"; dải năm Tý hiện trên đầu [F1][F3][F7]'],
  ['B03', 8, 'static', (R) => ({
    math: {bg: 'paper', items: [
      TOP('NĂM TÝ: 1984 · 1996 · 2008 · 2020', {size: 0.026}),
      WHEEL({hl: [[-10, 0]], run: [[0, 0], [R(W('B03', 9)), 0], [R(W('B03', 9)) + 8, 1], [R(W('B03', 11)), 1], [R(W('B03', 11)) + 6, 0], [R(W('B03', 12)) + 2, 0], [R(W('B03', 12)) + 8, -1]]}),
    ]},
    sfx_extra: [sx('pop_soft', R(W('B03', 9)) + 6, -12), sx('pop_soft', R(W('B03', 11)) + 5, -12), sx('pop_soft', R(W('B03', 12)) + 7, -12)],
  }), null, null, 'Kim đỏ từ tâm: đúng chữ "tiến" chạy sang Sửu, đúng chữ "lùi" quay về Tý rồi sang Hợi — nối thẳng vào ví dụ (chỗ dễ lướt giây 7–10) [F1][F7]'],
  // ── B04 · ví dụ năm 2007
  ['B04', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      {type: 'digits', text: '2007', at: [0.5, 0.13], size: 0.065, style: 'ink', from: R(W('B04', 0))},
      WHEEL({hl: [[-10, 0]], run: [[0, 0]]}),
      EQ([{t: '2008 = '}, {t: 'TÝ', c: '#D8392C'}], {at: [0.5, 0.5], size: 0.03, from: R(W('B04', 2))}),
    ]},
  }), ['pop_soft', 'B04:0', -10], '2007', 'Số 2007 hiện trên cùng; kim chỉ con chuột Tý; giữa vòng: thẻ 2008 = TÝ (mốc xuất phát, AI soát lượt 2) [F7]'],
  ['B04', 6, 'static', (R) => ({
    math: {bg: 'paper', items: [
      {type: 'digits', text: '2007', at: [0.5, 0.13], size: 0.065, style: 'ink'},
      WHEEL({hl: [[-10, 0], [R(W('B04', 11)), 11]], run: [[0, 0], [R(W('B04', 8)), 0], [R(W('B04', 8)) + 10, -1]]}),
      EQ([{t: '2008 = '}, {t: 'TÝ', c: '#D8392C'}], {at: [0.5, 0.5], size: 0.03, until: R(W('B04', 11))}),
      EQ([{t: '2007 = '}, {t: 'HỢI', c: '#D8392C'}], {at: [0.5, 0.5], size: 0.03, from: R(W('B04', 11))}),
    ]},
    sfx_extra: [sx('whoosh_soft', R(W('B04', 8)), -12)],
  }), ['pop_soft', 'B04:11', -10], '2007 = HỢI', 'Đúng chữ "lùi" kim lùi một nấc từ Tý sang con lợn Hợi; đúng chữ "Hợi" thẻ giữa đổi thành 2007 = HỢI [F6][F7]'],
  ['B04', 12, 'slow_zoom_out', (R) => ({
    math: {bg: 'paper', items: [
      {type: 'digits', text: '2007', at: [0.5, 0.13], size: 0.065, style: 'ink', hl: [{start: 3, len: 1, at: R(W('B04', 14)), color: 'rgba(216,57,44,0.3)'}]},
      TILES({at: [0.5, 0.37], pick: [[R(W('B04', 14)), CI(7)]]}),
      EQ([{t: '2007 = '}, {t: 'ĐINH HỢI', c: '#D8392C'}], {at: [0.5, 0.62], size: 0.048, from: R(W('B04', 17))}),
    ]},
    sfx_extra: [sx('pop_soft', R(W('B04', 14)), -10)],
  }), ['sparkle_pop', 'B04:17', -8], '2007 = ĐINH HỢI', 'Bảng can: đúng chữ "bảy" ô 7 ĐINH khoanh đỏ, số 7 trong 2007 tô; đúng chữ "Đinh Hợi" thẻ 2007 = ĐINH HỢI [F5]'],
  // ── B05 · cú lật
  ['B05', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      CAL({marks: [ONE(R(W('B05', 5)))]}),
      {type: 'label', text: 'TUỔI TÝ?', at: [0.5, 0.665], size: 0.034, color: '#1B1F27', bg: '#FFE066', from: R(W('B05', 12))},
    ]},
    sfx_extra: [sx('pencil_scratch', R(W('B05', 5)), -14)],
  }), ['paper_flip', 2, -12], null, 'Tờ lịch tháng 2/2008 (dương lịch), đúng chữ "một" khoanh đỏ ngày 1; đúng chữ "tám" hiện câu hỏi TUỔI TÝ? [F11]'],
  ['B05', 13, 'static', (R) => ({
    math: {bg: 'paper', items: [
      CAL({marks: [ONE(-30)]}),
      {type: 'label', text: 'TUỔI TÝ?', at: [0.5, 0.665], size: 0.034, color: '#1B1F27', bg: '#FFE066', until: R(W('B05', 15))},
      {type: 'stamp', text: 'ĐINH HỢI', at: [0.5, 0.665], size: 0.055, rot: -6, from: R(W('B05', 15))},
    ]},
    fx: [{kind: 'shake', from: R(W('B05', 15)), dur: 8}],
  }), ['stamp_thud', 'B05:15', -6], 'ĐINH HỢI', 'KHOẢNH KHẮC MẠNH NHẤT: lặng sau "tám", đúng chữ "Đinh" con dấu đỏ ĐINH HỢI đập xuống thay cho TUỔI TÝ?, khung rung nhẹ [F9][F11]'],
  // ── B06 · vì sao: Tết 7/2/2008
  ['B06', 0, 'slow_zoom_out', (R) => ({
    math: {bg: 'paper', items: [
      CAL({marks: [ONE(-30), TET(R(W('B06', 7)))]}),
      {type: 'stamp', text: 'ĐINH HỢI', at: [0.5, 0.665], size: 0.042, rot: -6, from: -30},
    ]},
  }), ['ding_soft', 'B06:7', -10], 'TẾT', 'Đúng chữ "Tết" ô ngày 7 tô đỏ chữ TẾT [F9][F11]'],
  ['B06', 8, 'static', (R) => ({
    math: {bg: 'paper', items: [
      CAL({marks: [ONE(-30), TET(-20)], split: {day: 7, at: R(W('B06', 14)), a: {text: 'TRƯỚC TẾT: ĐINH HỢI', color: '#9EC9FF'}, b: {text: 'TỪ TẾT: MẬU TÝ', color: '#FFC48A'}}}),
    ]},
    sfx_extra: [sx('whoosh_soft', R(W('B06', 14)), -12)],
  }), null, 'TẾT 2008: 7/2 DƯƠNG LỊCH', 'Đúng chữ "bảy" tờ lịch chia hai màu: trước ngày 7 = ĐINH HỢI (xanh), từ ngày 7 = MẬU TÝ (cam); dải chú thích dưới lịch [F9][F11]'],
  // ── B07 · câu đáng kể lại
  ['B07', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      TOP('SINH TRƯỚC TẾT → LÙI 1 NĂM', {size: 0.03}),
      EQ([{t: '2008'}, {t: ' → ', at: R(W('B07', 4))}, {t: '2007', c: '#D8392C', at: R(W('B07', 4)) + 4}], {at: [0.5, 0.38], size: 0.06, max_w: 0.78}),
    ]},
  }), ['pop_soft', 'B07:4', -10], 'SINH TRƯỚC TẾT: LÙI 1 NĂM', 'CÂU ĐÁNG KỂ LẠI (vế 1). Dòng SINH TRƯỚC TẾT → LÙI 1 NĂM hiện trước; đúng chữ "lùi" 2008 → 2007 [F9]'],
  ['B07', 7, 'static', (R) => ({
    math: {bg: 'paper', items: [
      TOP('SINH TRƯỚC TẾT → LÙI 1 NĂM', {size: 0.03}),
      TILES({cw: 0.15, ch: 0.15, size: 0.04, gap: 0.02, at: [0.5, 0.3], from: 0, stagger: 1, lit: [[R(W('B07', 12)), 0], [R(W('B07', 12)) + 2, 1], [R(W('B07', 12)) + 4, 2], [R(W('B07', 12)) + 6, 3], [R(W('B07', 12)) + 8, 4], [R(W('B07', 12)) + 10, 5], [R(W('B07', 12)) + 12, 6], [R(W('B07', 12)) + 14, 7], [R(W('B07', 12)) + 16, 8], [R(W('B07', 12)) + 18, 9]]}),
      WHEEL({at: [0.5, 0.555], r: 0.19, node: 0.056, from: R(W('B07', 13)) - 4, stagger: 1, hl: [[R(W('B07', 16)), 0]]}),
    ]},
    sfx_extra: [sx('card_flip', R(W('B07', 13)) - 4, -12)],
  }), ['memory_chime', 'B07:18', -10], 'SINH TRƯỚC TẾT: LÙI 1 NĂM', 'CÂU ĐÁNG KỂ LẠI (vế 2). Bảng can (sáng lượt theo chữ "can") + vòng con giáp (con chuột Tý sáng ở chữ "Tý"); khung cuối đứng yên đủ cả hai bảng để chụp màn hình [F5][F7]'],
];

const CHAP = {B01: 'Mở đầu', B02: 'Số cuối là can', B03: 'Con giáp', B04: 'Ví dụ', B05: 'Cú lật', B06: 'Cú lật', B07: 'Kết'};
const starts = T.map((r, i) => (i === 0 ? 0 : r[1] === 0 ? B[r[0]].start_frame : W(r[0], r[1]) - 1));
const scenes = T.map((r, i) => {
  const [bl, w0, cam, fn, sfx, text, note] = r;
  const b = B[bl];
  const next = T[i + 1];
  const same = next && next[0] === bl;
  const voice = b.words.slice(w0, same ? next[1] : b.words.length).map((w) => w.text).join(' ');
  const S0 = starts[i];
  const dur = (next ? starts[i + 1] : TOTAL) - S0;
  const R = (abs) => abs - S0;
  const tp = {subtitle_y: 0.76, ...fn(R)};
  const off = sfx ? (typeof sfx[1] === 'string' ? R(W(...sfx[1].split(':').map((x, k) => (k ? Number(x) : x)))) : sfx[1]) : 0;
  const zod = JSON.stringify(tp).includes('"wheel"');
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`,
    chapter: CHAP[bl],
    script_ref: bl,
    start_frame: S0,
    duration_frames: dur,
    start_sec: +(S0 / 30).toFixed(3),
    duration_sec: +(dur / 30).toFixed(3),
    template_type: 'anim_scene',
    template_props: tp,
    voice_text: voice,
    on_screen_text: text,
    visual_asset_prompt: null,
    asset: {kind: 'text_only', generator: 'none', file: null, status: 'approved', negative_prompt: null, aspect_ratio: '9:16', source_license: zod ? 'Dựng bằng mã (Remotion) + 12 hình con giáp tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu' : 'Dựng bằng mã (Remotion) — kênh sở hữu'},
    camera_motion: cam,
    sfx_cue: sfx ? {name: sfx[0], offset_frames: off, gain_db: sfx[2]} : null,
    transition_in: 'cut',
    notes: `MÃ${zod ? ' + 12 hình con giáp (Codex)' : ''} · ${note}`,
  };
});
// chữ chính đã nằm trong hình (nhãn, thẻ, con dấu dựng bằng mã) → không thêm hộp chữ trùng
for (const s of scenes) if (s.on_screen_text) s.template_props.caption_hidden = true;

sb.scenes = scenes;
Object.assign(sb.audio, {voice_frames: TOTAL, total_frames: TOTAL, total_duration_sec: +(TOTAL / 30).toFixed(3)});
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, {music_file: 'assets/music/bed.wav', music_gain_db: 4});
const b1 = B.B01.words;
const OLD_GATE = sb.gate;
const NEW_GATE = {
  gate: 'G3',
  status: 'review',
  approved_by: null,
  approved_at: null,
  notes: `Claude 2026-12-17: ${scenes.length} cảnh · ${TOTAL} khung = ${(TOTAL / 30).toFixed(2).replace('.', ',')} giây · timing measured (giọng Tony Hoang eleven_v4, cả 7 khối lượt seed 11; cắt tiếng thở ở đầu B03 0,84 s và B04 0,72 s — assets/_cong_cu/cat_dau.mjs, mốc từng từ khớp Whisper trong 1–2 khung). Mở đầu: cụm gây tò mò "Năm tận cùng số bốn là năm Giáp" từ khung ${b1[0].start_frame} đến khung ${B.B01.end_frame} (xong ở giây ${(B.B01.end_frame / 30).toFixed(2).replace('.', ',')}, đo bằng words[]); khung 0 = nhãn CAN CHI NĂM SINH + số 2004 với chữ số 4 nổi màu. Mọi hình dựng bằng mã (thêm vào AnimMath.tsx: tiles — bảng thẻ, wheel — vòng con giáp, calendar — tờ lịch, path — chữ số bay); chỉ cần vẽ sau G3: 2 tờ con giáp (12 hình, Codex, ~2 lượt) — chưa có ảnh thì vòng chỉ hiện chữ (như ảnh kiểm). Tiếng động dùng lại của ep33; nhạc nền ghép từ nhạc ep33 (am40.py). Khai báo nội dung tổng hợp: Có (giọng AI + hình AI). Còn 2 cảnh báo validate giữ có lý do: anim_scene lặp (cả tập dựng bằng mã, đổi hình bằng nội dung), cảnh cuối không phải outro (Short không có outro).`,
};
sb.gate = OLD_GATE?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLD_GATE : NEW_GATE;
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── tờ hình con giáp ─────
let c = `---
ep_id: ep40_can_chi_nam_sinh
file: 03_cast_prompts
gate: G3
note: "Prompt ảnh tách lớp — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-17
---

# Ảnh tách lớp — ep40_can_chi_nam_sinh

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), kèm \`-i\` tờ tham chiếu nét vẽ của kênh \`episodes/ep33_con_so_142857/assets/cast/_goc/C1.png\` (nét viền nâu, màu phẳng, má hồng). Tách: \`uv run pipelines/cutout.py assets/cast/_goc/Z1.png --out assets/cast/_tach --split --parts 6\` (Z2 tương tự), rồi đổi tên theo bảng.
>
> - **Con Mão vẽ là con mèo** (12 con giáp Việt Nam [F3]); Sửu là con trâu.
> - **Máy tự dựng, không cần vẽ:** bảng 10 can, vòng con giáp, kim chỉ, tờ lịch, mọi chữ số và chữ (\`studio_remotion/src/templates/AnimMath.tsx\`).

`;
for (const [id, [ten, pr, ns]] of Object.entries(CAST)) c += `## ${id} — ${ten} (6 hình) · \`assets/cast/_goc/${id}.png\` · \`--parts 6\`\n\n| # | File | Con |\n|---|---|---|\n${ns.map((n, i) => `| ${i + 1} | \`${n.img.slice(12)}\` | ${n.label} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', `# Bảng hình tiếng Việt — ep40_can_chi_nam_sinh

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật. \`MÃ\` = máy dựng bằng mã, không tốn lượt vẽ. Chỉ 12 hình con giáp vẽ bằng AI (2 tờ, sau G3).

| Cảnh | Lúc | Dài | Lời đọc | Hình | Thấy gì trên hình |
|---|---|---|---|---|---|
${scenes.map((s) => `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '*(không lời)*'} | ${s.notes.slice(0, s.notes.indexOf(' ·'))} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`).join('\n')}
`);

const du = scenes.map((s) => s.duration_frames);
console.log('cảnh', scenes.length, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0), '· chốt', sb.gate.status);
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.voice_text);
