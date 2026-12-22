// Chỉnh thông số sau khi có tranh, nhạc thật (không đổi lời, cảnh, mốc thời gian, tranh) — chạy lại được nhiều lần, sau sb35.mjs + gate35.mjs
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep35_da_tuong/', f = D + '03_storyboard.json';
const s = JSON.parse(fs.readFileSync(f, 'utf8'));
const S = Object.fromEntries(s.scenes.map((x) => [x.scene_id, x]));
for (const x of s.scenes) x.asset.status = fs.existsSync(D + x.asset.file) ? 'generated' : 'todo';
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(s.audio, { music_file: 'assets/music/bed.wav', music_gain_db: 1 }); // 4 như ep34 thì 11 cảnh giọng chỉ hơn nền 6–8 dB (tron35.py) → hạ 3 dB
// ── chỉnh theo ảnh kiểm / mức tiếng (điền khi dựng)
const GAIN = { S002: -14, S004: -15, S022: -14, S024: -11, S026: -14, S029: -14, S030: -15 }; // { S0xx: dB } — giọng phải hơn nền ≥ 8 dB (đo bằng tron35.py)
for (const [id, g] of Object.entries(GAIN)) S[id].sfx_cue.gain_db = g;
S.S024.template_props.caption_position = 'bottom'; // ảnh kiểm khung 1345: nhãn QUỐC TẢNG ở đỉnh che búi tóc (P22 cận mặt, đầu sát mép trên); cảnh này tắt phụ đề nên dải dưới trống
fs.writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
console.log('đã chỉnh; cảnh có tranh:', s.scenes.filter((x) => x.asset.status === 'generated').length, '/', s.scenes.length);
