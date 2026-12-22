// Dựng 03_storyboard.json của ep28 từ mốc từng từ của giọng đọc
import fs from 'node:fs';
import { IMG, NEG } from './anh28.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep28_pham_ngu_lao/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const chap = Object.fromEntries(sb.scenes.map((s) => [s.script_ref, s.chapter]));

const d = (cuts, pan, zoom, o = {}) => ({ cuts, pan, zoom, sway: 2, ...o });
const air = (embers, haze, color = '#FFB060') => ({ embers, haze, color });
const shake = (...l) => l.map(([from, dur]) => ({ kind: 'shake', from, dur }));
const DUST = '#D08A55', ROAD = '#E8C08A';

// [khối, từ bắt đầu, ảnh, máy quay, độ sâu, thêm, tiếng [tên, khung, dB], ghi chú, chuyển cảnh]
const T = [
  ['B01', 0, 'P01_quan_vu', 'slow_zoom_in', d([0.35], [0.03, 0], [0, 0.10]), { air: air(40, 0.5) }, ['low_boom', 0, -8], 'KHUNG 0, góc thấp. Tắt tiếng vẫn hiểu: một danh tướng lừng lẫy khuỵu gối. Quan Vũ mất Giang Lăng, bị chém ở Lâm Thư [F8]'],
  ['B01', 2, 'P02_trieu_van', 'pan_right', d([0.35], [-0.05, 0], [0, 0.08]), { air: air(0, 0.4, '#C8D4E0') }, ['whoosh_fast', 0, -10], 'Ngựa trắng quay đầu; hai danh tướng lùi khỏi khung [F9]'],
  ['B01', 6, 'P03_tuong_buoc_ra', 'punch_in', d([0.3], [-0.03, 0], [0, 0.20]), { air: air(70, 0.6), fx: shake([0, 8]) }, ['war_drum', 0, -7], 'Góc thấp. Khói rẽ ra, ông bước thẳng tới: hai người lùi, một người tiến [F1]'],
  ['B02', 0, 'P04_ba_sach_ban_go', 'slow_zoom_in', d([0.5], [0.02, 0], [0, 0.06]), { bg_zoom: 1.3, bg_focus: [0.5, 0.14], air: air(20, 0), source_note: 'Nam Ông mộng lục · Đại Việt sử ký toàn thư · Cương mục' }, ['paper_slap', 0, -10], 'Cận ba cuốn sách cổ. Dòng nguồn nhỏ ghi tên ba sách, để ai cãi câu mở thì có căn cứ [F1]'],
  ['B02', 5, 'P04_ba_sach_ban_go', 'static', null, { TOKENS: true }, ['stamp_thud', 0, -8], 'Năm tấm phù đập xuống bàn: năm tiếng của "ông trận nào cũng thắng" là năm tấm, kèm năm được ban. Lời không nhắc, chỉ hình kể [F6][F7]'],
  ['B03', 0, 'P05_ven_duong_som', 'slow_zoom_in', d([0.45], [0.03, 0], [0, 0.12]), { air: air(25, 0.35, '#FFE9B0'), source_note: 'Truyện kể · Vũ trung tùy bút' }, ['dawn_birds', 0, -12], 'Toàn cảnh buổi sớm, ánh xanh vàng nhẹ: đổi hẳn không khí sau đoạn mở. Dòng nguồn nhắc đây là truyện kể [F4]', 'crossfade'],
  ['B03', 9, 'P06_tay_che_tre', 'slow_zoom_in', d([0.4], [0.03, 0], [0, 0.10]), { air: air(15, 0, '#FFF1C0') }, ['bamboo_split', 0, -9], 'Cận đôi tay chẻ tre. TRE LẦN 1: thanh tre đứng giữa khung để khớp với P31 ở B12 [F4]'],
  ['B04', 0, 'P07_quan_keo_qua', 'slow_zoom_in', d([0.5, 0.18], [0.02, 0.01], [0, 0.16]), { air: air(30, 0.6, ROAD), fx: shake([0, 40]) }, ['march_steps', 0, -9], 'Sát đất: chân lính khổng lồ, giáo dựng như rừng; xa xa là chiếc võng của Hưng Đạo Vương [F4]'],
  ['B04', 6, 'P08_linh_thet', 'punch_in', d([0.35], [-0.03, 0], [0, 0.10]), { air: air(15, 0.5, ROAD) }, ['officer_shout', 0, -9], 'Một bên quát, một bên vẫn đan: trái ngược trong cùng một khung [F4]'],
  ['B05', 0, 'P09_ngon_giao', 'slow_zoom_in', d([0.4], [0.06, 0.02], [0, 0.24]), { air: air(10, 0.4, ROAD), fx: shake([14, 12]) }, ['spear_thrust', 8, -7], 'Mũi giáo lao chéo về phía người xem. Cắt ngay trước khi chạm, không có vết thương [F4]'],
  ['B05', 4, 'P10_mat_bat_dong', 'static', d([0.35], [0.015, 0], [0, 0.05]), { air: air(25, 0.2), fx: [{ kind: 'flash', from: 0, dur: 5, color: '#FFE2B0' }, ...shake([0, 8])] }, ['thud_heavy', 0, -8], 'Đúng chữ "đùi" thì cắt sang gương mặt không hề động. Khung rung, mặt thì không [F4]'],
  ['B05', 5, 'P11_keo_giao', 'static', d([0.5, 0.2], [-0.02, 0], [0, 0.08]), { air: air(10, 0.4, ROAD), fx: shake([2, 10], [14, 10]) }, ['rope_strain', 0, -9], 'Người lính dồn hết sức kéo; mũi giáo khuất sau nếp quần và đống nan, không thấy vết thương. Khoảng lặng của lời nằm ở cuối cảnh [F4]'],
  ['B05', 8, 'P12_ngoi_yen', 'slow_zoom_in', d([0.24], [0.03, 0], [0, 0.10]), { air: air(25, 0.3) }, null, 'Ảnh mẫu 2 vẽ lại: Hưng Đạo Vương đi võng, không cưỡi ngựa. Mọi người đứng lặng nhìn [F4]'],
  ['B06', 0, 'P13_hung_dao_hoi', 'slow_zoom_in', d([0.35], [-0.03, 0], [0, 0.12]), { air: air(25, 0.3) }, ['cloth_flop', 2, -10], 'Góc thấp. Vén rèm võng, cúi hỏi. Áo chàm đen để không lẫn với Phạm Ngũ Lão áo đỏ [F4]'],
  ['B06', 8, 'P14_nghi_binh_thu', 'slow_zoom_out', d([0.4], [0.02, 0.01], [0.14, 0]), { air: air(80, 0.5, '#FFD27A') }, ['magic_rise', 4, -9], 'Khoảnh khắc kỳ ảo: cả đạo quân bằng khói vàng hiện ra quanh đầu chàng đan sọt [F4]'],
  ['B07', 0, 'P15_xe_ve_kinh', 'slow_zoom_in', d([0.4], [0.03, 0], [0, 0.12]), { air: air(20, 0.35, '#FFC890') }, ['cart_wheels', 0, -11], 'Nhìn từ sau lưng, phía trước là kinh thành. Vũ trung tùy bút: "cho lên xe đưa về" [F4]'],
  ['B07', 6, 'P16_dem_danh_nguyen', 'slow_zoom_in', d([0.45], [-0.04, 0], [0, 0.20]), { air: air(90, 0.4, '#FF8A3C'), fx: shake([0, 30]) }, ['horse_gallop', 0, -8], 'Đêm, lửa, phi thẳng vào người xem. Sử chỉ ghi "có công" nên không gắn tên trận nào [F3]'],
  ['B07', 11, 'P03_tuong_buoc_ra', 'punch_in', d([0.3], [0.03, 0], [0.06, 0.18], { focus: [0.5, 0.25] }), { bg_zoom: 1.18, bg_focus: [0.5, 0.2], air: air(60, 0.5) }, ['war_drum', 6, -8], 'Gặp lại đúng người ở giây thứ 2: chàng đan sọt chính là ông [F3]'],
  ['B08', 0, 'P17_vung_nuoc_rung', 'static', d([0.5], [0.01, 0], [0, 0.06]), { air: air(0, 0.5, DUST), ripple: { at: [0.5, 0.56], beats: [4, 19, 34], r: 0.16 }, fx: shake([4, 7], [19, 7], [34, 7]), source_note: 'Tương truyền · Vũ trung tùy bút, Nam Hải dị nhân' }, ['elephant_step', 4, -7], 'Chưa thấy voi, chỉ thấy vũng nước rung theo từng bước chân [F5]', 'fade_from_black'],
  ['B08', 5, 'P18_voi_tran_hien', 'slow_zoom_in', d([0.4, 0.15], [0.03, 0], [0, 0.16], { extra: [0.10, 0.03, 0] }), { air: air(30, 0.7, DUST), fx: shake([0, 36]) }, ['elephant_roar', 4, -7], 'Tầm mắt người dưới đất nhìn lên; lính bé xíu giữa chân voi để thấy cỡ [F5]'],
  ['B08', 10, 'P19_khien_gay', 'punch_in', d([0.45], [-0.04, 0], [0, 0.14]), { air: air(20, 0.6, DUST), fx: shake([0, 24]) }, ['wood_crack', 2, -7], 'Hàng khiên vỡ; ai cũng nhảy tránh được, không ai bị giẫm [F5]'],
  ['B09', 0, 'P20_dem_vot_tre', 'pan_right', d([0.4], [-0.05, 0], [0.02, 0.06]), { bg_zoom: 1.12, air: air(60, 0.2, '#FF9A48') }, ['bamboo_chop', 12, -9], 'Máy lia từ ông sang đống tre nhọn ven đường, tới chữ "ven đường" thì thấy tre chất sẵn. CÀI TRƯỚC cây tre để cú vớ tre sau đó hợp lý [F5]'],
  ['B09', 10, 'P21_quan_lui', 'slow_zoom_out', d([0.4, 0.12], [0.02, 0], [0.12, 0], { extra: [0.05, -0.04, 0] }), { air: air(10, 0.6, '#D8DCE0') }, ['march_steps', 6, -12], 'Ông đứng yên, cả đội quân phía sau nhỏ dần. Người xem phải tự hỏi: sao lại lùi? [F5]'],
  ['B09', 'LANG', 'P22_mot_minh', 'slow_zoom_in', d([0.5], [0, 0], [0, 0.05]), { air: air(0, 0.5, DUST), music: 'off', fx: shake([6, 6], [22, 6]) }, ['elephant_step', 6, -6], 'KHOẢNG LẶNG hơn 1 giây: tắt nhạc, chỉ còn tiếng chân voi. Một người bé xíu trước bức tường bụi [F5]'],
  ['B10', 0, 'P23_mat_tuong', 'slow_zoom_in', d([0.35], [0.02, 0], [0, 0.10]), { air: air(20, 0.2), music: 'off' }, ['heartbeat', 0, -8], 'Cận mặt, vẫn chưa có nhạc [F5]'],
  ['B10', 2, 'P24_xong_len', 'slow_zoom_in', d([0.5, 0.14], [0.06, 0.01], [0, 0.22], { extra: [-0.04, 0.14, 0] }), { air: air(50, 0.5, '#E8A060'), fx: shake([10, 27]) }, ['war_drum', 16, -6], 'KHOẢNH KHẮC MẠNH NHẤT. Tay không, chạy ngược về phía bầy voi; trống và nhạc vào lại đúng chữ "xông"; voi lớn dần, người nhỏ dần [F5]'],
  ['B11', 0, 'P25_voi_ap_toi', 'punch_in', d([0.4], [0, 0.02], [0, 0.30]), { air: air(20, 0.6, DUST), fx: shake([0, 33]) }, ['elephant_roar', 0, -6], 'Nhìn từ mặt đất lên: voi phủ kín khung [F5]'],
  ['B11', 3, 'P26_vo_tre', 'pan_right', d([0.45], [-0.07, 0], [0, 0.12]), { air: air(20, 0.4, '#E8A060'), fx: [{ kind: 'speed_lines', from: 0, dur: 20, color: '#FFE2B0' }] }, ['dirt_slide', 0, -8], 'Trượt dưới bụng voi, vớ đoạn tre vót nhọn đã cài ở B09 [F5]'],
  ['B11', 8, 'P27_dam_chan_voi', 'punch_in', d([0.4], [0.04, 0.01], [0, 0.22]), { air: air(40, 0.3), fx: [...shake([8, 14]), { kind: 'flash', from: 26, dur: 6, color: '#FFE2B0' }] }, ['impact_stake', 9, -6], 'Dừng hình ngay trước khi chạm; chớp sáng rồi cắt, không có vết thương [F5]'],
  ['B11', 12, 'P28_voi_quay_dau', 'pan_right', d([0.35], [-0.05, 0], [0, 0.12]), { air: air(20, 0.6, DUST), fx: shake([0, 26]) }, ['elephant_cry', 0, -6], 'Voi dựng lên, xoay đi; không vẽ voi bị thương [F5]'],
  ['B11', 16, 'P29_voi_chay_nguoc', 'slow_zoom_out', d([0.35], [0.02, 0], [0.14, 0]), { air: air(10, 0.7, DUST), fx: shake([0, 30]) }, ['elephant_stampede', 0, -7], 'Góc cao: cả bầy quay về phía quân mình, hàng ngũ Ai Lao tách đôi chạy tránh. Lời nói "giẫm lên", hình không vẽ ai bị giẫm [F5]'],
  ['B11', 21, 'P30_quan_tran_tran_len', 'slow_zoom_in', d([0.45, 0.15], [-0.03, 0], [0, 0.22]), { air: air(70, 0.4), fx: shake([0, 30]) }, ['army_cheer', 0, -6], 'Mặt trời ló ra, đỏ và vàng tràn khung: vỡ òa [F5]'],
  ['B12', 0, 'P31_tay_tuong_nam_tre', 'slow_zoom_in', d([0.35], [0.02, 0], [0, 0.06]), { bg_zoom: 1.3, bg_focus: [0.5, 0.45], air: air(25, 0.3) }, ['wind_soft', 0, -13], 'Cận bàn tay tướng nắm thanh tre đứng giữa khung [F5]'],
  ['B12', 3, 'P06_tay_che_tre', 'slow_zoom_in', d([0.4], [0.03, 0], [0, 0.08]), { air: air(15, 0, '#FFF1C0') }, ['bamboo_split', 0, -11], 'Nối hình: cùng thanh tre giữa khung, nhưng là bàn tay chàng trai nghèo. TRE LẦN 2 [F4]', 'crossfade'],
  ['B12', 7, 'P31_tay_tuong_nam_tre', 'slow_zoom_out', d([0.35], [-0.02, 0], [0.10, 0]), { air: air(40, 0.3) }, ['gong_low', 12, -9], 'Lùi ra thấy cả người: vị tướng nhìn thanh tre, voi khuất dần sau lưng [F5]'],
  ['B13', 0, 'P32_trai_dem', 'slow_zoom_in', d([0.45], [0.03, 0], [0, 0.10]), { air: air(50, 0.3, '#FF9A48') }, ['fire_crackle', 0, -12], 'Trại quân đêm dưới trời sao, ông đi giữa các đống lửa như mọi người lính [F2]', 'crossfade'],
  ['B13', 6, 'P33_chia_com', 'pan_right', d([0.4], [-0.04, 0], [0, 0.08]), { air: air(50, 0.15, '#FF9A48'), source_note: 'Đại Việt sử ký toàn thư, quyển 6' }, null, 'Đưa bát cơm cho người lính già. Dòng nguồn báo đây là chính sử, không còn là truyện kể [F2]'],
  ['B13', 15, 'P33_chia_com', 'slow_zoom_in', d([0.4], [0.02, 0], [0, 0.08]), { bg_zoom: 1.35, bg_focus: [0.8, 0.42], air: air(30, 0.1, '#FF9A48') }, ['soft_chime', 0, -13], 'Cận người lính trẻ ngủ say dưới áo choàng đỏ của ông [F2]'],
  ['B14', 0, 'P34_song_trang', 'slow_zoom_in', d([0.4], [0.04, 0], [0, 0.10]), { air: air(0, 0.4, '#A8BCD8'), source_note: 'Thuật hoài (Tỏ lòng)' }, ['night_wind', 0, -13], 'Ánh trăng bạc, một mình với cây giáo, gợi câu thơ "múa giáo non sông" mà không hiện thơ [F11]', 'crossfade'],
  ['B14', 10, 'P35_bong_gia_cat_luong', 'slow_zoom_in', d([0.5], [0, 0.01], [0, 0.10]), { air: air(0, 0.2, '#A8BCD8'), ripple: { at: [0.5, 0.5], beats: [2, 18, 34], r: 0.22 } }, ['water_drop', 2, -9], 'Soi xuống nước không thấy mình mà thấy bóng Gia Cát Lượng cầm quạt lông [F11]'],
  ['B15', 0, 'P36_su_gia', 'slow_zoom_in', d([0.4], [-0.03, 0], [0, 0.10]), { air: air(20, 0.3, '#FFC070'), source_note: 'Đại Việt sử ký toàn thư, quyển 6' }, ['brush_stroke', 4, -10], 'Sử gia già bên đèn; mặt giấy quay đi, không thấy chữ [F12]'],
  ['B15', 7, 'P37_hai_tuong_dinh_nui', 'slow_zoom_out', d([0.4, 0.12], [0.03, 0], [0.16, 0]), { air: air(30, 0.5) }, ['gong_low', 0, -8], 'Bức tranh lớn nhất phim: hai vị đứng ngang hàng, vì lời khen dành cho cả hai [F12]'],
  ['B15', 18, 'P03_tuong_buoc_ra', 'slow_zoom_in', d([0.3], [-0.03, 0], [0.04, 0.30], { focus: [0.5, 0.2] }), { air: air(70, 0.9), smoke_close: true }, ['war_drum', 24, -6], 'Máy đẩy vào mắt ông, khói khép lại che khung; khói ấy mở ra ở khung 0 khi video chạy lại, "người xưa không ai hơn" nối vào "Quan Vũ, Triệu Vân từng thua" [F12]'],
];

const PHU = [['phu_vang', '1294', 0.22, 0.46], ['phu_may', '1297', 0.50, 0.46], ['phu_rua', '1301', 0.78, 0.46], ['phu_ho', '1302', 0.36, 0.64], ['phu_ca_bay', '1318', 0.64, 0.64]];
const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const starts = T.map((r) => { const b = B[r[0]]; return r[1] === 'LANG' ? b.end_frame + 3 : r[1] === 0 ? b.start_frame : b.words[r[1]].start_frame - 1; });
const scenes = T.map((r, i) => {
  const [bl, w0, img, cam, depth, more, sfx, note, tr] = r;
  const b = B[bl], next = T[i + 1], same = next && next[0] === bl;
  const wEnd = same ? (next[1] === 'LANG' ? b.words.length : next[1]) : b.words.length;
  const text = w0 === 'LANG' ? '' : b.words.slice(w0, wEnd).map((w) => w.text).join(' ');
  const dur = (next ? starts[i + 1] : b.end_frame + 6) - starts[i];
  const tp = { subtitle_y: 0.76, ...(depth ? { depth } : {}), ...more };
  if (tp.TOKENS) {
    delete tp.TOKENS;
    const at = b.words.slice(w0).map((w) => Math.max(0, w.start_frame - starts[i]));
    tp.layers = PHU.map(([f, , x, y], k) => ({ file: `assets/cast/${f}.png`, at: [x, y], h: 0.125, bob: 'none', shadow: true, enter: 'none', enter_at: at[k], scale: [[at[k], 1.9], [at[k] + 4, 1]] }));
    tp.tags = PHU.map(([, y, x, yy], k) => ({ text: y, at: [x, +(yy + 0.025).toFixed(3)], from: at[k] + 3, style: 'stat', size: 1 }));
    tp.fx = at.map((a) => ({ kind: 'shake', from: a, dur: 4 }));
    tp.sfx_extra = at.slice(1).map((a) => ({ name: 'stamp_thud', offset_frames: a, gain_db: -8 }));
  }
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`, chapter: chap[bl], script_ref: bl, start_frame: starts[i], duration_frames: dur, start_sec: +(starts[i] / 30).toFixed(3), duration_sec: +(dur / 30).toFixed(3),
    template_type: 'anim_scene', template_props: tp, voice_text: text, on_screen_text: null, visual_asset_prompt: IMG[img][1],
    asset: { kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: LIC },
    camera_motion: cam, sfx_cue: sfx ? { name: sfx[0], offset_frames: sfx[1], gain_db: sfx[2] } : null, transition_in: tr ?? 'cut',
    notes: `${img.slice(0, 3)} (tham chiếu ${IMG[img][0]}) · ${note}`,
  };
});
const used = new Set(T.map((r) => r[2]));
for (const k of Object.keys(IMG)) if (!used.has(k)) console.log('⚠ ảnh không dùng', k);
sb.scenes = scenes;
sb.dna_ref = 'templates_dna/dna_kechuyen_nghichly_nhanvat_short.json';
sb.gate = { gate: 'G3', status: 'draft', approved_by: null, approved_at: null, notes: 'đang dựng' };
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');
console.log('cảnh', scenes.length, '· ảnh', used.size, '· ngắn nhất', Math.min(...scenes.map((s) => s.duration_frames)), '· dài nhất', Math.max(...scenes.map((s) => s.duration_frames)));
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.asset.file.slice(13, -4).padEnd(24), s.voice_text);
