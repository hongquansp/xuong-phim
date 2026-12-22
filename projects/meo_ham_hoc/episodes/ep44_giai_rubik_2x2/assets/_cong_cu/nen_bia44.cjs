// Nền ảnh bìa ep44 (chép cách làm của ep32 nen_bia32.cjs): khối Rubik dựng bằng mã (khuôn rubik_cube), không để AI vẽ khối.
// Chạy: node nen_bia44.cjs [1 2 3] → assets/thumbnails/nen_{1,2,3}.png (1920×1080, không chữ)
//   1 = khối 2x2 đã giải · 2 = lúc "Đừng sửa!" (bước 3, sau 4 lượt vòng dưới ở góc đầu — đúng cảnh S073–S074 của video: đáy chỉ còn một ô trắng)
//   3 = khối 3x3 tách rời, 8 viên góc sáng màu, viên cạnh + tâm tô xám (2x2 = 8 viên góc của 3x3)
const fs = require('fs'), path = require('path'), {spawnSync} = require('child_process');
const EP = path.resolve(__dirname, '..', '..');
const STUDIO = path.resolve(EP, '..', '..', '..', '..', 'studio_remotion');
const sb = JSON.parse(fs.readFileSync(path.join(EP, '03_storyboard.json'), 'utf8'));
const s1 = sb.scenes.find((s) => s.template_type === 'rubik_cube');
const X = JSON.parse(fs.readFileSync(path.join(__dirname, 'loi_giai_x1.json'), 'utf8'));
const k3 = X.giai.indexOf("R' D' R D"); // đầu bước 3
if (k3 < 0) throw new Error('không thấy bước 3 trong lời giải');
const MID = (reps) => X.giai.slice(0, k3) + " R' D' R D".repeat(reps);
const only = process.argv.slice(2).length ? process.argv.slice(2) : ['1', '2', '3'];
const V = {
  1: {setup: '', mini: true, pos: [0.72, 0.47], scale: 1.45, yaw: -30, pitch: 24},
  2: {setup: `${X.xao} ${MID(4)}`, mini: true, pos: [0.31, 0.5], scale: 1.5, yaw: -36, pitch: 22},
  3: {setup: '', mini: false, explode: 1, explode_in: false, hl: ['corners'], grey: 'rest', pos: [0.78, 0.48], scale: 0.82, yaw: -30, pitch: 26},
};
for (const n of only) {
  const v = V[n];
  const {setup, ...rest} = v;
  const scene = {
    ...s1, scene_id: 'T00' + n, chapter: 'Ảnh bìa', start_frame: 0, duration_frames: 30, start_sec: 0, duration_sec: 1,
    voice_text: '', on_screen_text: null, sfx_cue: null, transition_in: 'cut',
    template_props: {setup, arrows: false, strip: false, phases: [], ...rest},
    asset: s1.asset,
  };
  const props = {...sb, scenes: [scene], audio: {...sb.audio, total_frames: 30, voice_frames: 30, music_file: null, voice_file: null},
    render: {draft: false, available_files: [], timing_blocks: [], missing_assets: 0, block_roles: {}, clean: true, lang: 'vi'}};
  const pp = path.join(EP, 'renders', `_props_nen_${n}.json`);
  fs.writeFileSync(pp, JSON.stringify(props));
  fs.mkdirSync(path.join(EP, 'assets', 'thumbnails'), {recursive: true});
  const out = path.join(EP, 'assets', 'thumbnails', `nen_${n}.png`);
  const args = ['remotion', 'still', 'src/index.ts', 'Episode', out, '--frame=20', `--props=${pp}`, `--public-dir=${path.join(EP, 'assets')}`, '--log=error'];
  const r = spawnSync(['npx', ...args].map((a) => (/[\s'"]/.test(a) ? `"${a}"` : a)).join(' '), {cwd: STUDIO, stdio: 'inherit', shell: true});
  fs.rmSync(pp, {force: true});
  console.log(r.status === 0 ? `✓ nền ${n}: ${out}` : `✗ nền ${n} lỗi`);
}
