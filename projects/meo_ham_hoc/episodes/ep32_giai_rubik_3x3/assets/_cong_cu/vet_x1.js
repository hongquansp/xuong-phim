// In chi tiết từng đoạn lời giải: màu tâm trước/phải, viên đang xử lý, hướng màu — để viết lời đọc đúng màu, đúng chỗ.
// Cách chạy: node assets/_cong_cu/vet_x1.js "<chuỗi xáo>"  (đứng ở thư mục tập)
const { C, solve, tokens, colorFacing, center } = require('./giai_rubik.js');
const xao = process.argv[2];
const r = solve(xao);
const TEN = { U: 'vàng', D: 'trắng', F: 'đỏ', B: 'cam', R: 'xanh lá', L: 'xanh dương' };
const HUONG = { U: 'lên trên', D: 'xuống dưới', F: 'ra trước', B: 'ra sau', R: 'sang phải', L: 'sang trái' };
const N = C.NORM;
const faceOf = n => Object.keys(N).find(f => C.eq(N[f], n));
const VT = p => { const n = []; if (p[1] === 1) n.push('trên'); if (p[1] === -1) n.push('dưới'); if (p[1] === 0) n.push('giữa'); if (p[2] === 1) n.push('trước'); if (p[2] === -1) n.push('sau'); if (p[0] === 1) n.push('phải'); if (p[0] === -1) n.push('trái'); return n.join('–'); };
const desc = (s, cb) => cb.st.map(t => `${TEN[t.f]}→${HUONG[faceOf(t.n)]}`).join(', ') + ` @ ${VT(cb.pos)}`;
const s = C.solved(); C.applyAlg(s, xao);
const rot = t => { if (t[0] === 'y') { const q = t === 'y' ? -1 : t === "y'" ? 1 : 2; for (const c of s) { c.pos = C.rot(c.pos, 1, q); for (const x of c.st) x.n = C.rot(x.n, 1, q); } } else C.applyAlg(s, t); };
const cam = () => `trước=${TEN[center(s, 'F')]}, phải=${TEN[center(s, 'R')]}`;
const at = p => s.find(c => C.eq(c.pos, p));
const topEdges = () => ['F', 'R', 'B', 'L'].map(f => { const p = [N[f][0], 1, N[f][2]]; const c = at(p); return `${f}:${c.st.map(t => TEN[t.f][0] + (faceOf(t.n) === 'U' ? '↑' : '')).join('')}`; }).join(' ');
console.log('XÁO:', xao, '|', cam());
for (const cs of r.cases) {
  const toks = cs.nuoc.split(' ').filter(Boolean);
  // tách phần chuẩn bị (y, U, U2, U' đứng đầu) và phần chính
  // độ dài phần công thức chính theo loại đoạn; phần đứng trước là chuẩn bị (xoay khối, xoay tầng trên)
  const n = (cs.truong_hop.match(/_(\d+)(_lan)?$/) || [])[1];
  const alen = { '1b': 1, '3': 8, '4': 6, '5': 8 }[cs.buoc]
    ?? (cs.buoc === '2' && /^tren_/.test(cs.truong_hop) ? 4 * +n : cs.buoc === '6' ? 8 * (cs.truong_hop === 'khong_goc_dung' ? 1 : +n) : cs.buoc === '7' && /^vang/.test(cs.truong_hop) ? 4 * +n : null);
  let k = alen == null ? 0 : toks.length - alen;
  if (alen == null && cs.buoc === '1a') { k = 0; while (k < toks.length && /^(y|U)/.test(toks[k])) k++; }
  const before = cam();
  const setup = toks.slice(0, k); setup.forEach(rot);
  let info = '';
  if (cs.buoc === '1a') { const w = s.filter(c => c.st.length === 2 && c.st.some(t => t.f === 'D')).filter(c => !(c.pos[1] === 1 && faceOf(c.st.find(t => t.f === 'D').n) === 'U')); info = 'cạnh trắng chưa lên: ' + w.map(c => desc(s, c)).join(' ; '); }
  if (cs.buoc === '1b') info = 'cánh ở trên–trước: ' + desc(s, at([0, 1, 1]));
  if (cs.buoc === '2') info = 'góc trên–trước–phải: ' + desc(s, at([1, 1, 1])) + ' | góc dưới–trước–phải: ' + desc(s, at([1, -1, 1]));
  if (cs.buoc === '3') info = 'cạnh trên–trước: ' + desc(s, at([0, 1, 1])) + ' | cạnh giữa–trước–phải: ' + desc(s, at([1, 0, 1]));
  if (cs.buoc === '4' || cs.buoc === '5') info = 'cạnh tầng trên: ' + topEdges();
  if (cs.buoc === '6' || cs.buoc === '7') info = 'góc trên–trước–phải: ' + desc(s, at([1, 1, 1]));
  console.log(`\nB${cs.buoc} ${cs.truong_hop} | trước khi làm: ${before}\n  chuẩn bị: ${setup.join(' ') || '—'} → ${cam()}\n  ${info}\n  chính: ${toks.slice(k).join(' ')}`);
  toks.slice(k).forEach(rot);
  if (cs.buoc === '4' || cs.buoc === '5') console.log('  sau: ' + topEdges());
}
