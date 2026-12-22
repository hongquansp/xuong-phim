// Chỉnh thông số sau khi có tranh thật (không đổi lời, cảnh, mốc thời gian, tranh) — chạy lại được nhiều lần
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep31_yet_kieu_xich_bich/', f = D + '03_storyboard.json';
const s = JSON.parse(fs.readFileSync(f, 'utf8'));
const S = Object.fromEntries(s.scenes.map((x) => [x.scene_id, x]));
for (const x of s.scenes) if (fs.existsSync(D + x.asset.file)) x.asset.status = 'generated';
const tp = (id, o) => Object.assign(S[id].template_props, o);
const dp = (id, o) => Object.assign(S[id].template_props.depth, o);
s.audio.music_file = 'assets/music/bed.wav'; s.audio.music_gain_db = 4;
// giọng phải hơn nền ≥ ~7 dB để nghe rõ trên loa điện thoại (đo bằng tron31.py)
for (const [id, g] of Object.entries({ S001: -11, S002: -9, S003: -10, S006: -9, S007: -15, S008: -15, S022: -9, S023: -10, S024: -17, S025: -18, S026: -7, S029: -11, S030: -17, S032: -10, S033: -12, S041: -10, S045: -11 })) S[id].sfx_cue.gain_db = g;
for (const [id, n] of Object.entries({ S001: 'fire_roar_mo', S006: 'fire_burst_chay', S023: 'fire_burst_dong', S024: 'fire_roar_toi' })) S[id].sfx_cue.name = n;
S.S045.sfx_cue.offset_frames = 0; // tiếng vang lên cùng lúc tranh mở ra, trước lời nửa giây
// dưới nước không có mặt đất → tắt phần ghép mặt đất (từng làm méo chân Yết Kiêu ở cảnh giật dây)
for (const id of ['S002', 'S009', 'S013', 'S016', 'S017', 'S018', 'S019', 'S020', 'S025', 'S026', 'S027', 'S028']) dp(id, { ground: [2, 3] });
// người có tóc, dải khăn bay: dời lớp ít (không lộ viền), lấy chuyển động từ máy quay [khung, x, y, độ phóng]
dp('S017', { pan: [0.02, 0], focus: [0.5, 0.5] });
dp('S018', { pan: [0.012, 0], zoom: [0, 0.06], view: [[0, 0.5, 0.35, 1.04], [27, 0.6, 0.28, 1.2]] });
dp('S020', { pan: [0.008, 0], zoom: [0.05, 0], view: [[0, 0.42, 0.66, 1.6], [12, 0.42, 0.66, 1.55], [50, 0.5, 0.5, 1]] });
dp('S025', { pan: [0.008, 0], zoom: [0, 0.05], view: [[0, 0.5, 0.4, 1], [55, 0.5, 0.34, 1.16]] });
dp('S026', { pan: [0.015, 0.01], zoom: [0, 0.06], view: [[0, 0.3, 0.62, 1.4], [7, 0.42, 0.5, 1.06], [22, 0.46, 0.48, 1.02]] });
dp('S033', { pan: [0.012, -0.008], zoom: [0, 0.07], view: [[0, 0.5, 0.4, 1], [57, 0.5, 0.32, 1.13]] });
dp('S034', { pan: [-0.01, 0], zoom: [0, 0.04], view: [[0, 0, 0.34, 1.28], [72, 1, 0.34, 1.28]] });
dp('S038', { pan: [0.01, 0], zoom: [0, 0.05], view: [[0, 0.5, 0.4, 1], [62, 0.46, 0.28, 1.14]] });
dp('S039', { pan: [-0.01, 0], zoom: [0, 0.05], view: [[0, 0.5, 0.4, 1], [35, 0.46, 0.42, 1.15]] });
dp('S040', { pan: [0.012, 0], zoom: [0, 0.09], view: [[0, 0.5, 0.45, 1], [35, 0.5, 0.45, 1.08]] });
dp('S045', { pan: [0.006, 0.006], zoom: [0.04, 0], view: [[0, 0.46, 0.3, 1.34], [66, 0.5, 0.62, 1]] });
// cận người: không tách lớp (cuts rỗng), chỉ uốn cả tranh theo độ sâu → hết viền sáng quanh búi tóc, vai, thắt lưng
for (const id of ['S018', 'S020', 'S025', 'S026', 'S033', 'S034', 'S038', 'S039', 'S040', 'S045']) dp(id, { cuts: [] });
dp('S001', { cuts: [], pan: [0.01, 0.015], zoom: [0, 0.08], view: [[0, 0.46, 0.28, 1], [45, 0.46, 0.26, 1.16]] });
dp('S002', { cuts: [], pan: [-0.02, 0.01], zoom: [0, 0.05], view: [[0, 0.1, 0.36, 1.16], [45, 0.9, 0.4, 1.2]] });
dp('S009', { cuts: [], pan: [0.008, 0], zoom: [0, 0.05], view: [[0, 0.5, 0.36, 1], [64, 0.48, 0.3, 1.16]] });
dp('S010', { cuts: [], pan: [0.015, 0], zoom: [0, 0.09], view: [[0, 0.5, 0.5, 1], [72, 0.5, 0.42, 1.1]] });
dp('S012', { cuts: [], pan: [-0.01, 0], zoom: [0, 0.06], view: [[0, 0.5, 0.42, 1], [49, 0.52, 0.38, 1.14]] });
dp('S013', { cuts: [], pan: [-0.02, 0], zoom: [0, 0.04], view: [[0, 0, 0.42, 1.16], [50, 1, 0.42, 1.16]] });
dp('S014', { cuts: [], pan: [0.01, 0], zoom: [0, 0.05], view: [[0, 0.5, 0.44, 1], [44, 0.5, 0.42, 1.1]] });
dp('S016', { cuts: [], zoom: [0, 0.06] });
dp('S019', { cuts: [], pan: [-0.01, 0], zoom: [0, 0.06], view: [[0, 0.4, 0.4, 1], [24, 0.42, 0.42, 1.14], [60, 0.62, 0.42, 1.14]] });
dp('S021', { cuts: [], pan: [-0.015, 0], zoom: [0, 0.07], view: [[0, 0.5, 0.4, 1], [51, 0.5, 0.3, 1.1]] });
dp('S022', { cuts: [], pan: [-0.015, 0], zoom: [0, 0.08], view: [[0, 0.3, 0.34, 1.06], [40, 0.66, 0.26, 1.14]] });
dp('S031', { cuts: [], pan: [0.008, 0], zoom: [0, 0.04], view: [[0, 0.5, 0.36, 1], [27, 0.5, 0.34, 1.06]] });
dp('S044', { cuts: [], pan: [-0.008, 0], zoom: [0, 0.05], view: [[0, 0.5, 0.3, 1.4], [38, 0.5, 0.28, 1.55]] });
// phóng neo ở mép trên: búi tóc, mũ không trồi lên dưới dòng chữ đỉnh khung
for (const [id, x, z] of [['S001', 0.46, 1.16], ['S009', 0.48, 1.16], ['S024', 0.3, 1.06], ['S025', 0.5, 1.16], ['S031', 0.5, 1.08], ['S033', 0.5, 1.13], ['S038', 0.46, 1.14]])
  dp(id, { focus: [0.5, 0.05], view: [[0, x, 0, 1.03], [S[id].duration_frames, x, 0, z]] });
S.S026.sfx_cue.gain_db = -4; S.S027.sfx_cue.gain_db = 0; // khoảnh khắc mạnh nhất: không có lời, cho tiếng động nổi hẳn lên
fs.writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
console.log('đã chỉnh; cảnh có tranh:', s.scenes.filter((x) => x.asset.status === 'generated').length, '/', s.scenes.length);
