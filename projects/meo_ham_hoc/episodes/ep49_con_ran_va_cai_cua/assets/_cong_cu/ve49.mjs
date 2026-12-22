// Vẽ ảnh ep49 bằng Codex: node ve49.mjs <song song> <N01 N04 C1 … | all>  (bỏ qua ảnh đã có; "!N01" = vẽ lại)
// Prompt lấy từ 03_storyboard.json (visual_asset_prompt của các nền N…) và 03_cast_prompts.md (khối ``` của C1–C6, O1) — đã qua G3 (2026-12-22). Nền P03, P20, P27 dùng lại, không vẽ.
// Ảnh cần ảnh tham chiếu của chính tập mà chưa có thì tự chờ tới khi ảnh đó vẽ xong. Chạy từ gốc xưởng.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
const E = 'projects/meo_ham_hoc/episodes/', EP = 'ep49_con_ran_va_cai_cua', D = E + EP + '/', B = D + 'assets/broll/', G = D + 'assets/cast/_goc/';
// tham chiếu ngoài tập: ref tờ nhân vật chuẩn của kênh (ep13) · ref40Z2 con ngựa (ep40, hình đầu bên trái) · ref42C1 người đàn ông áo xanh (ep42)
// nền kiểu 3D của kênh chỉ để giữ phong cách: S18 phòng đèn dầu ban đêm (ep18) · S24 đồng cỏ ban ngày (ep24) · S27 đêm có trăng (ep27) · S42 phòng khách (ep42) · P07 phòng ngủ đêm (ep42)
const G42 = E + 'ep42_meo_nho_cung_dien/assets/';
const K = {
  ref: E + 'ep13_to_vinh_dien/assets/cast/_goc/C1.png', ref40Z2: E + 'ep40_can_chi_nam_sinh/assets/cast/_goc/Z2.png', ref42C1: G42 + 'cast/_goc/C1.png',
  S18: E + 'ep18_the_chien_1/assets/broll/P41_phong_den_dau.png', S24: E + 'ep24_xe_tang_bon_nuoc/assets/broll/P12_dong_co_ngang.png', S27: E + 'ep27_dia_dao_cu_chi/assets/broll/P06_dong_dat_dem_trang.png',
  S42: G42 + 'broll/P03_phong_khach_chu_nhat.png', P07: G42 + 'broll/P07_phong_ngu_toi.png',
};
// thứ tự tham chiếu đúng như prompt nhắc ("attached image 1", "attached reference sheet 2"…)
const RB = {
  N01: 'S18', N02: 'N01', N03: 'N01', N04: 'S24', N05: 'N04 S27', N06: 'N04', N07: 'S42 P07',
  C1: 'ref ref40Z2', C2: 'ref C1', C3: 'ref C1', C4: 'ref ref40Z2', C5: 'ref ref42C1', C6: 'ref ref42C1', O1: 'ref40Z2 C4',
};
const ONLY = 'ONLY a style reference';
const KIND = {
  S18: ONLY + ' (3D rendering style, warm lamplight against night-blue shadows, finish) — do NOT copy its place, its window, its lamp or any of its objects',
  S24: ONLY + ' (3D rendering style, simplified grass, hills and round trees, finish) — do NOT copy its daylight, its colors or its dirt road',
  S27: ONLY + ' for night lighting (3D rendering style, moonlight, finish) — do NOT copy its place or the red heap',
  S42: ONLY + ' (3D rendering style, finish) — do NOT copy its place or objects',
  P07: 'ONLY a reference for night colors and mood — do NOT copy its window, shelf, plant, desk or room layout',
  N01: 'the workshop already drawn for this same film: keep exactly the same wall, floor, light and rendering style, as the text below asks',
  N04: 'the grassland already drawn for this same film: keep the same kind of grass, hills, trees and rendering style, as the text below asks',
};
const THEM = (() => { try { return JSON.parse(fs.readFileSync(new URL('./them49.json', import.meta.url), 'utf8')); } catch { return {}; } })(); // {"N01":"câu sửa khi vẽ lại"}

const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
if (sb.gate?.status !== 'approved') { console.log('G3 chưa duyệt — không vẽ'); process.exit(3); }
const IMG = {}; // N01 → [tên file, prompt]
for (const s of sb.scenes) if (s.asset.file?.startsWith('assets/broll/')) { const n = s.asset.file.slice(13, -4); if (!n.startsWith('N')) continue; IMG[n.slice(0, 3)] ??= [n, s.visual_asset_prompt]; }
const castMd = fs.readFileSync(D + '03_cast_prompts.md', 'utf8');
const CAST = Object.fromEntries(['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'O1'].map((k) => [k, castMd.split(`## ${k} `)[1].split('```')[1].trim()]));
const isC = (k) => /^[CO]\d+$/.test(k);
const file = (k) => K[k] ?? (isC(k) ? G + k + '.png' : B + IMG[k][0] + '.png');
const refsOf = (k) => RB[k].split(' ');
const pre = (k, R) => isC(k) ? '' : `Of the attached images, ${R.map((r, i) => `number ${i + 1} is ${KIND[r] ?? 'a style reference'}`).join('; ')}.\n`;
const prompt = (k) => isC(k) ? CAST[k] : IMG[k][1];
const [n, ...list] = process.argv.slice(2);
const all = [...Object.keys(IMG), ...Object.keys(CAST)];
const jobs = (list[0] === 'all' ? all : list).map((a) => ({ redo: a.startsWith('!'), k: a.replace('!', '') })).filter(({ redo, k }) => redo || !fs.existsSync(file(k)));
const busy = new Set(jobs.map((j) => j.k)); let stop = false;
fs.mkdirSync(G, { recursive: true });
const one = ({ k }) => new Promise((res) => {
  const R = refsOf(k), dest = file(k);
  if (fs.existsSync(dest)) { const bo = (isC(k) ? G : B) + '_bo/'; fs.mkdirSync(bo, { recursive: true }); fs.renameSync(dest, `${bo}${k}_${Date.now()}.png`); }
  const t = Date.now(), p = spawn(process.execPath, ['_workflows/bin/codex_image.mjs', '--out', dest, '--ep', EP, ...R.flatMap((r) => ['-i', file(r)])], { windowsHide: true });
  let o = ''; p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (o += d));
  p.stdin.end(pre(k, R) + prompt(k) + (THEM[k] ? '\nIMPORTANT CORRECTION: ' + THEM[k] : ''));
  p.on('close', (c) => { busy.delete(k); console.log(`${k} mã ${c} ${Math.round((Date.now() - t) / 1000)}s ${c ? o.trim().slice(-400) : ''}`); if (c === 6) stop = true; res(); });
});
console.log('cần vẽ', jobs.length, jobs.map((j) => j.k).join(' '));
const ready = (j) => refsOf(j.k).every((r) => K[r] || (!busy.has(r) && fs.existsSync(file(r))));
await Promise.all(Array.from({ length: +n }, async () => { while (jobs.length && !stop) {
  const i = jobs.findIndex(ready);
  if (i >= 0) await one(jobs.splice(i, 1)[0]);
  else if (busy.size === jobs.length) { console.log('KẸT: thiếu ảnh tham chiếu cho', jobs.map((j) => j.k).join(' ')); break; }
  else await new Promise((r) => setTimeout(r, 2000));
} }));
if (stop) console.log('HẾT HẠN MỨC — còn lại', jobs.map((j) => j.k).join(' '));
