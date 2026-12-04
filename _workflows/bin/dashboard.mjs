#!/usr/bin/env node
// =============================================================================
// dashboard.mjs — Bảng tiến độ xưởng phim, chạy trên máy, tự cập nhật.
//
//   node _workflows/bin/dashboard.mjs [--port 4321]      → mở http://localhost:4321
//
// Đọc TRỰC TIẾP sự thật từ: STATUS.md của xưởng (việc chung, nhật ký chung), STATUS.md của
// từng dự án con (projects/<id>/STATUS.md), chốt P0 (project.json) và G0–G5 của từng tập
// (projects/<id>/episodes/<ep>/), và việc đang chạy trong .studio/running/ (do agy_run.sh ghi).
// Chỉ nghe ở 127.0.0.1 — không ai ngoài máy này truy cập được.
// =============================================================================
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {ROOT, STUDIO_STATUS, currentProject, listEpisodes, listProjects, loadProject, statusFile} from '../lib/paths.mjs';
const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n') : '');
const GATES = {G0: '00_input_brief.md', G1: '01_research_or_dna.md', G2: '02_script_voice.md', G3: '03_storyboard.json', G4: null, G5: '04_youtube_seo.md'};
const GATE_NAMES = {G0: 'Brief', G1: 'Nghiên cứu/DNA', G2: 'Kịch bản', G3: 'Storyboard', G4: 'Bản dựng', G5: 'Xuất bản'};

function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  const fm = {};
  for (const line of m ? m[1].split('\n') : []) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2];
    if (/^["']/.test(v)) v = v.slice(1, v.indexOf(v[0], 1) > 0 ? v.indexOf(v[0], 1) : undefined);
    else v = v.replace(/\s+#.*$/, '').trim();
    fm[kv[1]] = v === 'null' || v === '' ? null : v;
  }
  return fm;
}

function gateOf(dir, g) {
  const f = GATES[g];
  if (!f) return {status: '—'};
  const p = path.join(dir, f);
  if (!fs.existsSync(p)) return {status: 'missing'};
  try {
    if (f.endsWith('.json')) {
      const j = JSON.parse(read(p));
      return {status: j.gate?.status ?? 'unknown', by: j.gate?.approved_by, at: j.gate?.approved_at};
    }
    const fm = frontmatter(read(p));
    return {status: fm.gate_status ?? 'unknown', by: fm.approved_by, at: fm.approved_at};
  } catch {
    return {status: 'unknown'};
  }
}

function parseStatus(md, scope) {
  const tasks = md
    .split('\n')
    .filter((l) => /^\|\s*T-\d+/.test(l))
    .map((l) => {
      const c = l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
      return {scope, id: c[0], task: c[1], stage: c[2], owner: c[3], status: c[4], updated: c[5], note: c[6]};
    });
  const logStart = md.indexOf('## Nhật ký');
  const log = (logStart >= 0 ? md.slice(logStart) : '')
    .split('\n')
    .filter((l) => /^- \d{4}-\d{2}-\d{2}/.test(l))
    .slice(0, 15)
    .map((l, i) => ({scope, date: l.slice(2, 12), order: i, text: l.slice(2)}));
  return {tasks, log};
}

function safeProject(id) {
  try {
    return loadProject(id);
  } catch {
    return {};
  }
}

function state() {
  const studio = parseStatus(read(STUDIO_STATUS), '_studio');
  const projects = listProjects().map((id) => {
    const pj = safeProject(id);
    const st = parseStatus(read(statusFile(id)), id);
    const episodes = listEpisodes(id).map(({id: ep, dir}) => {
      const brief = frontmatter(read(path.join(dir, '00_input_brief.md')));
      const row = st.tasks.find((t) => t.task.includes(ep));
      return {
        id: ep,
        project: id,
        title: row ? row.task.replace(ep, '').replace(/^\s*[—-]\s*/, '') : '',
        mode: brief.mode,
        format: brief.format,
        target: brief.target_duration_sec,
        row,
        gates: Object.keys(GATES).map((g) => ({gate: g, name: GATE_NAMES[g], ...gateOf(dir, g)})),
      };
    });
    return {id, name: pj.name || id, status: pj.status, formats: pj.formats || [], p0: pj.gate?.status ?? 'missing', tasks: st.tasks, log: st.log, episodes};
  });

  const runDir = path.join(ROOT, '.studio', 'running');
  const running = (fs.existsSync(runDir) ? fs.readdirSync(runDir) : [])
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      try {
        return JSON.parse(read(path.join(runDir, f)));
      } catch {
        return null;
      }
    })
    .filter(Boolean);
  const history = read(path.join(ROOT, '.studio', 'history.jsonl'))
    .split('\n')
    .filter(Boolean)
    .map((l) => {
      try {
        return JSON.parse(l);
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .slice(-8)
    .reverse();
  return {now: Date.now(), current: currentProject(), studio, projects, running, history};
}

const PAGE = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tiến độ xưởng phim</title>
<style>
:root{--bg:#f6f7f9;--card:#fff;--fg:#14181f;--muted:#5d6675;--line:#e3e6eb;--ok:#1f9d55;--rev:#c98a00;--bad:#d64545;--run:#2f6fdf;--chip:#eef0f3}
@media (prefers-color-scheme:dark){:root{--bg:#0e1116;--card:#161b22;--fg:#e8ecf1;--muted:#97a1b0;--line:#262d37;--chip:#202733}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:1100px;margin:0 auto;padding:20px 16px 48px}
header{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:18px}
h1{font-size:22px;margin:0}h2{font-size:15px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:26px 0 10px}
.muted{color:var(--muted);font-size:13px}.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin-bottom:10px}
.run{border-left:4px solid var(--run);display:flex;gap:14px;align-items:center}.spin{width:18px;height:18px;border:3px solid var(--line);border-top-color:var(--run);border-radius:50%;animation:s 1s linear infinite;flex:none}@keyframes s{to{transform:rotate(360deg)}}
.timer{font-variant-numeric:tabular-nums;font-weight:700;margin-left:auto;white-space:nowrap}
.ep-head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.ep-title{font-weight:700;font-size:17px}
.gates{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin:12px 0 8px}
.g{border-radius:8px;padding:6px 8px;background:var(--chip);font-size:12px;line-height:1.3}.g b{display:block;font-size:13px}
.g.approved{background:color-mix(in srgb,var(--ok) 18%,var(--card));}.g.review{background:color-mix(in srgb,var(--rev) 20%,var(--card));}
.g.changes_requested{background:color-mix(in srgb,var(--bad) 20%,var(--card));}.g.missing,.g.\\2014{opacity:.55}
.next{font-size:14px}table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--line);vertical-align:top}
th{color:var(--muted);font-weight:600;font-size:12px;text-transform:uppercase}.tbl{overflow-x:auto}
code{background:var(--chip);padding:1px 5px;border-radius:5px;font-size:12.5px}ul{margin:0;padding-left:18px}li{margin:4px 0}
.ok{color:var(--ok)}.bad{color:var(--bad)}
#tabs{display:flex;gap:6px;flex-wrap:wrap;margin:-6px 0 6px}#tabs button{border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:999px;padding:5px 12px;font:inherit;font-size:13px;cursor:pointer}#tabs button.on{background:var(--run);border-color:var(--run);color:#fff}
.tag{display:inline-block;background:var(--chip);border-radius:6px;padding:0 6px;font-size:12px;color:var(--muted);margin-right:4px}
@media (max-width:640px){.gates{grid-template-columns:repeat(3,minmax(0,1fr))}}
</style></head><body><main>
<header><h1>🎬 Tiến độ xưởng phim</h1><span class="muted" id="upd"></span></header>
<nav id="tabs"></nav>
<section id="run"></section><h2>Các tập</h2><section id="eps"></section>
<h2>Bảng tác vụ</h2><div class="card tbl" id="tasks"></div><h2>Nhật ký gần đây</h2><div class="card" id="log"></div>
</main><script>
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const md=s=>esc(s).replace(/\`([^\`]+)\`/g,'<code>$1</code>').replace(/\\*\\*([^*]+)\\*\\*/g,'<b>$1</b>');
const ICON={approved:'✅ Đã duyệt',review:'👀 Chờ duyệt',draft:'⏳ Nháp',changes_requested:'↩️ Trả về',missing:'· Chưa có','—':'— Theo STATUS',unknown:'? Không rõ'};
const dur=ms=>{const s=Math.max(0,Math.floor(ms/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+' giờ ':'')+m+' phút '+String(x).padStart(2,'0')+' giây'};
let S=null;let F=localStorage.getItem('studio_tab')||'all';
const PN=id=>id==='_studio'?'Xưởng':((S.projects.find(p=>p.id===id)||{}).name||id);
function setTab(t){F=t;localStorage.setItem('studio_tab',t);render()}
function render(){if(!S)return;const now=Date.now();
const tabs=[['all','Tất cả'],...S.projects.map(p=>[p.id,p.name+(p.p0!=='approved'?' · P0 '+(ICON[p.p0]||p.p0):'')]),['_studio','Việc chung của xưởng']];
if(!tabs.some(t=>t[0]===F))F='all';
document.getElementById('tabs').innerHTML=tabs.map(([k,v])=>'<button class="'+(k===F?'on':'')+'" onclick="setTab(\''+k+'\')">'+esc(v)+'</button>').join('');
const inScope=x=>F==='all'||x===F;
const eps=S.projects.filter(p=>inScope(p.id)).flatMap(p=>p.episodes);
const tasks=[...(inScope('_studio')?S.studio.tasks:[]),...S.projects.filter(p=>inScope(p.id)).flatMap(p=>p.tasks)];
const log=[...(inScope('_studio')?S.studio.log:[]),...S.projects.filter(p=>inScope(p.id)).flatMap(p=>p.log)].sort((a,b)=>b.date.localeCompare(a.date)||a.order-b.order).slice(0,15);
const multi=S.projects.length>1||F==='all';
document.getElementById('upd').textContent='Cập nhật '+new Date(S.now).toLocaleTimeString('vi-VN')+' · tự làm mới mỗi 4 giây';
document.getElementById('run').innerHTML=(S.running.length?'<h2>Đang chạy</h2>'+S.running.map(r=>'<div class="card run"><div class="spin"></div><div><b>'+esc(r.title)+'</b><div class="muted">'+esc(r.ep||'')+(r.model?' · '+esc(r.model):'')+' · bắt đầu '+new Date(r.started*1000).toLocaleTimeString('vi-VN')+'</div></div><div class="timer">'+dur(now-r.started*1000)+'</div></div>').join(''):'')
 +(S.history.length?'<h2>Vừa xong</h2><div class="card"><ul>'+S.history.map(h=>'<li><span class="'+(h.rc===0?'ok':'bad')+'">'+(h.rc===0?'✓':'✗ mã '+h.rc)+'</span> '+esc(h.title)+' <span class="muted">· '+(h.role?'vai trò '+esc(h.role)+' · ':'')+esc(h.ep||'')+' · '+dur((h.ended-h.started)*1000)+' · xong '+new Date(h.ended*1000).toLocaleTimeString('vi-VN')+'</span></li>').join('')+'</ul></div>':'');
document.getElementById('eps').innerHTML=eps.length?eps.map(e=>'<div class="card"><div class="ep-head"><div><div class="ep-title">'+esc(e.title||e.id)+'</div><div class="muted">'+(multi?'<span class="tag">'+esc(PN(e.project))+'</span>':'')+'<code>'+esc(e.id)+'</code> · chế độ '+esc(e.mode||'?')+' · '+(e.format==='short'?'Short':'Video dài')+(e.target?' · ~'+esc(e.target)+' giây':'')+'</div></div><div>'+(e.row?esc(e.row.status)+' · '+esc(e.row.stage)+' · <b>'+esc(e.row.owner)+'</b>':'')+'</div></div><div class="gates">'+e.gates.map(g=>'<div class="g '+esc(g.status)+'"><b>'+g.gate+' · '+esc(g.name)+'</b>'+(ICON[g.status]||esc(g.status))+'</div>').join('')+'</div>'+(e.row?'<div class="next">→ '+md(e.row.note)+'</div>':'')+'</div>').join(''):'<div class="card muted">'+(F==='_studio'?'Việc chung của xưởng không có tập phim.':'Chưa có tập nào — tạo bằng /new-ep')+'</div>';
document.getElementById('tasks').innerHTML='<table><tr><th>ID</th><th>Nơi</th><th>Tác vụ</th><th>Giai đoạn</th><th>Phụ trách</th><th>Trạng thái</th><th>Ghi chú</th></tr>'+tasks.map(t=>'<tr><td>'+esc(t.id)+'</td><td><span class="tag">'+esc(PN(t.scope))+'</span></td><td>'+md(t.task)+'</td><td>'+esc(t.stage)+'</td><td>'+esc(t.owner)+'</td><td style="white-space:nowrap">'+esc(t.status)+'</td><td>'+md(t.note)+'</td></tr>').join('')+'</table>';
document.getElementById('log').innerHTML='<ul>'+log.map(l=>'<li><span class="tag">'+esc(PN(l.scope))+'</span>'+md(l.text)+'</li>').join('')+'</ul>';}
async function load(){try{S=await (await fetch('/api/state',{cache:'no-store'})).json();render()}catch(e){document.getElementById('upd').textContent='Mất kết nối — máy chủ bảng tiến độ đã tắt?'}}
load();setInterval(load,4000);setInterval(render,1000);
</script></body></html>`;

const arg = process.argv.indexOf('--port');
let port = arg > 0 ? Number(process.argv[arg + 1]) : 4321;
const server = http.createServer((req, res) => {
  if (req.url.startsWith('/api/state')) {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
    res.end(JSON.stringify(state()));
  } else {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(PAGE);
  }
});
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE' && port < 4340) server.listen(++port, '127.0.0.1');
  else throw e;
});
server.on('listening', () => console.log(`Bảng tiến độ: http://localhost:${port}  (Ctrl+C để tắt)`));
server.listen(port, '127.0.0.1');
