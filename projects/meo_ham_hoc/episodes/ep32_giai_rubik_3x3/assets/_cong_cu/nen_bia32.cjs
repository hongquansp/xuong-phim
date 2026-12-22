// Nền ảnh bìa ep32: khối Rubik dựng bằng mã (khuôn rubik_cube), không để AI vẽ khối (dễ sai màu/ô).
// Chạy: node nen_bia32.cjs → assets/thumbnails/nen_{1,2,3}.png (1920×1080, không chữ)
const fs = require('fs'), path = require('path'), {spawnSync} = require('child_process');
const EP = path.resolve(__dirname, '..', '..');
const STUDIO = path.resolve(EP, '..', '..', '..', '..', 'studio_remotion');
const sb = JSON.parse(fs.readFileSync(path.join(EP, '03_storyboard.json'), 'utf8'));
const s1 = sb.scenes.find((s) => s.scene_id === 'S001');
const X1 = s1.template_props.setup, SOL = s1.template_props.play.alg;
const k7 = SOL.indexOf("R' D' R D");                 // đầu bước 7
const MID = (reps) => SOL.slice(0, k7) + " R' D' R D".repeat(reps);   // sau N lượt vòng dưới ở góc đầu tiên (khoảnh khắc "Đừng sửa!")
const only = process.argv.slice(2).length ? process.argv.slice(2) : ['1', '2', '3'];
const V = {
  1: {setup: '', pos: [0.77, 0.47], scale: 1.2, yaw: -30, pitch: 24, phases: [], bg: null},
  2: {setup: X1 + ' ' + MID(2), pos: [0.31, 0.49], scale: 1.4, yaw: -36, pitch: 22, phases: [], bg: null},
  3: {setup: X1, pos: [0.73, 0.45], scale: 1.18, yaw: -28, pitch: 30, phases: [], bg: 'assets/broll/P01_ban_1974.png'},
};
for (const n of only) {
  const v = V[n];
  const scene = {
    ...s1, scene_id: 'T00' + n, chapter: 'Ảnh bìa', start_frame: 0, duration_frames: 30, start_sec: 0, duration_sec: 1,
    voice_text: '', on_screen_text: null, sfx_cue: null,
    template_props: {setup: v.setup, arrows: false, strip: false, scale: v.scale, pos: v.pos, yaw: v.yaw, pitch: v.pitch, phases: v.phases},
    asset: v.bg ? {...s1.asset, kind: 'ai_image', file: v.bg, status: 'generated'} : s1.asset,
  };
  const props = {...sb, scenes: [scene], audio: {...sb.audio, total_frames: 30, voice_frames: 30, music_file: null, voice_file: null},
    render: {draft: false, available_files: v.bg ? [v.bg] : [], timing_blocks: [], missing_assets: 0, block_roles: {}, clean: true, lang: 'vi'}};
  const pp = path.join(EP, 'renders', `_props_nen_${n}.json`);
  fs.writeFileSync(pp, JSON.stringify(props));
  const out = path.join(EP, 'assets', 'thumbnails', `nen_${n}.png`);
  const args = ['remotion', 'still', 'src/index.ts', 'Episode', out, '--frame=20', `--props=${pp}`, `--public-dir=${path.join(EP, 'assets')}`, '--log=error'];
  const r = spawnSync(['npx', ...args].map((a) => (/[\s'"]/.test(a) ? `"${a}"` : a)).join(' '), {cwd: STUDIO, stdio: 'inherit', shell: true});
  fs.rmSync(pp, {force: true});
  console.log(r.status === 0 ? `✓ nền ${n}: ${out}` : `✗ nền ${n} lỗi`);
}
