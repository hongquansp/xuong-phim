// Cách chạy: node assets/_cong_cu/kiem_rubik.js assets/_nguon/huong_dan_rubik_3x3.html (đứng ở thư mục tập)
// Kiểm tính đúng của các công thức trong file hướng dẫn bằng chính bộ mô phỏng của nó
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
global.window = globalThis;
global.document = { readyState: 'complete', querySelectorAll: () => [], getElementById: () => null, addEventListener() {} };
global.matchMedia = () => ({ matches: true });
eval(js);
const C = window.Cube, F = window.RubikApp.FIGS;
const st = (s, p, n) => C.stickerAt(s, p, n);
const N = C.NORM;
const state = (alg) => { const s = C.solved(); if (alg) C.applyAlg(s, alg); return s; };
const run = (spec) => { const s = C.solved(); if (spec.base) C.applyAlg(s, spec.base); const mv = spec.alg ? C.parse(spec.alg) : []; if (spec.inv) C.applyAlg(s, C.invert(mv)); const s0 = C.clone(s); C.applyAlg(s, mv); return [s0, s]; };
const nz = h => h.filter(Boolean).length;
const solvedWhere = (s, f) => s.filter(c => f(c.home)).every(C.inPlace);
const layer1 = h => h[1] === -1, f2l = h => h[1] <= 0;
const daisy = s => [[1,1,0],[-1,1,0],[0,1,1],[0,1,-1]].every(p => st(s, p, N.U) === 'D');
const ycross = s => [[1,1,0],[-1,1,0],[0,1,1],[0,1,-1]].every(p => st(s, p, N.U) === 'U');
const yedges = s => ycross(s) && [['F',[0,1,1]],['B',[0,1,-1]],['R',[1,1,0]],['L',[-1,1,0]]].every(([f,p]) => st(s,p,N[f]) === f);
const ok = (b, m) => console.log((b ? '✓ ' : '✗ ') + m);
// thực hành
ok(C.inPlace && state("(R U R' U')x6").every(C.inPlace), "(R U R' U') × 6 = về như cũ");
// bước 1
for (const k of ['s1-A','s1-B','s1-C','s1-D']) { const [a,b] = run(F[k]); const cnt = s => [[1,1,0],[-1,1,0],[0,1,1],[0,1,-1]].filter(p => st(s,p,N.U)==='D').length; ok(daisy(b) && cnt(a)===3, `${k}: trước 3 cánh, sau đủ bông hoa`); }
{ const [a,b] = run(F['s1-cross']); ok(daisy(a) && solvedWhere(b, h => nz(h)===2 && h[1]===-1), 's1-cross: bông hoa → dấu cộng trắng đúng màu bên'); }
// bước 2: hướng màu trắng của góc ở UFR lúc bắt đầu
const wdir = s => { for (const [f,n] of Object.entries(N)) if (st(s,[1,1,1],n)==='D') return f; return 'không ở UFR'; };
for (const [k,w] of [['s2-1','R'],['s2-3','U'],['s2-5','F']]) { const [a,b] = run(F[k]); ok(solvedWhere(b, layer1) && wdir(a)===w, `${k}: trắng nhìn ${w} (thấy ${wdir(a)}) → xong tầng 1`); }
{ const [a,b] = run(F['s2-stuck']); ok(solvedWhere(b, layer1), 's2-stuck: góc kẹt dưới → xong tầng 1 sau 2 lần'); }
// bước 3
for (const k of ['s3-right','s3-left','s3-stuck']) { const [a,b] = run(F[k]); ok(solvedWhere(b, f2l), `${k}: xong 2 tầng`); }
{ const [a] = run(F['s3-right']); ok(st(a,[0,1,1],N.F)==='F' && st(a,[0,1,1],N.U)==='R', 's3-right: mặt trước đỏ–đỏ, đỉnh = tâm phải'); }
{ const [a] = run(F['s3-left']); ok(st(a,[0,1,1],N.F)==='F' && st(a,[0,1,1],N.U)==='L', 's3-left: mặt trước đỏ–đỏ, đỉnh = tâm trái'); }
// bước 4
const pat = s => { const up = [[0,1,-1],[-1,1,0],[1,1,0],[0,1,1]].map(p => st(s,p,N.U)==='U'); return up; };
{ const [a,b] = run(F['s4-dot']); ok(pat(a).every(x=>!x) && pat(b).filter(Boolean).length===2, 's4-dot: chấm → 2 cạnh (chữ L)'); }
{ const [a,b] = run(F['s4-L']); const p = pat(a); ok(p[0] && p[1] && !p[2] && !p[3] && pat(b)[1] && pat(b)[2] && !pat(b)[0], 's4-L: L ở sau–trái → đường ngang'); }
{ const [a,b] = run(F['s4-line']); const p = pat(a); ok(p[1] && p[2] && !p[0] && ycross(b), 's4-line: đường ngang → dấu cộng'); }
// bước 5
{ const [a,b] = run(F['s5-adj']); const m = f => st(a, {F:[0,1,1],B:[0,1,-1],R:[1,1,0],L:[-1,1,0]}[f], N[f])===f; ok(yedges(b) && m('B') && m('R') && !m('F') && !m('L'), 's5-adj: đúng ở sau+phải → khớp cả 4'); }
{ const [a,b] = run(F['s5-opp']); const m = (s,f) => st(s, {F:[0,1,1],B:[0,1,-1],R:[1,1,0],L:[-1,1,0]}[f], N[f])===f; const c = C.clone(b); C.applyAlg(c,"U'"); ok(m(a,'F') && m(a,'B') && !m(a,'R') && m(c,'F') && m(c,'R'), "s5-opp: đối diện → làm 1 lần → U' thấy trước+phải khớp"); }
// bước 6, 7
{ const [a,b] = run(F['s6-case']); const cp = s => s.filter(c => nz(c.home)===3 && c.home[1]===1).every(c => C.eq(c.pos,c.home)); const ufr = C.cubieAtHome(a,[1,1,1]); ok(cp(b) && C.eq(ufr.pos,[1,1,1]), 's6-case: góc UFR đứng yên, 3 góc còn lại về chỗ'); }
{ const [a,b] = run(F['s7-case']); ok(b.every(C.inPlace), 's7-case: xoay 2 góc → giải xong cả khối'); }
// vị trí: s6-goal = mọi góc trên đúng chỗ
{ const s = state(F['s6-goal'].base); ok(s.filter(c => nz(c.home)===3 && c.home[1]===1).every(c => C.eq(c.pos,c.home)) && solvedWhere(s, f2l), 's6-goal: các góc vàng đúng chỗ, 2 tầng dưới nguyên'); }
// bước 7: vàng nhìn sang phải → 2 lần; nhìn ra trước → 4 lần
{ const s = state(F['s6-goal'].base); const y = f => { for (const [k,n] of Object.entries(N)) if (st(s,[1,1,1],n)==='U') return k; }; ok(y()==='R', `bước 7 ví dụ: góc UFR có vàng nhìn ${y()} (dùng 2 lần)`); }
