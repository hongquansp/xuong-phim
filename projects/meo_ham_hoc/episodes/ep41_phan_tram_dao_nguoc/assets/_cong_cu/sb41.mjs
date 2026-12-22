// Dựng 03_storyboard.json, 03_bang_hinh_tieng_viet.md của ep41 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep41_phan_tram_dao_nguoc/assets/_cong_cu/sb41.mjs
// Mọi hình dựng bằng mã (template_props.math — studio_remotion/src/templates/AnimMath.tsx; thẻ số bay đổi chỗ = eq + path).
// Không có ảnh AI. Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi).
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep41_phan_tram_dao_nguoc/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const TOTAL = tm.total_frames;

// ───── hình dựng bằng mã ─────
const RED = '#D8392C';
const CARD = (t, at, o = {}) => ({type: 'eq', parts: [{t}], at, size: 0.058, style: 'card', ...o});
const INK = (t, at, o = {}) => ({type: 'eq', parts: [{t}], at, size: 0.055, style: 'ink', ...o});
const TOP = (text, o = {}) => ({type: 'label', text, at: [0.5, 0.125], size: 0.03, color: '#FFFFFF', bg: RED, ...o});
const sx = (name, offset, gain) => ({name, offset_frames: offset, gain_db: gain});
// hàng phép tính "8% của 25": ô trái 0,17 · dấu % 0,31 · chữ "của" 0,47 · ô phải 0,7 (ô trái đủ rộng cho "25")
const Y = 0.33, XL = 0.16, XP = 0.315, XC = 0.475, XR = 0.7;
const ROW = (left, right, o = {}) => [CARD(left, [XL, Y], o.l ?? {}), INK('%', [XP, Y]), INK('của', [XC, Y]), CARD(right, [XR, Y], o.r ?? {})];
// hai thẻ bay vòng đổi chỗ trong 14 khung từ t0: thẻ trái đi vòng trên, thẻ phải đi vòng dưới
const SWAP = (t0, y = Y, xl = XL, xr = XR, dy = 0.08) => ({
  l: {path: [[0, xl, y], [t0, xl, y], [t0 + 7, (xl + xr) / 2, y - dy], [t0 + 14, xr, y]]},
  r: {path: [[0, xr, y], [t0, xr, y], [t0 + 7, (xl + xr) / 2, y + dy], [t0 + 14, xl, y]]},
});
// hàng giảm giá "12% của 50 nghìn": cỡ nhỏ hơn để vừa 5 phần
const Y2 = 0.43, S2 = 0.045;
const ROW2 = (o = {}) => [
  CARD('12', [0.13, Y2], {size: S2, ...(o.l ?? {})}), INK('%', [0.255, Y2], {size: S2}), INK('của', [0.38, Y2], {size: S2}),
  CARD('50', [0.56, Y2], {size: S2, ...(o.r ?? {})}), INK('nghìn', [0.79, Y2], {size: S2}),
];

// Mỗi dòng: [khối, từ bắt đầu (0 = đầu khối), máy quay, (R) => props, tiếng [tên, lệch, dB] | null, chữ chính | null, ghi chú]
const T = [
  // ── B01 · câu đố, cả phép tính có từ khung 0, rồi lặng đố trước
  ['B01', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      TOP('MẸO PHẦN TRĂM'),
      ...ROW('8', '25'),
      {type: 'eq', parts: [{t: '= '}, {t: '?', c: RED}], at: [0.5, 0.5], size: 0.085, style: 'ink'},
    ]},
    sfx_extra: [sx('clock_tick', R(B.B01.end_frame) + 2, -14)],
  }), null, '8% của 25 = ?', 'KHUNG 0: cả phép tính 8% của 25 = ? trên vở ô ly (thẻ 8, dấu %, chữ "của", thẻ 25); sau câu hỏi lặng ~1 giây, tiếng tích tắc để người xem tự nghĩ [F2]'],
  // ── B02 · đảo số
  ['B02', 0, 'static', (R) => {
    const t0 = R(W('B02', 2));
    return {
      math: {bg: 'paper', items: [
        TOP('ĐẢO HAI SỐ', {from: t0}),
        ...ROW('8', '25', SWAP(t0)),
        {type: 'eq', parts: [{t: '= '}, {t: '?', c: RED}], at: [0.5, 0.5], size: 0.085, style: 'ink'},
      ]},
      sfx_extra: [sx('whoosh_fast', t0, -9)],
    };
  }, ['pop_soft', 'B02:5', -10], '25% của 8', 'KHOẢNH KHẮC MẠNH NHẤT: đúng chữ "đảo" hai thẻ 8 và 25 bay vòng đổi chỗ (thẻ 8 vòng trên, thẻ 25 vòng dưới), dấu % đứng yên → 25% của 8 [F1][F2]'],
  // ── B03 · ra đáp số
  ['B03', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      ...ROW('25', '8'),
      {type: 'eq', parts: [{t: '25% = ', at: R(W('B03', 0))}, {t: '¼', c: RED, at: R(W('B03', 6))}], at: [0.5, 0.48], size: 0.075, style: 'ink'},
    ]},
  }), ['pop_soft', 'B03:6', -10], '25% = ¼', 'Dưới hàng 25% của 8: hiện 25% = ¼, chữ ¼ bật đúng lúc đọc "một phần tư" [F7]'],
  ['B03', 9, 'static', (R) => ({
    math: {bg: 'paper', items: [
      ...ROW('25', '8'),
      {type: 'tiles', cells: [0, 1, 2, 3].map(() => ({top: '● ●', bottom: '', c: '#3FA7FF'})), cols: 4, cw: 0.18, ch: 0.13, gap: 0.025, size: 0.045, at: [0.5, 0.48], from: 0, stagger: 3, pick: [[R(W('B03', 14)), 0]]},
      {type: 'eq', parts: [{t: '¼ của 8 = ', at: R(W('B03', 12))}, {t: '2', c: RED, at: R(W('B03', 14))}], at: [0.5, 0.61], size: 0.06, style: 'card', from: R(W('B03', 12))},
    ]},
  }), ['sparkle_pop', 'B03:14', -8], '¼ của 8 = 2', 'Tám chấm chia bốn nhóm, mỗi nhóm hai chấm; đúng chữ "hai" nhóm đầu khoanh đỏ và thẻ ¼ của 8 = 2 [F7][F2]'],
  // ── B04 · đi mua đồ
  ['B04', 0, 'slow_zoom_out', (R) => ({
    math: {bg: 'paper', items: [
      {type: 'eq', parts: [{t: '50.000đ'}], at: [0.47, 0.25], size: 0.072, style: 'card'},
      {type: 'stamp', text: '−12%', at: [0.79, 0.15], size: 0.04, rot: -12, from: R(W('B04', 5))},
      ...ROW2().map((it) => ({...it, from: R(W('B04', 7))})),
    ]},
    sfx_extra: [sx('stamp_thud', R(W('B04', 5)), -10)],
  }), null, '−12%', 'Thẻ giá 50.000đ (dựng bằng mã, không tên cửa hàng); đúng chữ "mười hai" dấu −12% đập lên góc; hàng 12% của 50 nghìn hiện ra [F2]'],
  ['B04', 9, 'static', (R) => {
    const t0 = R(W('B04', 9));
    const s = SWAP(t0, Y2, 0.13, 0.56, 0.07);
    return {
      math: {bg: 'paper', items: [
        {type: 'eq', parts: [{t: '50.000đ'}], at: [0.47, 0.25], size: 0.072, style: 'card'},
        {type: 'stamp', text: '−12%', at: [0.79, 0.15], size: 0.04, rot: -12, from: -20},
        ...ROW2({l: s.l, r: s.r}),
        {type: 'eq', parts: [{t: '50% = ', at: R(W('B04', 11))}, {t: '½', c: RED, at: R(W('B04', 14))}], at: [0.5, 0.53], size: 0.05, style: 'ink'},
        {type: 'stamp', text: 'GIẢM 6.000đ', at: [0.5, 0.64], size: 0.05, rot: -5, from: R(W('B04', 20))},
      ]},
      sfx_extra: [sx('whoosh_fast', t0, -9)],
    };
  }, ['sparkle_pop', 'B04:21', -8], 'GIẢM 6.000đ', 'Đúng chữ "đảo" hai thẻ 12 và 50 bay đổi chỗ → 50% của 12 nghìn; 50% = ½; đúng chữ "giảm" con dấu GIẢM 6.000đ [F1][F2][F7]'],
  // ── B05 · vì sao
  ['B05', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      TOP('VÌ SAO ĐẢO ĐƯỢC?', {from: R(W('B05', 0))}),
      {type: 'eq', parts: [{t: '8 × 25', at: R(W('B05', 3))}, {t: ' = 200', at: R(W('B05', 7)) + 4}], at: [0.5, 0.33], size: 0.07, style: 'card', from: R(W('B05', 3))},
    ]},
  }), ['pop_soft', 'B05:3', -10], '8 × 25 = 200', 'Đúng chữ "tám nhân hai mươi lăm" hiện 8 × 25, rồi = 200 [F1]'],
  ['B05', 8, 'static', (R) => ({
    math: {bg: 'paper', items: [
      TOP('VÌ SAO ĐẢO ĐƯỢC?'),
      {type: 'eq', parts: [{t: '8 × 25 = 200'}], at: [0.5, 0.33], size: 0.07, style: 'card'},
      {type: 'eq', parts: [{t: '25 × 8', at: R(W('B05', 10))}, {t: ' = 200', at: R(W('B05', 14)) + 2}], at: [0.5, 0.46], size: 0.07, style: 'card', from: R(W('B05', 10))},
      {type: 'eq', parts: [{t: 'cùng : 100 = ', at: R(W('B05', 14)) + 6}, {t: '2', c: RED, at: R(W('B05', 14)) + 10}], at: [0.5, 0.59], size: 0.055, style: 'ink'},
    ]},
  }), ['ding_soft', 'B05:14', -10], '25 × 8 = 200', 'Đúng chữ "hai mươi lăm nhân tám" hiện 25 × 8 = 200 ngay dưới; dòng "cùng : 100 = 2" (phép chia 100 chỉ trên hình) [F1]'],
  // ── B06 · câu đáng kể lại
  ['B06', 0, 'slow_zoom_in', (R) => ({
    math: {bg: 'paper', items: [
      {type: 'eq', parts: [{t: 'a% của b', at: R(W('B06', 0))}, {t: ' = ', at: R(W('B06', 5))}, {t: 'b% của a', c: RED, at: R(W('B06', 6))}], at: [0.5, 0.33], size: 0.07, style: 'card', max_w: 0.86, from: R(W('B06', 0))},
      {type: 'eq', parts: [{t: '8% của 25 = 25% của 8 = 2'}], at: [0.5, 0.47], size: 0.038, style: 'ink', from: R(W('B06', 9))},
    ]},
  }), ['memory_chime', 'B06:9', -10], 'a% của b = b% của a', 'CÂU ĐÁNG KỂ LẠI: công thức a% của b = b% của a hiện theo lời; dòng nhỏ 8% của 25 = 25% của 8 = 2 vòng về câu đố khung 0; khung cuối đứng yên [F1][F6]'],
];

const CHAP = {B01: 'Câu đố', B02: 'Đảo số', B03: 'Ra đáp số', B04: 'Đi mua đồ', B05: 'Vì sao', B06: 'Kết'};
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
    asset: {kind: 'text_only', generator: 'none', file: null, status: 'approved', negative_prompt: null, aspect_ratio: '9:16', source_license: 'Dựng bằng mã (Remotion) — kênh sở hữu'},
    camera_motion: cam,
    sfx_cue: sfx ? {name: sfx[0], offset_frames: off, gain_db: sfx[2]} : null,
    transition_in: 'cut',
    notes: `MÃ · ${note}`,
  };
});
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
  notes: `Claude 2026-12-17: ${scenes.length} cảnh · ${TOTAL} khung = ${(TOTAL / 30).toFixed(2).replace('.', ',')} giây · timing measured (giọng Tony Hoang eleven_v4: B01–B05 lượt seed 11; B06 lượt seed 11 gửi máy đọc "A. phần trăm của bê…" vì cả 3 lượt đọc thường đều bị Whisper nghe chữ "a" đầu câu thành "Ở"; phụ đề vẫn hiện chữ của kịch bản). Mở đầu: cụm gây tò mò "Tám phần trăm của hai mươi lăm" từ khung ${b1[0].start_frame} đến khoảng khung ${b1[6].start_frame + 6} (giây ${((b1[6].start_frame + 6) / 30).toFixed(2).replace('.', ',')}, đo bằng words[]); cả câu hỏi dứt khung ${B.B01.end_frame}; lặng đố trước tới khung ${B.B02.start_frame}. Khung 0 = cả phép tính 8% của 25 = ? (G2). Mọi hình dựng bằng mã, không ảnh AI; thẻ số bay đổi chỗ dùng \`path\` của eq (thêm vào AnimMath.tsx). Tiếng động và nhạc dùng lại của ep33 (am41.py). Khai báo nội dung tổng hợp: Có (giọng AI). Còn 2 cảnh báo validate giữ có lý do: anim_scene lặp (cả tập dựng bằng mã), cảnh cuối không phải outro (Short không có outro).`,
};
sb.gate = OLD_GATE?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLD_GATE : NEW_GATE;
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', `# Bảng hình tiếng Việt — ep41_phan_tram_dao_nguoc

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật. Mọi hình máy dựng bằng mã (\`MÃ\`), **không tốn lượt vẽ**.

| Cảnh | Lúc | Dài | Lời đọc | Thấy gì trên hình |
|---|---|---|---|---|
${scenes.map((s) => `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '*(không lời)*'} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`).join('\n')}
`);

const du = scenes.map((s) => s.duration_frames);
console.log('cảnh', scenes.length, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0), '· chốt', sb.gate.status);
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.voice_text);
