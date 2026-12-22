// Vẽ 2 tờ con giáp ep40 bằng Codex: node ve40.mjs Z1 Z2   ("!Z1" = vẽ lại). Prompt lấy nguyên văn từ 03_cast_prompts.md. Chạy từ gốc xưởng.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
const D = 'projects/meo_ham_hoc/episodes/ep40_can_chi_nam_sinh/';
const REF = 'projects/meo_ham_hoc/episodes/ep33_con_so_142857/assets/cast/_goc/C1.png';
const md = fs.readFileSync(D + '03_cast_prompts.md', 'utf8');
const prompt = (id) => md.split(`## ${id} `)[1].split('```')[1].trim();
const pre = 'The attached image is ONLY a style reference (a character sheet of this channel): copy its outline thickness, flat colours and the small vermilion blush marks — do NOT draw its character.\n';
const jobs = process.argv.slice(2).map((a) => ({ redo: a.startsWith('!'), id: a.replace('!', '') }));
fs.mkdirSync(D + 'assets/cast/_goc', { recursive: true });
await Promise.all(jobs.map(({ redo, id }) => new Promise((res) => {
  const dest = `${D}assets/cast/_goc/${id}.png`;
  if (fs.existsSync(dest) && !redo) { console.log(id, 'đã có'); return res(); }
  if (fs.existsSync(dest)) fs.renameSync(dest, `${D}assets/cast/_goc/${id}_bo_${Date.now()}.png`);
  const t = Date.now(), p = spawn(process.execPath, ['_workflows/bin/codex_image.mjs', '--out', dest, '--ep', 'ep40_can_chi_nam_sinh', '-i', REF], { windowsHide: true });
  let o = ''; p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (o += d));
  p.stdin.end(pre + prompt(id));
  p.on('close', (c) => { console.log(`${id} mã ${c} ${Math.round((Date.now() - t) / 1000)}s ${c ? o.trim().slice(-400) : ''}`); res(); });
})));
