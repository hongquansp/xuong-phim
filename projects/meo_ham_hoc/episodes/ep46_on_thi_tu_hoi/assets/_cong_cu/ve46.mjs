// Vẽ ảnh ep46 bằng Codex: node ve46.mjs <song song> <P02 P04 C1 … | all>  (bỏ qua ảnh đã có; "!P02" = vẽ lại)
// Prompt lấy từ 03_storyboard.json (visual_asset_prompt) và 03_cast_prompts.md (khối ``` của C1–C3, O1) — đã qua G3 (2026-12-21). Tập này không vẽ nền mới (P03 dùng lại).
// Ảnh cần ảnh tham chiếu của chính tập mà chưa có thì tự chờ tới khi ảnh đó vẽ xong. Chạy từ gốc xưởng.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
const E = 'projects/meo_ham_hoc/episodes/', D = E + 'ep46_on_thi_tu_hoi/', B = D + 'assets/broll/', G = D + 'assets/cast/_goc/';
// tham chiếu ngoài tập: ref tờ nhân vật chuẩn của kênh (ep13), ref42C1 bố (ep42), ref42C2 cậu bé (ep42), ref42C3 cậu bé + anh trai (hình 3, ep42), ref42O1 tờ đồ vật (ep42)
const G42 = E + 'ep42_meo_nho_cung_dien/assets/cast/_goc/';
const K = { ref: E + 'ep13_to_vinh_dien/assets/cast/_goc/C1.png', ref42C1: G42 + 'C1.png', ref42C2: G42 + 'C2.png', ref42C3: G42 + 'C3.png', ref42O1: G42 + 'O1.png', P03: B + 'P03_phong_khach_chu_nhat.png' };
// thứ tự tham chiếu đúng như prompt nhắc: tờ 1 = chuẩn kênh, tờ 2 = nhân vật của ep42 (bố · anh trai ở hình 3 · cậu bé)
const RB = { C1: 'ref ref42C1', C2: 'ref ref42C3', C3: 'ref ref42C2', O1: 'ref42O1' };
const KIND = {
  P03: 'a style reference from this same film (3D rendering style, colors, finish, the same cozy apartment) — do NOT copy its exact composition',
};
const THEM = (() => { try { return JSON.parse(fs.readFileSync(new URL('./them46.json', import.meta.url), 'utf8')); } catch { return {}; } })(); // {"P02":"câu sửa khi vẽ lại"}

const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
if (sb.gate?.status !== 'approved') { console.log('G3 chưa duyệt — không vẽ'); process.exit(3); }
const IMG = {}; // P02 → [tên file, prompt]
for (const s of sb.scenes) if (s.asset.file?.startsWith('assets/broll/')) { const n = s.asset.file.slice(13, -4); if (n.startsWith('P03')) continue; IMG[n.slice(0, 3)] ??= [n, s.visual_asset_prompt]; }
const castMd = fs.readFileSync(D + '03_cast_prompts.md', 'utf8');
const CAST = Object.fromEntries(['C1', 'C2', 'C3', 'O1'].map((k) => [k, castMd.split(`## ${k} `)[1].split('```')[1].trim()]));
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
  const t = Date.now(), p = spawn(process.execPath, ['_workflows/bin/codex_image.mjs', '--out', dest, '--ep', 'ep46_on_thi_tu_hoi', ...R.flatMap((r) => ['-i', file(r)])], { windowsHide: true });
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
