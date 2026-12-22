// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep30 từ mốc từng từ của giọng đọc
import fs from 'node:fs';
import { IMG, CAST, NEG, bg } from './anh30.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep30_tau_san_bay_card/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const CHAP = { B01: 'Pin yếu', B02: 'Pin yếu', B03: 'Đường cống', B04: 'Cảnh sát', B05: 'Cảnh sát', B06: 'Cảnh sát', B07: 'Cảnh sát', B08: 'Ba giờ sáng', B09: 'Ba giờ sáng', B10: 'Ba giờ sáng', B11: 'Sáng hôm sau' };
const L = (f, x, y, h, o = {}) => ({ file: `assets/cast/${f}.png`, at: [x, y], h, bob: 'none', shadow: false, ...o });
const d = (cuts, pan, zoom, o = {}) => ({ cuts, pan, zoom, sway: 2, ...o });
const shake = (...l) => l.map(([from, dur]) => ({ kind: 'shake', from, dur }));
const pulse = (n, a = 1, b = 1.14, step = 12) => Array.from({ length: n }, (_, i) => [i * step, i % 2 ? b : a]);
const HEAD = { caption_instant: true, caption_position: 'top', subtitles: false, HEAD: 'PIN YẾU' };
const KE = { source_note: 'Theo lời ông Lâm Sơn Náo' };
const SD = { source_note: 'Sơ đồ minh họa, không theo tỉ lệ' };
const cheo = (bl) => ({ file_talk: 'assets/cast/xuong_cheo_b.png', talk_blocks: [bl] });

// [khối, từ bắt đầu | [từ, lệch khung] | 'LANG+n', ảnh, máy quay, thêm, lớp, tiếng [tên, khung, dB], ghi chú, chuyển cảnh]
const T = [
  // B01
  ['B01', 0, 'P01_vo_tau_mieng_cong', 'static', { ...HEAD, cam: [[0, 1, 0.5, 0.5], [12, 1.04, 0.5, 0.52], [50, 2.3, 0.66, 0.62]], ripple: { at: [0.66, 0.72], beats: [6, 30] } }, [L('hai_nin_tho', 0.21, 0.655, 0.13), L('khoi_min', 0.66, 0.675, 0.075), L('pin_do', 0.66, 0.6, 0.045, { scale: pulse(5) })], ['ship_hum', 0, -10], 'KHUNG 0, G-THẤP. Vỏ tàu choán gần hết khung; hai cái đầu nhô khỏi miệng cống nín thở; một khối bé tí có biểu tượng pin đỏ nhấp nháy. Máy lao từ toàn cảnh vào cục pin. Tắt tiếng vẫn hiểu [F2]'],
  ['B01', 8, 'P02_trong_mieng_cong', 'slow_zoom_in', { ...HEAD }, [L('hai_nin_tho', 0.5, 0.73, 0.46, { exit: 'none', exit_at: 14 }), L('hai_nhin_nhau', 0.5, 0.73, 0.46, { enter: 'none', enter_at: 14 })], ['water_drip', 4, -8], 'G-CẬN. Hai người nín thở, rồi quay sang nhìn nhau: im re. Không làm mặt hài [F2]'],
  ['B01', 10, 'P03_can_vo_tau', 'punch_in', { ...HEAD, ...KE, source_note_y: 0.2 }, [L('khoi_min', 0.5, 0.68, 0.27), L('pin_do', 0.5, 0.42, 0.12, { scale: [[0, 1.1], [8, 1], [16, 1.08], [24, 0.96]], opacity: 1 })], ['battery_low', 6, -7], 'G-VẬT. Trả lời ngay: biểu tượng pin đỏ chỉ còn một vạch, đúng chữ "pin yếu" [F2]'],
  // B02
  ['B02', 0, 'P04_nap_cong_ben_cang', 'slow_zoom_in', { source_note: 'Tàu Core · 12/1963' }, [L('nao_dung', 0.36, 0.74, 0.4, { bob: 'idle', shadow: true })], ['manhole_lid', 6, -8], 'G-THẤP. Lần đầu thấy rõ anh Náo: áo thợ xanh bạc, khăn vàng vắt cổ. Nắp cống mở sẵn bên cạnh [F4]'],
  ['B02', 7, 'P05_long_cong', 'slow_zoom_in', { source_note: 'Tàu Core · 12/1963' }, [L('nao_bo', 0.42, 0.78, 0.26, { path: [[0, 0.34, 0.8], [46, 0.52, 0.74]], scale: [[0, 1.1], [46, 0.82]], rotate: [[0, -2], [12, 2], [24, -2], [36, 2], [46, 0]] })], ['crawl_water', 0, -8], 'G-THẤP trong lòng cống: bò về phía vòng sáng cuối đường, có mảng vỏ tàu [F3]'],
  ['B02', 12, 'P03_can_vo_tau', 'slow_zoom_in', {}, [L('nao_go', 0.46, 0.76, 0.44, { path: [[0, 0.5, 0.76], [30, 0.42, 0.76]] }), L('pin_do', 0.72, 0.3, 0.07, { scale: pulse(4, 1, 1.12, 9) })], ['rope_strain', 2, -9], 'Ôm cả khối nặng, kéo từ từ ra khỏi vỏ tàu. Chỉ là bọc vải dầu buộc dây, không thấy cấu tạo [F3]'],
  ['B02', 18, 'P05_long_cong', 'slow_zoom_out', {}, [L('nao_vac', 0.5, 0.79, 0.34, { path: [[0, 0.56, 0.77], [28, 0.44, 0.8]], scale: [[0, 0.9], [28, 1.1]], rotate: [[0, 1], [9, -1.5], [18, 1.5], [28, 0]] })], ['heavy_step', 2, -9], 'Vác ngược trở ra, lưng còng xuống [F3]'],
  ['B02', 20, 'P03_can_vo_tau', 'slow_zoom_in', { bg_blur: 5, bg_zoom: 1.2, bg_focus: [0.5, 0.5] }, [L('khoi_min', 0.66, 0.66, 0.24), L('pin_do', 0.66, 0.4, 0.08, { scale: [[0, 1], [10, 1.25], [14, 1], [34, 1], [40, 1.3], [46, 1]] }), L('tay_run', 0.22, 0.58, 0.13, { path: [[0, 0.1, 0.58], [26, 0.26, 0.57], [60, 0.27, 0.575]], rotate: Array.from({ length: 31 }, (_, i) => [i * 2, i % 2 ? 1.2 : -1.2]) })], ['heartbeat', 0, -7], 'G-VẬT. Bàn tay run bên khối thuốc nổ; biểu tượng pin chớp lên một cái đúng chữ "nổ" [F3]'],
  // B03
  ['B03', 0, 'P06_song_sai_gon_tau_vao', 'slow_zoom_in', { source_note: 'Tàu Card · 5/1964', depth: d([0.4], [0.02, 0.01], [0, 0.12]) }, [], ['ship_horn', 0, -7], 'G-TOÀN từ trên cao: con tàu to hơn cả khu phố tiến vào. Đổi sang màu hoàng hôn để báo là chuyện khác, tàu khác [F10]'],
  ['B03', 6, 'P07_mui_tau_cap_ben', 'pan_up', { source_note: 'Tàu Card · 5/1964', depth: d([0.4], [0, 0.03], [0, 0.1]) }, [L('nao_lung', 0.36, 0.86, 0.15, { shadow: true })], ['rope_creak', 4, -10], 'G-THẤP ngước lên: mũi tàu cao ngất, anh Náo bé xíu đứng nhìn từ sau lưng [F4][F10]'],
  ['B03', 10, 'P08_boong_truc_thang', 'slow_zoom_out', { depth: d([0.4], [-0.03, 0], [0.12, 0]) }, [], ['rotor_soft', 6, -10], 'G-CAO dọc boong: trực thăng xếp kín, đúng chữ "chở máy bay" [F9][F10]'],
  ['B03', 15, 'P09_ben_den_pha', 'punch_in', { fx: [{ kind: 'flash', from: 20, dur: 5, color: '#FFFFFF' }] }, [], ['floodlight_on', 20, -6], 'Đèn bật sáng lóa đúng chữ "đèn": không chỗ nấp. Không vẽ lính gác vì hồ sơ không có dòng nào ghi [F5]'],
  ['B03', [20, -8], 'P10_mat_cat_duong_cong', 'static', { ...SD, cam: [[0, 1.35, 0.42, 0.24], [10, 1.35, 0.42, 0.24], [34, 1.3, 0.45, 0.58]] }, [], ['dig_whoosh', 8, -8], 'Máy tụt từ mặt bến sáng đèn xuống lòng đất: trên sáng, dưới tối [F5]'],
  ['B03', 23, 'P10_mat_cat_duong_cong', 'static', { ...SD, cam: [[0, 1.3, 0.45, 0.58], [18, 1.12, 0.52, 0.55]], pointers: [{ from: [0.2, 0.585], to: [0.69, 0.585], at: 2, trace: true, color: '#E53935' }] }, [], ['pointer_draw', 2, -9], 'HÌNH PHẢI HIỂU NGAY: nét đỏ chạy dọc đường cống từ nắp cống ra sát mạn tàu [F5]'],
  ['B03', 26, 'P11_ngay_xua_cong_truong', 'slow_zoom_in', {}, [L('cha_chi', 0.34, 0.78, 0.42, { bob: 'idle', shadow: true }), L('nao_dung', 0.78, 0.8, 0.38, { flip: true, shadow: true })], ['memory_chime', 0, -11], 'Ký ức nắng vàng: người cha thợ hồ chỉ chiếc bay xuống nắp cống, anh Náo nhìn theo [F5]'],
  // B04
  ['B04', 0, 'P12_song_dem_toan', 'slow_zoom_in', {}, [L('xuong_cheo_a', 0.4, 0.6, 0.085, { path: [[0, 0.3, 0.6], [60, 0.46, 0.56]], ...cheo('B04') })], ['oar_row', 0, -8], 'G-TOÀN. Chiếc xuồng bé xíu giữa dòng sông đen [F1][F6]'],
  ['B04', 9, 'P13_mat_song_can', 'pan_right', { ripple: { at: [0.5, 0.72], beats: [4, 20, 36] } }, [L('xuong_cheo_a', 0.5, 0.725, 0.36, { path: [[0, 0.44, 0.725], [46, 0.54, 0.725]], bob: 'float', ...cheo('B04') })], ['oar_row', 0, -8], 'Sát mặt nước: anh Hùng chèo, anh Náo ngồi mũi, khối phủ bạt ở giữa [F1]'],
  ['B04', 15, 'P14_den_pha_lao_toi', 'punch_in', { fx: [{ kind: 'flash', from: 13, dur: 6, color: '#FFF6D8' }, ...shake([0, 30])] }, [], ['patrol_engine', 0, -6], 'Mũi tàu lao thẳng vào mặt người xem, đèn lóa đúng chữ "rọi đèn" [F6]'],
  ['B04', 20, 'P13_mat_song_can', 'punch_in', { night: [[0, 0]], fx: [{ kind: 'speed_lines', from: 0, dur: 20 }, ...shake([0, 20])] }, [L('tau_cs', 0.86, 0.71, 0.3, { path: [[0, 1.15, 0.71], [19, 0.8, 0.71]] }), L('xuong_cheo_a', 0.3, 0.73, 0.3, { path: [[0, 0.36, 0.73], [19, 0.26, 0.73]], z: 5, ...cheo('B04') })], ['siren_short', 0, -8], 'Hai con thuyền trong một khung: tàu cảnh sát ập sát mũi xuồng [F6]'],
  // B05
  ['B05', 0, 'P13_mat_song_can', 'slow_zoom_in', { ...KE, bg_blur: 10, bg_zoom: 1.3, bg_focus: [0.5, 0.6], fx: [{ kind: 'rays', from: 0, dur: 40, at: [1, 0.3], color: '#FFF3C8' }] }, [L('nao_can', 0.46, 0.76, 0.52)], ['tension_hold', 0, -11], 'G-CẬN. Mặt anh Náo sáng rực trong đèn pha, bình tĩnh; một bên mày nhướng lên đúng chữ "nhanh trí" [F6]'],
  ['B05', 4, 'P13_mat_song_can', 'slow_zoom_in', { ...KE, fx: [{ kind: 'rays', from: 0, dur: 60, at: [1, 0.3], color: '#FFF3C8' }] }, [L('xuong_noi', 0.5, 0.735, 0.42, { bob: 'float', talk_blocks: ['B05'] })], null, 'Anh Náo ngửa tay nói nhẹ như không; anh Hùng ngồi đè lên tấm bạt. Người xem biết dưới bạt là gì, cảnh sát thì không [F6]'],
  ['B05', 10, 'P15_boong_tau_canh_sat', 'punch_in', { ...KE }, [L('cs_xoa_cam', 0.56, 0.76, 0.46, { bob: 'idle' }), L('bong_radio', 0.3, 0.4, 0.16, { enter: 'pop', enter_at: 10 }), L('bong_radio', 0.72, 0.28, 0.12, { enter: 'pop', enter_at: 18 }), L('bong_radio', 0.46, 0.2, 0.1, { enter: 'pop', enter_at: 25 })], ['radio_pop', 10, -7], 'Viên cảnh sát xoa cằm, mắt sáng lên; bong bóng radio nảy ra một, hai, ba cái đúng chữ "chia" [F6]'],
  // B06
  ['B06', 0, 'P16_ban_ghi_am', 'slow_zoom_in', { ...KE }, [], ['tape_click', 2, -8], 'Máy ghi âm cũ: nhắc đây là lời ông kể lại. Không vẽ ông lúc già, không nói ông còn hay mất [F6]'],
  ['B06', 4, 'P15_boong_tau_canh_sat', 'slow_zoom_in', { ...KE }, [L('cs_phay_tay', 0.56, 0.76, 0.46, { rotate: [[0, 0], [8, -3], [16, 2], [24, -3], [32, 0]] })], ['cloth_wave', 8, -10], 'Phẩy tay cho đi [F6]'],
  ['B06', [8, -2], 'P17_giua_song_trang', 'slow_zoom_out', { ...KE, ripple: { at: [0.58, 0.7], beats: [4, 24] } }, [L('tau_cs', 0.58, 0.69, 0.26, { bob: 'float' })], ['engine_off', 4, -7], 'G-TOÀN. Tắt máy, neo giữa sông trăng, viên cảnh sát gác chân. Nhạc hạ xuống [F6]'],
  ['B06', [13, -3], 'P17_giua_song_trang', 'slow_zoom_in', { ...KE, bg_zoom: 1.15, bg_focus: [0.5, 0.6] }, [L('xuong_cheo_a', 0.2, 0.62, 0.11, { path: [[0, 0.12, 0.62], [30, 0.4, 0.61]], ...cheo('B06') }), L('cs_gac_chan', 0.68, 0.82, 0.46, { z: 8 })], ['chair_creak', 2, -8], 'HÌNH BUỒN CƯỜI NHẤT: viên cảnh sát quay lưng, gác chân ngắm trăng; chiếc xuồng chở mìn lướt qua ngay phía sau [F6]'],
  // B07
  ['B07', 0, 'P05_long_cong', 'slow_zoom_in', {}, [L('nao_bo', 0.56, 0.72, 0.2, { path: [[0, 0.52, 0.73], [32, 0.6, 0.7]] }), L('hung_bo', 0.32, 0.8, 0.27, { path: [[0, 0.26, 0.81], [32, 0.36, 0.79]] })], ['crawl_water', 0, -8], 'Cùng lòng cống của B02, lần này có hai người [F1][F5]'],
  ['B07', 4, 'P18_duoi_chan_vo_tau', 'slow_zoom_out', { depth: d([0.4], [0, 0.03], [0.12, 0]) }, [L('hai_gan', 0.56, 0.84, 0.14)], ['metal_tap', 30, -8], 'G-NGƯỢC. Vách thép cao như núi, hai người bé xíu nâng bọc vải dầu lên. Không cho thấy cách gắn [F1]'],
  ['B07', 10, 'P03_can_vo_tau', 'punch_in', { caption_position: 'top', HEAD: 'PIN TỐT' }, [L('khoi_min', 0.5, 0.68, 0.27), L('pin_xanh', 0.5, 0.42, 0.12, { enter: 'pop', enter_at: 18 })], ['battery_full', 18, -7], 'Cùng khung hình với "PIN YẾU" ở đầu phim, nhưng pin xanh đầy vạch bật lên đúng chữ "pin" [F2]'],
  ['B07', 15, 'P17_giua_song_trang', 'pan_left', { ...KE }, [L('tau_cs', 0.66, 0.69, 0.26, { bob: 'float' }), L('xuong_cheo_a', 0.2, 0.72, 0.17, { path: [[0, 0.12, 0.72], [50, 0.3, 0.72]], z: 5, ...cheo('B07') })], ['oar_row', 0, -9], 'Quay về, tàu cảnh sát vẫn nằm nguyên chỗ cũ [F6]'],
  ['B07', 22, 'P15_boong_tau_canh_sat', 'punch_in', { ...KE }, [L('cs_chia_tay', 0.56, 0.76, 0.48, { bob: 'idle' }), L('bong_radio', 0.7, 0.22, 0.11, { enter: 'pop', enter_at: 6 })], ['comic_pluck', 4, -8], 'Chìa tay chờ phần radio [F6]'],
  // B08
  ['B08', 0, 'P19_can_phong_nho', 'slow_zoom_in', { music: 'low' }, [L('hai_ngoi', 0.5, 0.76, 0.34)], ['door_close', 2, -9], 'Căn phòng nhỏ, dấu chân bùn từ cửa vào, hai người lấm bùn. Nhạc hạ xuống [F7]'],
  ['B08', 6, 'P20_chieu_nhin_tu_tren', 'slow_zoom_in', { music: 'low' }, [L('hai_nam', 0.5, 0.82, 0.6), L('kim_phut', 0.5, 0.44, 0.5, { rotate: [[0, -40], [50, -14]], pivot: [0.5, 1], opacity: 0.35, z: 20 }), L('kim_gio', 0.5, 0.44, 0.34, { rotate: [[0, 84], [50, 87]], pivot: [0.5, 1], opacity: 0.35, z: 20 })], ['clock_tick', 0, -6], 'GÓC NHÌN CỦA CHIẾC ĐỒNG HỒ: hai người nằm nhìn thẳng lên mình, bóng kim lướt qua mặt họ [F7]'],
  ['B08', 12, 'P21_noi_va_hai_bat', 'slow_zoom_in', { music: 'low', smoke: { at: [0.5, 0.36] } }, [], ['pot_simmer', 0, -11], 'Nồi bốc khói, hai cái bát sạch trơn, không ai động [F7]'],
  ['B08', [16, -4], 'P03_can_vo_tau', 'slow_zoom_in', { music: 'low', night: [[0, 0.45]] }, [L('khoi_min', 0.5, 0.68, 0.27), L('pin_do', 0.5, 0.42, 0.12, { scale: pulse(6, 1, 1.08, 9) })], ['battery_low', 24, -10], 'Nhớ lại đúng khung hình đầu phim, tối hơn: pin đỏ. Người xem hiểu ngay họ sợ gì [F2]'],
  // B09
  ['B09', [0, -8], 'P22_mat_dong_ho', 'slow_zoom_in', { music: 'off' }, [L('kim_gio', 0.5, 0.44, 0.17, { rotate: [[0, 89], [36, 90]], pivot: [0.5, 1] }), L('kim_phut', 0.5, 0.44, 0.25, { rotate: [[0, -6], [14, -6], [17, -3], [22, -3], [25, 0]], pivot: [0.5, 1] })], ['clock_tick', 0, -4], 'Tắt hẳn nhạc, chỉ còn tích tắc. Kim phút nhích hai nấc, dừng đúng ba giờ ở chữ "sáng" [F1]'],
  ['B09', 'LANG+2', 'P20_chieu_nhin_tu_tren', 'slow_zoom_in', { music: 'off', bg_zoom: 1.5, bg_focus: [0.5, 0.36] }, [L('hai_nam', 0.5, 1.12, 0.95)], ['deep_silence', 0, -14], 'KHOẢNH KHẮC MẠNH NHẤT: hơn một giây im phăng phắc. Cận hai gương mặt, không ai chớp mắt [F7]'],
  ['B09', 'LANG+38', 'P23_cua_so_loe_cam', 'punch_in', { music: 'off', ripple: { at: [0.5, 0.62], beats: [3, 10, 18] }, fx: [{ kind: 'flash', from: 0, dur: 7, color: '#FFB347' }, ...shake([1, 22])] }, [], ['distant_blast', 0, -2], 'NỔ: cửa sổ lóe cam, cả phòng rung, nước trong bát gợn sóng. Tiếng nổ vọng từ xa, không thấy người [F1]'],
  // B10
  ['B10', 0, 'P24_dai_tay_duong', 'slow_zoom_in', { source_note: 'Thế chiến 2', depth: d([0.4], [0.03, 0.02], [0, 0.16]), fx: shake([0, 40]) }, [], ['ocean_storm', 0, -5], 'Cắt sang quá khứ oai hùng: rẽ sóng Đại Tây Dương, tàu ngầm bỏ chạy bên dưới. Tương phản với cảnh kế [F9]'],
  ['B10', 7, 'P25_tau_chim_binh_minh', 'slow_zoom_out', { caption_position: 'top', HEAD: '2/5/1964', depth: d([0.42], [0.02, 0.02], [0.16, 0]), smoke: { at: [0.5, 0.3] } }, [], ['hull_groan', 0, -5], 'CẢNH HOÀNH TRÁNG NHẤT: bình minh đỏ, con tàu khổng lồ nghiêng chìm ngay tại bến. Im lặng, không đùa, không thấy người [F1][F10][F11]'],
  ['B10', 13, 'P26_truc_vot', 'pan_up', { depth: d([0.4], [-0.02, 0.02], [0, 0.1]) }, [], ['winch_cable', 0, -8], 'Cần cẩu, tàu kéo, cáp căng: phải hơn hai tuần mới kéo lên [F11]'],
  // B11
  ['B11', 0, 'P27_hem_sang_som', 'slow_zoom_in', {}, [L('nao_di', 0.5, 0.76, 0.36, { scale: [[0, 0.78], [56, 1.06]], bob: 'walk', shadow: true })], ['morning_street', 0, -10], 'Sáng hôm sau, con hẻm bình thường, anh Náo khoác túi đồ nghề ra khỏi nhà [F8]'],
  ['B11', [7, -2], 'P28_cong_cang_tau_nghieng', 'static', { cam: [[0, 2.0, 0.5, 0.72], [92, 1.9, 0.5, 0.71]] }, [L('tho_a', 0.3, 0.76, 0.2, { scale: [[0, 0.9], [92, 1.04]], bob: 'walk', shadow: true }), L('tho_b', 0.7, 0.75, 0.19, { scale: [[0, 0.9], [92, 1.04]], bob: 'walk', shadow: true }), L('nao_di', 0.5, 0.8, 0.25, { scale: [[0, 0.9], [92, 1.06]], bob: 'walk', shadow: true, z: 6 })], ['gate_crowd', 0, -10], 'CÂU ĐÁNG KỂ LẠI. Dòng thợ vào cổng, anh Náo đi giữa, bình thản. Khung hình cố ý che phần phía sau [F8]'],
  ['B11', [17, -3], 'P28_cong_cang_tau_nghieng', 'static', { cam: [[0, 1.9, 0.5, 0.71], [20, 1, 0.5, 0.5]] }, [L('tho_a', 0.3, 0.76, 0.208, { bob: 'walk', shadow: true }), L('tho_b', 0.7, 0.75, 0.198, { bob: 'walk', shadow: true }), L('nao_di', 0.5, 0.8, 0.265, { bob: 'walk', shadow: true, z: 6 })], ['reveal_hit', 8, -6], 'Đúng hai chữ "Đi làm", máy giật lùi: ngay sau lưng anh là con tàu nghiêng khổng lồ. Nối về khung 0 cũng là vỏ tàu [F8][F10]'],
];

const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const TOTAL = sb.audio.total_frames;
const starts = T.map((r, i) => {
  const b = B[r[0]];
  if (i === 0) return 0;
  if (typeof r[1] === 'string') return b.words.at(-1).end_frame + 4 + Number(r[1].slice(5));
  if (Array.isArray(r[1])) return b.words[r[1][0]].start_frame + r[1][1];
  return r[1] === 0 ? b.start_frame : b.words[r[1]].start_frame - 1;
});
const w0of = (r, b) => (typeof r[1] === 'string' ? b.words.length : Array.isArray(r[1]) ? r[1][0] : r[1]);
const scenes = T.map((r, i) => {
  const [bl, , img, cam, more, layers, sfx, note, tr] = r;
  const b = B[bl], next = T[i + 1], same = next && next[0] === bl;
  const text = b.words.slice(w0of(r, b), same ? w0of(next, b) : b.words.length).map((w) => w.text).join(' ');
  const dur = (next ? starts[i + 1] : TOTAL) - starts[i];
  const tp = { subtitle_y: 0.76, ...more, ...(layers.length ? { layers } : {}) };
  const head = tp.HEAD ?? null; delete tp.HEAD;
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`, chapter: CHAP[bl], script_ref: bl, start_frame: starts[i], duration_frames: dur, start_sec: +(starts[i] / 30).toFixed(3), duration_sec: +(dur / 30).toFixed(3),
    template_type: 'anim_scene', template_props: tp, voice_text: text, on_screen_text: head, visual_asset_prompt: bg(img),
    asset: { kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: LIC },
    camera_motion: cam, sfx_cue: sfx ? { name: sfx[0], offset_frames: sfx[1], gain_db: sfx[2] } : null, transition_in: tr ?? 'cut',
    notes: `${img.slice(0, 3)} · ${note}`,
  };
});
const used = new Set(T.map((r) => r[2]));
for (const k of Object.keys(IMG)) if (!used.has(k)) console.log('⚠ ảnh không dùng', k);
// lớp: mọi file phải có trong tờ tư thế hoặc do máy dựng
const MAY = ['kim_gio', 'kim_phut'];
const where = {};
for (const s of scenes) for (const l of s.template_props.layers ?? []) for (const f of [l.file, l.file_talk].filter(Boolean)) (where[f.slice(12, -4)] ??= new Set()).add(s.scene_id);
const inSheet = new Set(Object.values(CAST).flatMap((c) => c[2].map((p) => p[0])));
for (const k of Object.keys(where)) if (!inSheet.has(k) && !MAY.includes(k)) console.log('✗ lớp không có tờ', k);
for (const k of inSheet) if (!where[k]) console.log('⚠ tư thế không dùng', k);

sb.scenes = scenes;
sb.gate = { gate: 'G3', status: 'draft', approved_by: null, approved_at: null, notes: 'đang dựng' };
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// Tờ tư thế
const ds = (s) => [...(s ?? [])].join(', ');
let c = `---
ep_id: ep30_tau_san_bay_card
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-15
---

# Ảnh tách lớp — ep30_tau_san_bay_card

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT), không dùng Gemini. Khối phong cách chép nguyên văn từ \`characters/char_chibi_2d_trong_3d.md\`. Tham chiếu \`ref\` = \`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png\`. Tách: \`uv run pipelines/cutout.py assets/cast/_goc/Cn.png --out assets/cast/_tach --split --parts N\`.
>
> - **Anh Náo** (người thật): khuôn chibi chung, không dựng giống mặt; nhận ra bằng **áo thợ xanh bạc + khăn vàng vắt cổ**. Luôn điềm tĩnh.
> - **Anh Hùng** (người thật): áo bà ba nâu đất, da sẫm hơn. Luôn điềm tĩnh.
> - **Đồng đội lần đầu (1963)** là nhân vật chung, đội mũ vải xanh rêu: các nguồn lệch nhau về việc ai đi cùng, nên không gọi tên.
> - **Viên cảnh sát** là nhân vật hư cấu, áo trắng, mũ trắng, không phù hiệu. Là người Việt nên không dùng màu xám thép, tím than (kinh thánh mục 6). Tiếng cười rơi vào nhân vật này.
> - **An toàn:** khối thuốc nổ chỉ là bọc vải dầu buộc dây, không dây điện, không đồng hồ, không cấu tạo. Không vẽ người bị nạn. Tàu không số hiệu, không cờ.
> - **Máy tự dựng, không cần vẽ:** \`kim_gio.png\`, \`kim_phut.png\` (kim đồng hồ).
> - Hai hình một nhịp \`xuong_cheo_a\` ↔ \`xuong_cheo_b\` phải trùng khung, trùng cỡ, trùng vị trí.

`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · \`--parts ${ps.length}\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${ds(where[p[0]])} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);

// Bảng hình tiếng Việt cho chủ kênh
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
let v = `# Bảng hình tiếng Việt — ep30_tau_san_bay_card

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật. \`P..\` là mã nền cần vẽ.

| Cảnh | Lúc | Dài | Lời đọc | Nền | Thấy gì trên hình |
|---|---|---|---|---|---|
${scenes.map((s) => `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '*(không lời)*'} | ${s.notes.slice(0, 3)} ${IMG[s.asset.file.slice(13, -4)][0]} | ${s.notes.slice(6)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`).join('\n')}
`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', v);

const du = scenes.map((s) => s.duration_frames);
console.log('cảnh', scenes.length, '· nền', used.size, '· tờ', Object.keys(CAST).length, '· tiếng', new Set(T.filter((r) => r[6]).map((r) => r[6][0])).size, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL);
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.asset.file.slice(13, -4).padEnd(26), s.voice_text);
