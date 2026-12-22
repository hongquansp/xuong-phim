#!/usr/bin/env node
// =============================================================================
// build_release.mjs — Đóng gói ứng dụng Xưởng Phim thành bản phát hành (giai đoạn 5)
//
//   node _workflows/bin/build_release.mjs [--protect] [--no-zip] [--out dist]
//
// Tạo dist/xuong-phim-<phiên bản>/ (+ .zip) chỉ chứa LÕI của xưởng — KHÔNG có dự án, tập,
// media, khóa, lịch sử, kế hoạch nội bộ:
//   _workflows/ (trừ plans/) · formats/ · templates_dna/ · pipelines/ · studio_remotion/ (trừ node_modules)
//   · .claude/commands + settings.json · STUDIO_RULES.md · CLAUDE.md · GEMINI.md · AGENTS.md (Codex)
//   · HUONG_DAN.md · HUONG_DAN_SU_DUNG.md · README.md (khuôn) · Xuong-Phim.cmd · STATUS.md mới (khuôn)
//   · studio.config.json (phân vai của gói: không cần gói Gemini — mục 2b) · projects/ trống
//
// Trước khi đóng gói: lint-core phải sạch, các file JSON lõi phải đạt schema; sau khi chép:
// dò lại toàn bộ gói theo "dấu vân tay" của các dự án hiện có (tên kênh, mã giọng…) — còn sót là dừng.
//
// --protect  Gộp + rút gọn mã Node của lõi bằng esbuild (cách A trong kế hoạch: khó đọc, KHÔNG phải
//            không đọc được). Skill, schema, luật, mã dựng Remotion và Python vẫn là văn bản — agent AI
//            phải đọc được chúng. Bảo vệ thật cần để lõi trên máy chủ (cách B).
// =============================================================================
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import * as P from '../lib/paths.mjs';

const args = process.argv.slice(2);
const flag = (k) => args.includes(`--${k}`);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const out = (s = '') => process.stdout.write(s + '\n');
const die = (s) => { process.stderr.write(`✗ ${s}\n`); process.exit(1); };
const APP = JSON.parse(fs.readFileSync(path.join(P.ROOT, '_workflows', 'app', 'app.json'), 'utf8'));
const NAME = `xuong-phim-${APP.version}`;
const DIST = path.resolve(P.ROOT, opt('out', 'dist'));
const DEST = path.join(DIST, NAME);
const studio = (a) => spawnSync(process.execPath, [path.join(P.ROOT, '_workflows', 'bin', 'studio.mjs'), ...a], { cwd: P.ROOT, encoding: 'utf8' });

out(`▶ Đóng gói ${APP.name} ${APP.version}${flag('protect') ? ' (rút gọn mã)' : ''} → ${P.rel(DEST)}`);

// ---- 1. Kiểm trước ----
const lint = studio(['lint-core']);
if (lint.status !== 0) die(`lint-core chưa sạch — lõi còn dữ liệu của dự án:\n${lint.stdout}`);
out('  ✓ lint-core sạch');
const coreJson = ['studio.config.json', '_workflows/roles.json', ...P.listFormats().map((f) => `formats/${f}/format.json`)];
const v = studio(['validate', ...coreJson]);
if (v.status !== 0) die(`JSON lõi chưa đạt schema:\n${v.stdout}`);
out(`  ✓ ${coreJson.length} file JSON lõi đạt schema`);

// ---- 2. Chép ----
fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });
const SKIP = /(^|\/)(node_modules|__pycache__|\.venv|\.remotion|out|\.pytest_cache|\.ruff_cache)(\/|$)|\.(pyc|log|tmp)$|(^|\/)(Thumbs\.db|desktop\.ini|\.DS_Store)$/;
let files = 0;
function copy(rel, { skip = null, to = rel } = {}) {
  const src = path.join(P.ROOT, rel);
  if (!fs.existsSync(src)) return;
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(src)) {
      const r = `${rel}/${e}`;
      if (SKIP.test(r) || (skip && skip.test(r))) continue;
      copy(r, { skip, to: `${to}/${e}` });
    }
  } else {
    fs.mkdirSync(path.dirname(path.join(DEST, to)), { recursive: true });
    fs.copyFileSync(src, path.join(DEST, to));
    files++;
  }
}
copy('_workflows', { skip: /^_workflows\/(plans(\/|$)|bin\/build_release\.mjs$)/ }); // kế hoạch nội bộ + công cụ đóng gói ở lại xưởng
copy('formats');
copy('templates_dna');
copy('pipelines');
copy('studio_remotion', { skip: /^studio_remotion\/(public\/ep|src\/dev)(\/|$)/ });
copy('.claude/commands');
copy('.claude/settings.json');
for (const f of ['STUDIO_RULES.md', 'CLAUDE.md', 'GEMINI.md', 'AGENTS.md', 'HUONG_DAN.md', 'HUONG_DAN_SU_DUNG.md', 'Xuong-Phim.cmd', 'studio.config.json', '.gitignore', '.gitattributes']) copy(f);
for (const f of ['AGENTS.md', 'HUONG_DAN_SU_DUNG.md']) if (!fs.existsSync(path.join(DEST, f))) die(`Thiếu ${f} ở gốc xưởng — người nhận dùng Codex cần file này`);
copy('_workflows/templates/studio/STATUS.md', { to: 'STATUS.md' });
copy('_workflows/templates/studio/README.md', { to: 'README.md' }); // trang đầu cho người nhận (GitHub hiện file này)
fs.mkdirSync(path.join(DEST, 'projects'), { recursive: true });
fs.writeFileSync(path.join(DEST, 'projects', 'README.md'), '# projects/\n\nMỗi dự án (một kênh) là một thư mục con ở đây. Tạo bằng ứng dụng Xưởng Phim (Tạo dự án) hoặc lệnh `/new-project` trong Claude Code.\n', 'utf8');
const stamp = fs.readFileSync(path.join(DEST, 'STATUS.md'), 'utf8').replaceAll('{{CREATED}}', new Date().toISOString().slice(0, 10));
fs.writeFileSync(path.join(DEST, 'STATUS.md'), stamp, 'utf8');
// Ghi chú lịch sử được lint-core cho phép (có thể nhắc dự án cũ) — bỏ khỏi bản phát hành
let stripped = 0;
(function strip(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { strip(p); continue; }
    if (!e.name.endsWith('.md')) continue;
    const t = fs.readFileSync(p, 'utf8');
    if (!t.includes('lint-core: cho phép')) continue;
    const kept = t.split('\n').filter((l) => !l.includes('lint-core: cho phép'));
    stripped += t.split('\n').length - kept.length;
    fs.writeFileSync(p, kept.join('\n'), 'utf8');
  }
})(DEST);
out(`  ✓ Đã chép ${files} file${stripped ? ` (bỏ ${stripped} dòng ghi chú lịch sử)` : ''}`);

// ---- 2b. Phân vai mặc định của bản chia sẻ ----
// Người nhận thường không có gói Gemini (agy) → các vai trò làm được bằng chữ chuyển sang Claude Code / Codex
// (ChatGPT Plus). Chỉ đổi trong gói; studio.config.json của xưởng gốc giữ nguyên. Hai vai trò phải XEM video /
// NGHE tiếng (phan_tich_mau, kiem_ban_dung) chỉ agy làm được → giữ agy; máy không có agy thì bước đó báo
// "chưa xem/nghe kiểm được" và không chặn chốt.
const RELEASE_ROLES = {
  nghien_cuu: { primary: 'claude_code', backup: null, note: 'Bản chia sẻ: không cần gói Gemini. Máy chỉ có Codex thì Codex tự làm (mã 10).' },
  soat_kich_ban: { primary: 'codex', backup: 'claude_code', note: 'Soát trước G2 bằng model khác model viết (D7); không có ChatGPT thì Claude tự soát một lượt riêng.' },
  prompt_hinh: { primary: 'claude_code', backup: null, note: 'Bản chia sẻ: không cần gói Gemini.' },
  tao_anh: { primary: 'codex', backup: null, note: 'Vẽ ảnh bằng Codex (ChatGPT Plus) qua codex_image.mjs; hạn mức ảnh theo giờ.' },
  seo: { primary: 'claude_code', backup: null, note: 'Bản chia sẻ: không cần gói Gemini.' },
};
{
  const cfgPath = path.join(DEST, 'studio.config.json');
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  for (const [role, a] of Object.entries(RELEASE_ROLES)) {
    if (!cfg.assignments?.[role]) die(`studio.config.json không có vai trò ${role} — sửa RELEASE_ROLES trong build_release.mjs`);
    for (const c of [a.primary, a.backup].filter(Boolean)) if (!cfg.connections?.[c]) die(`studio.config.json không có kết nối ${c} (vai trò ${role})`);
    cfg.assignments[role] = { ...cfg.assignments[role], ...a };
  }
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
  const stillAgy = Object.entries(cfg.assignments).filter(([, a]) => a.primary === 'agy' || a.backup === 'agy').map(([r]) => r);
  out(`  ✓ Phân vai của gói: ${Object.entries(RELEASE_ROLES).map(([r, a]) => `${r}→${a.primary}`).join(', ')}${stillAgy.length ? ` · còn cần agy: ${stillAgy.join(', ')}` : ''}`);
}

// ---- 3. Rút gọn mã (tùy chọn) ----
if (flag('protect')) {
  let esbuild;
  try { esbuild = createRequire(path.join(P.ROOT, 'studio_remotion', 'package.json'))('esbuild'); }
  catch { die('Không có esbuild (cần studio_remotion/node_modules) — chạy: node _workflows/bin/setup.mjs --install'); }
  // dashboard.mjs chỉ là lớp vỏ import ../app/server.mjs → giữ nguyên, không gộp (tránh chạy server 2 lần)
  const entries = [...fs.readdirSync(path.join(DEST, '_workflows', 'bin')).filter((f) => f.endsWith('.mjs') && f !== 'dashboard.mjs').map((f) => `_workflows/bin/${f}`), '_workflows/app/server.mjs', 'studio_remotion/scripts/render.mjs'];
  for (const e of entries) {
    const abs = path.join(DEST, e);
    const src = fs.readFileSync(abs, 'utf8');
    // Mọi file vào đều nằm sâu 2 cấp dưới gốc xưởng → import.meta.url trong paths.mjs vẫn ra đúng gốc sau khi gộp
    let code;
    try {
      const r = esbuild.buildSync({ entryPoints: [abs], bundle: true, platform: 'node', format: 'esm', target: 'node20', minify: true, packages: 'external', legalComments: 'none', write: false, logLevel: 'silent' });
      code = r.outputFiles[0].text;
    } catch (err) { die(`esbuild lỗi ở ${e}:\n${err.message}`); }
    // Giữ khối chú thích hướng dẫn đầu file (là tài liệu dùng lệnh, --help đọc nó) + dòng bản quyền
    const lines = src.split('\n');
    let n = 0;
    while (n < lines.length && (lines[n].startsWith('#!') || lines[n].startsWith('//'))) n++;
    const head = lines.slice(0, n).join('\n') + `\n// ${APP.name} ${APP.version} — mã lõi đã rút gọn. Bản quyền thuộc chủ xưởng; không phân phối lại.\n`;
    fs.writeFileSync(abs, head + code.replace(/^#!.*\n/, ''), 'utf8');
  }
  fs.rmSync(path.join(DEST, '_workflows', 'lib'), { recursive: true, force: true }); // đã gộp vào từng file chạy
  out(`  ✓ Rút gọn ${entries.length} file chạy (đã gộp _workflows/lib/)`);
}

// ---- 3b. Gói tự kiểm bằng chính mã trong gói: cấu hình đạt schema, mọi vai trò gán đúng khả năng ----
{
  const run = (a) => spawnSync(process.execPath, [path.join(DEST, '_workflows', 'bin', 'studio.mjs'), ...a], { cwd: DEST, encoding: 'utf8' });
  const vr = run(['validate', path.join(DEST, 'studio.config.json')]);
  if (vr.status !== 0) die(`studio.config.json của gói chưa đạt schema:\n${vr.stdout}${vr.stderr}`);
  const rr = run(['roles']);
  if (rr.status !== 0) die(`Phân vai trong gói có lỗi:\n${rr.stdout}${rr.stderr}`);
  out('  ✓ Gói tự kiểm: cấu hình đạt schema, phân vai hợp lệ');
}

// ---- 4. Dò dấu vân tay dự án trong gói ----
const prints = new Set();
for (const id of P.listProjects()) {
  let pj = {};
  try { pj = P.loadProject(id); } catch { continue; }
  for (const x of [id, pj.name, pj.voice?.voice_id, pj.voice?.voice_name, pj.channel?.youtube_url]) if (x && String(x).length >= 4) prints.add(String(x));
  for (const c of pj.characters ?? []) prints.add(path.basename(c, path.extname(c)));
}
const hits = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(md|mjs|js|ts|tsx|py|json|sh|cmd|txt|ya?ml|html|css)$/i.test(e.name)) continue;
    const lines = fs.readFileSync(p, 'utf8').split('\n');
    lines.forEach((l, i) => { for (const fp of prints) if (l.includes(fp)) hits.push(`${path.relative(DEST, p)}:${i + 1} — "${fp}"`); });
  }
})(DEST);
if (hits.length) die(`Gói còn dữ liệu của dự án hiện có:\n  ${hits.slice(0, 30).join('\n  ')}`);
out(`  ✓ Không còn dữ liệu kênh (dò ${prints.size} dấu vân tay)`);

// ---- 5. Thông tin bản phát hành + nén ----
const info = { name: APP.name, version: APP.version, channel: APP.channel, built_at: new Date().toISOString(), protect: flag('protect'), files, node: '>=20' };
fs.writeFileSync(path.join(DEST, 'release.json'), JSON.stringify(info, null, 2) + '\n', 'utf8');
if (!flag('no-zip')) {
  const zip = path.join(DIST, `${NAME}.zip`);
  fs.rmSync(zip, { force: true });
  let r = spawnSync('tar', ['-a', '-c', '-f', zip, '-C', DIST, NAME], { encoding: 'utf8' });
  if (r.status !== 0 || !fs.existsSync(zip)) {
    r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `Compress-Archive -Path '${DEST}' -DestinationPath '${zip}' -Force`], { encoding: 'utf8' });
    if (r.status !== 0) die(`Không nén được: ${r.stderr}`);
  }
  const sha = crypto.createHash('sha256').update(fs.readFileSync(zip)).digest('hex');
  out(`  ✓ ${P.rel(zip)} (${(fs.statSync(zip).size / 1e6).toFixed(1)} MB) · sha256 ${sha.slice(0, 16)}…`);
}
out(`✓ Xong. Dùng thử: giải nén, bấm đúp Xuong-Phim.cmd (lần đầu: node _workflows/bin/setup.mjs --install).`);
