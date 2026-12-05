#!/usr/bin/env node
// =============================================================================
// render.mjs — Xem trước / chụp ảnh kiểm / render một tập từ 03_storyboard.json
//
//   node scripts/render.mjs <ep_id>                 bản nháp → <thư mục tập>/renders/<ep_id>_draft_vN.mp4
//   node scripts/render.mjs <ep_id> --final         bản cuối (đủ điều kiện mới chạy) → <ep_id>_vN.mp4 + _master.mp4 (-14 LUFS)
//   node scripts/render.mjs <ep_id> --stills        ảnh kiểm: đầu mỗi chương + cảnh số liệu/so sánh/danh sách
//   node scripts/render.mjs <ep_id> --still 120     ảnh kiểm tại một khung
//   node scripts/render.mjs <ep_id> --studio        mở Remotion Studio để xem trước
//   node scripts/render.mjs <ep_id> --thumbs [--only N]  3 ảnh bìa 1280×720 từ 04_youtube_seo.md → renders/thumbs/thumb_N.jpg
//
// Thư mục tập = projects/<dự_án>/episodes/<ep_id>/ (tìm qua _workflows/lib/paths.mjs).
// Asset đọc thẳng từ <thư mục tập>/assets/ (--public-dir), không sao chép.
// =============================================================================
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadProject, resolveEpisode} from '../../_workflows/lib/paths.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STUDIO = path.resolve(HERE, '..');
const ROOT = path.resolve(STUDIO, '..');
const FPS = 30;
const isWin = process.platform === 'win32';

const die = (msg, code = 1) => {
  console.error(`✗ ${msg}`);
  process.exit(code);
};
const args = process.argv.slice(2);
const flag = (k) => args.includes(`--${k}`);
const opt = (k) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const ep = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--still');
if (!ep) die('Cách dùng: node scripts/render.mjs <ep_id> [--final | --stills | --still <khung> | --studio]', 2);

let epDir, epProject;
try {
  ({dir: epDir, project: epProject} = resolveEpisode(ep));
} catch (e) {
  die(e.message);
}
const sbP = path.join(epDir, '03_storyboard.json');
if (!fs.existsSync(sbP)) die(`Không thấy ${sbP}`);

// 1. Storyboard phải đạt schema + kiểm ngữ nghĩa
const v = spawnSync(process.execPath, [path.join(ROOT, '_workflows', 'bin', 'studio.mjs'), 'validate', sbP], {stdio: 'inherit'});
if (v.status !== 0) die('Storyboard chưa đạt — sửa theo skill 04 rồi chạy lại.');
const sb = JSON.parse(fs.readFileSync(sbP, 'utf8'));
const timingP = path.join(epDir, 'audio_timing.json');
const timing = fs.existsSync(timingP) ? JSON.parse(fs.readFileSync(timingP, 'utf8')) : null;

// 2. Asset đang có trên đĩa
const assetsDir = path.join(epDir, 'assets');
fs.mkdirSync(assetsDir, {recursive: true});
const walk = (d) =>
  fs.readdirSync(d, {withFileTypes: true}).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const available = walk(assetsDir).map((p) => 'assets/' + path.relative(assetsDir, p).split(path.sep).join('/'));
const avail = new Set(available);
const missing = [...new Set(sb.scenes.filter((s) => s.asset.kind !== 'text_only' && !(s.asset.file && avail.has(s.asset.file))).map((s) => s.asset.file ?? `(${s.scene_id})`))];
const voiceOk = !!sb.audio.voice_file && avail.has(sb.audio.voice_file);
const missingSfx = [...new Set(sb.scenes.filter((s) => s.sfx_cue).map((s) => s.sfx_cue.name))].filter(
  (n) => !['wav', 'mp3', 'm4a', 'ogg'].some((e) => avail.has(`assets/sfx/${n}.${e}`)),
);

const final = flag('final');
const problems = [
  sb.timing_source !== 'measured' && 'timing ước lượng (chưa đo từ giọng thật — chạy pipelines/audio_sync.py rồi studio.mjs retime)',
  missing.length && `thiếu ${missing.length} asset: ${missing.slice(0, 8).join(', ')}${missing.length > 8 ? '…' : ''}`,
  !voiceOk && `thiếu giọng đọc (${sb.audio.voice_file ?? 'audio.voice_file chưa đặt'})`,
  sb.gate?.status !== 'approved' && `storyboard chưa duyệt G3 (đang: ${sb.gate?.status})`,
].filter(Boolean);
if (missingSfx.length) console.log(`⚠ Thiếu file SFX (sẽ bỏ qua): ${missingSfx.join(', ')} — đặt vào assets/sfx/<tên>.wav`);
if (final && problems.length) die(`Chưa đủ điều kiện render bản cuối:\n  - ${problems.join('\n  - ')}`);
if (!final && problems.length) console.log(`⚠ Bản NHÁP:\n  - ${problems.join('\n  - ')}`);

// 3. Props = storyboard + thông tin dựng
// Theme: storyboard.theme (riêng tập) → project.json style.theme (của dự án) → default
const themeName = sb.theme || (epProject ? loadProject(epProject).style?.theme : null) || 'default';
const knownThemes = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'studio_remotion', 'src', 'lib', 'themes.json'), 'utf8')).themes);
if (!knownThemes.includes(themeName)) die(`Không có theme "${themeName}" — các theme hiện có: ${knownThemes.join(', ')} (studio_remotion/src/lib/themes.json)`);
if (themeName !== 'default') console.log(`Theme: ${themeName}`);
const rendersDir = path.join(epDir, 'renders');
fs.mkdirSync(rendersDir, {recursive: true});

// Windows: npx là file .cmd nên phải chạy qua shell — ghép sẵn thành một chuỗi lệnh đã đặt nháy
const q = (a) => (/[\s&()^"]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a);
const remotion = (cliArgs) => {
  const r = isWin
    ? spawnSync(['npx', 'remotion', ...cliArgs].map(q).join(' '), {cwd: STUDIO, stdio: 'inherit', shell: true})
    : spawnSync('npx', ['remotion', ...cliArgs], {cwd: STUDIO, stdio: 'inherit'});
  if (r.status !== 0) die(`Remotion lỗi (mã ${r.status}).`);
};

// 3b. Ảnh bìa: 3 ảnh 1280×720 từ chữ trong 04_youtube_seo.md (khối yt-thumb-text) → renders/thumbs/thumb_N.jpg
if (flag('thumbs')) {
  const seoP = path.join(epDir, '04_youtube_seo.md');
  if (!fs.existsSync(seoP)) die('Chưa có 04_youtube_seo.md — làm gói SEO trước.');
  const texts = [...fs.readFileSync(seoP, 'utf8').replace(/\r\n/g, '\n').matchAll(/```yt-thumb-text\n([\s\S]*?)```/g)].map((m) => m[1].trim());
  if (!texts.length) die('04_youtube_seo.md chưa có khối yt-thumb-text.');
  // Ảnh nền: chọn trong ứng dụng (autopilot.json → thumbs_bg) hoặc tự lấy ảnh ở đầu / 40% / 75% video
  let chosen = {};
  try { chosen = JSON.parse(fs.readFileSync(path.join(epDir, 'autopilot.json'), 'utf8')).thumbs_bg ?? {}; } catch { /* chưa chọn */ }
  const imgs = [...new Set(sb.scenes.map((s) => s.asset?.file).filter((f) => f && /\.(png|jpe?g|webp)$/i.test(f) && avail.has(f)))];
  const auto = [imgs[0], imgs[Math.floor(imgs.length * 0.4)], imgs[Math.floor(imgs.length * 0.75)]];
  const only = opt('only') ? [Number(opt('only'))] : [1, 2, 3];
  const tdir = path.join(rendersDir, 'thumbs');
  fs.mkdirSync(tdir, {recursive: true});
  for (const n of only) {
    const text = texts[n - 1] ?? texts[0];
    const bg = chosen[n] && avail.has(chosen[n]) ? chosen[n] : auto[n - 1] ?? imgs[0] ?? null;
    const p = path.join(tdir, `_props_${n}.json`);
    fs.writeFileSync(p, JSON.stringify({bg, text, theme: themeName, side: n === 2 ? 'right' : 'left'}));
    const outP = path.join(tdir, `thumb_${n}.jpg`);
    remotion(['still', 'src/index.ts', 'Thumbnail', outP, `--props=${p}`, `--public-dir=${assetsDir}`, '--image-format=jpeg', '--jpeg-quality=90', '--log=error']);
    fs.rmSync(p, {force: true});
    console.log(`✓ Ảnh bìa ${n}: ${outP} — "${text}"${bg ? ` trên nền ${bg}` : ''} · ${Math.round(fs.statSync(outP).size / 1024)} KB`);
  }
  process.exit(0);
}

const propsP = path.join(rendersDir, '_props.json');
fs.writeFileSync(
  propsP,
  JSON.stringify({...sb, theme: themeName, render: {draft: !final, available_files: available, timing_blocks: timing?.blocks ?? [], missing_assets: missing.length}}),
);

const common = [`--props=${propsP}`, `--public-dir=${assetsDir}`];
const has = (tool) => spawnSync(tool, ['-version'], {stdio: 'ignore'}).status === 0;

// 4. Chạy
if (flag('studio')) {
  remotion(['studio', 'src/index.ts', ...common]);
  process.exit(0);
}

if (flag('stills') || opt('still') !== undefined) {
  const dir = path.join(rendersDir, 'stills');
  fs.mkdirSync(dir, {recursive: true});
  let frames;
  if (opt('still') !== undefined) frames = [{f: Number(opt('still')), tag: 'f'}];
  else {
    const picks = [];
    let lastChapter = null;
    for (const s of sb.scenes) {
      const key = ['stat_callout', 'split_compare', 'list_reveal', 'timeline', 'hook_title', 'battle_map'].includes(s.template_type);
      if (s.chapter !== lastChapter || key) picks.push({f: s.start_frame + Math.min(Math.round(s.duration_frames * 0.8), s.duration_frames - 1), tag: s.scene_id});
      lastChapter = s.chapter;
    }
    frames = picks;
  }
  for (const {f, tag} of frames) remotion(['still', 'src/index.ts', 'Episode', path.join(dir, `${ep}_${tag}_${f}.png`), `--frame=${f}`, ...common, '--log=error']);
  console.log(`✓ ${frames.length} ảnh kiểm → ${dir}`);
  process.exit(0);
}

const re = new RegExp(`^${ep}_(?:draft_)?v(\\d+)\\.mp4$`);
const n = Math.max(0, ...fs.readdirSync(rendersDir).map((x) => Number(x.match(re)?.[1] ?? 0))) + 1;
const out = path.join(rendersDir, `${ep}_${final ? '' : 'draft_'}v${n}.mp4`);
remotion(['render', 'src/index.ts', 'Episode', out, ...common, '--codec=h264', '--crf=18']);

// 5. Kiểm số khung: phải đúng audio.total_frames
if (has('ffprobe')) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets,width,height,r_frame_rate', '-of', 'json', out], {encoding: 'utf8'});
  const st = JSON.parse(r.stdout || '{}').streams?.[0];
  const frames = Number(st?.nb_read_packets);
  const okFrames = frames === sb.audio.total_frames;
  console.log(`${okFrames ? '✓' : '✗'} ${st?.width}×${st?.height} · ${st?.r_frame_rate} fps · ${frames} khung (cần ${sb.audio.total_frames})`);
  if (!okFrames) process.exitCode = 1;
} else console.log('⚠ Không có ffprobe — bỏ qua kiểm số khung.');

// 6. Bản cuối: chuẩn hóa âm lượng -14 LUFS
if (final) {
  if (!has('ffmpeg')) die('Không có ffmpeg để chuẩn hóa âm lượng — cài ffmpeg rồi chạy lại.');
  const master = out.replace(/\.mp4$/, '_master.mp4');
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', out, '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.0:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', master], {stdio: 'inherit'});
  if (r.status !== 0) die('ffmpeg loudnorm lỗi.');
  const m = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', master, '-af', 'ebur128', '-f', 'null', '-'], {encoding: 'utf8'});
  const lufs = [...(m.stderr ?? '').matchAll(/I:\s+(-?\d+(?:\.\d+)?) LUFS/g)].pop()?.[1];
  console.log(`✓ Bản master: ${master} · loudness ${lufs ?? '?'} LUFS`);
}
console.log(`✓ ${out}`);
