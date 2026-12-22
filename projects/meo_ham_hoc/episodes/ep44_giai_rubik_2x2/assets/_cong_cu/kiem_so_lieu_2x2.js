// Tính lại bằng máy các số liệu "Máy" trong hồ sơ G1 của ep44 (khối 2x2 = 8 viên góc của bộ mô phỏng khuôn dựng).
// Cách chạy (đứng ở thư mục tập): node assets/_cong_cu/kiem_so_lieu_2x2.js
'use strict';
const { C, newCube, solvedCube, ALG_A, ALG_B, ALG_C } = require('./giai_2x2.js');
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const eq = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
const out = (k, ok, s) => console.log(`${ok ? '✓' : '✗'} ${k}: ${s}`);

// M1 — số trạng thái
const states = fact(8) * 3 ** 7 / 24;
out('M1 số trạng thái 8!·3^7/24', states === 3674160, states.toLocaleString('vi-VN'));
// M2 — tháo ra lắp bừa: số cách lắp / số trạng thái (tính cả hướng cầm)
const assemblies = fact(8) * 3 ** 8, reach = fact(8) * 3 ** 7;
out('M2 lắp bừa giải được', assemblies / reach === 3, `${assemblies.toLocaleString('vi-VN')} cách lắp / ${reach.toLocaleString('vi-VN')} trạng thái = ${assemblies / reach} → 1 trong 3`);
// M3 — công thức lặp bao nhiêu lần thì về như cũ (chu kỳ)
function period(alg) { const s = newCube(); for (let n = 1; n <= 200; n++) { C.applyAlg(s, alg); if (solvedCube(s) && s.every(c => eq(c.pos, c.home))) return n; } return -1; }
out('M3 Vòng nhỏ (R U R\' U\') về như cũ sau', period(ALG_A) === 6, `${period(ALG_A)} lần`);
out('M3 Vòng dưới (R\' D\' R D) về như cũ sau', period(ALG_C) === 6, `${period(ALG_C)} lần`);
out('M3 Đổi góc (U R U\' L\' U R\' U\' L) về như cũ sau', period(ALG_B) === 3, `${period(ALG_B)} lần`);
// M4 — xáo bằng R U F: góc sau–trái–dưới không bao giờ rời chỗ
let x = 9, moved = 0; const rnd = () => ((x ^= x << 13, x ^= x >>> 17, x ^= x << 5) >>> 0) / 4294967296;
for (let i = 0; i < 20000; i++) {
  const s = newCube(), seq = [];
  for (let j = 0; j < 25; j++) seq.push('RUF'[Math.floor(rnd() * 3)] + ['', "'", '2'][Math.floor(rnd() * 3)]);
  C.applyAlg(s, seq.join(' '));
  const c = s.find(q => eq(q.home, [-1, -1, -1]));
  if (!eq(c.pos, [-1, -1, -1]) || !c.st.every(t => t.n.join() === ({ D: '0,-1,0', B: '0,0,-1', L: '-1,0,0' })[t.f])) moved++;
}
out('M4 xáo R U F: góc trắng–cam–xanh dương đứng yên', moved === 0, `${20000 - moved}/20000 chuỗi 25 nước`);
// M5 — khối bị vặn đúng một góc: tổng độ vặn khác 0 (mod 3) → không nước xoay nào sửa được; bộ giải báo không xong
function twistSum(s) { // độ vặn của góc = vị trí (0,1,2) của ô trắng/vàng trong thứ tự theo chiều kim đồng hồ quanh góc — dùng cách đếm: ô U/D-màu nằm ở mặt U/D → 0
  let sum = 0;
  for (const c of s) {
    const t = c.st.find(q => q.f === 'U' || q.f === 'D');
    if (t.n[1] !== 0) continue;                                     // ô trắng/vàng nhìn lên/xuống → 0
    const p = c.pos, cw = (p[0] * p[1] * p[2] > 0) ? 1 : 2;          // chiều vặn phụ thuộc vị trí góc
    sum += (t.n[0] !== 0) ? cw : 3 - cw;
  }
  return sum % 3;
}
let bad = 0; x = 21;
for (let i = 0; i < 20000; i++) { const s = newCube(); const seq = []; for (let j = 0; j < 25; j++) seq.push('RUFLDB'[Math.floor(rnd() * 6)] + ['', "'", '2'][Math.floor(rnd() * 3)]); C.applyAlg(s, seq.join(' ')); if (twistSum(s) !== 0) bad++; }
out('M5a mọi khối xoay bình thường có tổng độ vặn = 0', bad === 0, `${20000 - bad}/20000`);
const tw = newCube(); C.twistCubie(tw, 'URF', 1);
out('M5b khối vặn một góc có tổng độ vặn ≠ 0', twistSum(tw) !== 0, `tổng = ${twistSum(tw)}`);
let threw = null;
try { require('./giai_2x2.js').solveState(C.clone(tw)); } catch (e) { threw = e.message; }
out('M5c bộ giải trên khối vặn một góc', !!threw, threw ? 'không giải xong (' + threw + ') — đúng như lý thuyết' : 'giải được (sai!)');
