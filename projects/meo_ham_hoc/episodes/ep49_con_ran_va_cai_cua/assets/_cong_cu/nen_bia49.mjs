// Nền ảnh bìa ep49 (cách làm của ep44 nen_bia44.cjs): dùng lại đúng con rắn, cái cưa, cái bóng dựng bằng mã của phim — KHÔNG chữ, không nhãn.
// Chạy: node nen_bia49.mjs [1 2 3] [--public <thư mục asset>] [--scale 0.5] [--ra <thư mục>] → assets/thumbnails/nen_{1,2,3}.png (1080×1920)
//   1 = rắn nhỏ đứng trước cái bóng quái vật của chính nó · 2 = rắn siết chặt cái cưa, nhăn nhó · 3 = vết xước 2 cm cạnh cây thước, mặt hốt hoảng
// Chữ bìa nằm ở phần trên (≈ 11–40 % chiều cao) → nhân vật được đẩy xuống nửa dưới.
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
const ranCua = (id) => canh(id).template_props.ran;

// Thân nằm trên lưỡi cưa, ngẩng cổ nhìn LÊN cái bóng (dáng cuối của cảnh "nhìn thấy bóng")
const ran1 = ranCua('S006');
const ran2 = ranCua('S014');
const ran3 = ranCua('S001');
const cuoi = (r) => ({...r.snake, paths: [r.snake.paths[r.snake.paths.length - 1]], pose: 0});

const V = {
  1: {
    cam: [[0, 1.4, 0.55, 0.357]], // zoom z thì tâm máy không lên quá 0,5/z (máy tự kẹp để không lộ mép ảnh)
    ran: {
      saw: ran1.saw, lamp: {...ran1.lamp, h: 0, op: 0.5}, // chỉ giữ quầng sáng, bỏ thân đèn (bị cắt ở mép dưới)
      snake: {...cuoi(ran1), mood: 'ouch', look: [[0, -0.4, -1]], scratch: undefined, tremble: 0},
      shadow: {pivot: [0.8, 0.664], k: 1.7, shift: [-0.018, 0.102], op: 0.82, floor: 0.585, monster: 1, blur: 3},
    },
  },
  2: {
    cam: [[0, 1.55, 0.585, 0.425]],
    ran: {
      saw: ran2.saw, lamp: {at: [0.84, 0.7], h: 0, r: 0.8, op: 0.42},
      snake: {...cuoi(ran2), mood: 'strain', tremble: 0},
      shadow: {pivot: [0.8, 0.664], k: 1.18, shift: [0.03, 0.03], op: 0.3, floor: 0.585, monster: 0},
    },
  },
  3: {
    cam: [[0, 1.8, 0.665, 0.442]],
    ran: {...ran3, snake: {...ran3.snake, mood: 'ouch'}},
  },
};

const T0 = Date.now(), t = () => ((Date.now() - T0) / 1000).toFixed(1) + 's';
const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'nenbia49-'));
process.chdir(RM);
const serveUrl = await bundle({entryPoint: RM + 'src/index.ts', publicDir: PUB, outDir: tam, rootDir: RM});
const br = await openBrowser('chrome');
fs.mkdirSync(RA, {recursive: true});
const files = ['broll', 'cast'].flatMap((d) => fs.readdirSync(path.join(PUB, d)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).map((f) => `assets/${d}/${f}`));
await Promise.all(only.map(async (n) => {
  const g = canh('S001');
  const scene = {
    ...g, scene_id: 'T00' + n, chapter: 'Ảnh bìa', start_frame: 0, duration_frames: 60, start_sec: 0, duration_sec: 2,
    voice_text: '', on_screen_text: null, sfx_cue: null, transition_in: 'cut',
    template_props: {cam: V[n].cam, ran: V[n].ran, caption_hidden: true},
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
