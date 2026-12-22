// Dựng 03_storyboard.json của ep31 từ mốc từng từ của giọng đọc
import fs from 'node:fs';
import { IMG, NEG } from './anh31.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep31_yet_kieu_xich_bich/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const CHAP = { B01: 'Trận lửa', B02: 'Trận lửa', B03: 'Tua lại', B04: 'Tua lại', B05: 'Tua lại', B06: 'Tua lại', B07: 'Giật dây', B08: 'Giật dây', B09: 'Giật dây' };
const d = (cuts, pan, zoom, o = {}) => ({ cuts, pan, zoom, sway: 2, ...o });
const air = (embers, haze, color = '#FFB060') => ({ embers, haze, color });
const shake = (...l) => l.map(([from, dur]) => ({ kind: 'shake', from, dur }));
const BUB = '#BFE6F2', MIST = '#D8DCE0', GOLD = '#FFD9A0';
const GS = { source_note: 'GIẢ SỬ', source_note_size: 46 };
const TQ = { source_note: 'Theo Tam Quốc diễn nghĩa' };
const HEAD = { caption_instant: true, caption_position: 'top', subtitles: false, HEAD: 'THIẾU 1 NGƯỜI' };

// [khối, từ bắt đầu | [từ, lệch khung] | 'LANG', ảnh, máy quay, độ sâu, thêm, tiếng [tên, khung, dB], ghi chú, chuyển cảnh]
const T = [
  ['B01', 0, 'P01_tao_thao_bien_lua', 'slow_zoom_in', d([0.45, 0.18], [0.02, 0.05], [0, 0.14]), { ...HEAD, air: air(120, 0.4), fx: shake([0, 8]) }, ['fire_roar', 0, -8], 'KHUNG 0. Tắt tiếng vẫn hiểu: một vị tướng đứng sững trước cả đoàn thuyền cháy; dưới nước có bóng người. Máy hạ dần xuống mặt nước [F2]'],
  ['B01', 6, 'P02_bong_nguoi_lan', 'pan_right', d([0.4], [-0.06, 0.02], [0, 0.10]), { ...HEAD, air: air(50, 0.2, BUB) }, ['dive_under', 0, -8], 'Chìm xuống nước: tiếng lửa tắt phụt, chỉ còn tiếng nước. Bóng người Việt lướt ngang, chưa thấy mặt [F12]'],
  ['B02', 0, 'P03_mui_thuyen_lua', 'punch_in', d([0.4], [0, 0.02], [0, 0.30]), { ...TQ, air: air(140, 0.4), fx: shake([0, 48]) }, ['fire_ship_pass', 0, -6], 'Mũi thuyền đóng đinh lao thẳng vào mặt người xem, đúng câu 2 đi tiếp sự việc [F1]'],
  ['B02', 7, 'P04_hai_muoi_thuyen_lua', 'slow_zoom_out', d([0.35], [0.03, -0.02], [0.12, 0]), { ...TQ, air: air(60, 0.4) }, ['war_drum', 0, -8], 'Nhìn từ trên cao, đếm được hai mươi chiếc, như hai mươi mũi tên lửa [F1]'],
  ['B02', 10, 'P05_vong_sat_khoa', 'slow_zoom_in', d([0.4], [-0.03, 0], [0, 0.14]), { ...TQ, air: air(60, 0.5), fx: shake([8, 6], [22, 6], [36, 6]) }, ['chain_clank', 2, -8], 'Vòng sắt khóa hai mạn thuyền, lính giằng không ra [F2]'],
  ['B02', 16, 'P06_ca_trai_chay', 'slow_zoom_out', d([0.4], [0.02, 0], [0.16, 0]), { ...TQ, air: air(160, 0.6), fx: shake([27, 14]) }, ['fire_burst_big', 26, -6], 'Cả trại thuyền thành một biển lửa; tiếng bùng lớn đúng chữ "cháy" [F2]'],
  ['B03', 0, 'P06_ca_trai_chay', 'static', d([0.4], [0, 0], [0, 0]), { ...GS, bg_zoom: 1.12, bg_focus: [0.5, 0.45], air: air(40, 0.3), fx: [{ kind: 'rewind', from: 8, dur: 40 }] }, ['tape_stop', 2, -8], 'Hình đứng khựng lại như bấm nút dừng, rồi bắt đầu tua [F12]'],
  ['B03', 1, 'P03_mui_thuyen_lua', 'slow_zoom_out', d([0.4], [0, -0.02], [0.34, 0]), { ...GS, air: air(60, 0.2), fx: [{ kind: 'rewind', from: 0, dur: 40 }] }, ['tape_rewind', 0, -8], 'TUA LẠI: con thuyền lửa giật lùi xa dần, vệt quét ngang kiểu băng cũ'],
  ['B03', 3, 'P07_yet_kieu', 'slow_zoom_in', d([0.35], [0.02, 0], [0, 0.14]), { source_note: 'GIẢ SỬ · Yết Kiêu sinh sau hơn 1.000 năm', air: air(60, 0.15, BUB) }, ['low_boom', 1, -8], 'Lần đầu thấy mặt Yết Kiêu: điềm tĩnh nhìn thẳng người xem. Dòng nhỏ nói rõ đây là giả sử [F12]', 'fade_from_black'],
  ['B04', 0, 'P08_di_duoi_day_song', 'slow_zoom_in', d([0.4, 0.15], [0.03, 0], [0, 0.14]), { ...GS, air: air(50, 0.25, BUB) }, ['underwater_hum', 0, -10], 'Đi trên đáy sông như đi trên đường: hình kỳ ảo, rộng, nhiều ánh trăng [F4]'],
  ['B04', 10, 'P09_kho_binh_khi', 'slow_zoom_in', d([0.4], [0.04, 0], [0, 0.12]), { source_note: 'Kịch Yết Kiêu · Tiếng Việt 4', air: air(25, 0.2, GOLD) }, ['hall_steps', 0, -11], 'Đi qua kho binh khí sáng lóa mà không nhìn món nào. Dòng nguồn nhắc bài học lớp 4 [F7]'],
  ['B04', 15, 'P10_dui_sat', 'punch_in', d([0.35], [-0.02, 0], [0, 0.14]), { source_note: 'Kịch Yết Kiêu · Tiếng Việt 4', air: air(20, 0.1, GOLD) }, ['metal_ting', 26, -8], 'Món nhỏ nhất kho: chiếc dùi sắt; ánh lóe đúng chữ "dùi" [F7]'],
  ['B05', 0, 'P11_lan_qua_song', 'pan_right', d([0.45], [-0.06, 0], [0, 0.08]), { ...GS, air: air(40, 0.3, BUB) }, ['swim_glide', 0, -10], 'Nửa trên nửa dưới mặt nước: trên yên ắng, dưới có người lướt đi [F4]'],
  ['B05', 6, 'P12_ngoi_len_mui_thuyen', 'slow_zoom_in', d([0.35], [0.02, 0], [0, 0.10]), { ...GS, air: air(15, 0.35, MIST) }, ['water_drop', 4, -9], 'Nửa gương mặt nhô lên cạnh mạn thuyền, không một tiếng động [F1]'],
  ['B05', 12, 'P13_dau_nho_giot', 'slow_zoom_in', d([0.35], [0.02, 0], [0, 0.14]), { ...GS, air: air(10, 0.2, GOLD) }, ['oil_drip', 8, -8], 'Vải dầu hé ra: chất sậy khô tẩm dầu, một giọt rơi xuống nước [F1]'],
  ['B05', 15, 'P12_ngoi_len_mui_thuyen', 'punch_in', d([0.35], [0, 0], [0, 0.12]), { ...GS, bg_zoom: 1.7, bg_focus: [0.5, 0.42], air: air(10, 0.2, MIST) }, ['heartbeat', 0, -8], 'Cận đôi mắt: ông hiểu ra [F1]'],
  ['B06', 0, 'P14_day_hai_muoi_thuyen', 'slow_zoom_in', d([0.4, 0.15], [0.02, -0.03], [0, 0.16]), { ...GS, air: air(60, 0.2, BUB) }, ['underwater_hum', 0, -9], 'Nhìn từ đáy sông lên: hai mươi đáy thuyền như đàn cá voi, một người bé xíu [F1][F4]'],
  ['B06', 9, 'P15_duc_day_thuyen', 'punch_in', d([0.35], [0.03, 0], [0, 0.12]), { ...GS, air: air(70, 0.1, BUB), fx: shake([4, 4], [12, 4], [20, 4]) }, ['wood_bore', 0, -8], 'Dùi xoáy vào ván, vụn gỗ và bọt bay lên [F4]'],
  ['B06', 12, 'P16_nhet_gie', 'slow_zoom_in', d([0.35], [-0.02, 0], [0, 0.18]), { ...GS, air: air(40, 0.1, BUB) }, ['cloth_squeeze', 4, -9], 'Cận ngón tay ấn nút giẻ vào lỗ, đuôi giẻ buộc dây; cả hàng lỗ đã bịt kín [F5]'],
  ['B06', 20, 'P17_mot_soi_day', 'slow_zoom_out', d([0.45, 0.16], [0.02, 0], [0.18, 0]), { ...GS, air: air(60, 0.2, BUB) }, ['rope_strain', 20, -9], 'HÌNH PHẢI HIỂU NGAY: mọi sợi dây từ hai mươi đáy thuyền chụm về một nắm tay. Máy lùi ra để lộ cả tấm lưới dây [F5]'],
  ['B07', 0, 'P18_khong_minh_cau_gio', 'slow_zoom_in', d([0.4], [-0.04, 0], [0, 0.14]), { source_note: 'GIẢ SỬ · Theo Tam Quốc diễn nghĩa', air: air(40, 0.5, MIST), fx: shake([24, 14]) }, ['wind_howl', 0, -8], 'Tóc xõa, chân đất, không cầm quạt: đúng nguyên tác hồi 49. Gió đổi chiều, cờ bật ngược [F3]'],
  ['B07', 6, 'P19_hoang_cai_vung_dao', 'pan_right', d([0.4], [-0.05, 0], [0, 0.16]), { source_note: 'GIẢ SỬ · Theo Tam Quốc diễn nghĩa', air: air(70, 0.3), fx: shake([22, 8]) }, ['sword_sweep', 18, -7], 'Đao vung lên đúng chữ "vung đao", lửa nhóm lên từng thuyền phía sau [F1]'],
  ['B07', 10, 'P20_dong_loat_boc_lua', 'punch_in', d([0.4], [0.02, 0], [0, 0.20]), { source_note: 'GIẢ SỬ · Theo Tam Quốc diễn nghĩa', air: air(150, 0.5), fx: shake([16, 24]) }, ['fire_burst_big', 15, -6], 'Cả hàng thuyền bùng lửa cùng lúc [F1]'],
  ['B07', 15, 'P21_lua_toi_truoc_tao', 'slow_zoom_in', d([0.45, 0.15], [0.03, 0], [0, 0.24], { extra: [0, 0.12, 0] }), { source_note: 'GIẢ SỬ · Theo Tam Quốc diễn nghĩa', air: air(160, 0.5), fx: shake([0, 34]) }, ['fire_roar', 0, -5], 'Qua vai Tào Tháo: tường lửa ập tới. Trống và lửa lên tới đỉnh rồi TẮT PHỤT ở cuối cảnh [F1][F2]'],
  ['B08', 0, 'P22_quan_day_vao_tay', 'slow_zoom_in', d([0.35], [0.015, 0], [0, 0.08]), { ...GS, air: air(15, 0.15, BUB), music: 'off' }, ['deep_silence', 0, -12], 'Cắt xuống nước: tối, lặng, không nhạc. Ông quấn dây quanh nắm tay [F5]'],
  ['B08', 4, 'P23_giat_day', 'punch_in', d([0.35], [0.05, 0.03], [0, 0.16]), { ...GS, air: air(160, 0.1, BUB), music: 'off', fx: [{ kind: 'flash', from: 0, dur: 4, color: '#CFEFFF' }, ...shake([0, 18])] }, ['rope_snap', 0, -4], 'KHOẢNH KHẮC MẠNH NHẤT: cả người dồn vào cú giật, đúng chữ "giật" [F5]'],
  ['B08', 'LANG', 'P24_gie_bung_hang_loat', 'slow_zoom_in', d([0.45, 0.16], [0.02, -0.04], [0, 0.20]), { ...GS, air: air(200, 0.1, BUB), music: 'off', fx: shake([0, 30]) }, ['plugs_burst', 0, -5], 'KHOẢNG LẶNG hơn 1 giây, không lời: hàng loạt nút giẻ bung ra; cuối nhịp là tiếng "xèo" dài [F5]'],
  ['B09', 0, 'P24_gie_bung_hang_loat', 'punch_in', d([0.45], [-0.02, 0], [0, 0.14]), { ...GS, bg_zoom: 1.5, bg_focus: [0.5, 0.35], air: air(160, 0.1, BUB), music: 'off' }, null, 'Cận một nút giẻ bật khỏi lỗ, khớp chữ "bật ra" [F5]'],
  ['B09', 3, 'P25_nuoc_ua_vao', 'slow_zoom_in', d([0.4], [0, -0.04], [0, 0.18]), { ...GS, air: air(100, 0.5, '#E8F2F5'), fx: shake([0, 30]) }, ['water_gush', 0, -5], 'Bên trong lòng thuyền: cột nước phụt lên dập vào lửa, hơi trắng nổ ra. Nhạc vào lại [F5]'],
  ['B09', 6, 'P26_chim_sach', 'slow_zoom_out', d([0.4], [0.02, 0.02], [0.14, 0]), { ...GS, air: air(30, 0.8, '#E8F2F5') }, ['steam_hiss', 0, -6], 'Cả hàng thuyền lửa chìm, khói trắng; đoàn thuyền Tào phía sau còn nguyên đèn. Đối lại "cháy sạch". Không nói Tào Tháo thắng [F5]'],
  ['B10', 0, 'P27_tao_thao_lang_nguoi', 'slow_zoom_in', d([0.35], [0.02, 0], [0, 0.08]), { ...GS, air: air(10, 0.6, MIST) }, null, 'Tào Tháo ngơ ngác nhìn mặt sông trống trơn; cảnh cuối còn chữ GIẢ SỬ'],
  ['B10', 3, 'P28_thuyen_nguyen_chim', 'slow_zoom_out', d([0.4, 0.14], [-0.03, 0], [0.14, 0]), { source_note: 'Truyện dân gian kể', air: air(20, 0.5, MIST) }, ['wood_groan', 0, -8], 'Chữ GIẢ SỬ biến mất: sang cửa sông nước Việt, thuyền Nguyên nghiêng chìm từng chiếc [F5]', 'crossfade'],
  ['B10', 9, 'P29_yet_kieu_troi_len', 'slow_zoom_in', d([0.35, 0.14], [0.03, -0.02], [0, 0.16]), { source_note: 'Truyện dân gian kể', air: air(50, 0.35, '#CFE0EE') }, ['hero_rise', 0, -7], 'Hình oai nhất nửa đầu: ông trồi lên trước đoàn thuyền đang chìm, trăng sau đầu [F5]'],
  ['B11', 0, 'P30_moi_vo_ich', 'slow_zoom_in', d([0.4], [-0.04, 0], [0, 0.10]), { air: air(25, 0.5, MIST) }, ['water_steps', 0, -11], 'Một người chìa tay, một người đã quay lưng đi. Khoảng trống giữa hai người nói hết ý [F6]'],
  ['B12', 0, 'P31_thuy_quan_tan', 'slow_zoom_out', d([0.4], [0.03, 0], [0.14, 0]), { source_note: 'Đại Việt sử ký toàn thư, quyển 5', air: air(0, 0.7, '#AEB8BC') }, ['storm_rain', 0, -11], 'Từ đây là chính sử, có dòng nguồn. Thuyền ta tản đi các ngả, không cảnh chết chóc [F6]', 'crossfade'],
  ['B12', 6, 'P32_ben_vang', 'pan_right', d([0.4], [-0.04, 0], [0, 0.06]), { source_note: 'Đại Việt sử ký toàn thư, quyển 5', air: air(0, 0.8, MIST) }, ['night_wind', 0, -11], 'Bến vắng ngắt, chiếc nón trôi, sương dày [F6]'],
  ['B12', 10, 'P33_mot_con_thuyen', 'slow_zoom_in', d([0.4], [0.02, 0], [0, 0.16]), { source_note: 'Đại Việt sử ký toàn thư, quyển 5', air: air(0, 0.7, MIST) }, ['gong_low', 2, -10], 'Sương mở: một con thuyền, một bóng người. Vật bé nhất giữ cả bức tranh [F6]'],
  ['B12', 16, 'P34_yet_kieu_cho', 'slow_zoom_in', d([0.35], [0.03, 0], [0, 0.12]), { source_note: 'Đại Việt sử ký toàn thư, quyển 5', air: air(25, 0.45, GOLD) }, null, 'Cận người giữ thuyền: mưa trên mặt, mắt nhìn đường núi. Nhạc ấm lên [F6]'],
  ['B13', 0, 'P35_hung_dao_len_thuyen', 'punch_in', d([0.35], [-0.03, 0], [0, 0.12]), { air: air(30, 0.35, GOLD) }, ['arm_clasp', 6, -8], 'Hai cánh tay nắm chặt: chủ tướng bước lên thuyền. Trần Hưng Đạo cùng khuôn với ep28 [F6]'],
  ['B13', 4, 'P36_day_sao_roi_ben', 'slow_zoom_in', d([0.4], [0.04, 0], [0, 0.20]), { air: air(40, 0.3, GOLD), fx: shake([8, 14]) }, ['boat_launch', 4, -7], 'Dồn cả người vào cây sào, thuyền vọt khỏi bến [F6]'],
  ['B13', 7, 'P37_ky_binh_toi_ben', 'punch_in', d([0.4], [-0.03, 0], [0, 0.16]), { air: air(30, 0.6, '#C8A880'), fx: shake([0, 30]) }, ['horses_halt', 0, -6], 'Kỵ binh giặc ập tới, ngựa dựng vó ở mép nước [F6]'],
  ['B13', 12, 'P38_thuyen_da_xa', 'slow_zoom_out', d([0.5, 0.16], [0.03, 0], [0.14, 0]), { air: air(15, 0.4, GOLD) }, ['calm_water', 0, -11], 'Nhìn từ sau lưng kỵ binh: con thuyền đã ra giữa dòng sông vàng [F6]'],
  ['B14', 0, 'P39_tam_ba_van_quan', 'slow_zoom_out', d([0.4], [0.02, 0], [0.18, 0]), { source_note: 'Số quân theo Tam Quốc diễn nghĩa', air: air(60, 0.4) }, ['war_drum', 0, -7], 'CÂU ĐÁNG KỂ LẠI, vế 1: biển quân, biển đèn, một người đứng trơ trọi trên đài [F2]'],
  ['B14', 8, 'P27_tao_thao_lang_nguoi', 'slow_zoom_in', d([0.35], [-0.015, 0], [0, 0.10]), { bg_zoom: 1.45, bg_focus: [0.5, 0.34], air: air(5, 0.5, MIST), music: 'low' }, null, 'Cận mặt Tào Tháo giữa khói trắng. Nhạc lắng để dồn cho vế sau [F2]'],
  ['B14', [13, -14], 'P40_dai_viet_thi_co', 'slow_zoom_out', d([0.4, 0.14], [0.02, 0.03], [0.20, 0]), { air: air(70, 0.4, '#FFE2A8') }, ['triumph_hit', 12, -5], 'CÂU ĐÁNG KỂ LẠI, vế 2: bức tranh lớn nhất phim, hình lên trước lời nửa giây. Yết Kiêu ở mũi thuyền, sau lưng là Hưng Đạo Vương và thủy quân Đại Việt. Máy hạ dần xuống mặt nước trong, nối về khung 0 [F6]'],
];

const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const TOTAL = sb.audio.total_frames;
const starts = T.map((r, i) => { const b = B[r[0]]; if (i === 0) return 0; if (r[1] === 'LANG') return b.end_frame + 3; if (Array.isArray(r[1])) return b.words[r[1][0]].start_frame + r[1][1]; return b.words[r[1]].start_frame - 1; });
const w0of = (r, b) => (r[1] === 'LANG' ? b.words.length : Array.isArray(r[1]) ? r[1][0] : r[1]);
const scenes = T.map((r, i) => {
  const [bl, , img, cam, depth, more, sfx, note, tr] = r;
  const b = B[bl], next = T[i + 1], same = next && next[0] === bl;
  const text = b.words.slice(w0of(r, b), same ? w0of(next, b) : b.words.length).map((w) => w.text).join(' ');
  const dur = (next ? starts[i + 1] : TOTAL) - starts[i];
  const tp = { subtitle_y: 0.76, ...(depth ? { depth } : {}), ...more };
  const head = tp.HEAD ?? null; delete tp.HEAD;
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`, chapter: CHAP[bl] ?? 'Yết Kiêu thật', script_ref: bl, start_frame: starts[i], duration_frames: dur, start_sec: +(starts[i] / 30).toFixed(3), duration_sec: +(dur / 30).toFixed(3),
    template_type: 'anim_scene', template_props: tp, voice_text: text, on_screen_text: head, visual_asset_prompt: IMG[img][1],
    asset: { kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: LIC },
    camera_motion: cam, sfx_cue: sfx ? { name: sfx[0], offset_frames: sfx[1], gain_db: sfx[2] } : null, transition_in: tr ?? 'cut',
    notes: `${img.slice(0, 3)} (tham chiếu ${IMG[img][0]}) · ${note}`,
  };
});
const used = new Set(T.map((r) => r[2]));
for (const k of Object.keys(IMG)) if (!used.has(k)) console.log('⚠ ảnh không dùng', k);
sb.scenes = scenes;
sb.gate = { gate: 'G3', status: 'draft', approved_by: null, approved_at: null, notes: 'đang dựng' };
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');
console.log('cảnh', scenes.length, '· ảnh', used.size, '· tiếng', new Set(T.filter((r) => r[6]).map((r) => r[6][0])).size, '· ngắn nhất', Math.min(...scenes.map((s) => s.duration_frames)), '· dài nhất', Math.max(...scenes.map((s) => s.duration_frames)));
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.asset.file.slice(13, -4).padEnd(26), s.voice_text);
