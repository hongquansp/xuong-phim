// Bộ giải khối 2x2 "người mới" — CHỈ dùng 3 công thức đã dạy ở ep32 (Rubik 3x3):
//   A = (R U R' U')  lặp lại      → đặt góc trắng          (bước 2 của ep32)
//   B = U R U' L' U R' U' L       → đưa góc vàng về đúng chỗ (bước 6 của ep32)
//   C = (R' D' R D)  lặp lại      → xoay góc vàng           (bước 7 của ep32)
// cộng các nước xoay tầng trên (U) và xoay cả khối (y).
// Khối 2x2 = 8 viên góc của khối 3x3: dùng bộ mô phỏng của khuôn dựng (studio_remotion/src/lib/rubik.ts,
// bản dịch sẵn rubik.cjs chép từ ep32), bỏ viên cạnh và viên tâm. Không có viên tâm nên "màu của mỗi mặt"
// lấy theo GÓC MỐC = góc trắng đầu tiên đặt xuống (mặt đối diện mang màu đối diện).
// Cách chạy (đứng ở thư mục tập):
//   node assets/_cong_cu/giai_2x2.js kiem [số_lần=100000] [hạt=1]   → chạy trên nhiều lần xáo ngẫu nhiên, thống kê
//   node assets/_cong_cu/giai_2x2.js giai "<chuỗi xáo>" [--json out.json] → lời giải từng bước
//   node assets/_cong_cu/giai_2x2.js tim [số_chuỗi=20000] [hạt=1]     → tìm chuỗi xáo R U F (9–10 nước) gặp đủ trường hợp, lời giải ngắn
// Góc mốc: lật khối cho một ô trắng nằm ở mặt dưới (ưu tiên góc trắng đã úp xuống sẵn — xáo bằng R U F thì góc sau–trái–dưới đứng yên).
// Kiểm độc lập: kiem_loi_giai_2x2.js · số liệu máy của hồ sơ G1: kiem_so_lieu_2x2.js
'use strict';
const C = require('./rubik.cjs');

const ALG_A = "R U R' U'", ALG_B = "U R U' L' U R' U' L", ALG_C = "R' D' R D";
const NORM = C.NORM, OPP = { U: 'D', D: 'U', R: 'L', L: 'R', F: 'B', B: 'F' };
const WHITE = 'D', YELLOW = 'U';
const eq = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dirName = n => Object.keys(NORM).find(k => eq(NORM[k], n));
const sidePos = { F: [0, 0, 1], R: [1, 0, 0], B: [0, 0, -1], L: [-1, 0, 0] };
const SLOTS = [['F', 'R'], ['R', 'B'], ['B', 'L'], ['L', 'F']];
const cornerPos = (f, g, y) => add(add(sidePos[f], sidePos[g]), [0, y, 0]);
const UFR = [1, 1, 1], DFR = [1, -1, 1];
const uTok = k => ['', 'U', 'U2', "U'"][((k % 4) + 4) % 4];
const yTok = k => ['', 'y', 'y2', "y'"][((k % 4) + 4) % 4];

function newCube() { return C.solved().filter(c => c.st.length === 3); }
const at = (s, p) => s.find(c => eq(c.pos, p));
const colorAt = (s, p, n) => { const c = at(s, p); const t = c && c.st.find(q => eq(q.n, n)); return t ? t.f : null; };
const hasWhite = c => c.st.some(t => t.f === WHITE);
function doAlg(s, alg, seg) { C.applyAlg(s, alg); if (seg) seg.push(...C.tokens(alg)); }

// Màu "của" mỗi mặt theo góc mốc (thay cho viên tâm của khối 3x3)
function faceColor(s, ref) {
  const c = s.find(x => C.key(x) === ref);
  const col = {};
  for (const t of c.st) { const d = dirName(t.n); col[d] = t.f; col[OPP[d]] = OPP[t.f]; }
  return col;
}
function solvedCube(s) {
  return Object.keys(NORM).every(d => {
    const n = NORM[d], cols = s.filter(c => c.st.some(t => eq(t.n, n))).map(c => c.st.find(t => eq(t.n, n)).f);
    return cols.every(x => x === cols[0]);
  });
}
// số lần U (0..3) để đưa viên có khóa k tới vị trí p (cùng tầng trên)
function uSteps(s, k, p) { for (let i = 0; i < 4; i++) { const t = C.clone(s); if (i) C.applyAlg(t, uTok(i)); if (eq(t.find(c => C.key(c) === k).pos, p)) return i; } throw new Error('uSteps'); }
function ySteps(s, k, p) { for (let i = 0; i < 4; i++) { const t = C.clone(s); if (i) C.applyAlg(t, yTok(i)); if (eq(t.find(c => C.key(c) === k).pos, p)) return i; } throw new Error('ySteps'); }

// ---------- BƯỚC 1: mặt trắng (công thức A) ----------
function slotSolved(s, col, f, g) {
  const p = cornerPos(f, g, -1);
  return colorAt(s, p, NORM.D) === WHITE && colorAt(s, p, NORM[f]) === col[f] && colorAt(s, p, NORM[g]) === col[g];
}
function layer1Done(s, ref) { if (!ref) return false; const col = faceColor(s, ref); return SLOTS.every(([f, g]) => slotSolved(s, col, f, g)); }
function insertAtUFR(s, k, seg) { // A lặp lại tới khi viên k nằm ở DFR, trắng úp xuống
  let n = 0;
  while (!(eq(s.find(c => C.key(c) === k).pos, DFR) && colorAt(s, DFR, NORM.D) === WHITE)) { doAlg(s, ALG_A, seg); if (++n > 6) throw new Error('A > 6'); }
  return n;
}
// Góc mốc (luật dạy người xem): "lật khối cho một ô trắng nằm ở mặt dưới — góc chứa ô đó là mốc".
// Ưu tiên góc trắng đã úp xuống sẵn (khỏi lật); khối xáo bằng R U F từ khối mới thì góc sau–trái–dưới luôn ở yên.
function chooseRef(s, log, cases, st) {
  const downs = t => t.filter(c => c.pos[1] === -1 && colorAt(t, c.pos, NORM.D) === WHITE);
  for (const rotTok of ['', 'x', "x'", 'z', "z'", 'x2']) {
    const t = C.clone(s); if (rotTok) C.applyAlg(t, rotTok);
    const d = downs(t);
    if (!d.length) continue;
    if (rotTok) { C.applyAlg(s, rotTok); log.push(rotTok); }
    const pick = d.find(c => eq(c.pos, [-1, -1, -1])) || d[0];
    st.ref = C.key(pick);
    cases.push({ buoc: 1, truong_hop: rotTok ? 'lat_khoi_tim_moc' : 'moc_co_san', nuoc: rotTok });
    return;
  }
  throw new Error('không tìm được ô trắng');
}
function step1(s, log, cases, st) {
  chooseRef(s, log, cases, st);
  let guard = 0;
  while (!layer1Done(s, st.ref)) {
    if (++guard > 16) throw new Error('mặt trắng không xong');
    const seg = [];
    const col = st.ref && faceColor(s, st.ref);
    const tops = s.filter(c => c.pos[1] === 1 && hasWhite(c));
    if (tops.length) {
      let best = null;
      for (const c of tops) {
        const k = C.key(c);
        let ku, ky;
        if (!st.ref) { ku = uSteps(s, k, UFR); ky = 0; }               // góc đầu: đưa tới trên–trước–phải bằng U
        else {
          const cols = c.st.map(t => t.f).filter(x => x !== WHITE);
          const slot = SLOTS.find(([a, b]) => cols.includes(col[a]) && cols.includes(col[b]));
          ku = uSteps(s, k, cornerPos(slot[0], slot[1], 1));
          const t = C.clone(s); if (ku) C.applyAlg(t, uTok(ku));
          ky = ySteps(t, k, UFR);
        }
        const cost = (ku === 2 ? 2 : ku ? 1 : 0) + (ky === 2 ? 2 : ky ? 1 : 0);
        if (!best || cost < best.cost) best = { k, ku, ky, cost };
      }
      if (best.ku) doAlg(s, uTok(best.ku), seg);
      if (best.ky) doAlg(s, yTok(best.ky), seg);
      const white = dirName(s.find(c => C.key(c) === best.k).st.find(t => t.f === WHITE).n);
      const n = insertAtUFR(s, best.k, seg);
      if (!st.ref) st.ref = best.k;
      cases.push({ buoc: 1, truong_hop: (st.ref === best.k && !col ? 'goc_moc_' : 'tren_') + `trang_nhin_${white}_${n}_lan`, nuoc: seg.join(' ') });
    } else {                                                          // kẹt: mọi góc trắng còn lại ở tầng dưới mà sai
      const bad = s.filter(c => c.pos[1] === -1 && hasWhite(c)).find(c => {
        if (!st.ref) return true;
        const sl = SLOTS.find(([f, g]) => eq(cornerPos(f, g, -1), c.pos));
        return !slotSolved(s, col, sl[0], sl[1]);
      });
      const ky = ySteps(s, C.key(bad), DFR);
      if (ky) doAlg(s, yTok(ky), seg);
      doAlg(s, ALG_A, seg);                                           // một lần A: đưa góc lên tầng trên
      cases.push({ buoc: 1, truong_hop: 'ket_keo_len', nuoc: seg.join(' ') });
    }
    log.push(...seg);
  }
}

// ---------- BƯỚC 2: góc vàng đúng chỗ (công thức B) ----------
function rightCount(s, ref) {
  const col = faceColor(s, ref);
  return SLOTS.filter(([f, g]) => { const cols = at(s, cornerPos(f, g, 1)).st.map(t => t.f); return cols.includes(col[f]) && cols.includes(col[g]); });
}
// góc mà B giữ nguyên (tính bằng máy, không giả định)
const B_FIXED = (() => { const s = newCube(); C.applyAlg(s, ALG_B); return SLOTS.filter(([f, g]) => C.key(at(s, cornerPos(f, g, 1))) === C.key(at(newCube(), cornerPos(f, g, 1)))); })();
function step2(s, log, cases, st) {
  let guard = 0;
  for (;;) {
    if (++guard > 6) throw new Error('bước 2 không xong');
    const seg = [];
    const counts = [0, 1, 2, 3].map(k => { const t = C.clone(s); if (k) C.applyAlg(t, uTok(k)); return rightCount(t, st.ref).length; });
    const k4 = counts.indexOf(4);
    if (k4 >= 0) { if (k4) { doAlg(s, uTok(k4), seg); log.push(...seg); cases.push({ buoc: 2, truong_hop: 'xoay_tren_la_xong', nuoc: seg.join(' ') }); } return; }
    const k1 = counts.indexOf(1);
    if (k1 < 0) {                                                     // không nấc nào có đúng 1 góc: đứng ở nấc 0 góc đúng, làm B một lần
      const k0 = counts.indexOf(0);
      if (k0) doAlg(s, uTok(k0), seg);
      doAlg(s, ALG_B, seg);
      log.push(...seg); cases.push({ buoc: 2, truong_hop: `khong_nac_nao_1_goc(${counts.join(',')})`, nuoc: seg.join(' ') });
      continue;
    }
    if (k1) doAlg(s, uTok(k1), seg);
    const ok = rightCount(s, st.ref)[0];
    const kref = C.key(at(s, cornerPos(ok[0], ok[1], 1)));
    const ky = ySteps(s, kref, cornerPos(B_FIXED[0][0], B_FIXED[0][1], 1));
    if (ky) doAlg(s, yTok(ky), seg);
    let n = 0; while (rightCount(s, st.ref).length !== 4) { doAlg(s, ALG_B, seg); if (++n > 2) throw new Error('B > 2'); }
    log.push(...seg); cases.push({ buoc: 2, truong_hop: `mot_goc_dung_B_${n}_lan`, nuoc: seg.join(' ') });
    return;
  }
}

// ---------- BƯỚC 3: xoay góc vàng (công thức C) ----------
function step3(s, log, cases) {
  const twisted = t => SLOTS.filter(([f, g]) => colorAt(t, cornerPos(f, g, 1), NORM.U) !== YELLOW);
  const tw0 = twisted(s);
  if (tw0.length) {
    const seg0 = [];
    const ky = ySteps(s, C.key(at(s, cornerPos(tw0[0][0], tw0[0][1], 1))), UFR); if (ky) doAlg(s, yTok(ky), seg0);
    if (seg0.length) { log.push(...seg0); cases.push({ buoc: 3, truong_hop: 'dat_goc_dau', nuoc: seg0.join(' ') }); }
    let guard = 0;
    while (twisted(s).length) {
      if (++guard > 8) throw new Error('bước 3 không xong');
      const seg = [];
      if (colorAt(s, UFR, NORM.U) === YELLOW) {
        for (const k of [1, 3, 2]) { const t = C.clone(s); C.applyAlg(t, uTok(k)); if (colorAt(t, UFR, NORM.U) !== YELLOW) { doAlg(s, uTok(k), seg); break; } }
      }
      const w = dirName(at(s, UFR).st.find(q => q.f === YELLOW).n);
      let n = 0; while (colorAt(s, UFR, NORM.U) !== YELLOW) { doAlg(s, ALG_C, seg); if (++n > 4) throw new Error('C > 4'); }
      log.push(...seg); cases.push({ buoc: 3, truong_hop: `vang_nhin_${w}_${n}_lan`, nuoc: seg.join(' ') });
    }
  }
  for (const k of [0, 1, 3, 2]) { const t = C.clone(s); if (k) C.applyAlg(t, uTok(k)); if (solvedCube(t)) { if (k) { C.applyAlg(s, uTok(k)); log.push(uTok(k)); cases.push({ buoc: 3, truong_hop: 'khop_tang_tren', nuoc: uTok(k) }); } return; } }
  throw new Error('không khớp được tầng trên');
}

function solve(scr) { const s = newCube(); C.applyAlg(s, scr); return solveState(s); }
function solveState(s) {
  const log = [], cases = [], st = { ref: null }, marks = {};
  marks[1] = 0; step1(s, log, cases, st);
  marks[2] = log.length; step2(s, log, cases, st);
  marks[3] = log.length; step3(s, log, cases, st);
  if (!solvedCube(s)) throw new Error('chưa giải xong');
  return { log, cases, marks, ref: st.ref };
}

// ---------- chạy ----------
function rng(seed) { let x = seed >>> 0 || 1; return () => ((x ^= x << 13, x ^= x >>> 17, x ^= x << 5) >>> 0) / 4294967296; }
function scramble(r, n = 11, hold = true) {
  // hold: cầm khối hướng ngẫu nhiên (x, y, z) trước; rồi xáo R U F như luật xáo 2x2 thường dùng
  const out = [];
  if (hold) for (let i = 0; i < 3; i++) { const w = 'xyz'[Math.floor(r() * 3)]; const a = ['', "'", '2'][Math.floor(r() * 3)]; out.push(w + a); }
  const base = out.length;
  let last = '';
  while (out.length < base + n) { const f = 'RUF'[Math.floor(r() * 3)]; if (f === last) continue; last = f; out.push(f + ['', "'", '2'][Math.floor(r() * 3)]); }
  return out.join(' ');
}
const faceTurns = log => log.filter(t => /^[RLUDFB]/.test(t)).length;
const turnsByStep = r => [1, 2, 3].map(b => faceTurns(r.log.slice(r.marks[b], b < 3 ? r.marks[b + 1] : undefined)));

// Các trường hợp muốn gặp trên đường giải mẫu (để dạy bằng chính khối người xem đang cầm)
const MUST = ['B1 tren_trang_nhin_R_1_lan', 'B1 tren_trang_nhin_U_3_lan', 'B1 tren_trang_nhin_F_5_lan', 'B2 mot_goc_dung', 'B3 vang_nhin_F_4_lan', 'B3 vang_nhin_R_2_lan'];
const BONUS = ['B1 ket_keo_len', 'B2 khong_nac_nao_1_goc'];
const caseKeys = r => new Set(r.cases.map(c => `B${c.buoc} ${c.truong_hop.replace(/\(.*\)/, '').replace(/_B_\d_lan$/, '')}`));

module.exports = { C, solve, solveState, newCube, solvedCube, faceTurns, turnsByStep, ALG_A, ALG_B, ALG_C };
if (require.main !== module) return;

const [cmd, a1, a2, a3] = process.argv.slice(2);
if (cmd === 'giai') {
  const r = solve(a1);
  console.log('Góc mốc:', r.ref, '· số nước xoay mặt:', faceTurns(r.log), `(bước 1/2/3: ${turnsByStep(r).join(' / ')})`, '· xoay cả khối:', r.log.length - faceTurns(r.log));
  for (const c of r.cases) console.log(`B${c.buoc}  ${c.truong_hop.padEnd(28)} ${c.nuoc}`);
  if (a2 === '--json' && a3) { require('fs').writeFileSync(a3, JSON.stringify({ xao: a1, giai: r.log.join(' '), moc: r.ref, marks: r.marks, cases: r.cases }, null, 1)); console.log('→', a3); }
} else if (cmd === 'tim') {
  const N = Number(a1) || 20000, r = rng(Number(a2) || 1), seen = new Set(), best = [];
  for (let i = 0; i < N; i++) {
    const scr = scramble(r, 9 + (i % 2), false);
    if (seen.has(scr)) continue; seen.add(scr);
    const res = solve(scr), keys = caseKeys(res), t = faceTurns(res.log);
    const must = MUST.filter(k => keys.has(k)).length, bonus = BONUS.filter(k => keys.has(k)).length;
    best.push({ scr, t, must, bonus, score: must * 10 + bonus * 4 - t / 10, keys });
  }
  best.sort((x, y) => y.score - x.score);
  console.log(`Thử ${seen.size} chuỗi xáo R U F (9–10 nước). Đủ ${MUST.length}/${MUST.length} trường hợp chính: ${best.filter(b => b.must === MUST.length).length} chuỗi.`);
  for (const b of best.slice(0, 12)) console.log(`${String(b.t).padStart(3)} nước · chính ${b.must}/${MUST.length} · thêm ${b.bonus} · ${b.scr}   [${BONUS.filter(k => b.keys.has(k)).join(', ')}]`);
} else if (cmd === 'kiem') {
  const N = Number(a1) || 100000, r = rng(Number(a2) || 1);
  const tally = {}, used = new Set(), turns = [];
  let fail = 0;
  for (let i = 0; i < N; i++) {
    const scr = scramble(r);
    try {
      const res = solve(scr);
      turns.push(faceTurns(res.log));
      for (const k of new Set(res.cases.map(c => `B${c.buoc} ${c.truong_hop.replace(/\(.*\)/, '')}`))) tally[k] = (tally[k] || 0) + 1;
      for (const t of res.log) used.add(t.replace(/['2]/g, ''));
    } catch (e) { if (++fail <= 5) console.log('LỖI', scr, e.message); }
  }
  turns.sort((x, y) => x - y);
  console.log(`Công thức B giữ nguyên góc: ${B_FIXED.map(x => x.join('')).join(', ')} (tầng trên)`);
  console.log(`Chạy ${N} lần xáo: hỏng ${fail}. Các mặt/nước đã dùng: ${[...used].sort().join(' ')}`);
  console.log(`Số nước xoay mặt: trung vị ${turns[turns.length >> 1]}, 90% ≤ ${turns[Math.floor(turns.length * 0.9)]}, lớn nhất ${turns[turns.length - 1]}`);
  for (const [k, v] of Object.entries(tally).sort()) console.log(`  ${k.padEnd(34)} ${v}  (${(100 * v / N).toFixed(1)}% số lần xáo)`);
} else {
  console.log('Dùng: node giai_2x2.js kiem [N] [hạt]  |  node giai_2x2.js giai "<chuỗi xáo>"');
}
