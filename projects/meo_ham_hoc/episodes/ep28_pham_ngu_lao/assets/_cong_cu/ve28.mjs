// Vẽ tranh ep28 bằng Codex: node ve28.mjs <song song> <P03 P12 … | all>  (bỏ qua ảnh đã có; thêm ! trước mã để vẽ lại)
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { IMG } from './anh28.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep28_pham_ngu_lao/';
const B = D + 'assets/broll/';
const M = { M1: B + '_mau/M1_tuong.png', M2: B + '_mau/M2_dan_sot.png', M3: B + '_mau/M3_voi_tran.png' };
// ảnh mẫu được thay bằng bản vẽ thật đã đạt, ghi trong refs.json: {"M1":"assets/broll/P03….png"}
const over = fs.existsSync(new URL('./refs.json', import.meta.url)) ? JSON.parse(fs.readFileSync(new URL('./refs.json', import.meta.url), 'utf8')) : {};
const extra = over._them ?? {}; // {"P21":"câu bổ sung khi vẽ lại"}
const keys = Object.keys(IMG);
const find = (k) => keys.find((x) => x.startsWith(k + '_'));
const ref = (r) => over[r] ? D + over[r] : M[r] ?? B + find(r) + '.png';
const STYLE_ONLY = new Set(['P01', 'P02', 'P04', 'P35', 'P36']);
const [n, ...list] = process.argv.slice(2);
const jobs = (list[0] === 'all' ? keys.map((k) => k.slice(0, 3)) : list).map((a) => ({ redo: a.startsWith('!'), k: a.replace('!', '') })).filter(({ redo, k }) => redo || !fs.existsSync(B + find(k) + '.png'));
let stop = false;
const one = ({ k }) => new Promise((res) => {
  const name = find(k), [refs, prompt] = IMG[name];
  const pre = STYLE_ONLY.has(k) ? 'Use the attached image ONLY as a style reference (brushwork, light, finish). Do NOT copy its person, pose or scene.\n' : 'The attached images are references for character likeness, animals, costume and painting style. Compose a NEW image as described: a new camera angle, new background, new light and colour palette exactly as the text says. Do NOT reuse the sunset, bamboo and mountains of the references unless the text asks for them.\n';
  const dest = B + name + '.png';
  if (fs.existsSync(dest)) { fs.mkdirSync(B + '_bo', { recursive: true }); fs.renameSync(dest, `${B}_bo/${name}_${Date.now()}.png`); }
  const a = ['_workflows/bin/codex_image.mjs', '--out', dest, ...refs.split(', ').flatMap((r) => ['-i', ref(r)])];
  const t = Date.now(), p = spawn(process.execPath, a, { windowsHide: true });
  let o = ''; p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (o += d));
  const voi = prompt.includes('ELEPHANTS:') ? '\nIMPORTANT: all dust is dry OCHRE-BROWN earth dust, never blood-red; the elephant skin is plain grey-brown with no red patches anywhere, nothing that could be mistaken for blood.' : '';
  p.stdin.end(pre + prompt + voi + (extra[k] ? '\nIMPORTANT CORRECTION: ' + extra[k] : ''));
  p.on('close', (c) => { console.log(`${k} mã ${c} ${Math.round((Date.now() - t) / 1000)}s ${c ? o.trim().slice(-400) : ''}`); if (c === 6) stop = true; res(); });
});
console.log('cần vẽ', jobs.length, jobs.map((j) => j.k).join(' '));
await Promise.all(Array.from({ length: +n }, async () => { while (jobs.length && !stop) await one(jobs.shift()); }));
if (stop) console.log('HẾT HẠN MỨC — còn lại', jobs.map((j) => j.k).join(' '));
