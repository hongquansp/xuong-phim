// Chỉnh thông số chuyển động sau khi có tranh thật (không đổi lời, cảnh, mốc thời gian, tranh) — chạy lại được nhiều lần
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep28_pham_ngu_lao/', f = D + '03_storyboard.json';
const s = JSON.parse(fs.readFileSync(f, 'utf8'));
const S = Object.fromEntries(s.scenes.map((x) => [x.scene_id, x]));
for (const x of s.scenes) if (fs.existsSync(D + x.asset.file)) x.asset.status = 'generated';
const tp = (id, o) => Object.assign(S[id].template_props, o);
const dp = (id, o) => Object.assign(S[id].template_props.depth, o);
dp('S003', { cuts: [0.2] }); dp('S018', { cuts: [0.2] }); dp('S043', { cuts: [0.2] });
tp('S004', { bg_zoom: 1.55, bg_focus: [0.415, 0] });
tp('S018', { bg_zoom: 1.5, bg_focus: [0.38, 0] });
dp('S022', { view: [[0, 0.08, 0.35, 1.3], [84, 0.96, 0.5, 1.3]], pan: [0, 0], zoom: [0, 0.04] });
tp('S033', { bg_zoom: 1.4, bg_focus: [0.31, 0.57] });
tp('S038', { bg_zoom: 1.6, bg_focus: [1, 0.373] });
dp('S043', { view: [[0, 0.42, 0.12, 1], [48, 0.42, 0.12, 1.45]], zoom: [0.02, 0.1], pan: [-0.02, 0] });
S.S009.template_props.air.haze = 0.2;
dp('S023', { focus: [0.28, 0.3], zoom: [0.1, 0], extra: [0.04, -0.04, 0] });
dp('S026', { pan: [0.03, 0.005], zoom: [0, 0.05], extra: [0, 0.11, 0.02], focus: [0.5, 0.5], ground: [0.68, 0.8] });
tp('S033', { bg_focus: [0.31, 0.45] });
s.audio.music_file = 'assets/music/bed.wav'; s.audio.music_gain_db = 4;
tp('S019', { sfx_extra: [19, 34].map((o) => ({ name: 'elephant_step', offset_frames: o, gain_db: -5 })) });
tp('S024', { sfx_extra: [{ name: 'elephant_step', offset_frames: 22, gain_db: -4 }] });
{ // năm tấm phù: to hơn, bóng đổ thật, năm bằng chữ vàng không hộp
  const X = [[0.2, 0.475, 0.14], [0.5, 0.475, 0.135], [0.8, 0.475, 0.14], [0.33, 0.67, 0.125], [0.7, 0.675, 0.145]], p = S.S005.template_props;
  p.layers.forEach((l, i) => Object.assign(l, { at: [X[i][0], X[i][1]], h: X[i][2], shadow: false, drop: true }));
  p.tags.forEach((t, i) => Object.assign(t, { at: [X[i][0], i < 3 ? 0.5 : 0.695], style: 'gold' }));
}
// gợn nước thật trong clip thay vòng trắng vẽ đè; bỏ vệt tốc độ ở S028 (nhìn như lỗi hình trên nền tranh sơn dầu)
delete S.S019.template_props.ripple; delete S.S040.template_props.ripple; delete S.S028.template_props.fx;
dp('S019', { ripple: { at: [0.5, 0.47], r: 0.4, flat: 0.55, beats: [4, 19, 34] } });
dp('S040', { ripple: { at: [0.53, 0.45], r: 0.45, flat: 0.5, beats: [2, 18, 34], amp: 7 } });
// giọng phải hơn nền ≥ ~7 dB để nghe rõ trên loa điện thoại (đo bằng tron.py)
for (const [id, g] of Object.entries({ S003: -9, S005: -13, S012: -11, S017: -11, S018: -14, S020: -12, S021: -11, S026: -9, S027: -12, S028: -10, S030: -11, S031: -11, S032: -12 })) S[id].sfx_cue.gain_db = g;
S.S005.template_props.sfx_extra.forEach((x) => (x.gain_db = -13));
fs.writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
console.log('đã chỉnh; ảnh có:', s.scenes.filter((x) => x.asset.status === 'generated').length, '/', s.scenes.length);
