// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep35 từ mốc từng từ của giọng đọc (audio_timing.json, measured) — theo sb34.mjs.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep35_da_tuong/assets/_cong_cu/sb35.mjs
// Chạy lại = storyboard đổi → chốt G3 trở về review (luật 4 mục 4 STUDIO_RULES).
import fs from 'node:fs';
import { IMG as VE, NEG } from './anh35.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep35_da_tuong/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const TAIL = 18; // 0,6 giây sau chữ "gươm.": máy lùi về khung 0 (không lời) rồi Short vòng lại
const TOTAL = tm.total_frames + TAIL;
// Chương: kịch bản có 4 (B14 "Hai câu trả lời"), nhưng B14 chỉ ~6 s (< 10 s, luật chapters) → gộp vào chương 3; Short không hiện chương.
const CHAP = { B01: 'Lời dặn', B02: 'Lời dặn', B03: 'Lời dặn', B04: 'Lời dặn', B05: 'Hai gia nô', B06: 'Hai gia nô', B07: 'Hai gia nô', B08: 'Hai gia nô', B09: 'Hai gia nô', B10: 'Người con', B11: 'Người con', B12: 'Người con', B13: 'Người con', B14: 'Người con' };
// Cảnh chia đôi ở câu kết: không vẽ bằng AI, máy ghép từ hai tranh đã vẽ (sau G3)
const IMG = { ...VE, P30_chia_doi: ['P18, P27', '(Không vẽ bằng AI — không tốn lượt vẽ.) Ghép bằng máy sau khi P18 và P27 đã vẽ xong: nửa TRÁI của P18_tay_tren_vai (ánh vàng ấm: Trần Hưng Đạo đặt tay lên vai hai gia nô) | nửa PHẢI của P27_guom_truoc_qt (ánh xanh lạnh: ông cầm gươm, Quốc Tảng quỳ), giữa là đường ranh dọc mảnh màu đồng. 1080×1920.', 'Màn hình chia đôi (ghép bằng máy): trái ấm — hai gia nô; phải lạnh — Quốc Tảng trước lưỡi gươm'] };

const d = (cuts, pan, zoom, o = {}) => ({ cuts, pan, zoom, sway: 2, ...o });
const air = (embers, haze, color = '#FFB060') => ({ embers, haze, color });
const shake = (...l) => l.map(([from, dur]) => ({ kind: 'shake', from, dur }));
const sx = (name, offset_frames, gain_db) => ({ name, offset_frames, gain_db });
const GOLD = '#FFD9A0', MIST = '#D8DCE0', LANH = '#BCD0F0';
const HEAD = { caption_instant: true, caption_position: 'top', subtitles: false, TEXT: 'GIÀNH NGÔI VUA' }; // 3 giây đầu: một dòng chữ lớn, chưa có phụ đề (kế hoạch 0–3 s của kịch bản)
const CHU = (TEXT) => ({ caption_position: 'top', subtitles: false, TEXT }); // chữ thay phụ đề ở cảnh có cùng lời

// Mỗi dòng: [khối, từ bắt đầu, ảnh, máy quay, độ sâu | null, (R) => thêm, tiếng [tên, lệch | 'Bxx:từ', dB] | null, ghi chú, chuyển cảnh?]
// R(khung tuyệt đối) = khung tính từ đầu cảnh.
const T = [
  // ── B01 · khung 0: 0–0,9 s giường bệnh + bóng ngai, 0,9–2,6 s cận hai bàn tay
  ['B01', 0, 'P01_khung_0', 'slow_zoom_in', d([0.45, 0.18], [0, 0.02], [0, 0.10]), () => ({ ...HEAD, air: air(10, 0.3, GOLD), sfx_extra: [sx('low_boom', 0, -9)] }), ['lamp_wick', 0, -12], 'KHUNG 0, tắt tiếng vẫn hiểu: người cha gầy trên giường bệnh nắm tay con trai trẻ đang quỳ; trên vách, bóng một chiếc ngai vàng lớn trùm lên hai cha con [F1][F2][F3]'],
  ['B01', 4, 'P02_hai_ban_tay', 'punch_in', d([0.4], [0, 0], [0, 0.12]), () => ({ ...HEAD, air: air(6, 0.2, GOLD) }), ['heartbeat', 0, -10], 'Cận hai bàn tay: tay cha xương xẩu nắm chặt tay con còn trẻ — sử chép cha "cầm tay" [F3]'],
  // ── B02 · máy lùi, bóng ngai lớn dần → người con rút tay
  ['B02', 0, 'P01_khung_0', 'slow_zoom_out', d([0.45, 0.18], [0, -0.02], [0.16, 0]), () => ({ air: air(8, 0.3, GOLD) }), ['tension_hold', 0, -11], 'Máy lùi chậm từ hai bàn tay ra cả căn phòng: bóng ngai trên vách lớn dần, trùm lên hai cha con. Phụ đề bắt đầu từ đây [F3]'],
  ['B02', 6, 'P03_rut_tay', 'slow_zoom_in', d([0.4], [0.02, 0], [0, 0.10]), () => ({ air: air(4, 0.25, GOLD) }), ['wind_low', 0, -12], 'Người con chậm rãi rút tay về, nét mặt không đồng tình; ngọn đèn lụi, bóng ngai mờ dần — "không cho là phải" [F3]'],
  // ── B03 · nhiều năm sau, bị nghi
  ['B03', 0, 'P04_lanh_giac', 'pan_right', d([0.45, 0.16], [-0.04, 0], [0, 0.08]), () => ({ source_note: '1285', air: air(0, 0.5, MIST) }), ['storm_rain', 0, -13], 'Nhiều năm sau, năm 1285: đoàn hai vua lánh giặc trên đường núi mưa; Trần Hưng Đạo mặc giáp, chống gậy có đầu bịt sắt, đi cạnh kiệu. Chữ nhỏ "1285" [F6]'],
  ['B03', 6, 'P05_quan_thi_tham', 'slow_zoom_in', d([0.4], [0.02, 0], [0, 0.10]), () => ({ source_note: '1285', air: air(0, 0.45, MIST) }), ['whisper_crowd', 0, -12], 'Các quan đi sau thì thầm sau tay áo, liếc nhìn ông — "nhiều người nghi ông" [F6]'],
  // ── B04 · cây gậy
  ['B04', 0, 'P06_thao_dau_sat', 'punch_in', d([0.35], [0, 0], [0, 0.12]), () => ({ air: air(0, 0.3, MIST) }), ['metal_ting', 'B04:1', -9], 'Cận bàn tay ông tháo đầu bịt sắt khỏi cây gậy gỗ (không vẽ thành vũ khí) [F6]'],
  ['B04', 7, 'P08_gay_tron', 'pan_left', d([0.45, 0.16], [0.03, 0], [0, 0.08]), (R) => ({ fx: shake([R(W('B04', 7)) + 3, 6]), air: air(0, 0.35, MIST), sfx_extra: [sx('staff_steps', R(W('B04', 9)), -12)] }), ['iron_drop', 'B04:7', -7], 'Tiếng đầu sắt rơi xuống đá; đầu sắt nằm trên đường, ông chống cây gậy trơn bước tiếp, các quan đứng lại nhìn theo — sử: "rút đầu bịt ném đi, chỉ cầm gậy không mà đi" [F6]'],
  // ── B05 · hai gia nô (gương A, ánh vàng ấm)
  ['B05', 0, 'P09_quyen_binh', 'slow_zoom_in', d([0.45, 0.16], [0, 0.02], [0, 0.10]), () => ({ air: air(80, 0.35), sfx_extra: [sx('time_whoosh', 0, -11)] }), ['war_drum', 4, -10], 'Sang chuyện khác ("Sử chép"): trại quân Đại Việt đêm, Trần Hưng Đạo trên đài chỉ huy, các tướng cúi chào — "lúc nước loạn, quyền binh trong tay" [F7]', 'crossfade'],
  ['B05', 9, 'P10_phong_am', 'slow_zoom_in', d([0.45, 0.18], [0.02, 0], [0, 0.08]), () => ({ air: air(10, 0.3, GOLD) }), ['lamp_wick', 0, -12], 'GƯƠNG A (ánh vàng ấm): phòng riêng đêm, một ngọn đèn dầu; Trần Hưng Đạo ngồi bên phải; hai gia nô bước vào vùng sáng bên trái [F7]'],
  ['B05', 17, 'P11_hai_gia_no', 'punch_in', d([0.4], [0, 0], [0, 0.08]), () => ({ ...CHU('DÃ TƯỢNG · YẾT KIÊU'), air: air(8, 0.25, GOLD) }), ['low_boom', 0, -9], 'Chân dung hai gia nô đứng cạnh nhau: Dã Tượng (vạm vỡ, râu, khăn nâu) bên trái, Yết Kiêu (mặt như ep31) bên phải. Chữ thay phụ đề (cùng lời) [F7][F16]'],
  // ── B06 · lời can
  ['B06', 0, 'P12_hai_nguoi_quy', 'slow_zoom_in', d([0.4, 0.15], [0, 0.02], [0, 0.10]), () => ({ air: air(8, 0.3, GOLD) }), ['cloth_flop', 0, -11], 'Hai người quỳ cạnh nhau, cùng ngẩng nhìn thẳng chủ — sử chép "hai người can", không tách lời của ai [F8]'],
  ['B06', 6, 'P13_bong_ngai_rung', 'slow_zoom_out', d([0.4], [0, 0], [0.10, 0]), () => ({ air: air(4, 0.35, GOLD) }), ['tension_hold', 0, -11], 'Bóng ngai vàng trên vách rung theo ngọn đèn — "giàu sang được một thời" [F8]'],
  ['B06', 11, 'P12_hai_nguoi_quy', 'punch_in', null, () => ({ bg_zoom: 1.3, bg_focus: [0.45, 0.38], ...CHU('TIẾNG XẤU NGHÌN NĂM'), air: air(4, 0.25, GOLD) }), ['gong_low', 0, -10], 'Máy tiến sát hai gương mặt đang can. Chữ thay phụ đề (cùng lời) [F8]'],
  // ── B07 · câu hỏi lại chủ
  ['B07', 0, 'P14_mat_hung_dao', 'slow_zoom_in', d([0.35], [0, 0], [0, 0.10]), () => ({ music: 'low', air: air(6, 0.25, GOLD) }), ['lamp_wick', 0, -14], 'Cận mặt Trần Hưng Đạo im lặng nghe, ánh đèn lay trong mắt; nhạc hạ thấp [F8]'],
  // ── B08 · khoảnh khắc mạnh nhất (nhạc tắt, không tiếng động)
  ['B08', 0, 'P15_cui_rap', 'slow_zoom_in', d([0.4], [0.015, 0], [0, 0.08]), () => ({ music: 'off', ...CHU('THÀ CHẾT GIÀ LÀM GIA NÔ'), air: air(4, 0.25, GOLD) }), null, 'KHOẢNH KHẮC MẠNH NHẤT: hai người cùng cúi rạp, trán chạm chiếu; nhạc tắt, không tiếng động nào ngoài giọng đọc. Chữ thay phụ đề [F8]'],
  ['B08', 8, 'P16_bong_tren_vach', 'slow_zoom_out', d([0.4], [0, 0], [0.08, 0]), () => ({ music: 'off', air: air(2, 0.2, GOLD) }), null, 'Bóng ngai trên vách tan đi, chỉ còn bóng hai người quỳ cúi rạp — "không muốn làm quan mà không có trung hiếu"; lặng 0,3 s sau câu thề [F8]'],
  // ── B09 · chủ khóc
  ['B09', 0, 'P17_mat_uot', 'slow_zoom_in', d([0.35], [0, 0], [0, 0.08]), () => ({ air: air(6, 0.2, GOLD) }), ['soft_chime', 4, -12], 'Cận mắt Trần Hưng Đạo ướt, một giọt nước mắt (không khóc gào); nhạc vào lại, ấm [F9]'],
  ['B09', 5, 'P18_tay_tren_vai', 'slow_zoom_out', d([0.45, 0.16], [0, 0], [0.10, 0]), () => ({ air: air(12, 0.3, GOLD) }), null, 'Ông đặt tay lên vai hai người — ảnh ấm nhất tập; lặng 0,3 s trước đoạn "Người con" [F9]'],
  // ── B10 · người con (gương B, cùng phòng, ánh xanh lạnh)
  ['B10', 0, 'P19_phong_lanh', 'slow_zoom_in', d([0.45, 0.18], [0.02, 0], [0, 0.08]), () => ({ air: air(0, 0.3, LANH) }), ['wind_cold', 0, -11], 'GƯƠNG B (ánh xanh lạnh): đúng căn phòng, đúng góc máy của gương A; trước mặt ông là một người con áo gấm — sử: "giả vờ hỏi" [F11]', 'crossfade'],
  ['B10', 9, 'P20_hung_dao_hoi', 'slow_zoom_in', d([0.4, 0.16], [0, 0], [0, 0.10]), () => ({ air: air(0, 0.25, LANH) }), ['tension_hold', 0, -11], 'Trần Hưng Đạo hỏi, nét mặt khó đoán; sau lưng bóng ngai xanh lạnh [F11]'],
  ['B10', 20, 'P19_phong_lanh', 'punch_in', null, () => ({ bg_zoom: 1.35, bg_focus: [0.3, 0.4], air: air(0, 0.25, LANH) }), ['heartbeat', 0, -10], 'Máy dí vào người con đứng trước ông — "Con nghĩ sao?" [F11]'],
  // ── B11 · Quốc Tảng
  ['B11', 0, 'P21_quoc_tang_buoc_toi', 'slow_zoom_in', d([0.45, 0.18], [0.02, 0], [0, 0.08]), () => ({ air: air(0, 0.3, LANH) }), ['hall_steps', 'B11:5', -12], 'Cùng bố cục lạnh, hôm khác: Quốc Tảng bước tới một bước, chắp tay, vẻ thản nhiên [F12]'],
  ['B11', 8, 'P22_quoc_tang', 'punch_in', d([0.35], [0, 0], [0, 0.10]), () => ({ ...CHU('QUỐC TẢNG'), air: air(0, 0.2, LANH) }), ['low_boom', 0, -9], 'Chân dung Quốc Tảng: áo gấm xanh lục, trâm vàng, nói điềm nhiên; không vẽ xấu (luật kênh mục 1). Chữ thay phụ đề [F12][F19]'],
  ['B11', 11, 'P23_ong_gia_lam_ruong', 'pan_right', d([0.45, 0.16], [-0.04, 0], [0, 0.06]), () => ({ source_note: 'Tranh minh họa lời Quốc Tảng', air: air(0, 0.5, MIST) }), ['dawn_birds', 0, -13], 'Minh họa lời Quốc Tảng: ông già cày ruộng, trên trời mây thành hình ngai vàng. Không vẽ chân dung vua Tống — người nông dân chung chung [F12]'],
  ['B11', 21, 'P24_bong_ngai_sau_qt', 'slow_zoom_in', d([0.4, 0.16], [0, 0], [0, 0.10]), () => ({ air: air(0, 0.25, LANH) }), ['gong_low', 0, -10], 'Bóng ngai vàng hiện lại trên vách, lần này sau lưng Quốc Tảng — "gặp thời mà có thiên hạ" [F12]'],
  // ── B12 · rút gươm (tiếng to nhất tập)
  ['B12', 0, 'P25_rut_guom', 'punch_in', d([0.35], [0.03, 0], [0, 0.10]), (R) => ({ fx: [{ kind: 'flash', from: R(W('B12', 1)) + 4, dur: 4, color: '#E8F4FF' }, ...shake([R(W('B12', 1)) + 4, 6])], air: air(0, 0.2, LANH) }), ['sword_draw', 'B12:1', -6], 'Cận lưỡi gươm rút khỏi vỏ, ánh thép lóe — tiếng gươm là tiếng to nhất tập (vẫn dưới giọng đọc) [F13]'],
  ['B12', 3, 'P26_bong_guom', 'slow_zoom_in', d([0.4], [0, 0], [0, 0.10]), () => ({ air: air(0, 0.3, LANH) }), ['wind_cold', 0, -13], 'Bóng lưỡi gươm in lên vách, đè lên bóng ngai; ngọn đèn chao. Lời nghiêm, không gào [F13]'],
  ['B12', 12, 'P27_guom_truoc_qt', 'slow_zoom_out', d([0.45, 0.16], [0, 0], [0.10, 0]), () => ({ air: air(0, 0.25, LANH) }), ['heartbeat', 0, -10], 'Ông cầm gươm hạ thấp, nghiêm; Quốc Tảng quỳ cúi đầu, giữa hai người còn khoảng cách — "định giết con": không chém, không máu; sử không chép ai xin tha [F13]'],
  // ── B13 · lời dặn cuối đời (gương của khung 0)
  ['B13', 0, 'P28_lam_chung', 'slow_zoom_in', d([0.45, 0.18], [0, 0.02], [0, 0.08]), () => ({ source_note: 'Năm 1300', air: air(0, 0.45, MIST) }), ['temple_bell', 0, -12], 'GƯƠNG CỦA KHUNG 0, năm 1300: Trần Hưng Đạo già trên giường bệnh dặn người con quỳ bên cạnh — cùng bố cục cảnh mở đầu, nhưng vách trống, không còn bóng ngai. Chữ nhỏ "Năm 1300" [F14][F15]', 'crossfade'],
  ['B13', 5, 'P29_nap_quan_tai', 'slow_zoom_in', d([0.4], [0, 0], [0, 0.08]), () => ({ air: air(0, 0.5, MIST) }), ['coffin_lid', 'B13:5', -8], 'Cận nắp quan tài từ từ khép lại trong khói hương. Không vẽ Quốc Tảng đứng chờ (sử chỉ chép lời dặn) [F14]'],
  // ── B14 · câu đáng kể lại
  ['B14', 0, 'P30_chia_doi', 'slow_zoom_out', null, () => ({ ...CHU('CÙNG CHUYỆN NGAI VÀNG') }), ['low_boom', 0, -9], 'CÂU ĐÁNG KỂ LẠI: màn hình chia đôi — trái ánh vàng ấm (hai gia nô), phải ánh xanh lạnh (Quốc Tảng trước lưỡi gươm). Chữ thay phụ đề [F7][F11]'],
  ['B14', 4, 'P18_tay_tren_vai', 'slow_zoom_in', d([0.45, 0.16], [0, 0], [0, 0.10]), () => ({ air: air(12, 0.3, GOLD) }), ['soft_chime', 0, -12], 'Vế 1, ấm: "gia nô can, Trần Hưng Đạo rơi nước mắt" [F8][F9]'],
  ['B14', 13, 'P27_guom_truoc_qt', 'punch_in', d([0.45, 0.16], [0, 0], [0, 0.12]), () => ({ air: air(0, 0.25, LANH) }), ['sword_draw', 'B14:17', -10], 'Vế 2, lạnh: "con trai đáp, ông rút gươm" — tiếng gươm nhắc lại, nhỏ hơn [F12][F13]'],
  ['B14', { f: B.B14.end_frame }, 'P01_khung_0', 'slow_zoom_out', d([0.45, 0.18], [0, 0.02], [0.10, 0]), () => ({ air: air(10, 0.3, GOLD) }), ['lamp_wick', 0, -12], 'Không lời, sau khi câu kết dứt: máy lùi về đúng khung 0 (giường bệnh, bóng ngai trên vách) để Short vòng lại liền mạch vào câu "Cha dặn…" [F1]', 'crossfade'],
];

const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const w0of = (r) => (typeof r[1] === 'object' ? B[r[0]].words.length : r[1]);
const startOf = ([bl, w]) => (typeof w === 'object' ? w.f : w === 0 ? B[bl].start_frame : W(bl, w) - 1);
const starts = T.map((r, i) => (i === 0 ? 0 : startOf(r)));
const scenes = T.map((r, i) => {
  const [bl, , img, cam, depth, fn, sfx, note, tr] = r; const w0 = w0of(r);
  const b = B[bl], next = T[i + 1], same = next && next[0] === bl;
  const voice = b.words.slice(w0, same ? w0of(next) : b.words.length).map((w) => w.text).join(' ');
  const S0 = starts[i];
  const dur = (next ? starts[i + 1] : TOTAL) - S0;
  const R = (abs) => abs - S0;
  const tp = { subtitle_y: 0.76, ...(depth ? { depth } : {}), ...fn(R) };
  const text = tp.TEXT ?? null; delete tp.TEXT;
  const off = sfx ? (typeof sfx[1] === 'string' ? R(W(...sfx[1].split(':').map((x, k) => (k ? Number(x) : x)))) : sfx[1]) : 0;
  const ghep = img === 'P30_chia_doi';
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`, chapter: CHAP[bl], script_ref: bl,
    start_frame: S0, duration_frames: dur, start_sec: +(S0 / 30).toFixed(3), duration_sec: +(dur / 30).toFixed(3),
    template_type: 'anim_scene', template_props: tp, voice_text: voice, on_screen_text: text,
    visual_asset_prompt: IMG[img][1],
    asset: { kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: fs.existsSync(`${D}assets/broll/${img}.png`) ? 'generated' : 'todo', negative_prompt: ghep ? null : NEG, aspect_ratio: '9:16', source_license: LIC },
    camera_motion: cam, sfx_cue: sfx ? { name: sfx[0], offset_frames: off, gain_db: sfx[2] } : null, transition_in: tr ?? 'cut',
    notes: `${img.slice(0, 3)} (tham chiếu ${IMG[img][0]}) · ${note}`,
  };
});
const used = new Set(T.map((r) => r[2]));
for (const k of Object.keys(IMG)) if (!used.has(k)) console.log('⚠ ảnh không dùng', k);
sb.scenes = scenes;
sb.audio.total_frames = TOTAL;
sb.audio.total_duration_sec = +(TOTAL / 30).toFixed(3);
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, { music_file: 'assets/music/bed.wav', music_gain_db: 4 });
const nVe = [...used].filter((k) => k !== 'P30_chia_doi').length;
const hook = B.B01.words;
const vi = (f) => (f / 30).toFixed(2).replace('.', ',');
sb.gate = {
  gate: 'G3', status: 'review', approved_by: null, approved_at: null,
  notes: [
    `Claude 2026-12-16: ${scenes.length} cảnh · ${TOTAL} khung = ${vi(TOTAL)} giây (giọng ${tm.total_frames} khung + ${TAIL} khung lặng cuối) · timing measured (giọng Tony Hoang eleven_v4 đo thật, nhanh 7% để vào khung 63–65 s; chưa có tai người nghe — assets/voice/_takes/CHON.md).`,
    `Mở đầu (luật Short mục 1): cụm gây tò mò "Trần Hưng Đạo giành ngôi vua" từ khung ${hook[2].start_frame} đến khung ${hook[7].end_frame} (${vi(hook[2].start_frame)}–${vi(hook[7].end_frame)} s), đo bằng words[] của audio_timing.json; đo khoảng lặng trên file: lời dứt ở ~2,41 s. Khung 0: giường bệnh, người cha gầy nắm tay con trai trẻ, bóng ngai vàng lớn trên vách; chữ lớn GIÀNH NGÔI VUA có ngay từ khung 0, phụ đề bắt đầu từ B02. Lệch nhẹ so với kế hoạch G2: cảnh "máy lùi, bóng ngai lớn dần" bắt đầu ở 2,6 s (đầu B02) thay vì 2 s, để mỗi cảnh nằm trọn trong một khối lời.`,
    `Cấu trúc gương: P10 (ấm) và P19 (lạnh) cùng phòng, cùng góc máy; P19, P21 vẽ kèm P10 làm tham chiếu bố cục. P28 (Trần Hưng Đạo lâm chung, năm 1300) dùng lại bố cục khung 0 nhưng vách trống. Mô-típ xuyên tập: bóng ngai vàng trên vách (P01, P13, P16 tan đi, P20, P24 hiện sau lưng Quốc Tảng, P26 bị bóng gươm đè).`,
    `Cần vẽ sau G3 (Codex): ${nVe} ảnh tranh sử thi; cảnh chia đôi ở câu kết (P30) ghép bằng máy từ P18 + P27, không tốn lượt vẽ. Chương: 3 (B14 gộp vào "Người con" vì chỉ ~6 s; Short không hiện chương).`,
    'Thêm so với kịch bản G2: chữ nhỏ "Năm 1300" ở B13 [F15], dòng nhỏ "Tranh minh họa lời Quốc Tảng" ở cảnh ông già cày ruộng (B11), P09 trại quân minh họa "quyền binh trong tay". Chữ DÃ TƯỢNG · YẾT KIÊU, TIẾNG XẤU NGHÌN NĂM, THÀ CHẾT GIÀ LÀM GIA NÔ, QUỐC TẢNG, CÙNG CHUYỆN NGAI VÀNG thay phụ đề ở cảnh có cùng lời.',
    'Tiếng động mới cần tạo (ElevenLabs sfx, sau G3): lamp_wick, whisper_crowd, iron_drop, staff_steps, sword_draw, coffin_lid; còn lại dùng lại của ep28/ep31/ep34. B08 không nhạc, không tiếng động. Nhạc nền làm sau G3. Khai báo nội dung tổng hợp khi đăng: Có (giọng AI + hình AI).',
  ].join(' '),
};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── nhân vật & thứ tự vẽ ─────
fs.writeFileSync(D + '03_cast_prompts.md', `---
ep_id: ep35_da_tuong
file: 03_cast_prompts
gate: G3
note: "Nhân vật và thứ tự vẽ — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-16
---

# Nhân vật và thứ tự vẽ — ep35_da_tuong

Tập này vẽ tranh sử thi liền nhân vật (như ep28, ep31, ep34 — ngoại lệ của \`rules.md\` mục 1 đã duyệt ở G0), **không có tờ tư thế tách nền**. Giữ một nhân vật giống nhau giữa các tranh bằng ảnh tham chiếu gửi kèm (\`-i\`).

| Nhân vật | Mô tả | Tranh gốc để vẽ các tranh sau |
|---|---|---|
| Trần Hưng Đạo (trung niên) | **Cùng khuôn mặt ep28, ep31** (K1, K3): ngoài năm mươi, vai rộng, râu ngắn điểm bạc, búi tóc buộc vải sẫm, **áo chàm đen viền đồng** khoác ngoài giáp; luôn điềm tĩnh | \`ep28 P37\`, \`ep31 P35\` → P10, P14 |
| Trần Quốc Tuấn (lúc trẻ) | Cùng nét mặt nhưng khoảng hai mươi tuổi, chỉ có ria mờ, áo lụa chàm giản dị | P01 |
| Trần Hưng Đạo (lúc già) | Cùng nét mặt, khoảng bảy mươi, tóc râu bạc, gầy | P28 |
| Trần Liễu (người cha) | Ông hoàng chừng bốn mươi tuổi **bệnh nặng**: má hóp, mắt sốt, tóc rối, áo lót trắng ngà — không vẽ thành cụ già, không vẽ ác | P01 |
| Dã Tượng | **Mới**: gia nô chừng bốn mươi, **to lớn vạm vỡ**, mặt vuông tròn, **râu ngắn rậm**, **khăn nâu sẫm quấn đầu**, áo vải gai nâu dài tới gối; điềm tĩnh, trung thành. Khác Nguyễn Địa Lô (ep34: gầy, cầm cung) | P11 |
| Yết Kiêu | **Cùng khuôn mặt ep31** (K2): khoảng ba mươi, rắn rỏi, không râu, tóc búi buộc vải nâu; ở tập này mặc áo vải gai nâu của gia binh | \`ep31 P07\` → P11 |
| Người con cả | Vương tử chừng ba mươi lăm, **áo gấm xanh xám**, trâm bạc; chỉ thấy nghiêng/sau lưng, mặt chìm trong bóng (sử chép là Hưng Vũ vương, lời đọc chỉ nói "một người con") | P19 |
| Quốc Tảng | Vương tử chừng ba mươi, điển trai, tự tin, ria mỏng, **trâm vàng**, **áo gấm xanh lục** hoa văn mây vàng (không chữ); không vẽ xấu, không biếm họa | P22 |

**Thứ tự vẽ sau khi G3 được duyệt:**
1. Vẽ trước 5 tranh gốc: **P01** (khung 0: người cha + Quốc Tuấn trẻ + bóng ngai), **P11** (mặt Dã Tượng, Yết Kiêu), **P10** (gương A, kèm K3 + P11), **P22** (mặt Quốc Tảng), **P28** (Trần Hưng Đạo già). Soi mặt, trang phục, màu áo; xem khung 0 tắt tiếng có hiểu ngay không (bóng ngai phải rõ). Chưa đạt thì sửa rồi mới vẽ tiếp.
2. Vẽ **P19** (gương B) kèm P10 để giữ đúng bố cục; rồi 22 tranh còn lại, kèm tranh gốc đã đạt (cột tham chiếu trong \`03_bang_hinh_tieng_viet.md\`).
3. Ghép **P30** bằng máy: nửa trái P18 | nửa phải P27.
4. Chuyển động: \`pipelines/depth_motion.py\` (chạy trên máy, không tốn hạn mức).

- K1 = \`ep28_pham_ngu_lao/assets/broll/P37_hai_tuong_dinh_nui.png\` · K2 = \`ep31_yet_kieu_xich_bich/assets/broll/P07_yet_kieu.png\` · K3 = \`ep31_yet_kieu_xich_bich/assets/broll/P35_hung_dao_len_thuyen.png\` · K4 = \`ep34_nguyen_dia_lo/assets/broll/P26_ban_sach_den_dau.png\` (chỉ lấy ánh đèn dầu trong nhà).
- Dễ vẽ sai: AI vẽ một chiếc ngai thật trong phòng (chỉ được có **bóng** ngai trên vách); vẽ chữ Hán lên vách/bình phong; lưỡi gươm chạm người hoặc giơ cao chực chém (P27: gươm hạ thấp, giữa hai người còn khoảng cách); nước mắt chảy ròng, mặt mếu (P17: một giọt); Dã Tượng giống Nguyễn Địa Lô (phải to lớn, râu rậm, không cung); đầu bịt sắt vẽ thành mũi giáo (chỉ là chóp sắt nhỏ ở đầu gậy chống); hai lần "gương" lệch bố cục (P19, P21 phải gửi kèm P10).
`);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', `# Bảng hình tiếng Việt — ep35_da_tuong

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật. \`P..\` = tranh vẽ bằng AI (vẽ sau G3), \`P30\` = cảnh chia đôi ghép bằng máy từ P18 + P27. Cột "Tham chiếu" = ảnh gửi kèm khi vẽ để giữ mặt nhân vật, bố cục và phong cách. Chữ trên hình do máy dựng, không để AI vẽ chữ.

| Cảnh | Lúc | Dài | Lời đọc | Tranh | Tham chiếu | Thấy gì trên hình |
|---|---|---|---|---|---|---|
${scenes.map((s) => { const k = s.asset.file.slice(13, -4); return `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '*(không lời)*'} | ${k.slice(0, 3)} ${IMG[k][2]} | ${IMG[k][0]} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`; }).join('\n')}
`);

const du = scenes.map((s) => s.duration_frames);
console.log('cảnh', scenes.length, '· ảnh vẽ', nVe, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· trung bình', (du.reduce((a, b) => a + b, 0) / du.length / 30).toFixed(2), 's · tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0));
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.asset.file.slice(13, -4).padEnd(24), s.voice_text);
