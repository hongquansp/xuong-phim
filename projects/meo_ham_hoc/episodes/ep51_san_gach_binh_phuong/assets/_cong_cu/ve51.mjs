// Vẽ ảnh ep51 bằng Codex sau G3: node ve51.mjs <song song> <mã…|all> ("!C1" = vẽ lại). Prompt ở ve51.json (do sb51.mjs xuất). Chạy từ gốc xưởng.
import fs from 'node:fs';
import {spawn} from 'node:child_process';
const D = 'projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong/';
if (JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8')).gate?.status !== 'approved') { console.log('G3 chưa duyệt — không vẽ'); process.exit(3); }
const J = JSON.parse(fs.readFileSync(D + 'assets/_cong_cu/ve51.json', 'utf8'));
const THEM = fs.existsSync(D + 'assets/_cong_cu/them51.json') ? JSON.parse(fs.readFileSync(D + 'assets/_cong_cu/them51.json', 'utf8')) : {};
const spec = {...J.bg, ...J.cast};
const file = (k) => J.REF[k] ?? (J.cast[k] ? D + 'assets/cast/_goc/' + k + '.png' : D + 'assets/broll/' + k + '.png');
const [n, ...list] = process.argv.slice(2);
const jobs = (list[0] === 'all' ? Object.keys(spec) : list).map((a) => ({redo: a.startsWith('!'), k: a.replace('!', '')})).filter((j) => j.redo || !fs.existsSync(file(j.k)));
const busy = new Set(jobs.map((j) => j.k)); let stop = false;
fs.mkdirSync(D + 'assets/cast/_goc', {recursive: true}); fs.mkdirSync(D + 'assets/broll', {recursive: true});
const one = ({k}) => new Promise((res) => {
  const R = spec[k].refs, dest = file(k), t = Date.now();
  if (fs.existsSync(dest)) { const bo = dest.replace(/[^/]+$/, '_bo/'); fs.mkdirSync(bo, {recursive: true}); fs.renameSync(dest, bo + k + '_' + Date.now() + '.png'); }
  const p = spawn(process.execPath, ['_workflows/bin/codex_image.mjs', '--out', dest, '--ep', 'ep51_san_gach_binh_phuong', ...R.flatMap((r) => ['-i', file(r)])], {windowsHide: true});
  let o = ''; p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (o += d));
  p.stdin.end((J.bg[k] ? 'The attached image is a style and place reference (same 3D rendering style, same finish) — do NOT copy its composition.\n' : '') + spec[k].prompt + (THEM[k] ? '\nIMPORTANT CORRECTION: ' + THEM[k] : ''));
  p.on('close', (c) => { busy.delete(k); console.log(k, 'mã', c, Math.round((Date.now() - t) / 1000) + 's', c ? o.trim().slice(-300) : ''); if (c === 6) stop = true; res(); });
});
await Promise.all(Array.from({length: +n}, async () => { while (jobs.length && !stop) {
  const i = jobs.findIndex((j) => spec[j.k].refs.every((r) => J.REF[r] || (!busy.has(r) && fs.existsSync(file(r)))));
  if (i >= 0) await one(jobs.splice(i, 1)[0]); else if (busy.size === jobs.length) { console.log('KẸT', jobs.map((j) => j.k)); break; } else await new Promise((r) => setTimeout(r, 2000));
} }));
