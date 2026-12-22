// Chỉnh thông số sau khi có tranh, nhạc thật (không đổi lời, cảnh, mốc thời gian, tranh) — chạy lại được nhiều lần, sau sb34.mjs + gate34.mjs
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/', f = D + '03_storyboard.json';
const s = JSON.parse(fs.readFileSync(f, 'utf8'));
const S = Object.fromEntries(s.scenes.map((x) => [x.scene_id, x]));
for (const x of s.scenes) if (fs.existsSync(D + x.asset.file)) x.asset.status = 'generated';
// giọng phải hơn nền ≥ 8 dB để nghe rõ trên loa điện thoại (đo bằng tron34.py)
for (const [id, g] of Object.entries({ S003: -13, S004: -15, S005: -18, S006: -13, S007: -16, S014: -14, S016: -24, S017: -16, S023: -11, S026: -18, S036: -13 })) S[id].sfx_cue.gain_db = g;
// trang sổ P29 (đo trên ảnh kiểm khung 1720): mép trên trang ở ~0,41 khung, ngòi bút ở (0,38; 0,47) → hạ chữ xuống giữa trang, "MAI" ngay dưới ngòi bút
for (const it of S.S034.template_props.math.items) Object.assign(it, { at: [it.text === 'KIỆN' ? 0.7 : 0.32, 0.53], size: 0.062 }); // chữ nhỏ lại chút để "TRẦN" và "KIỆN" có khoảng trống
// S035 (vế 1 câu kết: ngựa trắng yên trống): khung mặc định lộ nửa người cung thủ bị cắt mặt ở mép phải (ảnh kiểm khung 1745)
// → máy quay chiều sâu neo mép trái, phóng 1,9→2 (khung chỉ còn 0–0,53 bề ngang tranh, mép cung ở 0,555), không lia ngang; Địa Lô chỉ hiện ở S036
Object.assign(S.S035.template_props.depth, { pan: [0, 0], view: [[0, 0, 0.6, 1.9], [S.S035.duration_frames, 0, 0.6, 2]] });
fs.writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
console.log('đã chỉnh; cảnh có tranh:', s.scenes.filter((x) => x.asset.status === 'generated').length, '/', s.scenes.length);
