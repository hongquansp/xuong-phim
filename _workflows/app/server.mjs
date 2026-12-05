#!/usr/bin/env node
// =============================================================================
// server.mjs — Ứng dụng Xưởng Phim (giai đoạn 5): bảng điều khiển chạy trên máy
//
//   node _workflows/app/server.mjs [--port 4321] [--open]      → http://localhost:4321
//   (hoặc bấm đúp Xuong-Phim.cmd ở gốc xưởng)
//
// Đọc/ghi TRỰC TIẾP các file của xưởng — không có cơ sở dữ liệu riêng:
//   projects/<id>/project.json · STATUS.md · episodes/<ep>/… · studio.config.json · formats/
// Việc nặng (Claude Code chạy nền, dựng video, TTS) chạy qua _workflows/bin/job_run.mjs.
//
// An toàn: chỉ nghe ở 127.0.0.1; kiểm Host (chống DNS rebinding); mọi thao tác ghi cần mã phiên
// (x-studio-token) chỉ trang của chính ứng dụng biết; khóa API không bao giờ gửi về trình duyệt.
// Nút Duyệt / Trả về là chữ ký của chủ kênh — agent không gọi các API đó.
// =============================================================================
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as P from '../lib/paths.mjs';
import * as R from '../lib/roles.mjs';
import * as G from '../lib/gates.mjs';
import * as V from '../lib/vault.mjs';
import * as C from '../lib/connectors.mjs';
import * as T from '../lib/tools.mjs';
import { validate } from '../lib/schema.mjs';

const APP_DIR = path.join(P.ROOT, '_workflows', 'app'); // theo gốc xưởng, không theo vị trí file (bản rút gọn mã gộp file)
const PUB = path.join(APP_DIR, 'public');
const read = G.readText;
const readJ = (p) => JSON.parse(read(p));
const writeJ = (p, o) => fs.writeFileSync(p, JSON.stringify(o, null, 2) + '\n', 'utf8');
const APP = readJ(path.join(APP_DIR, 'app.json'));
const TOKEN = crypto.randomBytes(18).toString('hex');
const JOBS = path.join(P.ROOT, '.studio', 'jobs');
const STUDIO_JS = path.join(P.ROOT, '_workflows', 'bin', 'studio.mjs');
const today = G.today;

class HttpError extends Error { constructor(code, msg, extra) { super(msg); this.code = code; this.extra = extra; } }
const bad = (msg, extra) => { throw new HttpError(400, msg, extra); };

function runStudio(args) {
  const r = spawnSync(process.execPath, [STUDIO_JS, ...args], { cwd: P.ROOT, encoding: 'utf8', windowsHide: true });
  return { ok: r.status === 0, code: r.status, out: `${r.stdout ?? ''}${r.stderr ?? ''}`.trim() };
}
const safeProject = (id) => { try { return P.loadProject(id); } catch { return {}; } };

// ---------------------------------------------------------------- STATUS.md ---
function parseStatus(md, scope) {
  const tasks = md.split('\n').filter((l) => /^\|\s*T-\d+/.test(l)).map((l) => {
    const c = l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
    return { scope, id: c[0], task: c[1], stage: c[2], owner: c[3], status: c[4], updated: c[5], note: c[6] };
  });
  const i = md.indexOf('## Nhật ký');
  const log = (i >= 0 ? md.slice(i) : '').split('\n').filter((l) => /^- \d{4}-\d{2}-\d{2}/.test(l)).slice(0, 20).map((l, n) => ({ scope, date: l.slice(2, 12), order: n, text: l.slice(2) }));
  return { tasks, log };
}
function nextTaskId() {
  let max = 0;
  for (const f of [P.STUDIO_STATUS, ...P.listProjects().map((p) => P.statusFile(p))]) for (const m of read(f).matchAll(/\bT-(\d+)/g)) max = Math.max(max, Number(m[1]));
  return `T-${String(max + 1).padStart(3, '0')}`;
}
function addLogLine(file, line) {
  let md = read(file);
  if (!md) return;
  const lines = md.split('\n');
  const h = lines.findIndex((l) => /^## Nhật ký/.test(l));
  if (h < 0) { fs.writeFileSync(file, md.replace(/\n*$/, `\n\n## Nhật ký\n\n${line}\n`), 'utf8'); return; }
  let i = h + 1;
  while (i < lines.length && !/^- /.test(lines[i]) && !/^## /.test(lines[i])) i++;
  lines.splice(i, 0, line);
  fs.writeFileSync(file, lines.join('\n'), 'utf8');
}
// Chèn dòng vào cuối bảng đầu tiên sau tiêu đề "## <heading>"
function appendTableRow(file, heading, row) {
  const lines = read(file).split('\n');
  const h = lines.findIndex((l) => l.startsWith(`## ${heading}`));
  if (h < 0) return false;
  let i = h + 1;
  while (i < lines.length && !/^\|/.test(lines[i])) { if (/^## /.test(lines[i])) return false; i++; }
  while (i < lines.length && /^\|/.test(lines[i])) i++;
  lines.splice(i, 0, row);
  fs.writeFileSync(file, lines.join('\n'), 'utf8');
  return true;
}

// ------------------------------------------------------------------ tổng quan ---
function runningCards() {
  const dir = path.join(P.ROOT, '.studio', 'running');
  return (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter((f) => f.endsWith('.json')).flatMap((f) => { try { return [JSON.parse(read(path.join(dir, f)))]; } catch { return []; } });
}
function episodeSummary(project, ep, dir, st) {
  const brief = G.frontmatter(read(path.join(dir, G.GATE_FILES.G0))) || {};
  const row = st.tasks.find((t) => t.task.includes(ep));
  const title = row ? row.task.replace(ep, '').replace(/^\s*[—–-]\s*/, '').trim() : brief.topic || '';
  return { id: ep, project, title, mode: brief.mode, format: brief.format, format_id: P.formatIdOfBrief(brief), target: brief.target_duration_sec, row, gates: G.episodeGates(dir) };
}
function state() {
  const studio = parseStatus(read(P.STUDIO_STATUS), '_studio');
  const reviews = [];
  const projects = P.listProjects().map((id) => {
    const pj = safeProject(id);
    const st = parseStatus(read(P.statusFile(id)), id);
    const episodes = P.listEpisodes(id).map(({ id: ep, dir }) => episodeSummary(id, ep, dir, st));
    for (const e of episodes) for (const g of e.gates) if (g.status === 'review') reviews.push({ project: id, project_name: pj.name || id, ep: e.id, title: e.title, gate: g.gate, name: g.name, file: g.file });
    const p0 = pj.gate?.status ?? 'missing';
    if (p0 !== 'approved') reviews.unshift({ project: id, project_name: pj.name || id, ep: null, gate: 'P0', name: 'Hồ sơ dự án', status: p0 });
    return { id, name: pj.name || id, status: pj.status, formats: pj.formats || [], niche: pj.channel?.niche ?? '', p0, p0_at: pj.gate?.approved_at ?? null, tasks: st.tasks, log: st.log, episodes };
  });
  const history = R.readHistory().slice(-12).reverse();
  return { app: APP, now: Date.now(), current: (() => { try { return P.currentProject(); } catch { return null; } })(), studio, projects, running: runningCards(), history, reviews, jobs: listJobs(8) };
}

// ------------------------------------------------------------------- dự án ---
const PROTECTED_PJ = ['$schema', 'schema_version', 'project_id', 'gate', 'created'];
function wizardMeta() {
  const schema = readJ(path.join(P.SCHEMAS_DIR, 'project.schema.json'));
  const formats = P.listFormats().flatMap((id) => { try { const f = P.loadFormat(id); return [{ id, name: f.name, status: f.status, description: f.description, suits: f['x-suits'] ?? '', effort: f['x-effort'] ?? '', aspect: f.aspect_ratio, duration: f.duration_sec, steps: f.steps.map((s) => ({ id: s.id, title: s.title, gate: s.gate })) }]; } catch { return []; } });
  let themes = {};
  try { themes = readJ(path.join(P.ROOT, 'studio_remotion', 'src', 'lib', 'themes.json')).themes; } catch { /* chưa có */ }
  const dnaDir = path.join(P.ROOT, 'templates_dna');
  const dnas = (fs.existsSync(dnaDir) ? fs.readdirSync(dnaDir) : []).filter((f) => /^dna_.*\.json$/.test(f)).map((f) => { try { const j = readJ(path.join(dnaDir, f)); return { file: `templates_dna/${f}`, niche: j.niche ?? '', format: j.format ?? '' }; } catch { return { file: `templates_dna/${f}` }; } });
  const examples = P.listProjects().map((id) => ({ id, pj: safeProject(id) }));
  return { schema, formats, themes: Object.entries(themes).map(([id, t]) => ({ id, description: t.description })), dnas, projects: P.listProjects(), examples: examples.map((e) => ({ id: e.id, name: e.pj.name, channel: e.pj.channel, style: e.pj.style, voice: e.pj.voice })) };
}
function projectDetail(id) {
  const dir = P.projectDir(id);
  const pj = P.loadProject(id);
  const st = parseStatus(read(P.statusFile(id)), id);
  const schema = readJ(path.join(P.SCHEMAS_DIR, 'project.schema.json'));
  const errors = validate(pj, schema);
  const blanks = [];
  (function walk(o, pre) { for (const [k, v] of Object.entries(o ?? {})) { const p = pre ? `${pre}.${k}` : k; if (typeof v === 'string' && /\[ĐIỀN/.test(v)) blanks.push(p); else if (v && typeof v === 'object' && !Array.isArray(v)) walk(v, p); } })(pj, '');
  const chars = (pj.characters ?? []).map((c) => ({ file: c, exists: fs.existsSync(path.join(dir, c)) }));
  return {
    id, project: pj, rules: read(path.join(dir, pj.rules_file || 'rules.md')), errors, blanks, characters: chars,
    tasks: st.tasks, log: st.log,
    episodes: P.listEpisodes(id).map(({ id: ep, dir: d }) => episodeSummary(id, ep, d, st)),
    formats: (pj.formats ?? []).flatMap((f) => { try { const x = P.loadFormat(f); return [{ id: f, name: x.name, aspect: x.aspect_ratio, status: x.status }]; } catch { return [{ id: f, name: f, missing: true }]; } }),
  };
}
function stripProtected(o) { const c = { ...(o ?? {}) }; for (const k of PROTECTED_PJ) delete c[k]; return c; }
function createProject({ id, name, formats, answers }) {
  if (!P.PROJECT_ID_RE.test(id ?? '')) bad('Mã dự án: chữ thường không dấu, số, gạch dưới, bắt đầu bằng chữ (vd vu_tru_bao_la)');
  if (!name?.trim()) bad('Thiếu tên hiển thị');
  if (!Array.isArray(formats) || !formats.length) bad('Chọn ít nhất một kiểu phim');
  const tmp = path.join(P.ROOT, '.studio', 'tmp');
  fs.mkdirSync(tmp, { recursive: true });
  const f = path.join(tmp, `answers_${id}_${Date.now()}.json`);
  writeJ(f, stripProtected(answers));
  const r = runStudio(['new-project', id, '--name', name.trim(), '--formats', formats.join(','), '--from', f]);
  fs.rmSync(f, { force: true });
  if (!fs.existsSync(path.join(P.PROJECTS_DIR, id, 'project.json'))) bad(r.out || 'Không tạo được dự án');
  const fnames = formats.map((x) => { try { return P.loadFormat(x).name; } catch { return x; } }).join(' · ');
  appendTableRow(P.STUDIO_STATUS, 'Các dự án', `| ${name.trim()} | \`${id}\` | ${fnames} | ⏳ chờ duyệt | 0 | [projects/${id}/STATUS.md](projects/${id}/STATUS.md) |`);
  addLogLine(P.STUDIO_STATUS, `- ${today()} · Chủ kênh (ứng dụng Xưởng Phim) · Tạo dự án **${name.trim()}** (\`${id}\`) bằng trình hướng dẫn — hồ sơ chờ duyệt P0.`);
  return { ok: true, id, output: r.out };
}
function saveProject({ id, data }) {
  const dir = P.projectDir(id);
  const f = path.join(dir, 'project.json');
  const before = P.loadProject(id);
  const next = { ...before, ...stripProtected(data) };
  for (const k of PROTECTED_PJ) if (k in before) next[k] = before[k];
  const schema = readJ(path.join(P.SCHEMAS_DIR, 'project.schema.json'));
  const errs = validate(next, schema);
  if (errs.length) bad('Hồ sơ chưa đạt kiểm tra', { errors: errs.slice(0, 30) });
  const profileChanged = JSON.stringify({ ...before, roles: null }) !== JSON.stringify({ ...next, roles: null });
  let reset = false;
  if (profileChanged && before.gate?.status === 'approved') { next.gate = { ...before.gate, status: 'review', approved_by: null, approved_at: null, notes: `${before.gate.notes ? before.gate.notes + ' · ' : ''}${today()}: hồ sơ sửa trên ứng dụng → chờ duyệt lại` }; reset = true; }
  writeJ(f, next);
  addLogLine(P.statusFile(id), `- ${today()} · Chủ kênh (ứng dụng Xưởng Phim) · Sửa hồ sơ dự án${reset ? ' → P0 về chờ duyệt' : ''}.`);
  return { ok: true, reset };
}
function createEpisode({ project, ep_id, title, format }) {
  if (!P.EP_ID_RE.test(ep_id ?? '')) bad('Mã tập dạng epNN_ten_khong_dau (vd ep01_ho_den_vu_tru)');
  const args = ['new-ep', ep_id, '--project', project];
  if (format) args.push('--format', format);
  const r = runStudio(args);
  if (!r.ok) bad(r.out || 'Không tạo được tập');
  const tid = nextTaskId();
  const t = (title ?? '').replace(/\|/g, '/').trim();
  appendTableRow(P.statusFile(project), 'Bảng tác vụ', `| ${tid} | ${ep_id}${t ? ` — ${t}` : ''} | Ý tưởng | Chủ kênh | ⏳ Chờ | ${today()} | Điền brief (00_input_brief.md) rồi duyệt G0 |`);
  addLogLine(P.statusFile(project), `- ${today()} · Chủ kênh (ứng dụng Xưởng Phim) · Tạo tập \`${ep_id}\`${t ? ` — ${t}` : ''} (${tid}).`);
  if (t) { const bf = path.join(P.findEpisode(ep_id).dir, G.GATE_FILES.G0); let b = read(bf); if (/^topic:\s*""/m.test(b)) { b = G.fmSet(b, 'topic', t); fs.writeFileSync(bf, b, 'utf8'); } }
  return { ok: true, ep: ep_id, task: tid, output: r.out };
}

// --------------------------------------------------------------------- tập ---
const TEXT_EXT = /\.(md|json|srt|txt|csv)$/i;
const MEDIA_EXT = { '.mp4': 'video/mp4', '.webm': 'video/webm', '.mov': 'video/quicktime', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };
function listFiles(dir, sub, re, max = 300) {
  const d = path.join(dir, sub);
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isFile() && re.test(e.name)).slice(0, max).map((e) => { const s = fs.statSync(path.join(d, e.name)); return { name: e.name, path: sub ? `${sub}/${e.name}` : e.name, size: s.size, mtime: s.mtimeMs }; }).sort((a, b) => b.mtime - a.mtime);
}
function outputDone(dir, output) {
  const first = String(output ?? '').split(/\s*\+\s*/)[0].trim();
  if (!first || first === '—') return null;
  if (/[/*]$/.test(first)) { const d = path.join(dir, first.replace(/\*$/, '').replace(/\/$/, '')); return fs.existsSync(d) && fs.readdirSync(d).some((x) => !x.startsWith('.') && x !== '_goc'); }
  return fs.existsSync(path.join(dir, first));
}
function connLabelOf(roleId, project) {
  try { const r = R.resolveRole(roleId, project); return r.primary ? { id: r.primary.id, name: r.primary.name, runner: r.primary.runner, backup: r.backup?.id ?? null } : null; } catch { return null; }
}
// Hành động của từng bước — máy chủ quyết định, trình duyệt chỉ gửi mã hành động
function stepActions(step, ctx) {
  const { ep, brief, gates, pj } = ctx;
  const g = (x) => gates.find((y) => y.gate === x)?.status;
  const need = (gate) => (g(gate) === 'approved' ? null : `cần duyệt ${gate} trước`);
  switch (step.id) {
    case 'brief': return [{ id: 'edit_brief', label: 'Sửa brief', kind: 'edit', file: G.GATE_FILES.G0 }];
    case 'nghien_cuu': return brief.mode === 'A'
      ? [{ id: 'analyze_sample', label: 'Bóc DNA video mẫu', kind: 'claude', blocked: need('G0') ?? (brief.sample_url ? null : 'brief chưa có sample_url') }]
      : [{ id: 'research', label: 'Chạy nghiên cứu', kind: 'claude', blocked: need('G0') }];
    case 'kich_ban': return [{ id: 'make_script', label: 'Viết kịch bản', kind: 'claude', blocked: need('G1') }];
    case 'soat_kich_ban': return [];
    case 'giong': return pj.voice?.mode === 'tts'
      ? [{ id: 'tts', label: 'Tạo giọng TTS + đồng bộ', kind: 'job', blocked: need('G2') }]
      : [{ id: 'audio_sync', label: 'Đồng bộ âm thanh đã thu', kind: 'job', blocked: need('G2'), hint: 'Chép file thu âm vào assets/voice/ (B01.wav, B02.wav…) rồi bấm' }];
    case 'storyboard': return [{ id: 'build_storyboard', label: 'Dựng storyboard', kind: 'claude', blocked: need('G2') }];
    case 'tao_asset': return [{ id: 'free', label: 'Nhờ Claude Code tạo ảnh', kind: 'claude_free', blocked: need('G3'), preset: `Tạo ảnh B-roll cho tập ${ep} theo 03_broll_prompts.md (vai trò tao_anh theo cách gán hiện tại; hết hạn mức thì dùng dự phòng). Chép ảnh vào assets/broll/, kiểm bằng mắt, cập nhật STATUS.md.` }];
    case 'dung': return [
      { id: 'render_stills', label: 'Ảnh kiểm', kind: 'job', blocked: need('G3') },
      { id: 'render_draft', label: 'Dựng bản nháp', kind: 'job', blocked: need('G3') },
      { id: 'render_final', label: 'Dựng bản cuối + master', kind: 'claude', blocked: need('G3') },
    ];
    case 'seo': return [{ id: 'pack_seo', label: 'Làm gói SEO', kind: 'claude', blocked: need('G3') }];
    default: return [];
  }
}
function episodeDetail(epArg) {
  const hit = P.resolveEpisode(epArg);
  if (!hit.project) throw new HttpError(404, 'Tập không thuộc dự án nào');
  const dir = hit.dir, ep = hit.id;
  const pj = safeProject(hit.project);
  const briefText = read(path.join(dir, G.GATE_FILES.G0));
  const brief = G.frontmatter(briefText) || {};
  const fid = P.formatIdOfBrief(brief);
  let fj = null;
  try { fj = P.loadFormat(fid); } catch { /* brief lỗi */ }
  const gates = G.episodeGates(dir);
  const st = parseStatus(read(P.statusFile(hit.project)), hit.project);
  const ctx = { ep, brief, gates, pj };
  const steps = (fj?.steps ?? []).map((s) => {
    const gate = s.gate ? gates.find((x) => x.gate === s.gate) : null;
    const role = brief.mode === 'A' && s.alt_role ? s.alt_role : s.role;
    return { ...s, role, conn: connLabelOf(role, hit.project), gate_status: gate?.status ?? null, gate_file: gate?.file ?? null, done: s.id === 'soat_kich_ban' ? fs.existsSync(path.join(dir, s.output)) : outputDone(dir, s.output), actions: stepActions(s, ctx) };
  });
  return {
    id: ep, project: hit.project, project_name: pj.name || hit.project, dir: P.rel(dir), brief, format: fj ? { id: fid, name: fj.name, aspect: fj.aspect_ratio, width: fj.width, height: fj.height } : null,
    row: st.tasks.find((t) => t.task.includes(ep)) ?? null, gates, steps,
    files: listFiles(dir, '', TEXT_EXT), renders: listFiles(dir, 'renders', /\.(mp4|webm|mov|jpg|jpeg|png|srt)$/i),
    broll: listFiles(dir, 'assets/broll', /\.(png|jpe?g|webp|mp4|webm)$/i, 400), voice: listFiles(dir, 'assets/voice', /\.(wav|mp3|m4a)$/i),
    claude: !!T.findTool('claude'),
  };
}
function episodeFile(epArg, name) {
  const hit = P.resolveEpisode(epArg);
  const n = path.basename(String(name ?? ''));
  if (!TEXT_EXT.test(n)) bad('Chỉ xem được file văn bản (.md, .json, .srt, .txt)');
  const p = path.join(hit.dir, n);
  if (!fs.existsSync(p)) throw new HttpError(404, `Chưa có ${n}`);
  const text = read(p);
  return { name: n, text: text.length > 400000 ? text.slice(0, 400000) + '\n…(cắt bớt)' : text, editable: Object.values(G.GATE_FILES).includes(n) && n.endsWith('.md') };
}

// --------------------------------------------------------------- việc nền ---
function listJobs(n = 40) {
  if (!fs.existsSync(JOBS)) return [];
  return fs.readdirSync(JOBS).filter((f) => f.endsWith('.json')).map((f) => { try { return readJ(path.join(JOBS, f)); } catch { return null; } }).filter(Boolean)
    .sort((a, b) => (b.created ?? 0) - (a.created ?? 0)).slice(0, n)
    .map((j) => ({ id: j.id, title: j.title, kind: j.kind, ep: j.ep, project: j.project, action: j.action, status: j.status, rc: j.rc ?? null, created: j.created, started: j.started ?? null, ended: j.ended ?? null, cost_usd: j.cost_usd ?? null }));
}
function claudeCommand(prompt, cfg) {
  const bin = T.findTool('claude');
  if (!bin) bad('Không tìm thấy Claude Code trên máy — mở trang Kiểm tra máy');
  if (/\.cmd$/i.test(bin)) bad('Claude Code cài qua npm (claude.cmd) chưa chạy nền được từ ứng dụng — đặt biến STUDIO_CLAUDE_BIN trỏ tới claude.exe');
  const h = cfg.connections?.claude_code?.headless ?? {};
  if (h.enabled === false) bad('Chạy nền Claude Code đang tắt (studio.config.json → connections.claude_code.headless.enabled)');
  const append = 'Phiên này do ỨNG DỤNG XƯỞNG PHIM chạy nền thay chủ kênh: không hỏi lại được. Câu nào cần chủ kênh quyết thì DỪNG ở đó, ghi rõ câu hỏi vào kết quả và STATUS.md. Không bao giờ tự duyệt chốt (gate_status: approved) và không chạy /approve. Kết thúc bằng tóm tắt ngắn: đã làm gì, file nào, chủ kênh cần duyệt gì tiếp.';
  return { cmd: bin, args: ['-p', prompt, '--output-format', 'stream-json', '--verbose', '--permission-mode', h.permission_mode || 'acceptEdits', '--append-system-prompt', append, ...(h.allowed_tools?.length ? ['--allowedTools', ...h.allowed_tools] : [])], format: 'claude-stream' };
}
function jobSpec(req) {
  const hit = P.resolveEpisode(req.ep);
  const ep = hit.id, project = hit.project;
  const cfg = R.loadConfig();
  const uv = T.findTool('uv') || 'uv';
  const brief = G.frontmatter(read(path.join(hit.dir, G.GATE_FILES.G0))) || {};
  switch (req.action) {
    case 'research': return { kind: 'claude_code', title: `Nghiên cứu ${ep}`, ...claudeCommand(`/research ${ep}`, cfg), role: 'nghien_cuu' };
    case 'analyze_sample': {
      const url = String(req.url || brief.sample_url || '');
      if (!/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(url)) bad('Link video mẫu phải là link YouTube (https://…)');
      return { kind: 'claude_code', title: `Bóc DNA video mẫu cho ${ep}`, ...claudeCommand(`/analyze-sample ${url} ${ep}`, cfg), role: 'phan_tich_mau' };
    }
    case 'make_script': return { kind: 'claude_code', title: `Viết kịch bản ${ep}`, ...claudeCommand(`/make-script ${ep}`, cfg), role: 'bien_kich' };
    case 'build_storyboard': return { kind: 'claude_code', title: `Dựng storyboard ${ep}`, ...claudeCommand(`/build-storyboard ${ep}`, cfg), role: 'dung_storyboard' };
    case 'render_final': return { kind: 'claude_code', title: `Dựng bản cuối ${ep}`, ...claudeCommand(`/render ${ep} --final`, cfg), role: 'dung_video' };
    case 'pack_seo': return { kind: 'claude_code', title: `Gói SEO ${ep}`, ...claudeCommand(`/pack-seo ${ep}`, cfg), role: 'seo' };
    case 'free': {
      const text = String(req.text ?? '').trim();
      if (text.length < 5) bad('Ghi rõ việc cần Claude Code làm');
      if (text.startsWith('/approve')) bad('Duyệt chốt là việc của chủ kênh — dùng nút Duyệt trên trang tập');
      return { kind: 'claude_code', title: `Claude Code: ${text.slice(0, 70)}`, ...claudeCommand(`${text}\n\n(Tập đang làm: ${ep} — ${P.rel(hit.dir)}, dự án ${project}.)`, cfg), role: null };
    }
    case 'render_stills': return { kind: 'render', title: `Ảnh kiểm ${ep}`, cmd: process.execPath, args: ['scripts/render.mjs', ep, '--stills'], cwd: 'studio_remotion', role: 'dung_video' };
    case 'render_draft': return { kind: 'render', title: `Bản nháp ${ep}`, cmd: process.execPath, args: ['scripts/render.mjs', ep], cwd: 'studio_remotion', role: 'dung_video' };
    case 'tts': return { kind: 'tts', title: `Giọng TTS + đồng bộ ${ep}`, env_keys: ['ELEVENLABS_API_KEY'], role: 'giong_doc', steps: [
      { title: 'ElevenLabs đọc từng khối', cmd: uv, args: ['run', 'pipelines/elevenlabs_tts.py', 'synth', '--ep', ep] },
      { title: 'Đồng bộ âm thanh → audio_timing.json', cmd: uv, args: ['run', 'pipelines/audio_sync.py', '--ep', ep] },
    ] };
    case 'audio_sync': return { kind: 'audio', title: `Đồng bộ âm thanh ${ep}`, cmd: uv, args: ['run', 'pipelines/audio_sync.py', '--ep', ep], role: 'giong_doc' };
    default: bad(`Hành động lạ: ${req.action}`);
  }
}
function startJob(req) {
  const hit = P.resolveEpisode(req.ep);
  if (req.action !== 'free') {
    const act = episodeDetail(req.ep).steps.flatMap((s) => s.actions).find((a) => a.id === req.action);
    if (!act) bad(`Bước này không có hành động ${req.action}`);
    if (act.blocked) bad(`Chưa chạy được: ${act.blocked}`);
  }
  const spec = jobSpec(req);
  const busy = listJobs(60).find((j) => j.ep === hit.id && j.action === req.action && (j.status === 'running' || j.status === 'queued'));
  if (busy) bad(`Việc này đang chạy (${busy.title}) — xem ở trang Việc nền`);
  const id = `${Date.now().toString(36)}${crypto.randomBytes(3).toString('hex')}`;
  fs.mkdirSync(JOBS, { recursive: true });
  writeJ(path.join(JOBS, `${id}.json`), { id, action: req.action, ep: hit.id, project: hit.project, status: 'queued', created: Math.floor(Date.now() / 1000), ...spec });
  const child = spawn(process.execPath, [path.join(P.ROOT, '_workflows', 'bin', 'job_run.mjs'), id], { cwd: P.ROOT, detached: true, stdio: 'ignore', windowsHide: true });
  child.unref();
  return { ok: true, id, title: spec.title };
}
function jobLog(id, from = 0) {
  if (!/^[a-z0-9]+$/i.test(id)) bad('mã việc sai');
  const f = path.join(JOBS, `${id}.log`);
  const spec = fs.existsSync(path.join(JOBS, `${id}.json`)) ? readJ(path.join(JOBS, `${id}.json`)) : null;
  if (!spec) throw new HttpError(404, 'Không có việc này');
  let text = '', size = 0;
  if (fs.existsSync(f)) {
    size = fs.statSync(f).size;
    const start = Math.max(0, Math.min(Number(from) || 0, size));
    const fd = fs.openSync(f, 'r');
    const len = Math.min(size - start, 512 * 1024);
    const buf = Buffer.alloc(len);
    fs.readSync(fd, buf, 0, len, start);
    fs.closeSync(fd);
    text = buf.toString('utf8');
  }
  return { id, status: spec.status, rc: spec.rc ?? null, title: spec.title, size, text };
}
function stopJob(id) {
  if (!/^[a-z0-9]+$/i.test(id)) bad('mã việc sai');
  const f = path.join(JOBS, `${id}.json`);
  const spec = readJ(f);
  if (spec.status !== 'running' || !spec.pid) bad('Việc không còn chạy');
  if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(spec.pid), '/T', '/F'], { windowsHide: true });
  else try { process.kill(-spec.pid); } catch { process.kill(spec.pid); }
  Object.assign(spec, { status: 'failed', rc: 130, ended: Math.floor(Date.now() / 1000) });
  writeJ(f, spec);
  fs.rmSync(path.join(P.ROOT, '.studio', 'running', `job_${id}.json`), { force: true });
  fs.appendFileSync(path.join(JOBS, `${id}.log`), `\n[đã dừng theo yêu cầu]\n`);
  return { ok: true };
}

// ------------------------------------------------------------- vai trò & khóa ---
function rolesView(project) {
  const { cat, cfg, rows, problems } = R.checkAll(project || null);
  const keys = Object.fromEntries(V.listKeys().map((k) => [k.key, k.saved || k.env]));
  const pj = project ? safeProject(project) : null;
  return {
    project: project || null,
    capabilities: cat.capabilities,
    roles: rows.map((r) => ({ id: r.role.id, name: r.role.name, kind: r.role.kind, requires: r.role.requires ?? [], does: r.role.does ?? '', review_of: r.role.review_of ?? null, source: r.source, primary: r.primary ? { id: r.primary.id, model: r.primary.model ?? null } : null, backup: r.backup ? { id: r.backup.id, model: r.backup.model ?? null } : null, errs: r.errs, warns: r.warns, override: !!pj?.roles?.[r.role.id] })),
    connections: Object.entries(cfg.connections ?? {}).map(([id, c]) => { const kn = V.keyNameOf(c.secret_ref) || (c.provider ? C.PROVIDERS[c.provider]?.key : null); return { id, name: c.name, kind: c.kind, runner: c.runner, enabled: c.enabled !== false, capabilities: c.capabilities ?? [], models: c.models ?? [], default_model: c.default_model ?? null, image_model: c.image_model ?? null, web_search: c.web_search ?? null, provider: c.provider ?? null, key: kn, key_saved: kn ? !!keys[kn] : null, quota_note: c.quota_note ?? null, note: c.note ?? null }; }),
    problems,
  };
}
function assignRole({ project, role, primary, backup, model, backup_model, clear }) {
  const cat = R.loadCatalog();
  const cfg = R.loadConfig();
  const r = cat.roles[role];
  if (!r) bad(`Không có vai trò ${role}`);
  if (clear) {
    if (!project) bad('Chỉ xóa được cách gán riêng của dự án');
    const f = path.join(P.projectDir(project), 'project.json');
    const pj = readJ(f);
    if (pj.roles) delete pj.roles[role];
    writeJ(f, pj);
    return { ok: true };
  }
  const errs = [];
  for (const [label, id] of [['chính', primary], ['dự phòng', backup]]) {
    if (!id) continue;
    const c = cfg.connections?.[id];
    errs.push(...R.connErrors({ id: role, ...r }, c ? { id, ...c } : { id, missing: true }, cat).map((e) => `${label}: ${e}`));
  }
  if (!primary) errs.push('chưa chọn kết nối chính');
  if (primary && primary === backup) errs.push('dự phòng phải khác kết nối chính');
  if (errs.length) bad(errs.join(' · '));
  const a = { primary, backup: backup || null, model: model || null, ...(backup_model ? { backup_model } : {}) };
  if (project) {
    const f = path.join(P.projectDir(project), 'project.json');
    const pj = readJ(f);
    pj.roles = { ...(pj.roles ?? {}), [role]: a };
    const schema = readJ(path.join(P.SCHEMAS_DIR, 'project.schema.json'));
    const e = validate(pj, schema);
    if (e.length) bad(e.join(' · '));
    writeJ(f, pj);
  } else {
    cfg.assignments = { ...(cfg.assignments ?? {}), [role]: { ...(cfg.assignments?.[role]?.note ? { note: cfg.assignments[role].note } : {}), ...a } };
    saveConfig(cfg);
  }
  return { ok: true };
}
function saveConfig(cfg) {
  const schema = readJ(path.join(P.SCHEMAS_DIR, 'studio_config.schema.json'));
  const e = validate(cfg, schema);
  if (e.length) bad(`Cấu hình không hợp lệ: ${e.slice(0, 5).join(' · ')}`);
  writeJ(R.CONFIG_FILE, cfg);
}
function updateConnection({ id, enabled, default_model, image_model, web_search }) {
  const cfg = R.loadConfig();
  const c = cfg.connections?.[id];
  if (!c) bad(`Không có kết nối ${id}`);
  if (c.kind === 'human' && enabled === false) bad('Không tắt được kết nối người');
  if (enabled !== undefined) c.enabled = !!enabled;
  if (default_model !== undefined) c.default_model = default_model || null;
  if (image_model !== undefined) c.image_model = image_model || null;
  if (web_search !== undefined) c.web_search = !!web_search;
  if (c.runner === 'api' && c.enabled && !c.default_model && !C.PROVIDERS[c.provider]?.defaultModel) bad('Chọn model trước khi bật kết nối API (bấm Kiểm tra để lấy danh sách model)');
  saveConfig(cfg);
  return { ok: true };
}
async function testConnection({ id }) {
  const c = R.loadConfig().connections?.[id];
  if (!c) bad(`Không có kết nối ${id}`);
  if (c.provider) {
    const kn = V.keyNameOf(c.secret_ref) || C.PROVIDERS[c.provider].key;
    const key = V.getKey(kn);
    if (!key) bad(`Chưa lưu khóa ${kn} — vào trang Khóa API`);
    try {
      const models = await C.listModels(c.provider, key);
      return { ok: true, message: `Khóa hợp lệ · ${models.length} model`, models: models.slice(0, 400) };
    } catch (e) { return { ok: false, message: e.message }; }
  }
  const tool = { self: 'claude', agy: 'agy', codex: 'codex' }[c.runner];
  if (tool) { const p = T.findTool(tool); return { ok: !!p, message: p ? `Tìm thấy: ${p}` : `Không tìm thấy ${tool} trên máy` }; }
  return { ok: true, message: c.kind === 'human' || c.kind === 'manual' ? 'Việc của người — không cần kiểm' : 'Chạy bằng script; kiểm bằng cách chạy thử bước tương ứng' };
}

// ---------------------------------------------------------------- HTTP ---
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
function sendJson(res, code, obj) { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); }
async function body(req) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > 8 * 1024 * 1024) throw new HttpError(413, 'Dữ liệu quá lớn'); chunks.push(c); }
  if (!size) return {};
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { throw new HttpError(400, 'JSON hỏng'); }
}
function serveMedia(req, res, url) {
  const hit = P.resolveEpisode(url.searchParams.get('ep') ?? '');
  const f = String(url.searchParams.get('f') ?? '').replace(/\\/g, '/');
  if (!/^(renders|assets)\//.test(f) || f.split('/').includes('..')) throw new HttpError(403, 'Không được mở file này');
  const p = path.join(hit.dir, f);
  const type = MEDIA_EXT[path.extname(p).toLowerCase()];
  if (!type || !fs.existsSync(p)) throw new HttpError(404, 'Không có file');
  const size = fs.statSync(p).size;
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
  if (m) {
    const start = m[1] ? Number(m[1]) : size - Number(m[2]);
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size || start < 0) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }); return res.end(); }
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
    fs.createReadStream(p, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(p).pipe(res);
  }
}

const routes = {
  'GET /api/state': () => state(),
  'GET /api/wizard': () => wizardMeta(),
  'GET /api/project': (q) => projectDetail(q.get('id')),
  'POST /api/project/create': (b) => createProject(b),
  'POST /api/project/save': (b) => saveProject(b),
  'POST /api/project/validate': (b) => ({ errors: validate({ ...b.data }, readJ(path.join(P.SCHEMAS_DIR, 'project.schema.json'))) }),
  'POST /api/project/rules': (b) => { const d = P.projectDir(b.id); const pj = P.loadProject(b.id); fs.writeFileSync(path.join(d, pj.rules_file || 'rules.md'), String(b.text ?? ''), 'utf8'); addLogLine(P.statusFile(b.id), `- ${today()} · Chủ kênh (ứng dụng Xưởng Phim) · Sửa luật riêng của dự án (rules.md).`); return { ok: true }; },
  'POST /api/project/select': (b) => { P.setCurrentProject(b.id); return { ok: true }; },
  'POST /api/project/p0': (b) => G.decideP0({ project: b.id, action: b.action, note: b.note, confirm: b.confirm }),
  'POST /api/episode/create': (b) => createEpisode(b),
  'GET /api/episode': (q) => episodeDetail(q.get('ep')),
  'GET /api/episode/file': (q) => episodeFile(q.get('ep'), q.get('name')),
  'POST /api/episode/file': (b) => ({ ok: true, ...G.saveEpisodeFile(b.ep, b.name, String(b.content ?? '')) }),
  'POST /api/episode/gate': (b) => G.decide(b),
  'POST /api/episode/validate': (b) => { const hit = P.resolveEpisode(b.ep); const files = ['03_storyboard.json', 'audio_timing.json'].map((f) => path.join(hit.dir, f)).filter((f) => fs.existsSync(f)); return files.length ? runStudio(['validate', ...files]) : { ok: true, out: 'Chưa có file JSON nào để kiểm' }; },
  'GET /api/jobs': () => listJobs(60),
  'POST /api/jobs': (b) => startJob(b),
  'GET /api/jobs/log': (q) => jobLog(q.get('id'), q.get('from')),
  'POST /api/jobs/stop': (b) => stopJob(b.id),
  'GET /api/roles': (q) => rolesView(q.get('project')),
  'POST /api/roles/assign': (b) => assignRole(b),
  'POST /api/connections/update': (b) => updateConnection(b),
  'POST /api/connections/test': (b) => testConnection(b),
  'GET /api/keys': () => V.listKeys().map(({ key, name, url, saved, set_at, protector, env }) => ({ key, name, url, saved, set_at, protector, env })),
  'POST /api/keys/set': (b) => { V.setKey(String(b.key ?? ''), b.value); return { ok: true }; },
  'POST /api/keys/delete': (b) => ({ ok: V.deleteKey(String(b.key ?? '')) }),
  'GET /api/doctor': () => ({ rows: T.doctor(), app: APP, root: P.ROOT, platform: process.platform }),
  'GET /api/usage': () => usageSummary(),
};
function usageSummary() {
  const h = R.readHistory();
  const by = {};
  for (const r of h) {
    const k = r.quota_group || r.kind || 'khác';
    const x = (by[k] ??= { group: k, runs: 0, fails: 0, tokens_in: 0, tokens_out: 0, units: 0, cost_usd: 0, last: 0 });
    x.runs++; if (r.rc) x.fails++;
    x.tokens_in += r.tokens_in ?? 0; x.tokens_out += r.tokens_out ?? 0; x.units += r.units ?? 0; x.cost_usd += r.cost_usd ?? 0; x.last = Math.max(x.last, r.ended ?? 0);
  }
  return Object.values(by).sort((a, b) => b.last - a.last);
}

function startServer(port, open) {
  const allowedHosts = () => new Set([`127.0.0.1:${port}`, `localhost:${port}`]);
  const server = http.createServer(async (req, res) => {
    try {
      if (!allowedHosts().has(String(req.headers.host ?? '').toLowerCase())) throw new HttpError(403, 'Host không hợp lệ');
      const url = new URL(req.url, `http://127.0.0.1:${port}`);
      if (url.pathname === '/media') return serveMedia(req, res, url);
      if (url.pathname.startsWith('/api/')) {
        const key = `${req.method} ${url.pathname}`;
        const fn = routes[key];
        if (!fn) throw new HttpError(404, `Không có API ${key}`);
        if (req.method !== 'GET' && req.headers['x-studio-token'] !== TOKEN) throw new HttpError(403, 'Thiếu mã phiên — tải lại trang');
        const out = await fn(req.method === 'GET' ? url.searchParams : await body(req));
        return sendJson(res, 200, out ?? { ok: true });
      }
      const file = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+/, '');
      if (file.includes('..') || !/^[\w./-]+$/.test(file)) throw new HttpError(404, 'Không có trang');
      const p = path.join(PUB, file);
      if (!fs.existsSync(p) || !fs.statSync(p).isFile()) {
        // đường dẫn của trang (vd /tap/ep01) → trả index.html
        if (!path.extname(file)) return sendIndex(res);
        throw new HttpError(404, 'Không có file');
      }
      if (file === 'index.html') return sendIndex(res);
      res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
      fs.createReadStream(p).pipe(res);
    } catch (e) {
      const code = e instanceof HttpError ? e.code : e instanceof P.StudioPathError ? 404 : 500;
      if (code === 500) console.error(e);
      if (!res.headersSent) sendJson(res, code, { ok: false, error: e.message, ...(e.extra ?? {}) });
      else res.end();
    }
  });
  server.on('error', (e) => {
    if (e.code === 'EADDRINUSE' && port < 4340) { port++; server.listen(port, '127.0.0.1'); }
    else { console.error(e.message); process.exit(1); }
  });
  server.on('listening', () => {
    const url = `http://localhost:${port}`;
    console.log(`${APP.name} ${APP.version} (${APP.channel}) — ${url}   (Ctrl+C để tắt)`);
    if (open) {
      if (process.platform === 'win32') spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
      else spawn(process.platform === 'darwin' ? 'open' : 'xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
    }
  });
  server.listen(port, '127.0.0.1');
  return server;
}
function sendIndex(res) {
  const html = read(path.join(PUB, 'index.html')).replace('%%TOKEN%%', TOKEN).replaceAll('%%VERSION%%', APP.version);
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(html);
}

export function main(argv = process.argv.slice(2)) {
  const i = argv.indexOf('--port');
  const port = i >= 0 ? Number(argv[i + 1]) : APP.default_port;
  return startServer(port, argv.includes('--open'));
}
const SELF = fileURLToPath(import.meta.url);
if (path.basename(SELF) === 'server.mjs' && process.argv[1] && path.resolve(process.argv[1]) === SELF) main();
