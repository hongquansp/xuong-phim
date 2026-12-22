// Kiểm ĐỘC LẬP lời giải của giai_2x2.js bằng bộ mô phỏng thứ hai: bộ mô phỏng trong file hướng dẫn 3x3 chủ kênh gửi (ep32).
// Bỏ "xoay cả khối" (y), đổi nhãn nước xoay theo hướng cầm, chạy applyAlg gốc của file trên khối mới → 8 viên góc phải về đúng nhà.
// Cách chạy (đứng ở thư mục tập):
//   node assets/_cong_cu/kiem_loi_giai_2x2.js "<chuỗi xáo R U F>"     → kiểm một chuỗi + in 3 mặt nhìn thấy sau khi xáo
//   node assets/_cong_cu/kiem_loi_giai_2x2.js --loat [N=20000] [hạt=5] → kiểm hàng loạt chuỗi xáo ngẫu nhiên
const fs = require('fs'), path = require('path');
const js = fs.readFileSync(path.join(__dirname, '..', '_nguon', 'huong_dan_rubik_3x3.html'), 'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
global.window = globalThis;
global.document = { readyState: 'complete', querySelectorAll: () => [], getElementById: () => null, addEventListener() {} };
global.matchMedia = () => ({ matches: true });
eval(js);
const H = window.Cube;
const { solve } = require('./giai_2x2.js');

function absolute(log) {
  let map = { F: 'F', R: 'R', B: 'B', L: 'L', U: 'U', D: 'D' };
  const abs = [];
  for (const t of log) {
    if (t[0] === 'y') { const n = t === 'y' ? 1 : t === 'y2' ? 2 : 3; for (let i = 0; i < n; i++) map = { ...map, F: map.R, R: map.B, B: map.L, L: map.F }; }
    else if (/^[xz]/.test(t)) throw new Error('chuỗi có xoay khối x/z — bộ kiểm này chỉ nhận chuỗi xáo R U F');
    else abs.push(map[t[0]] + t.slice(1));
  }
  return abs;
}
function check(xao) {
  const r = solve(xao), abs = absolute(r.log);
  const s = H.solved(); H.applyAlg(s, xao); H.applyAlg(s, abs.join(' '));
  const corners = s.filter(c => c.st.length === 3);
  return { ok: corners.every(H.inPlace), n: abs.length, y: r.log.length - abs.length };
}
const arg = process.argv[2];
if (arg === '--loat') {
  const N = Number(process.argv[3]) || 20000; let x = Number(process.argv[4]) || 5, bad = 0;
  const rnd = () => ((x ^= x << 13, x ^= x >>> 17, x ^= x << 5) >>> 0) / 4294967296;
  for (let i = 0; i < N; i++) {
    let last = '', out = [];
    while (out.length < 9 + (i % 3)) { const f = 'RUF'[Math.floor(rnd() * 3)]; if (f === last) continue; last = f; out.push(f + ['', "'", '2'][Math.floor(rnd() * 3)]); }
    if (!check(out.join(' ')).ok && ++bad <= 5) console.log('✗', out.join(' '));
  }
  console.log(`Kiểm độc lập ${N} chuỗi xáo ngẫu nhiên: ${N - bad} đúng, ${bad} sai.`);
} else {
  const c = check(arg);
  console.log(`${c.ok ? '✓' : '✗'} ${c.n} nước (đã bỏ ${c.y} lần xoay khối) → 8 viên góc ${c.ok ? 'về đúng như mới' : 'CHƯA về đúng'}`);
  const K = { U: 'V', D: 'T', F: 'Đ', B: 'C', R: 'X', L: 'D' }; // Vàng Trắng Đỏ Cam Xanh-lá Dương
  const s0 = H.solved(); H.applyAlg(s0, arg);
  const at = (f, p) => K[H.stickerAt(s0, p, H.NORM[f])];
  console.log('Sau khi xáo (V vàng · T trắng · Đ đỏ · C cam · X xanh lá · D xanh dương), mỗi mặt 2 hàng trên→dưới, trái→phải:');
  console.log('  TRÊN  ', [-1, 1].map(z => [-1, 1].map(x => at('U', [x, 1, z])).join(' ')).join(' | '));
  console.log('  TRƯỚC ', [1, -1].map(y => [-1, 1].map(x => at('F', [x, y, 1])).join(' ')).join(' | '));
  console.log('  PHẢI  ', [1, -1].map(y => [1, -1].map(z => at('R', [1, y, z])).join(' ')).join(' | '));
}
