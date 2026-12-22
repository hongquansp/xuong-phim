// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep34 từ mốc từng từ của giọng đọc (audio_timing.json, measured).
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/assets/_cong_cu/sb34.mjs
// Chạy lại = storyboard đổi → chốt G3 trở về review (luật 4 mục 4 STUDIO_RULES).
import fs from 'node:fs';
import { IMG, NEG } from './anh34.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const TAIL = 12; // 0,4 giây sau chữ "Lô." cho tên lắng xuống rồi mới vòng lại khung 0
const TOTAL = tm.total_frames + TAIL;
const CHAP = { B01: 'Cuộc giải người', B02: 'Cuộc giải người', B03: 'Cuộc giải người', B04: 'Cuộc giải người', B05: 'Ải Chi Lăng', B06: 'Ải Chi Lăng', B07: 'Ải Chi Lăng', B08: 'Ải Chi Lăng', B09: 'Ải Chi Lăng', B10: 'Ải Chi Lăng', B11: 'Một câu sử', B12: 'Một câu sử', B13: 'Một câu sử' };

const d = (cuts, pan, zoom, o = {}) => ({ cuts, pan, zoom, sway: 2, ...o });
const air = (embers, haze, color = '#FFB060') => ({ embers, haze, color });
const shake = (...l) => l.map(([from, dur]) => ({ kind: 'shake', from, dur }));
const sx = (name, offset_frames, gain_db) => ({ name, offset_frames, gain_db });
const MIST = '#D8DCE0', GOLD = '#FFD9A0', DUST = '#E8D2A8';
const HEAD = { caption_instant: true, caption_position: 'top', subtitles: false, TEXT: 'CHÁU VUA THEO GIẶC' }; // 3 giây đầu: một dòng chữ lớn, chưa có phụ đề (kế hoạch 0–3 s của kịch bản)

// ───── bản đồ (battle_map) — tọa độ đo trên ảnh thật M01_ban_do.png (lưới 0,1 × 0,05, 2026-12-16): đường đất chạy giữa thung lũng, chỗ hẹp nhất y 0,46–0,50, sống núi biên giới y ≈ 0,19–0,21 ─────
const ROUTE = [[0.45, 0.68], [0.465, 0.59], [0.486, 0.49], [0.483, 0.39], [0.49, 0.29], [0.48, 0.21], [0.503, 0.146], [0.52, 0.1]]; // đường dự định: lên phía bắc qua Chi Lăng, vượt biên giới
const BORDER = [[0, 0.205], [0.15, 0.188], [0.3, 0.2], [0.5, 0.205], [0.68, 0.19], [0.85, 0.2], [1, 0.195]];
const START = [0.45, 0.675], NEAR = [0.467, 0.585], GORGE = [0.487, 0.48];
const PLACES = (chiLang, bienGioi) => [{ text: 'Ải Chi Lăng', at: [0.24, 0.47], from: chiLang }, { text: 'Biên giới', at: [0.8, 0.245], from: bienGioi }];
const MAP = (o) => ({ safe_top: 0.09, legend_pos: 'tl', legend_dich: 'Đoàn giải Trần Kiện', subtitle_y: 0.76, ...o });

// Mỗi dòng: [khối, từ bắt đầu | {f: khung tuyệt đối}, ảnh, máy quay, độ sâu | null, (R) => thêm, tiếng [tên, lệch, dB] | null, ghi chú, chuyển cảnh?]
// R(khung tuyệt đối) = khung tính từ đầu cảnh.
const T = [
  // ── B01 · mở đầu: 0–1 s đoàn đuốc, 1–2 s cận mặt, 2–3 s bóng cung thủ
  ['B01', 0, 'P01_khung_0', 'slow_zoom_in', d([0.45, 0.18], [0.02, 0.03], [0, 0.12]), () => ({ ...HEAD, air: air(70, 0.35) }), ['fire_crackle', 0, -10], 'KHUNG 0, tắt tiếng vẫn hiểu: dòng đuốc giặc trong hẻm núi, ông hoàng áo đỏ ngựa trắng cúi đầu giữa đoàn, trên vách đá bóng người cầm cung ngược trăng [F1][F2]'],
  ['B01', 2, 'P02_ong_hoang_cui_mat', 'punch_in', d([0.4], [0, 0.02], [0, 0.12]), () => ({ ...HEAD, air: air(40, 0.25) }), null, 'Cận mặt ông hoàng cúi đầu, giáo và cờ xám của giặc hai bên, đúng chữ "cháu vua Trần" [F9]'],
  ['B01', 5, 'P03_bong_cung_thu', 'slow_zoom_out', d([0.45, 0.16], [0, -0.04], [0.16, 0]), () => ({ ...HEAD, air: air(30, 0.3, MIST) }), ['night_wind', 0, -10], 'Máy vút lên đỉnh vách: sau lưng một bóng người cầm cung nhìn xuống dòng đuốc — có kẻ đang bị chờ. Chưa thấy mặt'],
  // ── B02 · đoàn lên phía bắc
  ['B02', 0, 'P04_vo_ngua', 'pan_right', d([0.4], [-0.05, 0], [0, 0.08]), () => ({ air: air(60, 0.35, DUST), fx: shake([0, 20]) }), ['horse_gallop', 0, -8], 'Vó ngựa giặc nện trên đường đá, chân ngựa trắng ở giữa; phụ đề bắt đầu từ đây [F2]'],
  ['B02', 4, 'M01_ban_do', 'slow_zoom_in', null, (R) => MAP({
    arrows: [{ side: 'dich', pts: ROUTE, dash: true, from: R(W('B02', 4)), dur: R(W('B02', 9)) - R(W('B02', 4)), width: 14 }],
    dots: [{ side: 'dich', path: [[0, ...START]] }],
    borders: [{ pts: BORDER, blink: 24, from: R(W('B02', 6)) }],
    places: PLACES(R(W('B02', 5)) + 6, R(W('B02', 9))),
  }), ['mui_ten_luot', 1, -12], 'BẢN ĐỒ 1 (sa bàn đêm): chấm xanh của đoàn ở phía nam; đường nét đứt chạy lên phía bắc qua Chi Lăng, vượt vạch biên giới đỏ đang nháy. Không ghi điểm xuất phát, không ghi số km [F2][F6]'],
  // ── B03 · hồi tưởng
  ['B03', 0, 'P05_phi_ngua_ban_cung', 'pan_left', d([0.4], [0.05, 0], [0, 0.10]), (R) => ({ air: air(25, 0.15, GOLD), sfx_extra: [sx('time_whoosh', 0, -10), sx('arrow_hit_target', R(W('B03', 5)) + 4, -8)] }), ['mui_ten_luot', 'B03:4', -9], 'HỒI TƯỞNG, ánh ngày: ông hoàng phi ngựa giương cung chạm vàng, tên trúng hồng tâm — cài cho B09 [F10]', 'crossfade'],
  ['B03', 6, 'P06_giac_tran_sang', 'slow_zoom_out', d([0.45, 0.16], [0.02, 0], [0.14, 0]), () => ({ source_note: '1285', air: air(40, 0.45, DUST) }), ['distant_rumble', 0, -8], 'Quân Nguyên tràn xuống các thung lũng Đại Việt; chữ nhỏ "1285" [F1][F11]'],
  ['B03', 11, 'P07_ca_nha_ra_hang', 'slow_zoom_in', d([0.4], [0.02, 0], [0, 0.12]), () => ({ source_note: '1285', air: air(15, 0.3, DUST) }), ['gong_low', 4, -11], 'Ông hoàng quỳ trước lều tướng Nguyên (tướng chỉ là bóng tối trong lều), cung đặt xuống đất; sau lưng cả nhà, xe hòm. Lạnh, không chê bai [F1]'],
  // ── B04 · gần tới biên giới
  ['B04', 0, 'M01_ban_do', 'slow_zoom_in', null, (R) => MAP({
    arrows: [{ side: 'dich', pts: ROUTE, dash: true, from: -100, dur: 1, width: 14 }],
    dots: [{ side: 'dich', path: [[0, ...START], [R(W('B04', 2)), ...START], [R(W('B04', 5)), ...NEAR]] }],
    borders: [{ pts: BORDER, blink: 10, from: -100 }],
    places: PLACES(-100, -100),
  }), ['heartbeat', 0, -10], 'BẢN ĐỒ 2: chấm xanh trườn tới sát Chi Lăng đúng "Qua được ải Chi Lăng"; vạch biên giới nháy nhanh gấp đôi bản đồ 1 [F6][F19]'],
  // ── B05 · ải Chi Lăng
  ['B05', 0, 'P08_trai_chi_lang', 'slow_zoom_in', d([0.45, 0.16], [0, 0.03], [0, 0.14]), () => ({ caption_position: 'top', TEXT: 'ẢI CHI LĂNG', air: air(30, 0.4, MIST) }), ['wind_low', 0, -11], 'Đoàn đuốc vào thung lũng hẹp, trại gỗ ở lòng thung; chữ ẢI CHI LĂNG [F3][F6][F7]'],
  ['B05', 4, 'P09_hai_day_nui', 'slow_zoom_out', d([0.45, 0.16], [0, -0.03], [0.14, 0]), () => ({ air: air(20, 0.35, MIST) }), ['low_boom', 0, -10], 'Góc thấp: vách đá vôi bên trái, núi đất rừng rậm bên phải, đoàn giặc bé nhỏ ở giữa — đúng "giữa hai dãy núi" [F19]'],
  ['B05', 8, 'P10_nguoi_lang_giang', 'punch_in', d([0.4], [0.03, 0], [0, 0.16]), () => ({ air: air(120, 0.35), fx: shake([10, 18]), sfx_extra: [sx('army_cheer', 2, -13)] }), ['dirt_slide', 6, -8], 'Đuốc bùng khắp hai sườn núi, người Lạng Giang áo nâu ào xuống, đá lăn, cờ xám đổ. Ánh vàng đồng bên ta, xám lạnh bên giặc. Sử không nói "phục sẵn" [F3]'],
  ['B05', 14, 'P11_doan_bi_vay', 'slow_zoom_out', d([0.45, 0.15], [0, 0], [0.14, 0]), () => ({ air: air(60, 0.3) }), ['war_drum', 0, -9], 'Vòng đuốc vây kín trại; trời một bên rạng đông, một bên trăng — "suốt ngày đêm" [F6]'],
  // ── B06 · phá vây, ông hoàng giữa trận
  ['B06', 0, 'P12_pha_vay', 'punch_in', d([0.4], [0, 0.03], [0, 0.18]), () => ({ air: air(140, 0.4), fx: shake([0, 30], [40, 20]) }), ['horse_gallop', 0, -6], 'Kỵ binh giặc dồn thành mũi nhọn lao lên phá vây trong đêm [F6]'],
  ['B06', 7, 'P13_co_duoc_do', 'slow_zoom_in', d([0.4], [-0.02, 0], [0, 0.12]), () => ({ air: air(50, 0.5, '#C8C0B0') }), ['cloth_flop', 4, -9], 'Đuốc rơi, cờ đỏ đổ xuống bùn, ngựa không người chạy tán loạn: không thấy xác, không máu — "gần một nửa thuộc hạ bị giết" [F5]'],
  ['B06', 17, 'P14_ong_hoang_giua_tran', 'punch_in', d([0.4], [0.02, 0], [0, 0.14]), () => ({ air: air(120, 0.35), fx: shake([6, 14]) }), ['horse_neigh_fire', 2, -8], 'Ông hoàng ghì cương, ngựa trắng chồm lên giữa khối giáp xám; "Còn hắn" dừng một nhịp [F6]'],
  ['B06', 23, 'P15_giua_tran_nhin_tu_cao', 'slow_zoom_in', d([0.45, 0.15], [0, 0], [0, 0.16]), () => ({ air: air(60, 0.35) }), ['tension_hold', 0, -10], 'Nhìn từ trên cao: chấm áo đỏ ngựa trắng nổi bật giữa trận — như một cái đích [F6]'],
  // ── B07 · người hầu của Trần Hưng Đạo
  ['B07', 0, 'P16_vach_da_toi', 'pan_up', d([0.4, 0.15], [0, -0.06], [0, 0.08]), () => ({ source_note: 'Tranh minh họa', music: 'low', air: air(10, 0.35, MIST) }), ['wind_ascend', 0, -10], 'Máy rời trận, lướt lên vách đá tối; trên đỉnh thấp thoáng một bóng người cầm cung. Dòng nhỏ: sử không chép ông đứng đâu, vách đá là tranh minh họa [F4]'],
  ['B07', 3, 'P17_dia_lo', 'slow_zoom_in', d([0.4], [0.02, 0], [0, 0.12]), () => ({ caption_position: 'top', subtitles: false, TEXT: 'NGƯỜI HẦU CỦA TRẦN HƯNG ĐẠO', music: 'low', air: air(30, 0.3) }), ['low_boom', 0, -9], 'Lần đầu thấy mặt: người đàn ông rắn rỏi, áo nâu, khăn quấn, cung gỗ lớn, nửa mặt trong bóng. Chữ thay phụ đề (cùng một câu) [F4]'],
  // ── B08 · khoảnh khắc mạnh nhất
  ['B08', 0, 'P18_can_mat', 'punch_in', d([0.35], [0, 0], [0, 0.10]), () => ({ music: 'off', air: air(8, 0.2, MIST) }), ['heartbeat', 0, -10], 'Cận đôi mắt, dòng đuốc phản chiếu. Nhạc tắt [F4]'],
  ['B08', 3, 'P19_keo_cung', 'slow_zoom_in', d([0.4], [0.015, 0], [0, 0.10]), (R) => ({ caption_position: 'top', subtitles: false, TEXT: 'NGUYỄN ĐỊA LÔ', music: 'off', air: air(10, 0.25, MIST) }), ['bow_draw', 2, -8], 'KHOẢNH KHẮC MẠNH NHẤT: tên ông, dây cung căng dần, mọi tiếng ồn tắt, chỉ còn gió; lặng ~1,2 giây sau chữ "Lô" [F4]'],
  ['B08', { f: 993 }, 'P20_buong_day', 'punch_in', d([0.35], [0.03, 0], [0, 0.10]), () => ({ music: 'off', fx: [{ kind: 'flash', from: 4, dur: 4, color: '#E8F4FF' }, ...shake([4, 6])] }), ['bow_twang', 4, -4], 'Tiếng dây cung "phựt" (hiệu ứng, không lời) khoảng 1 giây sau chữ "Lô": dây cung bật về, mũi tên vừa rời [F4]'],
  // ── B09 · ông hoàng giỏi bắn cung chết vì cung tên của một người hầu
  ['B09', 0, 'P21_mui_ten_bay', 'pan_right', d([0.4], [-0.05, 0.02], [0, 0.08]), () => ({ air: air(60, 0.3) }), ['mui_ten_luot', 0, -6], 'Mũi tên bay chậm qua ánh đuốc, không thấy chỗ trúng; nhạc vào lại [F4]'],
  ['B09', 5, 'P22_ngua_trang_yen_trong', 'pan_right', d([0.4], [-0.05, 0], [0, 0.06]), () => ({ air: air(70, 0.45, DUST) }), ['horse_gallop', 0, -9], 'Ngựa trắng phi vụt qua, yên trống, dây cương bay — đúng "chết ngay trên lưng ngựa"; không máu [F6]'],
  ['B09', 10, 'P23_cung_vang_roi', 'slow_zoom_in', d([0.35], [0, 0], [0, 0.12]), () => ({ air: air(20, 0.2) }), ['bow_drop', 2, -8], 'Cây cung chạm vàng rơi trên đất đá — người "giỏi bắn cung" [F10]'],
  ['B09', 13, 'P24_dia_lo_ha_cung', 'slow_zoom_out', d([0.4], [0, 0], [0.10, 0]), () => ({ air: air(10, 0.25, MIST) }), ['night_wind', 0, -12], 'Đối lại: Nguyễn Địa Lô hạ cây cung gỗ mộc, điềm tĩnh — "một người hầu" [F4]'],
  // ── B10 · dừng lại ở Chi Lăng
  ['B10', 0, 'M01_ban_do', 'slow_zoom_in', null, (R) => MAP({
    arrows: [{ side: 'dich', pts: ROUTE, dash: true, from: -100, dur: 1, width: 14, fade: [R(W('B10', 9)), 20, 0.3] }],
    dots: [{ side: 'dich', path: [[0, ...NEAR], [R(W('B10', 6)), ...GORGE]], fade: [R(W('B10', 10)), 16] }],
    borders: [{ pts: BORDER, blink: 20, blink_until: R(W('B10', 6)), from: -100 }],
    marks: [{ kind: 'siege', at: GORGE, r: 0.1, from: R(W('B10', 6)), label: 'Người Lạng Giang vây đánh' }],
    places: PLACES(-100, -100),
  }), ['gong_low', 'B10:6', -9], 'BẢN ĐỒ 3: chấm xanh dừng ở Chi Lăng đúng chữ "dừng", vòng vây đỏ khép lại, chấm tắt; vạch biên giới vẫn ở phía trên, thôi nháy [F3][F6][F7][F8][F12]'],
  ['B10', 11, 'P25_duong_bien_gioi_vang', 'slow_zoom_in', d([0.45, 0.16], [0, -0.02], [0, 0.10]), () => ({ air: air(0, 0.7, MIST) }), ['wind_cold', 0, -12], 'Rạng đông: con đường lên biên giới vắng tanh — "khi còn chưa ra khỏi nước" [F12]'],
  // ── B11 · một câu sử
  ['B11', 0, 'P26_ban_sach_den_dau', 'slow_zoom_in', d([0.4, 0.15], [0, 0], [0, 0.10]), () => ({ source_note: 'Đại Việt sử ký toàn thư', air: air(15, 0.25, GOLD) }), ['lat_trang', 4, -10], 'Bàn sách dưới đèn dầu; dòng nhỏ "Đại Việt sử ký toàn thư" [F4]', 'crossfade'],
  ['B11', 7, 'P27_trang_sach_mo', 'slow_zoom_in', null, (R) => {
    const chars = '興道家奴阮地爐射鍵殺之'.split('');
    const at = [W('B11', 7), W('B11', 8) + 2, W('B11', 10), W('B11', 11) + 2, W('B11', 14), W('B11', 15), W('B11', 16), W('B11', 17), W('B11', 18), W('B11', 19), W('B11', 19) + 6].map(R);
    return {
      source_note: 'Đại Việt sử ký toàn thư',
      math: { items: [{ type: 'lines', at: [0.483, 0.19], size: 0.038, gap: 1.12, font: "SimSun, 'Microsoft JhengHei', serif", lines: chars.map((t, i) => (i >= 4 && i <= 6 ? { t, at: at[i], c: '#B3261E', glow: 'rgba(255,196,96,0.85)' } : { t, at: at[i], c: '#2A1A0E' })) }] },
    };
  }, ['shimmer', 'B11:14', -12], 'Trang sử: cột chữ Hán 興道家奴阮地爐射鍵殺之 (dựng bằng mã, chữ đúng) hiện dần theo lời; ba chữ 阮地爐 (Nguyễn Địa Lô) đỏ son, sáng lên đúng lúc đọc tên [F4]'],
  ['B11', 20, 'P26_ban_sach_den_dau', 'punch_in', null, () => ({ bg_zoom: 1.3, bg_focus: [0.74, 0.46], caption_position: 'top', TEXT: 'CHỈ MỘT LẦN', air: air(10, 0.2, GOLD) }), ['soft_chime', 'B11:23', -9], 'Chồng sách cả bộ sử, máy tiến dần vào dải lụa đỏ thò ra từ đúng một cuốn — chữ CHỈ MỘT LẦN [F15]'],
  // ── B12 · đổi họ
  ['B12', 0, 'P28_trieu_dinh', 'slow_zoom_in', d([0.45, 0.16], [0, 0.02], [0, 0.10]), () => ({ source_note: 'Năm 1289', air: air(10, 0.3, GOLD) }), ['temple_bell', 0, -11], 'Triều đình nhà Trần năm 1289, sau khi thắng giặc; dòng nhỏ "Năm 1289" (bốn năm sau 1285) [F13]'],
  ['B12', 6, 'P29_so_va_but', 'slow_zoom_in', null, () => ({ air: air(5, 0.15, GOLD) }), ['brush_stroke', 4, -9], 'Bàn tay quan triều cầm bút lông trên trang sổ [F13]'],
  ['B12', 12, 'P29_so_va_but', 'slow_zoom_in', null, (R) => ({
    bg_zoom: 1.25, bg_focus: [0.5, 0.45], caption_hidden: true, TEXT: 'TRẦN KIỆN → MAI KIỆN',
    math: { items: [
      { type: 'label', text: 'TRẦN', at: [0.33, 0.44], size: 0.07, color: '#2A1A0E', bg: 'rgba(0,0,0,0)', fade: [R(W('B12', 14)), 10] },
      { type: 'label', text: 'MAI', at: [0.33, 0.44], size: 0.07, color: '#B3261E', bg: 'rgba(0,0,0,0)', from: R(W('B12', 15)) },
      { type: 'label', text: 'KIỆN', at: [0.7, 0.44], size: 0.07, color: '#2A1A0E', bg: 'rgba(0,0,0,0)' },
    ] },
    sfx_extra: [sx('brush_stroke', R(W('B12', 15)), -8)],
  }), ['pen_strike', 'B12:14', -8], 'Trên trang sổ (chữ dựng bằng mã): "TRẦN KIỆN" — đúng chữ "thành" chữ "TRẦN" mờ đi, chữ "MAI" đỏ son hiện lên thay [F13]'],
  // ── B13 · câu đáng kể lại
  ['B13', 0, 'P30_cau_ket', 'pan_left', d([0.45, 0.16], [0.04, 0], [0, 0.06]), () => ({ bg_zoom: 1.5, bg_focus: [0.28, 0.5], air: air(5, 0.6, MIST) }), ['dawn_birds', 0, -12], 'CÂU ĐÁNG KỂ LẠI, vế 1: con ngựa trắng yên trống đứng một mình trong sương sớm — "mất cả họ vua" [F13]', 'crossfade'],
  ['B13', 8, 'P30_cau_ket', 'pan_right', d([0.45, 0.16], [-0.08, 0], [0.30, 0.04]), () => ({ air: air(40, 0.35, GOLD) }), ['hero_rise', 0, -8], 'Vế 2: máy lia sang phải và lùi ra cả bức tranh: Nguyễn Địa Lô đứng trên vách đá trong nắng vàng đồng, cung trên vai, nhìn về phía nam — "được sử ghi tên" [F4]'],
  ['B13', 18, 'P01_khung_0', 'slow_zoom_out', d([0.45, 0.18], [0.02, 0.03], [0.12, 0]), () => ({ caption_position: 'top', subtitles: false, TEXT: 'NGUYỄN ĐỊA LÔ', air: air(70, 0.35) }), ['low_boom', 0, -9], 'Đúng tên Nguyễn Địa Lô: máy hạ về hẻm núi, lùi ra đúng khung 0 (bóng cung thủ trên vách) để Short vòng lại liền mạch [F4]'],
];

const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const startOf = (r) => {
  const [bl, w] = r;
  if (typeof w === 'object' && !Array.isArray(w)) return w.f;
  return w === 0 ? B[bl].start_frame : W(bl, w) - 1;
};
const w0of = (r) => (typeof r[1] === 'object' ? B[r[0]].words.length : r[1]);
const starts = T.map((r, i) => (i === 0 ? 0 : startOf(r)));
const scenes = T.map((r, i) => {
  const [bl, , img, cam, depth, fn, sfx, note, tr] = r;
  const b = B[bl], next = T[i + 1], same = next && next[0] === bl;
  const voice = b.words.slice(w0of(r), same ? w0of(next) : b.words.length).map((w) => w.text).join(' ');
  const S0 = starts[i];
  const dur = (next ? starts[i + 1] : TOTAL) - S0;
  const R = (abs) => abs - S0;
  const isMap = img.startsWith('M');
  const tp = { ...(isMap ? {} : { subtitle_y: 0.76 }), ...(depth ? { depth } : {}), ...fn(R) };
  const text = tp.TEXT ?? null; delete tp.TEXT;
  const off = sfx ? (typeof sfx[1] === 'string' ? R(W(...sfx[1].split(':').map((x, k) => (k ? Number(x) : x)))) + 0 : sfx[1]) : 0;
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`, chapter: CHAP[bl], script_ref: bl,
    start_frame: S0, duration_frames: dur, start_sec: +(S0 / 30).toFixed(3), duration_sec: +(dur / 30).toFixed(3),
    template_type: isMap ? 'battle_map' : 'anim_scene', template_props: tp, voice_text: voice, on_screen_text: text,
    visual_asset_prompt: IMG[img][1],
    asset: { kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: fs.existsSync(`${D}assets/broll/${img}.png`) ? 'generated' : 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: LIC },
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

const nImg = used.size;
const hook = B.B01.words;
sb.gate = {
  gate: 'G3', status: 'review', approved_by: null, approved_at: null,
  notes: [
    `Claude 2026-12-16: ${scenes.length} cảnh · ${TOTAL} khung = ${(TOTAL / 30).toFixed(2).replace('.', ',')} giây (giọng ${tm.total_frames} khung + ${TAIL} khung lặng cuối cho tên lắng xuống) · timing measured (giọng Tony Hoang eleven_v4 đo thật; chưa có tai người nghe).`,
    `Mở đầu (luật Short mục 1): cụm gây tò mò "cháu vua Trần, theo giặc Nguyên" từ khung ${hook[2].start_frame} đến khung ${hook[7].end_frame} (${(hook[2].start_frame / 30).toFixed(2).replace('.', ',')}–${(hook[7].end_frame / 30).toFixed(2).replace('.', ',')} s), đo bằng words[] của audio_timing.json; đo khoảng lặng trên file: lời dứt ở ~2,94 s. Lượt đọc B01 cũ (s104) nói xong ở ~3,23 s nên khi dựng storyboard đã thu lại riêng B01 (lượt r11: máy đọc liền "cháu vua Trần theo giặc Nguyên", lời và phụ đề giữ nguyên) — assets/voice/_takes/CHON.md. Khung 0: hẻm núi đêm, dòng đuốc giặc, ông hoàng áo đỏ ngựa trắng cúi đầu, bóng người cầm cung trên vách đá ngược trăng; chữ lớn CHÁU VUA THEO GIẶC có ngay từ khung 0, phụ đề bắt đầu từ B02.`,
    `Cần vẽ sau G3 (Codex): ${nImg} ảnh = 30 tranh sử thi + 1 bản đồ nền (vẽ một lần, dùng cho 3 cảnh bản đồ). Bản đồ: chấm xanh (đoàn giải người), đường dự định nét đứt, vạch biên giới đỏ nháy, vòng vây đỏ — khuôn battle_map thêm dots/borders/dash (2026-12-16). Hai cảnh chữ dựng bằng mã: cột chữ Hán trong trang sử (B11) và TRẦN → MAI (B12).`,
    'Thêm so với kịch bản G2: dòng nhỏ "Năm 1289" ở B12 [F13], dòng "Tranh minh họa" ở cảnh vách đá đầu tiên (B07), B11 dùng dải lụa đỏ đánh dấu đúng một cuốn trong chồng sách cho ý "chỉ nhắc tên ông đúng một lần". Chữ NGƯỜI HẦU CỦA TRẦN HƯNG ĐẠO và NGUYỄN ĐỊA LÔ thay phụ đề ở cảnh có cùng lời.',
    'Tiếng động mới cần tạo (ElevenLabs sfx, sau G3): bow_draw, bow_twang, bow_drop, arrow_hit_target; còn lại dùng lại của các tập trước. Nhạc nền làm sau G3. Khai báo nội dung tổng hợp khi đăng: Có (giọng AI + hình AI).',
  ].join(' '),
};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── nhân vật & thứ tự vẽ ─────
fs.writeFileSync(D + '03_cast_prompts.md', `---
ep_id: ep34_nguyen_dia_lo
file: 03_cast_prompts
gate: G3
note: "Nhân vật và thứ tự vẽ — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-16
---

# Nhân vật và thứ tự vẽ — ep34_nguyen_dia_lo

Tập này vẽ tranh sử thi liền nhân vật (như ep28, ep31 — ngoại lệ của \`rules.md\` mục 1 đã duyệt ở G0), **không có tờ tư thế tách nền**. Giữ một nhân vật giống nhau giữa các tranh bằng ảnh tham chiếu gửi kèm (\`-i\`).

| Nhân vật | Mô tả | Tranh gốc để vẽ các tranh sau |
|---|---|---|
| Nguyễn Địa Lô | Gia nô khoảng ba mươi lăm tuổi, gầy rắn, da nâu sạm, râu ngắn tỉa gọn, **khăn nâu quấn đầu**, áo vải nâu dài tới gối, thắt lưng sẫm, **cung gỗ mộc lớn**, ống tên tre sau lưng; luôn điềm tĩnh. Không theo vai diễn cải lương hay phim nào | P17 |
| Trần Kiện | Ông hoàng nhà Trần khoảng hai mươi lăm tuổi, **áo gấm đỏ thẫm** hoa văn mây vàng (không chữ), búi tóc cài trâm vàng, **cung chạm vàng**, **ngựa trắng** đệm yên đỏ; vẻ căng thẳng, xấu hổ — không vẽ xấu xí, không làm trò cười | P02 |
| Kỵ binh Nguyên | Mũ lông, giáp vảy **xám thép**, cờ xám trơn — đối thủ đáng gờm, không biếm họa | \`ep31 P37\` |
| Người Lạng Giang | Áo nâu, chàm, khăn hoặc nón tre, nỏ, giáo, đuốc; ánh lửa vàng đồng | P10 |

**Thứ tự vẽ sau khi G3 được duyệt:**
1. Vẽ trước 4 tranh gốc: **P02** (mặt Trần Kiện), **P17** (mặt Nguyễn Địa Lô), **P01** (khung 0, kèm P02 + P17), **M01** (bản đồ). Soi mặt, trang phục, màu áo, và xem khung 0 tắt tiếng có hiểu ngay không; bản đồ có đúng thung lũng hẹp ở giữa, dãy núi biên giới ngang phía trên, không chữ, không mũi tên. Chưa đạt thì sửa rồi mới vẽ tiếp.
2. Vẽ 27 tranh còn lại, kèm tranh gốc đã đạt (cột tham chiếu trong \`03_bang_hinh_tieng_viet.md\`).
3. Đo tọa độ trên bản đồ thật rồi khớp đường đi, chấm, vạch biên giới, vòng vây; đo trang sách (P27) và trang sổ (P29) rồi đặt chữ dựng bằng mã.
4. Chuyển động: \`pipelines/depth_motion.py\` (chạy trên máy, không tốn hạn mức).

- K1 = \`ep28_pham_ngu_lao/assets/broll/P16_dem_danh_nguyen.png\` · K2 = \`ep31_yet_kieu_xich_bich/assets/broll/P37_ky_binh_toi_ben.png\` · K3 = \`ep28_pham_ngu_lao/assets/broll/P37_hai_tuong_dinh_nui.png\` (chỉ lấy phong cách vẽ, không lấy mặt người).
- Dễ vẽ sai: AI tự vẽ chữ Hán lên trang sách/sổ (P26, P27, P29 phải để trống), mũi tên cắm vào người (cấm — B09 chỉ thấy mũi tên bay và yên ngựa trống), ông hoàng mặc màu khác đỏ, Nguyễn Địa Lô thiếu khăn nâu hoặc cầm cung chạm vàng (cung của ông là gỗ mộc).
`);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', `# Bảng hình tiếng Việt — ep34_nguyen_dia_lo

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật. \`P..\` = tranh vẽ bằng AI (vẽ sau G3), \`M01\` = bản đồ nền (chấm, đường đi, biên giới, chữ do máy vẽ). Cột "Tham chiếu" = ảnh gửi kèm khi vẽ để giữ mặt nhân vật và phong cách.

| Cảnh | Lúc | Dài | Lời đọc | Tranh | Tham chiếu | Thấy gì trên hình |
|---|---|---|---|---|---|---|
${scenes.map((s) => { const k = s.asset.file.slice(13, -4); return `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '*(không lời — tiếng dây cung)*'} | ${k.slice(0, 3)} ${IMG[k][2]} | ${IMG[k][0]} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`; }).join('\n')}
`);

const du = scenes.map((s) => s.duration_frames);
console.log('cảnh', scenes.length, '· ảnh', nImg, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· trung bình', (du.reduce((a, b) => a + b, 0) / du.length / 30).toFixed(2), 's · tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0));
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.asset.file.slice(13, -4).padEnd(28), s.voice_text);
