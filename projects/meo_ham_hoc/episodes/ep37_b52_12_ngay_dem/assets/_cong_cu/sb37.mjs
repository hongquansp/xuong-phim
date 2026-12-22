// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep37 từ mốc từng từ của giọng đọc (audio_timing.json, measured) — theo sb35.mjs.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep37_b52_12_ngay_dem/assets/_cong_cu/sb37.mjs
// Chạy lại = storyboard đổi → chốt G3 trở về review (luật 4 mục 4 STUDIO_RULES).
import fs from 'node:fs';
import { IMG, NEG } from './anh37.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep37_b52_12_ngay_dem/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const TAIL = 18; // 0,6 giây sau chữ "Tiệp.": ảnh thật giữ nguyên rồi Short vòng lại liền mạch vào câu mở (cùng ảnh)
const TOTAL = tm.total_frames + TAIL;
// Chương (Short không hiện chương): 4 nhãn như kịch bản; B14 thuộc "Hôm nay"
const CHAP = { B01: 'Hôm nay', B02: 'Đêm ấy', B03: 'Đêm ấy', B04: 'Đêm ấy', B05: 'Đêm ấy', B06: 'Đêm ấy', B07: 'Đêm ấy', B08: 'Đêm ấy', B09: 'Đêm ấy', B10: 'Vì sao đặc biệt', B11: 'Vì sao đặc biệt', B12: 'Hôm nay', B13: 'Hôm nay', B14: 'Hôm nay' };
const PHOTO = new Set(['P01_ho_hom_nay', 'P18_xac_can', 'P19_bia_di_tich']);
const NGUON = 'Ảnh: Pdhadam · Wikimedia Commons · CC BY-SA 4.0';

const d = (cuts, pan, zoom, o = {}) => ({ cuts, pan, zoom, sway: 2, ...o });
const air = (embers, haze, color = '#FFB060') => ({ embers, haze, color });
const shake = (...l) => l.map(([from, dur]) => ({ kind: 'shake', from, dur }));
const sx = (name, offset_frames, gain_db) => ({ name, offset_frames, gain_db });
const LUA = '#FFB060', TRANG = '#E8EEF8', NGAY = '#FFF4D8';
const HEAD = { caption_instant: true, caption_position: 'top', subtitles: false, TEXT: 'B-52 GIỮA PHỐ', source_note: NGUON, source_note_y: 0.7 }; // 3 giây đầu: một dòng chữ lớn, chưa phụ đề (kế hoạch 0–3 s)
const CHU = (TEXT) => ({ caption_position: 'top', subtitles: false, TEXT }); // chữ thay phụ đề ở cảnh có cùng lời
const CHU_NHO = (note) => ({ source_note: note }); // dòng chữ nhỏ, vẫn có phụ đề

// Mỗi dòng: [khối, từ bắt đầu, ảnh, máy quay, độ sâu | null, (R) => thêm, tiếng [tên, lệch | 'Bxx:từ', dB] | null, ghi chú, chuyển cảnh?]
const T = [
  // ── B01 · khung 0: ảnh thật hôm nay
  ['B01', 0, 'P01_ho_hom_nay', 'slow_zoom_in', d([0.45, 0.2], [0, 0.02], [0, 0.08]), () => ({ ...HEAD }), ['city_today', 0, -14], 'KHUNG 0, ẢNH THẬT 2023, tắt tiếng vẫn hiểu: khúc thân máy bay xám và cặp bánh nhô giữa mặt hồ, quanh là nhà ống [F6][F15]'],
  ['B01', 5, 'P01_ho_hom_nay', 'punch_in', null, () => ({ ...HEAD, bg_zoom: 1.35, bg_focus: [0.42, 0.62] }), ['low_boom', 0, -10], 'Máy tiến sát khúc thân và cặp bánh — "giữa phố Hà Nội" [F6][F15]'],
  // ── B02 · về đêm 1972, cùng góc hồ
  ['B02', 0, 'P02_ho_dem_1972', 'slow_zoom_in', d([0.45, 0.18], [0, 0.02], [0, 0.08]), () => ({ ...CHU_NHO('Đêm 27/12/1972'), air: air(0, 0.4, TRANG) }), ['siren_far', 0, -12], 'Ảnh thật hòa dần thành tranh: cùng góc hồ nhưng là đêm 1972 — mái ngói, mái lá thấp, đèn pha quét trời; phụ đề bắt đầu từ đây [F1][F5]', 'crossfade'],
  ['B02', 7, 'P02_ho_dem_1972', 'punch_in', null, () => ({ ...CHU_NHO('Đêm 27/12/1972'), bg_zoom: 1.3, bg_focus: [0.5, 0.25], air: air(0, 0.35, TRANG) }), ['jet_drone', 0, -12], 'Máy ngước lên bầu trời có đèn pha đan chéo — "sau khi trúng tên lửa" (chưa lộ cú nổ) [F1]'],
  // ── B03 · B-52 trên mái làng
  ['B03', 0, 'P03_b52_tren_lang', 'slow_zoom_out', d([0.4, 0.16], [0, -0.02], [0.1, 0]), () => ({ ...CHU_NHO('Theo lời nhân chứng'), air: air(0, 0.3, TRANG) }), ['jet_drone', 0, -9], 'Chiếc B-52 khổng lồ (không phù hiệu) lướt ngay trên mái làng, bụng đen, khoang bom đóng [F13]'],
  // ── B04 · 12 ngày đêm
  ['B04', 0, 'P04_doi_hinh', 'pan_right', d([0.45, 0.16], [-0.03, 0], [0, 0.06]), () => ({ ...CHU('12 NGÀY ĐÊM'), air: air(6, 0.35, LUA) }), ['war_drum', 0, -11], 'Toàn cảnh trời Hà Nội: nhiều vệt B-52, đèn pha, đạn phòng không, lửa xa — điểm neo "mười hai ngày đêm". Chữ thay phụ đề (cùng lời) [F4]'],
  // ── B05 · trận địa → cabin → phóng
  ['B05', 0, 'P05_tran_dia', 'slow_zoom_in', d([0.45, 0.18], [0.02, 0], [0, 0.08]), () => ({ ...CHU('TIỂU ĐOÀN 72'), air: air(0, 0.35, TRANG) }), ['tension_hold', 0, -11], 'Trận địa tên lửa đêm: ba quả trên bệ chĩa lên trời, bộ đội nhỏ chạy giữa các bệ; rồi lặng [ngừng] trước chữ "Phóng". Chữ thay phụ đề [F1]'],
  ['B05', 5, 'P07_phong', 'punch_in', d([0.35], [0, 0.02], [0, 0.12]), (R) => ({ fx: [{ kind: 'flash', from: R(B.B05.words[5].end_frame), dur: 5, color: '#FFF2C0' }, ...shake([R(B.B05.words[5].end_frame) + 2, 8]), { kind: 'flash', from: R(B.B06.start_frame) - 24, dur: 6, color: '#FFE0B0' }], air: air(30, 0.5, LUA), sfx_extra: [sx('explosion_big', R(B.B06.start_frame) - 24, -8)] }), ['missile_launch', B.B05.words[5].end_frame - B.B05.words[5].start_frame + 1, -7], '"Phóng": tên lửa rời bệ, lửa vàng trắng, khói cuộn — tiếng phóng là tiếng to nhất tập (vẫn dưới giọng) [F1]'],
  // ── B06 · khoảnh khắc mạnh nhất
  ['B06', 0, 'P08_no', 'punch_in', d([0.35], [0, 0], [0, 0.1]), () => ({ air: air(40, 0.4, LUA) }), ['fire_crackle', 0, -16], 'Quả cầu lửa nổ ngay cánh chiếc B-52 — "Một tiếng nổ rất to" (lời bà Hiền) [F11]'],
  ['B06', 5, 'P09_than_chay', 'slow_zoom_in', d([0.45, 0.16], [0, 0.03], [0, 0.1]), () => ({ air: air(50, 0.45, LUA) }), ['debris_whoosh', 0, -16], 'Khối thân máy bay bốc cháy lao xuống phía cái hồ nhỏ giữa làng [F1]'],
  ['B06', 10, 'P10_mat_ho_lua', 'slow_zoom_out', d([0.45, 0.18], [0, 0], [0.12, 0]), (R) => ({ fx: shake([R(W('B06', 12)), 6]), air: air(35, 0.5, LUA), music: 'off', sfx_extra: [sx('fire_crackle', R(W('B06', 13)) + 8, -12)] }), ['water_splash', 'B06:12', -6], 'KHOẢNH KHẮC MẠNH NHẤT: khối thân rơi trúng giữa hồ, nước bắn tung, lửa trên mặt nước, nhà quanh hồ vẫn đứng — rồi lặng 1 giây, nhạc tắt, chỉ còn tiếng lửa [F1]'],
  // ── B07 · cô dân quân
  ['B07', 0, 'P11_co_dan_quan', 'slow_zoom_in', d([0.4, 0.16], [0.02, 0], [0, 0.08]), () => ({ ...CHU_NHO('Đoàn Thị Hiền, 19 tuổi'), air: air(12, 0.3, LUA) }), ['fire_crackle', 0, -14], 'Cô dân quân trẻ bên bờ hồ, ánh lửa hắt lên mặt (vẽ theo khuôn chung, không giống mặt người thật) [F11]'],
  ['B07', 12, 'P12_nhin_ra', 'slow_zoom_in', d([0.45, 0.18], [0, 0.02], [0, 0.08]), () => ({ air: air(12, 0.35, LUA) }), ['villagers_murmur', 0, -14], 'Qua vai cô: xác máy bay cháy giữa hồ, mái nhà quanh hồ vẫn nguyên, người làng cầm đèn đi ra [F11][F14]'],
  // ── B08 · "Rất may"
  ['B08', 0, 'P13_nhe_nhom', 'slow_zoom_in', d([0.35], [0, 0], [0, 0.08]), () => ({ air: air(8, 0.25, LUA) }), ['soft_chime', 4, -13], 'Cận gương mặt cô dân quân nhẹ nhõm — "Rất may," cô kể [F11]'],
  ['B08', 4, 'P12_nhin_ra', 'punch_in', null, () => ({ bg_zoom: 1.3, bg_focus: [0.5, 0.42], air: air(10, 0.3, LUA) }), null, 'Máy tiến sát xác máy bay cháy giữa mặt hồ — "nó rơi giữa hồ" [F11]'],
  // ── B09 · mảnh rơi trúng nhà
  ['B09', 0, 'P14_manh_tren_mai', 'slow_zoom_in', d([0.45, 0.16], [0, 0.02], [0, 0.08]), () => ({ air: air(25, 0.45, LUA) }), ['fire_crackle', 0, -14], 'Ngoài phố: một mảnh kim loại cháy đỏ trên mái ngôi nhà ba tầng, khói bốc; không vẽ người bị thương [F12]'],
  ['B09', 9, 'P14_manh_tren_mai', 'punch_in', null, () => ({ bg_zoom: 1.35, bg_focus: [0.5, 0.36], air: air(20, 0.4, LUA) }), ['metal_crash', 0, -9], 'Máy tiến sát mảnh kim loại trên mái — "rơi trúng một ngôi nhà" [F12]'],
  // ── B10 · duy nhất, cuối cùng
  ['B10', 0, 'P15_tren_cao', 'slow_zoom_in', d([0.45, 0.2], [0, 0], [0, 0.1]), () => ({ ...CHU_NHO('Theo báo Nhân Dân'), air: air(0, 0.3, LUA) }), ['wind_low', 0, -12], 'Nhìn từ trên cao: giữa nội thành chỉ một điểm lửa trong cái hồ nhỏ, lửa khác ở xa ngoại thành — thay cho bản đồ (bản đồ AI dễ sai vị trí) [F2]', 'crossfade'],
  ['B10', 8, 'P15_tren_cao', 'punch_in', null, () => ({ ...CHU('DUY NHẤT TRONG NỘI THÀNH'), bg_zoom: 1.4, bg_focus: [0.5, 0.42], air: air(0, 0.25, LUA) }), ['low_boom', 0, -10], 'Máy dí vào điểm lửa duy nhất. Chữ thay phụ đề (cùng lời) [F2]'],
  ['B10', 16, 'P16_troi_trong', 'slow_zoom_out', d([0.45, 0.18], [0, -0.02], [0.1, 0]), () => ({ ...CHU('CHIẾC CUỐI CÙNG Ở HÀ NỘI'), air: air(0, 0.3, TRANG) }), ['tension_hold', 0, -12], 'Bầu trời đêm Hà Nội trống dần, đèn pha cuối cùng quét trời không còn máy bay. Chữ thay phụ đề [F3]'],
  // ── B11 · rạng sáng
  ['B11', 0, 'P17_rang_sang', 'pan_left', d([0.45, 0.16], [0.03, 0], [0, 0.06]), () => ({ air: air(0, 0.5, NGAY) }), ['dawn_birds', 0, -12], 'Rạng sáng: mái ngói Hà Nội trong sương, không còn tiếng máy bay — "Hai ngày sau, Mỹ tuyên bố chấm dứt chiến dịch ném bom ấy"; không hiện ngày [F3][F4]'],
  // ── B12 · hôm nay: ảnh thật, cận
  ['B12', 0, 'P18_xac_can', 'slow_zoom_in', d([0.45, 0.18], [0, 0.02], [0, 0.08]), () => ({ ...CHU_NHO(NGUON) }), ['city_today', 0, -13], 'Quay về hôm nay, ẢNH THẬT: cận khúc thân máy bay trong hồ [F6][F15]', 'crossfade'],
  ['B12', 8, 'P19_bia_di_tich', 'punch_in', null, () => ({ ...CHU_NHO(NGUON), bg_zoom: 1.6, bg_focus: [0.36, 0.62] }), null, 'ẢNH THẬT (khung có cột đài kỷ niệm): máy dí sát cặp bánh máy bay giữa mặt hồ — "và cặp bánh" [F6][F15]'],
  // ── B13 · vì sao còn đó
  ['B13', 0, 'P19_bia_di_tich', 'slow_zoom_out', d([0.4, 0.16], [0, 0], [0.08, 0]), () => ({ ...CHU_NHO(NGUON) }), ['soft_chime', 0, -13], 'ẢNH THẬT: cột đài kỷ niệm màu đỏ bên hồ, cặp bánh — "di tích quốc gia" [F7][F15]'],
  ['B13', 12, 'P20_ho_can', 'slow_zoom_in', d([0.45, 0.18], [0.02, 0], [0, 0.08]), () => ({ ...CHU_NHO('Năm 2021'), air: air(0, 0.2, NGAY) }), ['mud_buckets', 0, -12], 'Tranh: năm 2021 hồ hút cạn, công nhân múc bùn vào xô, lọc mảnh kim loại rỉ [F8]'],
  ['B13', 24, 'P21_banh_trong_lan', 'slow_zoom_in', d([0.4], [0, 0], [0, 0.1]), () => ({ ...CHU_NHO('Năm 2021'), air: air(0, 0.3, NGAY) }), null, 'Cặp bánh máy bay đặt trong lán, chờ bảo dưỡng — "tìm lại mảnh của nó" [F8]'],
  // ── B14 · câu đáng kể lại, quay về khung 0
  ['B14', 0, 'P10_mat_ho_lua', 'slow_zoom_out', d([0.45, 0.18], [0, 0], [0.1, 0]), () => ({ air: air(20, 0.4, LUA) }), ['fire_crackle', 0, -14], 'CÂU ĐÁNG KỂ LẠI, vế 1: nhắc lại khoảnh khắc 1972 — khối thân cháy giữa hồ [F3][F6]', 'crossfade'],
  ['B14', 13, 'P01_ho_hom_nay', 'slow_zoom_out', d([0.45, 0.2], [0, 0.02], [0.1, 0]), () => ({ ...CHU('VẪN NẰM GIỮA PHỐ'), source_note: NGUON, source_note_y: 0.7 }), ['city_today', 0, -12], 'CÂU ĐÁNG KỂ LẠI, vế 2 trên đúng ảnh thật của khung 0, máy lùi chậm cho thấy nhà dân quanh hồ. Chữ thay phụ đề [F6][F15]', 'crossfade'],
  ['B14', { f: B.B14.end_frame }, 'P01_ho_hom_nay', 'slow_zoom_in', d([0.45, 0.2], [0, 0.02], [0, 0.04]), () => ({ ...HEAD }), null, 'Không lời, sau khi câu kết dứt: giữ ảnh thật như khung 0 (cùng chữ B-52 GIỮA PHỐ) để Short vòng lại liền mạch vào câu mở [F15]'],
];

const LIC_AI = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const LIC_PHOTO = 'Wikimedia Commons, "B52 wreckage, Hữu Tiệp Lake, Hanoi", Pdhadam, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) — đã cắt khung dọc; ghi nguồn trên hình và trong mô tả';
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
  const photo = PHOTO.has(img), ext = photo ? 'jpg' : 'png';
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`, chapter: CHAP[bl], script_ref: bl,
    start_frame: S0, duration_frames: dur, start_sec: +(S0 / 30).toFixed(3), duration_sec: +(dur / 30).toFixed(3),
    template_type: 'anim_scene', template_props: tp, voice_text: voice, on_screen_text: text,
    visual_asset_prompt: IMG[img][1],
    asset: { kind: photo ? 'stock' : 'ai_image', generator: photo ? 'other' : 'other', file: `assets/broll/${img}.${ext}`, status: fs.existsSync(`${D}assets/broll/${img}.${ext}`) ? 'generated' : 'todo', negative_prompt: photo ? null : NEG, aspect_ratio: '9:16', source_license: photo ? LIC_PHOTO : LIC_AI },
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
const OLD_GATE = sb.gate; // giữ chốt đã duyệt khi chạy lại chỉ để cập nhật trạng thái ảnh (đặt LAI_REVIEW=1 khi nội dung cảnh đổi)
const nVe = [...used].filter((k) => !PHOTO.has(k)).length;
const hook = B.B01.words;
const vi = (f) => (f / 30).toFixed(2).replace('.', ',');
const NEW_GATE = {
  gate: 'G3', status: 'review', approved_by: null, approved_at: null,
  notes: [
    `Claude 2026-12-17: ${scenes.length} cảnh · ${TOTAL} khung = ${vi(TOTAL)} giây (giọng ${tm.total_frames} khung + ${TAIL} khung lặng cuối) · timing measured (giọng Tony Hoang eleven_v4 đo thật; chọn lượt đọc bằng Whisper large-v3 — assets/voice/_takes/CHON.md; chưa có tai người nghe).`,
    `Mở đầu (luật Short mục 1): cụm gây tò mò "Xác B-52 nằm giữa hồ" từ khung ${hook[0].start_frame} đến khung ${hook[4].end_frame} (${vi(hook[0].start_frame)}–${vi(hook[4].end_frame)} s), cả câu tới khung ${hook[hook.length - 1].end_frame} (${vi(hook[hook.length - 1].end_frame)} s), đo bằng words[] của audio_timing.json. Khung 0 là ẢNH THẬT hồ Hữu Tiệp 2023 (Commons, Pdhadam, CC BY-SA 4.0, đã cắt khung dọc); chữ lớn B-52 GIỮA PHỐ có ngay từ khung 0, dòng nguồn ảnh chữ nhỏ; phụ đề bắt đầu từ B02.`,
    'Đổi so với kịch bản G2: bỏ bản đồ 2 giây ở B10, thay bằng tranh nhìn từ trên cao (một điểm lửa giữa nội thành, lửa khác ở xa ngoại thành) — bản đồ vẽ bằng AI dễ sai vị trí hồ. Thêm chữ nhỏ "Năm 2021" ở hai cảnh tu bổ (B13) [F8]. Chữ 12 NGÀY ĐÊM, TIỂU ĐOÀN 72, DUY NHẤT TRONG NỘI THÀNH, CHIẾC CUỐI CÙNG Ở HÀ NỘI, VẪN NẰM GIỮA PHỐ thay phụ đề ở cảnh có cùng lời.',
    `Cần vẽ sau G3 (Codex): ${nVe} tranh sử thi; 3 khung ảnh thật (P01, P18, P19) đã có, cắt từ 2 ảnh Commons. Vòng lặp: cảnh cuối giữ đúng ảnh và chữ của khung 0.`,
    'Tiếng động cần tạo sau G3 (ElevenLabs sfx): city_today, siren_far, jet_drone, missile_launch, explosion_big, debris_whoosh, water_splash, fire_crackle, villagers_murmur, metal_crash, mud_buckets; dùng lại: low_boom, war_drum, soft_chime, tension_hold (ep28/ep34/ep35), wind_low, dawn_birds. Sau cú rơi xuống hồ (B06) nhạc tắt, lặng 1 giây. Nhạc nền làm sau G3. Khai báo nội dung tổng hợp khi đăng: Có (giọng AI + tranh AI); ghi nguồn ảnh Commons trong mô tả.',
    'Cảnh báo validate giữ lại có chủ đích: S008 "Phóng" 0,83 s (cắt nhanh đúng tiếng phóng), S023 0,97 s (máy tiến sát cặp bánh), S029 0,63 s (khung lặng cuối để Short vòng lại); mọi cảnh là anim_scene như ep35 (tranh có chiều sâu), không outro_cta vì Short không có lời kêu gọi.',
  ].join(' '),
};
sb.gate = OLD_GATE?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLD_GATE : NEW_GATE;
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── nhân vật & thứ tự vẽ ─────
fs.writeFileSync(D + '03_cast_prompts.md', `---
ep_id: ep37_b52_12_ngay_dem
file: 03_cast_prompts
gate: G3
note: "Nhân vật và thứ tự vẽ — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-17
---

# Nhân vật và thứ tự vẽ — ep37_b52_12_ngay_dem

Tập này vẽ tranh sử thi liền nhân vật (ngoại lệ của \`rules.md\` mục 1 đã duyệt ở G0), **không có tờ tư thế tách nền**. Không có nhân vật chính có thật được vẽ mặt.

| Nhân vật / vật | Mô tả | Tranh gốc |
|---|---|---|
| Chiếc B-52 | Máy bay ném bom phản lực dáng B-52D: thân dài mảnh, cánh cao xuôi, **8 động cơ trong 4 cụm đôi**, đuôi đứng rất cao, **bụng và hông đen bóng**, lưng rằn ri; **không phù hiệu, không số** | P03 → P04, P08, P09 |
| Cô dân quân | **Vẽ theo khuôn chung, không giống mặt bà Đoàn Thị Hiền** (luật kênh mục 1: người thật thời hiện đại không dựng hình giống mặt): cô gái khoảng 19, tóc tết, áo nâu nhạt, quần sẫm, mũ rơm phủ lá ngụy trang, súng khoác vai | P11 → P12, P13 |
| Bộ đội tên lửa | Quân phục xanh, mũ cối, chỉ thấy nhỏ, sau lưng hoặc nghiêng, mặt khuất bóng | P05, P06, P07 |
| Cái hồ | Cùng góc máy với ảnh thật P01; năm 1972 quanh hồ là mái ngói, mái lá thấp | P01 (ảnh) → P02 → P10, P12 |

**Thứ tự vẽ sau khi G3 được duyệt:**
1. Vẽ trước 3 tranh gốc: **P02** (hồ đêm 1972, kèm ảnh thật P01 để giữ góc), **P03** (chiếc B-52 — soi kỹ 8 động cơ 4 cụm, bụng đen, không phù hiệu), **P11** (cô dân quân). Chưa đạt thì sửa rồi mới vẽ tiếp.
2. Vẽ 15 tranh còn lại, kèm tranh gốc đã đạt (cột tham chiếu trong \`03_bang_hinh_tieng_viet.md\`).
3. Chuyển động: \`pipelines/depth_motion.py\` (chạy trên máy, không tốn hạn mức) — cả ba khung ảnh thật cũng có chiều sâu nhẹ.

- K1 = \`ep31_yet_kieu_xich_bich/assets/broll/P20_dong_loat_boc_lua.png\` (chỉ lấy phong cách tranh sử thi đêm có lửa).
- Dễ vẽ sai: máy bay cánh quạt hay máy bay chở khách thay cho B-52 (phải 8 động cơ phản lực, 4 cụm đôi); vẽ sao, cờ, chữ trên máy bay; vẽ cả chiếc máy bay nguyên vẹn nằm trong hồ ở cảnh hôm nay (thật ra chỉ còn khúc thân và cặp bánh — tranh P20, P21 phải giống ảnh thật P18); nhà cao tầng hiện đại trong cảnh 1972; người bị thương, phi công nhảy dù.
`);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', `# Bảng hình tiếng Việt — ep37_b52_12_ngay_dem

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật. \`P01\`, \`P18\`, \`P19\` = **ảnh chụp thật** (Wikimedia Commons, Pdhadam, CC BY-SA 4.0, đã cắt khung dọc). Các \`P..\` khác = tranh vẽ bằng AI (vẽ sau G3). Cột "Tham chiếu" = ảnh gửi kèm khi vẽ. Chữ trên hình do máy dựng, không để AI vẽ chữ.

| Cảnh | Lúc | Dài | Lời đọc | Hình | Tham chiếu | Thấy gì trên hình |
|---|---|---|---|---|---|---|
${scenes.map((s) => { const k = s.asset.file.slice(13).replace(/\.(png|jpg)$/, ''); return `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '*(không lời)*'} | ${k.slice(0, 3)} ${IMG[k][2]} | ${IMG[k][0]} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`; }).join('\n')}
`);

const du = scenes.map((s) => s.duration_frames);
console.log('cảnh', scenes.length, '· tranh vẽ', nVe, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· trung bình', (du.reduce((a, b) => a + b, 0) / du.length / 30).toFixed(2), 's · tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0));
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.asset.file.slice(13).padEnd(26), s.voice_text);
