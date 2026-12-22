// Vẽ ảnh ep30 bằng Codex: node ve30.mjs <song song> <P06 C1 … | all>  (bỏ qua ảnh đã có; "!P03" = vẽ lại)
// Ảnh nào cần ảnh tham chiếu của chính tập mà chưa có thì tự chờ tới khi ảnh đó vẽ xong.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { IMG, CAST, bg } from './anh30.mjs';
const E = 'projects/meo_ham_hoc/episodes/', D = E + 'ep30_tau_san_bay_card/', B = D + 'assets/broll/', G = D + 'assets/cast/_goc/';
// tham chiếu phong cách ngoài tập: K1 nền đêm (ep27), K2 nền ngày thành phố (ep16), ref tờ nhân vật của kênh (ep13)
const K = { K1: E + 'ep27_dia_dao_cu_chi/assets/broll/P06_dong_dat_dem_trang.png', K2: E + 'ep16_dinh_doc_lap/assets/broll/P03_dinh_toan.png', ref: E + 'ep13_to_vinh_dien/assets/cast/_goc/C1.png' };
// nền: ảnh tham chiếu theo thứ tự (P06 = con tàu gốc, P12 = dòng sông, P19 = căn phòng, P25 = tàu chìm)
const RB = {
  P01: 'K1 P06', P02: 'K1 P01', P03: 'K1 P01', P04: 'K1 P01', P05: 'K1', P06: 'K2', P07: 'P06 K2', P08: 'P06', P09: 'K1 P06', P10: 'K1 P06',
  P11: 'K2', P12: 'K1', P13: 'K1 P12', P14: 'K1 P12', P15: 'P14 P12', P16: 'K2', P17: 'P12 P06', P18: 'K1 P01', P19: 'K1', P20: 'P19',
  P21: 'P19', P22: 'P19', P23: 'P19', P24: 'P06', P25: 'P26 P06', P26: 'P25', P27: 'K2', P28: 'P25 P27',
};
const THEM = (() => { try { return JSON.parse(fs.readFileSync(new URL('./them30.json', import.meta.url), 'utf8')); } catch { return {}; } })(); // {"P21":"câu sửa khi vẽ lại"}
const keys = Object.keys(IMG), findP = (k) => keys.find((x) => x.startsWith(k + '_'));
const isC = (k) => /^C\d+$/.test(k);
const file = (k) => K[k] ?? (isC(k) ? G + k + '.png' : B + findP(k) + '.png');
const refsOf = (k) => isC(k) ? (CAST[k][1] === '—' ? [] : CAST[k][1].split(', ')) : RB[k].split(' ');
const KIND = { K1: 'ONLY a style reference (3D rendering style, light, finish) — do NOT copy its place or objects', K2: 'ONLY a style reference (3D rendering style, light, finish) — do NOT copy its place or objects' };
const pre = (k, R) => isC(k) ? '' : `Of the attached images, ${R.map((r, i) => `number ${i + 1} is ${KIND[r] ?? 'an earlier image of this same film: keep the SAME ship design / place, the same colors and the same rendering style, but use the NEW camera angle and composition described below'}`).join('; ')}.\n`;
const prompt = (k) => isC(k) ? CAST[k][3] : bg(findP(k));
const [n, ...list] = process.argv.slice(2);
const all = [...keys.map((k) => k.slice(0, 3)), ...Object.keys(CAST)];
const jobs = (list[0] === 'all' ? all : list).map((a) => ({ redo: a.startsWith('!'), k: a.replace('!', '') })).filter(({ redo, k }) => redo || !fs.existsSync(file(k)));
const busy = new Set(jobs.map((j) => j.k)); let stop = false;
fs.mkdirSync(G, { recursive: true });
const one = ({ k }) => new Promise((res) => {
  const R = refsOf(k), dest = file(k);
  if (fs.existsSync(dest)) { const bo = (isC(k) ? G : B) + '_bo/'; fs.mkdirSync(bo, { recursive: true }); fs.renameSync(dest, `${bo}${k}_${Date.now()}.png`); }
  const t = Date.now(), p = spawn(process.execPath, ['_workflows/bin/codex_image.mjs', '--out', dest, '--ep', 'ep30_tau_san_bay_card', ...R.flatMap((r) => ['-i', file(r)])], { windowsHide: true });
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
