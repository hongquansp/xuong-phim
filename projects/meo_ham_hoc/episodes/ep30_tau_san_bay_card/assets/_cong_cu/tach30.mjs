// Tách nền các tờ tư thế ep30 rồi đặt tên theo anh30.mjs: node tach30.mjs [C1 C2 … | all]
// Tờ có xuong_cheo_a/b (C5): hai hình phải cùng khung → cắt chung một hộp bao (giữ đúng điểm chân).
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { CAST } from './anh30.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep30_tau_san_bay_card/assets/cast/', G = D + '_goc/', T = D + '_tach/';
// hai_nam (C9): cutout tách hai người đứng thành 2 mảnh → làm tay: cắt nửa phải tờ (x ≥ 0,54) rồi cutout không --split; không ghi đè
const TAY = new Set(['hai_nam']);
const list = (process.argv[2] ?? 'all') === 'all' ? Object.keys(CAST) : process.argv.slice(2);
for (const k of list) {
  if (!fs.existsSync(G + k + '.png')) { console.log(k, 'chưa có tờ'); continue; }
  const n = CAST[k][2].length;
  const r = spawnSync('uv', ['run', 'pipelines/cutout.py', G + k + '.png', '--out', T, '--split', '--parts', String(n), '--preview'], { encoding: 'utf8', shell: true });
  const out = (r.stdout + r.stderr).trim().split('\n').filter((l) => !/^(Installed|Resolved|Prepared|Audited)/.test(l));
  console.log(`${k}: ${out.slice(-3).join(' | ')}`);
  CAST[k][2].forEach(([name], i) => {
    if (TAY.has(name) && fs.existsSync(D + name + '.png')) return;
    const f = `${T}${k}_${i + 1}.png`;
    if (fs.existsSync(f)) fs.copyFileSync(f, D + name + '.png'); else console.log('  ✗ thiếu', f, '→', name);
  });
}
