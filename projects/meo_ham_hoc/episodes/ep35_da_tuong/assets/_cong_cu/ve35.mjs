// Vẽ tranh ep35 bằng Codex: node ve34.mjs <song song> <P01 P11 … | all>  (bỏ qua ảnh đã có; "!P03" = vẽ lại)
// Tranh nào cần tranh tham chiếu chưa có thì tự chờ tới khi tranh đó vẽ xong. Chạy từ gốc xưởng.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { IMG } from './anh35.mjs';
const E = 'projects/meo_ham_hoc/episodes/', D = E + 'ep35_da_tuong/', B = D + 'assets/broll/';
const K = {
  K1: E + 'ep28_pham_ngu_lao/assets/broll/P37_hai_tuong_dinh_nui.png',
  K2: E + 'ep31_yet_kieu_xich_bich/assets/broll/P07_yet_kieu.png',
  K3: E + 'ep31_yet_kieu_xich_bich/assets/broll/P35_hung_dao_len_thuyen.png',
  K4: E + 'ep34_nguyen_dia_lo/assets/broll/P26_ban_sach_den_dau.png',
};
const KTXT = {
  K1: 'a finished painting of the same film series: the man on the LEFT in the dark indigo-black robe with bronze trim is TRAN HUNG DAO — keep exactly his face, beard, topknot and costume; copy the painting style; do NOT copy the scene or the second man',
  K2: 'a finished painting of the same film series showing the face of YET KIEU — keep exactly his face and hair; do NOT copy his bare chest, the water or the scene',
  K3: 'a finished painting of the same film series: the armoured man on the right in the indigo robe is TRAN HUNG DAO and the man in the boat is YET KIEU — keep their faces and the painting style; do NOT copy the scene',
  K4: 'ONLY a style reference for warm oil-lamp interior light and painterly finish — do NOT copy its objects or scene',
};
const extra = fs.existsSync(new URL('./refs.json', import.meta.url)) ? JSON.parse(fs.readFileSync(new URL('./refs.json', import.meta.url), 'utf8'))._them ?? {} : {}; // {"P21":"câu bổ sung khi vẽ lại"}
const keys = Object.keys(IMG), find = (k) => keys.find((x) => x.startsWith(k + '_')), file = (k) => K[k] ?? B + find(k) + '.png';
const [n, ...list] = process.argv.slice(2);
const jobs = (list[0] === 'all' ? keys.map((k) => k.slice(0, 3)) : list).map((a) => ({ redo: a.startsWith('!'), k: a.replace('!', '') })).filter(({ redo, k }) => redo || !fs.existsSync(file(k)));
const busy = new Set(jobs.map((j) => j.k)); let stop = false;
const one = ({ k }) => new Promise((res) => {
  const [refs, prompt] = IMG[find(k)], R = refs.split(', '), dest = file(k);
  const pre = `Of the attached images, ${R.map((r, i) => `number ${i + 1} is ${KTXT[r] ?? 'a finished painting of this same film: keep the SAME faces, costumes, horses and painting style'}`).join('; ')}. Compose a NEW image as described, with its own camera angle, light and colour palette exactly as the text says.\n`;
  if (fs.existsSync(dest)) { fs.mkdirSync(B + '_bo', { recursive: true }); fs.renameSync(dest, `${B}_bo/${find(k)}_${Date.now()}.png`); }
  const t = Date.now(), p = spawn(process.execPath, ['_workflows/bin/codex_image.mjs', '--out', dest, ...R.flatMap((r) => ['-i', file(r)])], { windowsHide: true });
  let o = ''; p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (o += d));
  p.stdin.end(pre + prompt + (extra[k] ? '\nIMPORTANT CORRECTION: ' + extra[k] : ''));
  p.on('close', (c) => { busy.delete(k); console.log(`${k} mã ${c} ${Math.round((Date.now() - t) / 1000)}s ${c ? o.trim().slice(-400) : ''}`); if (c === 6) stop = true; res(); });
});
console.log('cần vẽ', jobs.length, jobs.map((j) => j.k).join(' '));
const ready = (j) => IMG[find(j.k)][0].split(', ').every((r) => K[r] || (!busy.has(r) && fs.existsSync(file(r))));
await Promise.all(Array.from({ length: +n }, async () => { while (jobs.length && !stop) {
  const i = jobs.findIndex(ready);
  if (i >= 0) await one(jobs.splice(i, 1)[0]);
  else if (busy.size === jobs.length) { console.log('KẸT: thiếu tranh tham chiếu cho', jobs.map((j) => j.k).join(' ')); break; }
  else await new Promise((r) => setTimeout(r, 2000));
} }));
if (stop) console.log('HẾT HẠN MỨC — còn lại', jobs.map((j) => j.k).join(' '));
