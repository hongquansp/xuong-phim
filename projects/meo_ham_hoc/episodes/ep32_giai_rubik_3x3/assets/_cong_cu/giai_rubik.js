// Bộ giải "người mới" — đúng 7 bước và đúng quy tắc của file hướng dẫn chủ kênh gửi,
// chạy trên CHÍNH bộ mô phỏng của file đó (eval script trong HTML).
// Cách chạy (đứng ở thư mục tập):
//   node assets/_cong_cu/giai_rubik.js tim [số_chuỗi=4000] [hạt=1]   → tìm chuỗi xáo gặp đủ trường hợp
//   node assets/_cong_cu/giai_rubik.js giai "<chuỗi xáo>" [--json out.json] → lời giải từng bước
// Quy ước: cầm vàng trên, đỏ trước (xanh lá bên phải). y = xoay CẢ KHỐI như U (mặt phải ra trước).
// Nước xoay cả khối ghi y, y', y2. Chuỗi xáo chỉ dùng R L U D F (không dùng B — khó cho người mới).
const fs = require('fs');
const path = require('path');
const HTML = path.join(__dirname, '..', '_nguon', 'huong_dan_rubik_3x3.html');
const js = fs.readFileSync(HTML, 'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
global.window = globalThis;
global.document = { readyState: 'complete', querySelectorAll: () => [], getElementById: () => null, addEventListener() {} };
global.matchMedia = () => ({ matches: true });
eval(js);
const C = window.Cube, N = C.NORM;

// ---------- trạng thái & nước xoay (có xoay cả khối) ----------
const P = (x, y, z) => [x, y, z];
const st = (s, p, n) => C.stickerAt(s, p, n);
const center = (s, f) => st(s, N[f], N[f]);           // màu tâm của mặt f (theo người cầm)
function rotY(s, q) { for (const c of s) { c.pos = C.rot(c.pos, 1, q); for (const t of c.st) t.n = C.rot(t.n, 1, q); } }
function doMove(s, tok, log) {
  if (/^y/.test(tok)) { const q = tok === 'y' ? -1 : tok === "y'" ? 1 : 2; rotY(s, q); }
  else C.applyAlg(s, tok);
  if (log) log.push(tok);
}
function doAlg(s, alg, log) { for (const t of tokens(alg)) doMove(s, t, log); }
function tokens(alg) {
  const out = [];
  for (const m of alg.match(/y2|y'|y|\([^)]*\)\s*[x×]\d+|[RLUDFB](?:2|')?/g) || []) {
    const g = m.match(/^\(([^)]*)\)\s*[x×](\d+)$/);
    if (g) for (let i = 0; i < +g[2]; i++) out.push(...tokens(g[1])); else out.push(m);
  }
  return out;
}
const faceUniform = s => Object.keys(N).every(f => {
  const n = N[f], c = center(s, f);
  return s.filter(cb => cb.st.some(t => C.eq(t.n, n))).every(cb => cb.st.find(t => C.eq(t.n, n)).f === c);
});

// Viên tại vị trí p: danh sách {f: màu, n: hướng}
const at = (s, p) => s.find(c => C.eq(c.pos, p));
const colorFacing = (s, p, n) => st(s, p, n);
const sides = ['F', 'R', 'B', 'L'];          // thứ tự quanh trục đứng (nhìn từ trên: F → R → B → L theo chiều kim đồng hồ? kiểm ở dưới)
const sidePos = { F: [0, 0, 1], R: [1, 0, 0], B: [0, 0, -1], L: [-1, 0, 0] };
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const UP = [0, 1, 0], DN = [0, -1, 0];
const W = 'D', Y = 'U';                       // trắng = màu tâm D lúc giải xong, vàng = U (chữ cái mặt gốc)

// y^k đưa vị trí mặt bên f về phía trước: số lần y (0..3)
function yToFront(f) { return { F: 0, R: 1, B: 2, L: 3 }[f]; }
const yTok = k => ['', 'y', 'y2', "y'"][((k % 4) + 4) % 4];
const uTok = k => ['', 'U', 'U2', "U'"][((k % 4) + 4) % 4];
// U đưa hàng trước sang trái → viên ở mặt bên f sau 1 lần U sang mặt bên trái của nó. Kiểm bằng máy:
(function kiemChieu() {
  const s = C.solved(); C.applyAlg(s, 'U');
  // viên cạnh trên–phải (home R) sau U phải nằm ở trên–trước
  const c = C.cubieAtHome(s, [1, 1, 0]);
  if (!C.eq(c.pos, [0, 1, 1])) throw new Error('chiều U khác giả định');
  const s2 = C.solved(); rotY(s2, -1);
  if (center(s2, 'F') !== 'R') throw new Error('chiều y khác giả định');
})();
// sau U: R→F, F→L, L→B, B→R. Số lần U để đưa vị trí ở mặt a sang mặt b:
const ORDER_U = ['R', 'F', 'L', 'B'];       // mỗi lần U đi một nấc theo dãy này
const uSteps = (a, b) => ((ORDER_U.indexOf(b) - ORDER_U.indexOf(a)) + 4) % 4;
// y giống U: sau y, thứ ở mặt R về F. Số lần y để đưa mặt a ra trước = uSteps(a,'F')
const ySteps = a => uSteps(a, 'F');
const bestTurns = k => (k === 3 ? 1 : k);  // U' = 1 nước

// ---------- BƯỚC 1a: bông hoa ----------
const topEdgePos = f => add(UP, sidePos[f]);
const isPetal = (s, f) => colorFacing(s, topEdgePos(f), UP) === W;
function whiteEdges(s) {
  return s.filter(c => c.st.length === 2 && c.st.some(t => t.f === W)).map(c => ({ c, pos: c.pos, wn: c.st.find(t => t.f === W).n }));
}
const faceOf = n => Object.keys(N).find(f => C.eq(N[f], n));
// U ít nhất để chỗ trên mặt f trống (không có cánh trắng)
function freeU(s, f) {
  for (const k of [0, 1, 3, 2]) { // U, U' trước U2
    // sau k lần U, vị trí trên mặt f đang chứa viên ở mặt g với uSteps(g,f)=k
    const g = ORDER_U[(ORDER_U.indexOf(f) - k + 4) % 4];
    if (!isPetal(s, g)) return k;
  }
  return null;
}
function step1a(s, log, cases) {
  let guard = 0;
  while (!sides.every(f => isPetal(s, f))) {
    if (++guard > 20) throw new Error('bông hoa không xong');
    const opts = [];
    for (const e of whiteEdges(s)) {
      const [x, y, z] = e.pos, wf = faceOf(e.wn);
      if (y === 1 && wf === 'U') continue; // đã là cánh
      if (y === 0) { // A: tầng giữa — xoay cả khối để viên ở trước–phải
        // tìm mặt bên chứa viên mà viên ở bên phải của mặt đó
        for (const f of sides) {
          const k = ySteps(f), t = C.clone(s); rotY(t, -k);
          if (!C.eq(at(t, e.c.home) && C.cubieAtHome(t, e.c.home).pos, [1, 0, 1])) continue;
          const ce = C.cubieAtHome(t, e.c.home), w = faceOf(ce.st.find(q => q.f === W).n);
          const tgt = w === 'F' ? 'R' : 'F';             // trắng nhìn trước → R; nhìn phải → F'
          const ku = freeU(t, tgt);
          opts.push({ kase: 'A', cost: bestTurns(k) + bestTurns(ku) + 1, alg: [yTok(k), uTok(ku), w === 'F' ? 'R' : "F'"] });
        }
      } else if (y === -1) { // B/C: tầng dưới
        const f = faceOf([x, 0, z]); const k = ySteps(f);
        const t = C.clone(s); rotY(t, -k);
        const ce = C.cubieAtHome(t, e.c.home), w = faceOf(ce.st.find(q => q.f === W).n);
        if (w === 'D') { const ku = freeU(t, 'F'); opts.push({ kase: 'B', cost: bestTurns(k) + bestTurns(ku) + 1, alg: [yTok(k), uTok(ku), 'F2'] }); }
        else { // C: (U dọn chỗ trên–trước, vì F kéo theo viên ở đó) → F đưa lên tầng giữa (trước–trái, trắng nhìn trước) → U dọn chỗ trên–trái → L'
          const t2 = C.clone(t); const k0 = freeU(t2, 'F'); if (k0) C.applyAlg(t2, uTok(k0));
          C.applyAlg(t2, 'F'); const ku = freeU(t2, 'L');
          opts.push({ kase: 'C', cost: bestTurns(k) + bestTurns(k0) + 1 + bestTurns(ku) + 1, alg: [yTok(k), uTok(k0), 'F', uTok(ku), "L'"] });
        }
      } else { // D: tầng trên, trắng nhìn ra ngoài
        const f = faceOf([x, 0, z]); const k = ySteps(f);
        const t = C.clone(s); rotY(t, -k); C.applyAlg(t, 'F'); const ku = freeU(t, 'R');
        opts.push({ kase: 'D', cost: bestTurns(k) + 1 + bestTurns(ku) + 1, alg: [yTok(k), 'F', uTok(ku), 'R'] });
      }
    }
    opts.sort((a, b) => a.cost - b.cost);
    const o = opts[0]; const before = sides.filter(f => isPetal(s, f)).length;
    const seg = []; for (const t of o.alg) if (t) doMove(s, t, seg);
    const after = sides.filter(f => isPetal(s, f)).length;
    if (after <= before) throw new Error('bông hoa: nước đi không thêm cánh ' + o.kase + ' ' + seg.join(' '));
    log.push(...seg); cases.push({ buoc: '1a', truong_hop: o.kase, nuoc: seg.join(' ') });
  }
}
// ---------- BƯỚC 1b: hạ cánh hoa thành dấu cộng trắng ----------
const crossDone = s => sides.every(f => colorFacing(s, add(DN, sidePos[f]), DN) === W && colorFacing(s, add(DN, sidePos[f]), N[f]) === center(s, f));
function step1b(s, log, cases) {
  let guard = 0;
  while (sides.some(f => isPetal(s, f))) {
    if (++guard > 8) throw new Error('dấu cộng không xong');
    const opts = [];
    for (const f of sides) if (isPetal(s, f)) {
      const side = colorFacing(s, topEdgePos(f), N[f]);
      const g = sides.find(h => center(s, h) === side);   // mặt có tâm cùng màu
      const ku = uSteps(f, g), ky = ySteps(g);
      opts.push({ cost: bestTurns(ku) + bestTurns(ky), alg: [uTok(ku), yTok(ky), 'F2'] });
    }
    opts.sort((a, b) => a.cost - b.cost);
    const seg = []; for (const t of opts[0].alg) if (t) doMove(s, t, seg);
    log.push(...seg); cases.push({ buoc: '1b', truong_hop: 'ha_canh', nuoc: seg.join(' ') });
  }
  if (!crossDone(s)) throw new Error('dấu cộng trắng sai màu bên');
}
// ---------- BƯỚC 2: góc trắng ----------
const cornerPos = (f, g, y) => add(add(sidePos[f], sidePos[g]), [0, y, 0]);
const SLOTS = [['F', 'R'], ['R', 'B'], ['B', 'L'], ['L', 'F']]; // (mặt, mặt bên phải của nó)
function cornerSolved(s, f, g) {
  const p = cornerPos(f, g, -1);
  return colorFacing(s, p, DN) === W && colorFacing(s, p, N[f]) === center(s, f) && colorFacing(s, p, N[g]) === center(s, g);
}
const layer1Done = s => crossDone(s) && SLOTS.every(([f, g]) => cornerSolved(s, f, g));
function step2(s, log, cases) {
  let guard = 0;
  while (!layer1Done(s)) {
    if (++guard > 12) throw new Error('tầng 1 không xong');
    const opts = [];
    for (const [f, g] of SLOTS) {           // góc trắng ở tầng trên tại (f,g)
      const p = cornerPos(f, g, 1), cb = at(s, p);
      if (!cb.st.some(t => t.f === W)) continue;
      const cols = cb.st.map(t => t.f).filter(c => c !== W);
      // chỗ của nó: khe (a,b) có tâm a,b mang hai màu này
      const slot = SLOTS.find(([a, b]) => cols.includes(center(s, a)) && cols.includes(center(s, b)));
      const ku = uSteps(f, slot[0]), ky = ySteps(slot[0]);
      const t = C.clone(s); C.applyAlg(t, uTok(ku) || 'U4'.slice(0, 0)); rotY(t, -ky);
      const w = faceOf(at(t, [1, 1, 1]).st.find(q => q.f === W).n);
      const reps = { R: 1, U: 3, F: 5 }[w];
      opts.push({ kase: 'tren_' + reps, cost: bestTurns(ku) + bestTurns(ky) + 0.01 * reps, alg: [uTok(ku), yTok(ky), `(R U R' U')x${reps}`] });
    }
    if (!opts.length) {                     // kẹt: góc trắng ở tầng dưới nhưng sai
      for (const [f, g] of SLOTS) {
        if (cornerSolved(s, f, g)) continue;
        const p = cornerPos(f, g, -1), cb = at(s, p);
        if (!cb.st.some(t => t.f === W)) continue;
        const ky = ySteps(f);
        const cols = cb.st.map(t => t.f).filter(c => c !== W);
        const right = cols.includes(center(s, f)) && cols.includes(center(s, g));
        if (right) opts.push({ kase: 'ket_xoay_sai', cost: bestTurns(ky), alg: [yTok(ky)], loop: true });
        else opts.push({ kase: 'ket_sai_cho', cost: bestTurns(ky) + 4, alg: [yTok(ky), "R U R' U'"] });
      }
      opts.sort((a, b) => a.cost - b.cost);
      const o = opts[0]; const seg = []; for (const t of o.alg) if (t) doAlg(s, t, seg);
      if (o.loop) { let n = 0; while (!cornerSolved(s, 'F', 'R')) { doAlg(s, "R U R' U'", seg); n++; } o.kase += '_' + n; }
      log.push(...seg); cases.push({ buoc: '2', truong_hop: o.kase, nuoc: seg.join(' ') });
      continue;
    }
    opts.sort((a, b) => a.cost - b.cost);
    const o = opts[0]; const seg = []; for (const t of o.alg) if (t) doAlg(s, t, seg);
    if (!cornerSolved(s, 'F', 'R')) throw new Error('góc trắng không vào: ' + o.kase);
    log.push(...seg); cases.push({ buoc: '2', truong_hop: o.kase, nuoc: seg.join(' ') });
  }
}
// ---------- BƯỚC 3: tầng giữa ----------
const RIGHT = "U R U' R' U' F' U F", LEFT = "U' L' U L U F U' F'";
const midPos = (f, g) => add(sidePos[f], sidePos[g]);
const midSolved = (s, f, g) => colorFacing(s, midPos(f, g), N[f]) === center(s, f) && colorFacing(s, midPos(f, g), N[g]) === center(s, g);
const f2lDone = s => layer1Done(s) && SLOTS.every(([f, g]) => midSolved(s, f, g));
function step3(s, log, cases) {
  let guard = 0;
  while (!f2lDone(s)) {
    if (++guard > 12) throw new Error('tầng giữa không xong');
    const opts = [];
    for (const f of sides) {
      const p = topEdgePos(f), top = colorFacing(s, p, UP), side = colorFacing(s, p, N[f]);
      if (top === Y || side === Y) continue;
      const g = sides.find(h => center(s, h) === side);
      const ku = uSteps(f, g), ky = ySteps(g);
      // sau khi xoay cả khối: g ở trước; đỉnh trùng tâm phải hay trái?
      const t = C.clone(s); if (ku) C.applyAlg(t, uTok(ku)); rotY(t, -ky);
      const dir = colorFacing(t, [0, 1, 1], UP) === center(t, 'R') ? 'phai' : 'trai';
      opts.push({ kase: dir, cost: bestTurns(ku) + bestTurns(ky), alg: [uTok(ku), yTok(ky), dir === 'phai' ? RIGHT : LEFT] });
    }
    if (!opts.length) {
      for (const [f, g] of SLOTS) if (!midSolved(s, f, g)) { const ky = ySteps(f); opts.push({ kase: 'ket', cost: bestTurns(ky), alg: [yTok(ky), RIGHT] }); }
    }
    opts.sort((a, b) => a.cost - b.cost);
    const o = opts[0]; const seg = []; for (const t of o.alg) if (t) doAlg(s, t, seg);
    log.push(...seg); cases.push({ buoc: '3', truong_hop: o.kase, nuoc: seg.join(' ') });
    if (!layer1Done(s)) throw new Error('bước 3 phá tầng 1');
  }
}
// ---------- BƯỚC 4: dấu cộng vàng ----------
const YC = "F R U R' U' F'";
const yUp = (s, f) => colorFacing(s, topEdgePos(f), UP) === Y;
function shape(s) {
  const u = sides.filter(f => yUp(s, f));
  if (u.length === 4) return 'cong';
  if (u.length === 0) return 'cham';
  if (u.length === 2) return (u.includes('F') && u.includes('B')) || (u.includes('R') && u.includes('L')) ? 'thang' : 'L';
  return 'le_' + u.length; // khối lắp sai
}
function step4(s, log, cases) {
  let guard = 0;
  while (shape(s) !== 'cong') {
    if (++guard > 5) throw new Error('dấu cộng vàng không xong');
    const sh = shape(s), seg = [];
    if (sh === 'cham') doAlg(s, YC, seg);
    else if (sh === 'thang') { if (!(yUp(s, 'R') && yUp(s, 'L'))) doMove(s, 'U', seg); doAlg(s, YC, seg); }
    else if (sh === 'L') { for (const k of [0, 1, 3, 2]) { const t = C.clone(s); if (k) C.applyAlg(t, uTok(k)); if (yUp(t, 'B') && yUp(t, 'L')) { if (k) doMove(s, uTok(k), seg); break; } } doAlg(s, YC, seg); }
    else throw new Error('khối lắp sai: ' + sh);
    log.push(...seg); cases.push({ buoc: '4', truong_hop: sh, nuoc: seg.join(' ') });
  }
}
// ---------- BƯỚC 5: khớp cạnh vàng ----------
const SUNE = "R U R' U R U2 R' U";
const edgeMatch = (s, f) => colorFacing(s, topEdgePos(f), N[f]) === center(s, f);
function step5(s, log, cases) {
  let guard = 0;
  for (;;) {
    if (++guard > 5) throw new Error('bước 5 không xong');
    let best = null;
    for (const k of [0, 1, 3, 2]) { const t = C.clone(s); if (k) C.applyAlg(t, uTok(k)); const m = sides.filter(f => edgeMatch(t, f)); if (!best || m.length > best.m.length) best = { k, m }; }
    const seg = []; if (best.k) doMove(s, uTok(best.k), seg);
    if (best.m.length === 4) { if (seg.length) { log.push(...seg); cases.push({ buoc: '5', truong_hop: 'khop_4', nuoc: seg.join(' ') }); } return; }
    if (best.m.length !== 2) throw new Error('bước 5: số cạnh khớp ' + best.m.length);
    const [a, b] = best.m, opp = (a === 'F' && b === 'B') || (a === 'B' && b === 'F') || (a === 'R' && b === 'L') || (a === 'L' && b === 'R');
    if (opp) { doAlg(s, SUNE, seg); log.push(...seg); cases.push({ buoc: '5', truong_hop: 'doi_dien', nuoc: seg.join(' ') }); continue; }
    // kề nhau: xoay cả khối để 2 cạnh đúng ở SAU và PHẢI
    let ky = 0; for (const k of [0, 1, 3, 2]) { const t = C.clone(s); rotY(t, -k); if (edgeMatch(t, 'B') && edgeMatch(t, 'R')) { ky = k; break; } }
    if (ky) doMove(s, yTok(ky), seg);
    doAlg(s, SUNE, seg);
    log.push(...seg); cases.push({ buoc: '5', truong_hop: 'ke_nhau', nuoc: seg.join(' ') });
  }
}
// ---------- BƯỚC 6: góc vàng đúng chỗ ----------
const NIK = "U R U' L' U R' U' L";
function cornerRight(s, f, g) { const cols = at(s, cornerPos(f, g, 1)).st.map(t => t.f); return cols.includes(Y) && cols.includes(center(s, f)) && cols.includes(center(s, g)); }
function step6(s, log, cases) {
  let guard = 0;
  for (;;) {
    if (++guard > 6) throw new Error('bước 6 không xong');
    const ok = SLOTS.filter(([f, g]) => cornerRight(s, f, g));
    if (ok.length === 4) return;
    const seg = [];
    if (ok.length === 0) { doAlg(s, NIK, seg); log.push(...seg); cases.push({ buoc: '6', truong_hop: 'khong_goc_dung', nuoc: seg.join(' ') }); continue; }
    if (ok.length !== 1) throw new Error('bước 6: ' + ok.length + ' góc đúng');
    const ky = ySteps(ok[0][0]); if (ky) doMove(s, yTok(ky), seg);
    let n = 0; while (!SLOTS.every(([f, g]) => cornerRight(s, f, g))) { doAlg(s, NIK, seg); if (++n > 2) throw new Error('NIK > 2'); }
    log.push(...seg); cases.push({ buoc: '6', truong_hop: 'mot_goc_dung_' + n, nuoc: seg.join(' ') });
  }
}
// ---------- BƯỚC 7: xoay góc vàng ----------
const SEXD = "R' D' R D";
function step7(s, log, cases) {
  const twisted = t => SLOTS.filter(([f, g]) => colorFacing(t, cornerPos(f, g, 1), UP) !== Y);
  const tw0 = twisted(s);
  if (!tw0.length) { alignU(s, log, cases); return; }
  const seg0 = [];
  // đặt góc chưa đúng đầu tiên ở trên–trước–phải bằng cách xoay cả khối (trước khi bắt đầu)
  const ky = ySteps(tw0[0][0]); if (ky) doMove(s, yTok(ky), seg0);
  if (seg0.length) { log.push(...seg0); cases.push({ buoc: '7', truong_hop: 'dat_goc_dau', nuoc: seg0.join(' ') }); }
  let guard = 0;
  while (twisted(s).length) {
    if (++guard > 8) throw new Error('bước 7 không xong');
    const seg = [];
    if (colorFacing(s, [1, 1, 1], UP) === Y) { // đưa góc chưa xong kế tiếp tới UFR chỉ bằng U
      for (const k of [1, 3, 2]) { const t = C.clone(s); C.applyAlg(t, uTok(k)); if (colorFacing(t, [1, 1, 1], UP) !== Y) { doMove(s, uTok(k), seg); break; } }
    }
    const w = faceOf(at(s, [1, 1, 1]).st.find(q => q.f === Y).n);
    let n = 0; while (colorFacing(s, [1, 1, 1], UP) !== Y) { doAlg(s, SEXD, seg); n++; }
    log.push(...seg); cases.push({ buoc: '7', truong_hop: `vang_nhin_${w}_${n}_lan`, nuoc: seg.join(' ') });
  }
  alignU(s, log, cases);
}
function alignU(s, log, cases) {
  for (const k of [0, 1, 3, 2]) { const t = C.clone(s); if (k) C.applyAlg(t, uTok(k)); if (faceUniform(t)) { if (k) { doMove(s, uTok(k), log); cases.push({ buoc: '7', truong_hop: 'khop_tang_tren', nuoc: uTok(k) }); } return; } }
  throw new Error('không khớp được tầng trên');
}

function solve(scramble) {
  const s = C.solved(); C.applyAlg(s, scramble);
  const log = [], cases = [], marks = {};
  const steps = [['1a', step1a], ['1b', step1b], ['2', step2], ['3', step3], ['4', step4], ['5', step5], ['6', step6], ['7', step7]];
  const snaps = {};
  for (const [k, fn] of steps) { marks[k] = log.length; fn(s, log, cases); snaps[k] = C.clone(s); }
  if (!faceUniform(s)) throw new Error('chưa giải xong');
  return { log, cases, marks, snaps, final: s };
}

// ---------- chấm điểm độ phủ trường hợp ----------
function score(r, init) {
  const by = b => r.cases.filter(c => c.buoc === b).map(c => c.truong_hop);
  const set = a => new Set(a);
  let sc = 0; const why = [];
  const d = set(by('1a')); sc += 2 * d.size; why.push('bông hoa:' + [...d].join(','));
  sc += init.petals === 0 ? 2 : init.petals === 1 ? 1 : 0;
  const c2 = by('2'); const k2 = set(c2.map(x => x.replace(/_\d+$/, m => (x.startsWith('ket') ? '' : m)))); sc += 2 * k2.size; why.push('góc trắng:' + c2.join(','));
  const c3 = set(by('3')); sc += 2 * c3.size; why.push('tầng giữa:' + [...c3].join(','));
  const c4 = by('4'); sc += c4[0] === 'cham' ? 4 : c4[0] === 'L' ? 1 : c4.length ? 0 : -3; why.push('cộng vàng:' + c4.join('→'));
  const c5 = by('5').filter(x => x !== 'khop_4'); sc += c5.includes('doi_dien') && c5.includes('ke_nhau') ? 4 : c5.includes('ke_nhau') ? 1 : -3; why.push('cạnh vàng:' + c5.join('→'));
  const c6 = by('6'); sc += c6.includes('khong_goc_dung') ? 2 : 0; sc += c6.some(x => x.startsWith('mot_goc')) ? 2 : -3; why.push('góc vàng:' + c6.join('→'));
  const c7 = by('7').filter(x => x.startsWith('vang')); const n2 = c7.some(x => x.endsWith('_2_lan')), n4 = c7.some(x => x.endsWith('_4_lan'));
  sc += c7.length ? (n2 && n4 ? 4 : 1) : -3; sc += c7.length >= 2 && c7.length <= 3 ? 1 : 0; why.push('xoay góc:' + c7.join(','));
  const mv = r.log.filter(t => !t.startsWith('y')).length, rot = r.log.length - mv;
  sc -= 0.05 * mv + 0.3 * rot;
  return { sc: +sc.toFixed(2), mv, rot, why };
}

// ---------- sinh chuỗi xáo ----------
function rng(seed) { let x = seed >>> 0 || 1; return () => ((x ^= x << 13, x ^= x >>> 17, x ^= x << 5) >>> 0) / 4294967296; }
const AXIS = { R: 0, L: 0, U: 1, D: 1, F: 2 };
function scramble(r, n = 20) {
  const faces = ['R', 'L', 'U', 'D', 'F'], suf = ['', "'", '2'], out = [];
  while (out.length < n) {
    const f = faces[Math.floor(r() * faces.length)];
    const a = out[out.length - 1], b = out[out.length - 2];
    if (a && a[0] === f) continue;
    if (a && b && AXIS[a[0]] === AXIS[f] && AXIS[b[0]] === AXIS[f]) continue;
    if (a && b && AXIS[a[0]] === AXIS[f] && b[0] === f) continue;
    out.push(f + suf[Math.floor(r() * 3)]);
  }
  return out.join(' ');
}

module.exports = { C, solve, score, tokens, doAlg, faceUniform, center, colorFacing };

if (require.main === module) {
  const [cmd, a1, a2] = process.argv.slice(2);
  if (cmd === 'tim') {
    const n = +a1 || 4000, r = rng(+a2 || 1), res = [];
    let fail = 0;
    for (let i = 0; i < n; i++) {
      const sc = scramble(r, 20);
      const s0 = C.solved(); C.applyAlg(s0, sc);
      const petals = sides.filter(f => isPetal(s0, f)).length;
      try { const r1 = solve(sc); res.push({ xao: sc, ...score(r1, { petals }) }); } catch (e) { fail++; if (fail < 4) console.error('lỗi', sc, e.message); }
    }
    res.sort((a, b) => b.sc - a.sc);
    console.log(`đã thử ${n}, lỗi ${fail}`);
    for (const x of res.slice(0, 12)) console.log(`${x.sc}  ${x.mv} nước + ${x.rot} lần xoay khối\n   xáo: ${x.xao}\n   ${x.why.join(' | ')}`);
  } else if (cmd === 'giai') {
    const r1 = solve(a1);
    const s0 = C.solved(); C.applyAlg(s0, a1);
    console.log('xáo:', a1);
    for (const c of r1.cases) console.log(`B${c.buoc}  ${c.truong_hop.padEnd(18)} ${c.nuoc}`);
    const mv = r1.log.filter(t => !t.startsWith('y')).length;
    console.log(`tổng: ${mv} nước xoay mặt + ${r1.log.length - mv} lần xoay cả khối; giải xong: ${faceUniform(r1.final)}`);
    const j = process.argv.indexOf('--json');
    if (j > 0) fs.writeFileSync(process.argv[j + 1], JSON.stringify({ scramble: a1, steps: r1.cases, marks: r1.marks, moves: r1.log }, null, 2));
  } else console.log('Dùng: tim [n] [hạt] | giai "<xáo>" [--json out]');
}
