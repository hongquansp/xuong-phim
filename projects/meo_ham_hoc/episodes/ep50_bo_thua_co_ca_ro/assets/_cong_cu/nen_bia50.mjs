// Nền ảnh bìa ep50 (cách làm của ep49 nen_bia49.mjs): tờ giấy cờ dựng bằng mã + nhân vật của phim — KHÔNG chữ bìa, không nhãn.
// Chạy: node nen_bia50.mjs [1 2 3] [--scale 0.5] [--ra <thư mục>] → assets/thumbnails/nen_{1,2,3}.png (1080×1920)
//   1 = bố ôm đầu dưới bàn cờ tám dấu hỏi · 2 = con gái giơ tờ 0–7 · 3 = bảy ô đỏ, ô giữa sáng, bố nhún vai
// Chữ bìa ở ≈ 11–36 % chiều cao → bàn cờ bắt đầu từ ~39 %.
import {createRequire} from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const EP = path.resolve(HERE, '..', '..');
const RM = path.resolve(EP, '..', '..', '..', '..', 'studio_remotion') + path.sep;
const req = createRequire(RM + 'package.json');
const {bundle} = req('@remotion/bundler');
const {selectComposition, renderStill, openBrowser} = req('@remotion/renderer');

const a = process.argv.slice(2);
const opt = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const chon = a.filter((x) => /^[123]$/.test(x) && !['--scale'].includes(a[a.indexOf(x) - 1]));
const only = chon.length ? chon : ['1', '2', '3'];
const PUB = path.resolve(opt('--public', path.join(EP, 'assets')));
const RA = path.resolve(opt('--ra', path.join(EP, 'assets', 'thumbnails')));
const scale = Number(opt('--scale', 1));

const sb = JSON.parse(fs.readFileSync(path.join(EP, '03_storyboard.json'), 'utf8'));
const canh = (id) => structuredClone(sb.scenes.find((s) => s.scene_id === id));
const OLD = -99, P = [0.5, 0.5, 1.12], RATIO = 1.75;
const qu = (x) => (x - 0.5) / P[2] + 0.5, qv = (y) => (y * 1920 - 960) / (P[2] * 1080) + RATIO / 2;
const giay = (board) => ({place: [[0, ...P, 0]], ratio: RATIO, light: [0.2, 0.1], seed: 'to-lon', boards: [{at: [qu(0.5), qv(0.53)], s: 0.47, seed: 'van-lon', moves: [['X', 0, OLD]], ...board}]});
const layer = (f, x, y, h) => ({file: `assets/cast/${f}.png`, at: [x, y], h, bob: 'none', enter: 'none', z: 6});
const g1 = canh('S001').template_props.caro;
const V = {
  1: {nen: 'S012', p: {caro: giay({q: [1, 2, 3, 4, 5, 6, 7, 8].map((c) => [c, OLD])}), layers: [layer('bo_om_dau', 0.5, 1.03, 0.37)]}},
  2: {nen: 'S021', p: {caro: {...g1, place: [[0, 0.5, 0.5, 0.52, -2]]}, layers: [layer('con_gio_giay', 0.5, 1.0, 0.37)]}},
  3: {nen: 'S012', p: {caro: giay({glow: [[4, OLD, 9999]], tint: [1, 2, 3, 5, 6, 7, 8].map((c) => [c, OLD])}), layers: [layer('bo_tho_dai', 0.5, 1.03, 0.37)]}},
};

const T0 = Date.now(), t = () => ((Date.now() - T0) / 1000).toFixed(1) + 's';
const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'nenbia50-'));
process.chdir(RM);
const serveUrl = await bundle({entryPoint: RM + 'src/index.ts', publicDir: PUB, outDir: tam, rootDir: RM});
const br = await openBrowser('chrome');
fs.mkdirSync(RA, {recursive: true});
const files = ['broll', 'cast'].flatMap((d) => fs.readdirSync(path.join(PUB, d)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).map((f) => `assets/${d}/${f}`));
await Promise.all(only.map(async (n) => {
  const g = canh(V[n].nen);
  const scene = {
    ...g, scene_id: 'T00' + n, chapter: 'Ảnh bìa', start_frame: 0, duration_frames: 60, start_sec: 0, duration_sec: 2,
    voice_text: '', on_screen_text: null, sfx_cue: null, transition_in: 'cut',
    template_props: {cam: [[0, 1, 0.5, 0.5]], ...V[n].p, caption_hidden: true},
    asset: {...g.asset, status: 'generated'},
  };
  const inputProps = {
    ...sb, scenes: [scene], audio: {...sb.audio, total_frames: 60, voice_frames: 60, voice_file: null, music_file: null},
    render: {draft: false, available_files: files, timing_blocks: [], missing_assets: 0, block_roles: {}, clean: true, lang: 'vi'},
  };
  const composition = await selectComposition({serveUrl, id: 'Episode', inputProps, puppeteerInstance: br});
  await renderStill({composition, serveUrl, inputProps, frame: 30, scale, imageFormat: 'png', output: path.join(RA, `nen_${n}.png`), puppeteerInstance: br, logLevel: 'error'});
  console.log(`✓ nền ${n}`, t());
}));
await br.close({silent: true});
fs.rmSync(tam, {recursive: true, force: true});
process.exit(0);
