// Vẽ tranh ep37 bằng Codex: node ve37.mjs <song song> <P01 P11 … | all>  (bỏ qua ảnh đã có; "!P03" = vẽ lại)
// Tranh nào cần tranh tham chiếu chưa có thì tự chờ tới khi tranh đó vẽ xong. Chạy từ gốc xưởng.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { IMG } from './anh37.mjs';
const E = 'projects/meo_ham_hoc/episodes/', D = E + 'ep37_b52_12_ngay_dem/', B = D + 'assets/broll/';
const K = {
  K1: E + "ep31_yet_kieu_xich_bich/assets/broll/P20_dong_loat_boc_lua.png",
};
const KTXT = {
  K1: "ONLY a style reference: copy its epic painterly brushwork, night firelight and finish — do NOT copy its boats, people, era or scene",
  P01: "a REAL PHOTOGRAPH of the lake today: keep ONLY the camera position, the shape of the lake and the embankment line — repaint everything else as described (1972 village, night), and do NOT draw the airplane wreck",
  P18: "a REAL PHOTOGRAPH of the wreck in the lake today: copy the exact shape of the grey wreck section and the pair of big black wheels",
};
const extra = fs.existsSync(new URL('./refs.json', import.meta.url)) ? JSON.parse(fs.readFileSync(new URL('./refs.json', import.meta.url), 'utf8'))._them ?? {} : {}; // {"P21":"câu bổ sung khi vẽ lại"}
const keys = Object.keys(IMG), find = (k) => keys.find((x) => x.startsWith(k + '_')), file = (k) => K[k] ?? B + find(k) + (fs.existsSync(B + find(k) + '.jpg') ? '.jpg' : '.png');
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
