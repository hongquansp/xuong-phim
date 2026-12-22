// Kiểm độc lập lời giải của giai_rubik.js: bỏ "xoay cả khối", đổi nhãn nước xoay theo hướng cầm,
// chạy bằng applyAlg gốc của file hướng dẫn trên khối mới → mọi viên phải về đúng nhà.
// Cách chạy: node assets/_cong_cu/kiem_loi_giai.js "<chuỗi xáo>"  (đứng ở thư mục tập)
const { C, solve } = require('./giai_rubik.js');
const xao = process.argv[2];
const r = solve(xao);
let map = { F: 'F', R: 'R', B: 'B', L: 'L', U: 'U', D: 'D' };
const abs = [];
for (const t of r.log) {
  if (t[0] === 'y') { const n = t === 'y' ? 1 : t === 'y2' ? 2 : 3; for (let i = 0; i < n; i++) map = { ...map, F: map.R, R: map.B, B: map.L, L: map.F }; }
  else abs.push(map[t[0]] + t.slice(1));
}
const s = C.solved(); C.applyAlg(s, xao); C.applyAlg(s, abs.join(' '));
const ok = s.every(C.inPlace);
console.log(`${ok ? '✓' : '✗'} ${abs.length} nước (đã bỏ ${r.log.length - abs.length} lần xoay khối) → khối ${ok ? 'về đúng như mới' : 'CHƯA giải xong'}`);
// Lưới 3 mặt người xem thấy sau khi xáo: trên (U), trước (F), phải (R) — chữ cái = màu
const K = { U: 'V', D: 'T', F: 'Đ', B: 'C', R: 'X', L: 'D' }; // Vàng Trắng Đỏ Cam Xanh-lá Dương
const s0 = C.solved(); C.applyAlg(s0, xao);
const row = (f, pts) => pts.map(p => K[C.stickerAt(s0, p, C.NORM[f])]).join(' ');
console.log('Sau khi xáo (V vàng · T trắng · Đ đỏ · C cam · X xanh lá · D xanh dương):');
console.log('  TRÊN  ', [[-1, 1, -1], [0, 1, -1], [1, 1, -1]].map(() => '').length && [-1, 0, 1].map(z => row('U', [-1, 0, 1].map(x => [x, 1, z]))).join(' | '));
console.log('  TRƯỚC ', [1, 0, -1].map(y => row('F', [-1, 0, 1].map(x => [x, y, 1]))).join(' | '));
console.log('  PHẢI  ', [1, 0, -1].map(y => row('R', [1, 0, -1].map(z => [1, y, z]))).join(' | '));
