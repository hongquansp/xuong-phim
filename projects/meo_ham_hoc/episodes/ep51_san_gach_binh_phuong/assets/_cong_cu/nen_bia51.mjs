// Nền ảnh bìa ep51: sân gạch dựng bằng mã + nhân vật của phim — KHÔNG chữ bìa.
// Chạy: node nen_bia51.mjs [1 2 3] [--scale 0.5] [--ra <thư mục>] → assets/thumbnails/nen_{1,2,3}.png (1080×1920)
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
const layer = (f, x, y, h) => ({file: `assets/cast/${f}.png`, at: [x, y], h, bob: 'none', enter: 'none', z: 6});
const V = {
  1: {nen: 'S001', p: {gach: {n: 47, hole: 3, cam: [[0, 42.9, 44.8, 10.5, 38, 0, 0.5, 0.77]]}, layers: [layer('bo_tim_thung', 0.27, 0.86, 0.36)]}},
  2: {nen: 'S007', p: {gach: {n: 47, hole: 3, hole_lit: [[0, 1]], cam: [[0, 23.5, 23.5, 52, 90, 0, 0.5, 0.56]]}, layers: [layer('bo_gai_dau', 0.32, 1.02, 0.42)]}},
  3: {nen: 'S020', p: {gach: {n: 97, grid_only: true, cam: [[0, 48.5, 60, 100, 40, 0, 0.5, 0.6]]}, layers: [layer('con_chia_phan', 0.5, 0.97, 0.56)]}},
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
