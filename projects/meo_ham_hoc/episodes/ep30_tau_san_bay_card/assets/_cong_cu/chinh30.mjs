// Chỉnh thông số ep30 sau khi có tranh thật (không đổi lời, cảnh, mốc thời gian, tranh) — chạy lại được nhiều lần.
// Thứ tự khi dựng lại storyboard: sb30.mjs → gate30.mjs → chinh30.mjs
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep30_tau_san_bay_card/', f = D + '03_storyboard.json';
const s = JSON.parse(fs.readFileSync(f, 'utf8'));
const S = Object.fromEntries(s.scenes.map((x) => [x.scene_id, x]));
for (const x of s.scenes) if (fs.existsSync(D + x.asset.file)) x.asset.status = 'generated';
const tp = (id, o) => Object.assign(S[id].template_props, o);
const lay = (id, file, o) => { const l = S[id].template_props.layers.filter((x) => x.file === `assets/cast/${file}.png`); if (!l.length) throw new Error(`${id} không có lớp ${file}`); for (const x of l) Object.assign(x, o); };
const dp = (id, o) => Object.assign(S[id].template_props.depth, o);
s.audio.music_file = 'assets/music/bed.wav'; s.audio.music_gain_db = 4;
// giọng phải hơn nền ≥ ~8 dB để nghe rõ trên loa điện thoại (đo bằng tron30.py)
for (const [id, g] of Object.entries({ S003: -20, S009: -15, S010: -14, S015: -13, S018: -15, S019: -20, S028: -10, S039: -12, S040: -13 })) S[id].sfx_cue.gain_db = g;

// P01: mặt nước bắt đầu ở y ≈ 0,77 — gợn nước đặt dưới đó, không nằm trên vỏ thép
tp('S001', { ripple: { ...S.S001.template_props.ripple, at: [0.6, 0.81] } });
// P02: hai cái đầu cao 0,46 thì rộng hơn khung (mất mép mặt hai bên) → 0,36
lay('S002', 'hai_nin_tho', { h: 0.36 }); lay('S002', 'hai_nhin_nhau', { h: 0.36 });
// S037 khoảnh khắc mạnh nhất: lớp hai người rộng gần bằng cao → cao 0,95 thì mất nửa mặt hai bên; 0,67 vừa khít bề ngang, cắt ngang đùi
lay('S037', 'hai_nam', { at: [0.5, 1.08], h: 0.67 });
// P28: đáy vỏ tàu ở y ≈ 0,58 → khung cận của S043 phải nằm dưới đó (phóng 2,5, nhắm y 0,8: thấy y 0,6–1,0, x 0,3–0,7)
// để con tàu chỉ hiện ra đúng chữ "Đi làm" (S044 lùi máy). Ba người dời xuống, thu nhỏ cho vừa dải đó; S044 giữ đúng chỗ, cỡ cuối S043.
const W = (f, x, y, h, o = {}) => ({ file: `assets/cast/${f}.png`, at: [x, y], h, bob: 'walk', shadow: true, ...o });
tp('S043', { cam: [[0, 2.5, 0.5, 0.8], [92, 2.4, 0.5, 0.79]], layers: [W('tho_a', 0.37, 0.89, 0.14, { scale: [[0, 0.9], [92, 1.04]] }), W('tho_b', 0.63, 0.885, 0.135, { scale: [[0, 0.9], [92, 1.04]] }), W('nao_di', 0.5, 0.92, 0.16, { scale: [[0, 0.9], [92, 1.06]], z: 6 })] });
tp('S044', { subtitle_y: 0.9, cam: [[0, 2.4, 0.5, 0.79], [20, 1, 0.5, 0.5]], layers: [W('tho_a', 0.37, 0.89, 0.1456), W('tho_b', 0.63, 0.885, 0.1404), W('nao_di', 0.5, 0.92, 0.1696, { z: 6 })] });
// P17: tàu cảnh sát (tỉ lệ 2,05:1) cao 0,26 thì rộng gần trọn khung, mất mép phải → thu nhỏ; xuồng S030 vào hẳn trong khung
lay('S025', 'tau_cs', { at: [0.55, 0.69], h: 0.2 });
lay('S030', 'tau_cs', { at: [0.74, 0.69], h: 0.16 });
lay('S030', 'xuong_cheo_a', { path: [[0, 0.26, 0.72], [50, 0.38, 0.72]] });
// P18: mép nước ở y ≈ 0,88 → hai người đứng trong nước (đường cắt ngang hông chìm dưới mép nước); phụ đề lên vách thép trơn
lay('S028', 'hai_gan', { at: [0.56, 0.93], h: 0.17 });
tp('S028', { subtitle_y: 0.6 });
// bong bóng radio không chạm dòng nguồn ở đỉnh khung (dòng nguồn cao tới y ≈ 0,13)
S.S022.template_props.layers.filter((l) => l.file.endsWith('bong_radio.png'))[2].at = [0.17, 0.6]; S.S022.template_props.layers.filter((l) => l.file.endsWith('bong_radio.png'))[1].at = [0.8, 0.36]; // S022 punch_in phóng ~1,2 lần quanh tâm → bong bóng giữa đỉnh bị đẩy lên dòng nguồn; dời sang trái, thấp
lay('S031', 'bong_radio', { at: [0.76, 0.32] });
// P22: tâm mặt đồng hồ đo trên tranh thật ở (0,5; 0,477)
lay('S036', 'kim_gio', { at: [0.5, 0.477] });
lay('S036', 'kim_phut', { at: [0.5, 0.477] });
// P10: ống cống nằm ngang ở y ≈ 0,634, chạy từ chân cống đứng (x ≈ 0,11) tới mạn tàu (x ≈ 0,69)
S.S014.template_props.pointers[0] = { ...S.S014.template_props.pointers[0], from: [0.12, 0.634], to: [0.69, 0.634] };

fs.writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
console.log('đã chỉnh; cảnh có tranh:', s.scenes.filter((x) => x.asset.status === 'generated').length, '/', s.scenes.length);
