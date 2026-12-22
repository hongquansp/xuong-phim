// Dựng 03_storyboard.json cho ep44 (Rubik 2x2) từ khung scaffold-storyboard (1 cảnh/khối) — Claude, 18/12/2026.
// Cách làm chép từ ep32 (dung_sb32.cjs). Máy làm hết phần tính:
//   - trạng thái khối của từng cảnh lấy từ chuỗi X1 (loi_giai_x1.json, đã kiểm bằng giai_2x2.js);
//   - mốc từng nước = mốc lúc đọc tên nước trong audio_timing.json;
//   - mọi khẳng định của lời đọc được kiểm bằng bộ mô phỏng của khuôn dựng (rubik.cjs).
// Khối 2x2 = 8 viên góc của khối 3x3. Khuôn rubik_cube có mini: true (viên cạnh và viên tâm không vẽ).
// "Màu của mỗi mặt" lấy theo GÓC MỐC (viên trắng–cam–xanh dương, khóa BDL), không theo viên tâm.
// Chạy: node dung_sb44.cjs   (sau scaffold-storyboard --force; rồi studio.mjs retime + validate)
const fs = require('fs');
const path = require('path');
const R = require('./rubik.cjs');

const EP = path.resolve(__dirname, '../..');
const sbPath = path.join(EP, '03_storyboard.json');
const sb = JSON.parse(fs.readFileSync(sbPath, 'utf8'));
const AT = JSON.parse(fs.readFileSync(path.join(EP, 'audio_timing.json'), 'utf8'));
const X1 = JSON.parse(fs.readFileSync(path.join(__dirname, 'loi_giai_x1.json'), 'utf8'));
const SCRIPT = fs.readFileSync(path.join(EP, '02_script_voice.md'), 'utf8');

if (sb.scenes.length !== 54 || sb.scenes.some((s, i) => s.script_ref !== `B${String(i + 1).padStart(2, '0')}`))
  throw new Error('Storyboard không phải khung 1 cảnh/khối — chạy lại scaffold-storyboard --force trước');

// ---------- dữ liệu chung ----------
const NAMES = {R: 'phải lên', "R'": 'phải xuống', R2: 'phải hai lần', L: 'trái xuống', "L'": 'trái lên', U: 'trên sang trái', "U'": 'trên sang phải', U2: 'trên hai lần', D: 'dưới sang phải', "D'": 'dưới sang trái', F: 'trước xuôi', "F'": 'trước ngược', F2: 'trước hai lần'};
const STEPS = ['Mặt trắng', 'Góc vàng về chỗ', 'Xoay góc vàng'];
const VONG_NHO = "R U R' U'", DOI_GOC = "U R U' L' U R' U' L", VONG_DUOI = "R' D' R D";
// 3 công thức còn lại của bài 3x3 (ep32) — chỉ để hiện trên thẻ
const SANG_PHAI = "U R U' R' U' F' U F", SANG_TRAI = "U' L' U L U F U' F'", BANH_MI = "F R U R' U' F'", KHOP = "R U R' U R U2 R' U";
const NEG = 'people, person, hands, face, text, letters, numbers, writing, logo, brand, watermark, Rubik cube, puzzle cube, cat, animal, blood';
const IMG = {
  table: {
    file: 'assets/broll/P16_ban_tron.png',
    prompt:
      'A warm, cozy illustration of a round wooden table seen from a high three-quarter angle, with six identical wooden chairs evenly spaced around it. No chair is bigger or special: there is no head seat. In front of exactly ONE chair sits a single place setting (a steaming teacup on a saucer and a neatly folded napkin), softly lit by a warm spotlight, showing that this seat was taken first. Faint glowing dotted lines run from that place setting to each of the five empty chairs, as if every other seat is measured from it. Soft painterly semi-realistic style, warm amber and walnut palette, gentle film grain, calm empty space at the top of the frame for captions. No people, no hands, no animals, no text, no letters, no numbers, no logos, no puzzle cube. 16:9.',
  },
};

// ---------- kịch bản: ghi chú → chuỗi X1 của từng khối ----------
const ROWS = {};
for (const ln of SCRIPT.split('\n')) {
  const m = ln.match(/^\| (B\d\d) \| /);
  if (!m) continue;
  const cells = ln.split('|').map((x) => x.trim());
  ROWS[m[1]] = {chapter: cells[2], voice: cells[3], visual: cells[4], ost: cells[5] === '—' ? null : cells[5], notes: cells[6]};
}
const NOT_X1 = new Set(['B34']); // bốn nước U thử ở B34 về lại như cũ, không thuộc lời giải
const x1Of = (b, notes) => {
  const i = notes.indexOf('X1:');
  if (i < 0 || NOT_X1.has(b)) return [];
  const out = [];
  for (const seg of notes.slice(i + 3).split('·')) {
    // bỏ ngoặc chú thích (vd "(lượt 1/4)"), giữ nhóm lặp "(R U R' U')×3"
    const s = seg.replace(/\((?=[^)]*[^RLUDFBxyz2'\s)])[^)]*\)/g, '').trim();
    if (!s || !/^[RLUDFBxyz2'()×\d\s]+$/.test(s)) break;
    out.push(...R.tokens(s));
  }
  return out;
};
const ALL = [], RANGE = {};
for (const b of Object.keys(ROWS)) {
  const t = x1Of(b, ROWS[b].notes);
  RANGE[b] = [ALL.length, ALL.length + t.length];
  ALL.push(...t);
}
const WANT = [...R.tokens(X1.xao), ...R.tokens(X1.giai)];
if (ALL.join(' ') !== WANT.join(' ')) throw new Error(`Chuỗi X1 ghép từ ghi chú kịch bản khác loi_giai_x1.json:\n${ALL.join(' ')}\n${WANT.join(' ')}`);
const SCR = R.tokens(X1.xao).join(' ');
const upTo = (n) => ALL.slice(0, n).join(' ');
const before = (b) => upTo(RANGE[b][0]);
const after = (b) => upTo(RANGE[b][1]);

// ---------- bộ mô phỏng 2x2: kiểm khẳng định ----------
const eq = (a, b) => a.every((v, i) => v === b[i]);
const S = (alg) => R.applyAlg(R.solved(), alg);
const kk = (k) => k.split('').sort().join('');
const find = (s, k) => s.find((c) => R.key(c) === kk(k));
const stk = (c, f) => c.st.find((t) => t.f === f);
const atP = (s, p) => s.find((c) => c.st.length === 3 && eq(c.pos, p));
const keyAt = (s, p) => R.key(atP(s, p));
const OPP = {U: 'D', D: 'U', R: 'L', L: 'R', F: 'B', B: 'F'};
const dirOf = (n) => Object.keys(R.NORM).find((k) => eq(R.NORM[k], n));
const ANCHOR = 'BDL';
// màu của mỗi hướng theo góc mốc (mặt đối diện mang màu đối diện)
function fcol(s) {
  const col = {};
  for (const t of find(s, ANCHOR).st) {
    const d = dirOf(t.n);
    col[d] = t.f;
    col[OPP[d]] = OPP[t.f];
  }
  return col;
}
const solvedRel = (s, k) => { const col = fcol(s); return find(s, k).st.every((t) => col[dirOf(t.n)] === t.f); };
const placedRel = (s, k) => {
  const col = fcol(s), c = find(s, k);
  const want = c.pos.map((v, ax) => col[dirOf(ax === 0 ? [v, 0, 0] : ax === 1 ? [0, v, 0] : [0, 0, v])]).sort().join('');
  return want === c.st.map((t) => t.f).sort().join('');
};
const UP = [[1, 1, 1], [-1, 1, 1], [1, 1, -1], [-1, 1, -1]];
const DN = [[1, -1, 1], [-1, -1, 1], [1, -1, -1], [-1, -1, -1]];
const at3 = (p) => `at:${p.join(',')}`;
const layer1 = (s) => DN.every((p) => solvedRel(s, keyAt(s, p)));
const rightKeys = (s) => UP.filter((p) => placedRel(s, keyAt(s, p))).map((p) => keyAt(s, p));
const notchCounts = (alg) => [0, 1, 2, 3].map((k) => rightKeys(S(`${alg} ${['', 'U', 'U2', "U'"][k]}`)).length);
const facing = (s, p, f) => { const t = stk(atP(s, p), f); return t ? dirOf(t.n) : null; }; // ô màu f của viên ở vị trí p đang nhìn hướng nào (null: viên không có màu f)
const yellowUp = (s, p) => facing(s, p, 'U') === 'U';
const whiteDown = (s) => DN.filter((p) => { const t = stk(atP(s, p), 'D'); return t && eq(t.n, [0, -1, 0]); }).length;
const solvedCube = (s) => Object.values(R.NORM).every((n) => new Set(s.filter((c) => c.st.length === 3).map((c) => c.st.find((t) => eq(t.n, n))).filter(Boolean).map((t) => t.f)).size === 1);
const cornersSame = (a, b) => a.filter((c) => c.st.length === 3).every((c) => { const d = find(b, R.key(c)); return eq(c.pos, d.pos) && c.st.every((t) => eq(t.n, stk(d, t.f).n)); });
const CHECKS = [];
const check = (name, ok) => { CHECKS.push([name, ok]); if (!ok) throw new Error(`Khẳng định sai: ${name}`); };

// tìm thế khối minh họa bằng máy: chuỗi R/U/F ngẫu nhiên có hạt cố định (R/U/F không chạm góc mốc BDL)
function search(name, pred, {pool = ['R', "R'", 'U', "U'", 'F', "F'", 'R2', 'U2', 'F2'], min = 2, max = 7, tries = 400000, seed = 7, pre = ''} = {}) {
  let x = seed;
  const rnd = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let n = 0; n < tries; n++) {
    const len = min + Math.floor(rnd() * (max - min + 1));
    const seq = [];
    while (seq.length < len) {
      const m = pool[Math.floor(rnd() * pool.length)];
      if (seq.length && seq[seq.length - 1][0] === m[0]) continue;
      seq.push(m);
    }
    const alg = `${pre} ${seq.join(' ')}`.trim();
    if (pred(alg, S(alg))) return alg;
  }
  throw new Error(`Không tìm được thế khối minh họa: ${name}`);
}

// ---------- mốc từ ----------
const norm = (t) => t.toLowerCase().replace(/[.,;:!?…"“”()]/g, '').trim();
const BLK = Object.fromEntries(AT.blocks.map((b) => [b.block_id, b]));
const WHOLE_SAY = {"y'": 'mặt bên trái ra trước', y2: 'nửa vòng'};
function ctx(b, scene) {
  const W = BLK[b].words.map((w) => ({...w, n: norm(w.text)}));
  const idx = (phrase, from = 0) => {
    const p = phrase.split(/\s+/).map(norm);
    for (let i = from; i <= W.length - p.length; i++) if (p.every((x, k) => W[i + k].n === x)) return i;
    return -1;
  };
  const c = {
    b, row: ROWS[b], ost: ROWS[b].ost, s0: scene.start_frame, e0: scene.start_frame + scene.duration_frames, W,
    last: W[W.length - 1].end_frame,
    f(phrase, from = 0) { const i = idx(phrase, from); if (i < 0) throw new Error(`${b}: không thấy "${phrase}"`); return W[i].start_frame; },
    fe(phrase, from = 0) { const i = idx(phrase, from); if (i < 0) throw new Error(`${b}: không thấy "${phrase}"`); return W[i + phrase.split(/\s+/).length - 1].end_frame; },
    // mốc tuần tự của danh sách [nước, cụm từ] (cụm từ mặc định = tên đọc của nước); trả mốc tuyệt đối
    anchor(list) {
      let p = 0;
      return list.map(([m, ph]) => {
        const say = ph ?? NAMES[m];
        const i = idx(say, p);
        if (i < 0) throw new Error(`${b}: không thấy "${say}" cho nước ${m} (sau từ #${p})`);
        p = i + say.split(/\s+/).length;
        return {m, at: W[i].start_frame + 2};
      });
    },
  };
  // mốc các nước X1 của khối: tên đọc tuần tự; xoay cả khối = cụm "xoay cả khối" + lời tả đúng kiểu xoay
  const toks = ALL.slice(...RANGE[b]);
  let p = 0;
  c.x1 = toks.map((m) => {
    let i, len;
    if ('xyz'.includes(m[0])) {
      i = idx('xoay cả khối', p);
      if (i < 0) throw new Error(`${b}: không thấy "xoay cả khối" cho ${m}`);
      const say = WHOLE_SAY[m];
      const j = idx(say, i);
      check(`${b}: ${m} đọc là "xoay cả khối … ${say}"`, !!say && j > i && j - i <= 6);
      len = 3;
    } else {
      i = idx(NAMES[m], p);
      if (i < 0) throw new Error(`${b}: không thấy "${NAMES[m]}" cho nước ${m}`);
      len = NAMES[m].split(/\s+/).length;
    }
    p = i + len;
    return {m, at: W[i].start_frame + 2};
  });
  c.before = before(b);
  c.after = after(b);
  return c;
}

/** Nước tuyệt đối → setup + moves tương đối cho cảnh con [start, end) (nước trước start gộp vào setup) */
function cube(base, list, start, end = Infinity) {
  const pre = list.filter((x) => x.at < start).map((x) => x.m);
  const ms = list.filter((x) => x.at >= start && x.at < end).map((x) => ({m: x.m, at: x.at - start}));
  ms.forEach((x, i) => {
    const d = 'xyz'.includes(x.m[0]) ? 14 : x.m.includes('2') ? 13 : 9;
    const next = ms[i + 1];
    if (next && next.at - x.at < d + 1) x.dur = Math.max(5, next.at - x.at - 1);
  });
  return {setup: [base, ...pre].filter(Boolean).join(' '), moves: ms};
}
const rub = (props) => ({tpl: 'rubik_cube', props: {mini: true, ...props}});
const VIEW_DBL = {yaw: 148, pitch: -26}; // nhìn từ sau–trái–dưới: thấy góc mốc
const spaced = (alg, at, gap = 10) => R.tokens(alg).map((m, i) => ({m, at: at + i * gap, dur: Math.min(9, gap - 1)}));

// ---------- kiểm các khẳng định của lời đọc trên khối X1 ----------
{
  const s0 = S(SCR);
  const fr = (p) => atP(s0, p).st.find((t) => eq(t.n, [0, 0, 1])).f; // màu ô nhìn ra trước
  check('B12: mặt trước, hàng trên đỏ, xanh lá; hàng dưới xanh lá, xanh dương', [[-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1]].map(fr).join('') === 'FRRL');
  check('B13: góc dưới–sau–trái không nhúc nhích: trắng úp, cam sau, xanh dương trái', eq(find(s0, 'BDL').pos, [-1, -1, -1]) && facing(s0, [-1, -1, -1], 'D') === 'D' && facing(s0, [-1, -1, -1], 'B') === 'B' && facing(s0, [-1, -1, -1], 'L') === 'L');
  check('B13: chuỗi xáo chỉ dùng phải, trên, trước', R.tokens(SCR).every((m) => 'RUF'.includes(m[0])));
  const col0 = fcol(s0);
  check('B15: góc mốc → sau cam, trái xanh dương, trước đỏ, phải xanh lá', col0.B === 'B' && col0.L === 'L' && col0.F === 'F' && col0.R === 'R' && col0.U === 'U' && col0.D === 'D');
  check('B21: góc trắng–đỏ–xanh lá ở ngay trên chỗ của nó, trắng ngửa lên', eq(find(s0, 'DFR').pos, [1, 1, 1]) && facing(s0, [1, 1, 1], 'D') === 'U');
  const s22 = S(after('B22'));
  check('B22: xong góc trắng–đỏ–xanh lá', solvedRel(s22, 'DFR'));
  check('B23: góc trắng–đỏ–xanh dương ở trên–trước–trái, ngay trên chỗ của nó', eq(find(s22, 'DFL').pos, [-1, 1, 1]));
  const s23 = S(after('B23'));
  check('B23: sau xoay, góc ấy ở trên–trước–phải, trắng nhìn về phía bạn', eq(find(s23, 'DFL').pos, [1, 1, 1]) && facing(s23, [1, 1, 1], 'D') === 'F');
  const s25 = S(after('B25'));
  check('B25: thêm một góc (trắng–đỏ–xanh dương xong)', solvedRel(s25, 'DFL') && solvedRel(s25, 'DFR'));
  check('B26/B28: tầng trên hết góc trắng, bước một chưa xong', UP.every((p) => !atP(s25, p).st.some((t) => t.f === 'D')) && !layer1(s25));
  check('B28: góc trắng–cam–xanh lá đúng chỗ, trắng nhìn ra ngoài', placedRel(s25, 'DBR') && !solvedRel(s25, 'DBR'));
  const s28y = S(upTo(RANGE.B28[0] + 1));
  check('B28: xoay nửa vòng đưa góc ấy về dưới–trước–phải', eq(find(s28y, 'DBR').pos, [1, -1, 1]));
  const s28 = S(after('B28'));
  check('B29: nó lên ngay phía trên chỗ của nó, trắng nhìn sang phải', eq(find(s28, 'DBR').pos, [1, 1, 1]) && facing(s28, [1, 1, 1], 'D') === 'R');
  const s29 = S(after('B29'));
  check('B29/B30: đủ bốn góc trắng, mặt trắng xong', layer1(s29));
  check('B34/B35: số góc vàng đúng ở 4 nấc = 0 · 2 · 0 · 2', notchCounts(after('B29')).join(',') === '0,2,0,2');
  const s36 = S(after('B36'));
  check('B37: sau một lượt đổi góc, nấc đang cầm có đúng 1 góc đúng: vàng–đỏ–xanh lá ở trên–trước–trái', rightKeys(s36).length === 1 && rightKeys(s36)[0] === kk('UFR') && eq(find(s36, 'UFR').pos, [-1, 1, 1]));
  const s37 = S(after('B37'));
  check('B37: xoay cả khối đưa nó về trên–trước–phải', eq(find(s37, 'UFR').pos, [1, 1, 1]));
  const s38 = S(after('B38'));
  check('B38: cả bốn góc vàng đúng chỗ, mặt trắng vẫn xong', rightKeys(s38).length === 4 && layer1(s38));
  check('B43: mặt đỏ ở trước', fcol(s38).F === 'F');
  check('B43: hai góc bên trái đã ngửa vàng, đúng 2 góc ngửa', yellowUp(s38, [-1, 1, 1]) && yellowUp(s38, [-1, 1, -1]) && UP.filter((p) => yellowUp(s38, p)).length === 2);
  check('B43: góc trên–trước–phải vàng nhìn về phía bạn', facing(s38, [1, 1, 1], 'U') === 'F');
  const s44 = S(after('B44'));
  check('B45: sau bốn lượt, màu vàng đã ngửa lên', yellowUp(s44, [1, 1, 1]) && keyAt(s44, [1, 1, 1]) === keyAt(s38, [1, 1, 1]));
  check('B45: nhìn đáy chỉ còn một ô trắng', whiteDown(s44) === 1);
  const s47u = S(upTo(RANGE.B47[0] + 1));
  check('B47: trên sang trái đưa góc chưa xong cuối cùng tới trên–trước–phải, vàng nhìn sang phải', facing(s47u, [1, 1, 1], 'U') === 'R' && UP.filter((p) => !yellowUp(s47u, p)).length === 1);
  const s48 = S(after('B48'));
  check('B48: bốn ô trắng về đủ, mặt trắng lành lại', whiteDown(s48) === 4 && layer1(s48) && UP.every((p) => yellowUp(s48, p)));
  check('B48: khối mẫu đi tròn sáu lượt vòng dưới (4 + 2)', (ALL.join(' ').match(/R' D' R D/g) || []).length === 6);
  check('B48 [F10]: vòng dưới 6 lượt liền về như cũ', cornersSame(S(`(${VONG_DUOI})x6`), S('')));
  check('B49/B50: trên sang phải → sáu mặt liền màu', solvedCube(S(after('B49'))) && !solvedCube(s48));
  check('B09 [F10]: vòng nhỏ 6 lượt liền về như cũ', cornersSame(S(`(${VONG_NHO})x6`), S('')));
  const sB = S(DOI_GOC);
  check('B32: hết tám nước đổi góc, góc trên–trước–phải đúng chỗ cũ, đúng chiều', eq(find(sB, 'UFR').pos, [1, 1, 1]) && facing(sB, [1, 1, 1], 'U') === 'U');
  check('B32: ba góc kia đổi chỗ theo vòng tròn, tầng dưới không đổi', ['UFL', 'UBR', 'UBL'].every((k) => !eq(find(sB, k).pos, find(S(''), k).pos)) && DN.every((p) => solvedRel(sB, keyAt(sB, p))));
  check('Lời giải X1 không có nước lật khối (x, z) sau khi chọn góc mốc', !WANT.some((m) => 'xz'.includes(m[0])));
}

// ---------- thế khối minh họa (không phải khối X1), tìm và kiểm bằng máy ----------
const otherD = (s, keep) => ['DFR', 'DFL', 'DBR', 'DBL'].filter((k) => k !== keep).every((k) => solvedRel(s, k));
const DEMO = {};
// B14: khối rối có đúng một góc trắng úp xuống (nhìn đáy)
DEMO.rand = search('B14 khối rối, một ô trắng úp xuống', (a, s) => whiteDown(s) === 1 && !layer1(s), {min: 6, max: 8, seed: 11});
DEMO.randCorner = DN.map((p) => keyAt(S(DEMO.rand), p)).find((k) => { const s = S(DEMO.rand); return facing(s, find(s, k).pos, 'D') === 'D'; });
// B14: chưa có ô trắng úp xuống → lật khối (z2) thì có
DEMO.flip = search('B14 khối chưa có ô trắng úp xuống, ô trắng ngửa lên ở trên–trước–phải', (a, s) => whiteDown(s) === 0 && facing(s, [1, 1, 1], 'D') === 'U', {min: 4, max: 7, seed: 21, pre: 'z2'}); // R/U/F không chạm góc dưới–sau–trái: lật sẵn (z2) để góc ấy không còn ô trắng
DEMO.flipCorner = keyAt(S(DEMO.flip), [1, 1, 1]);
check('B14: lật khối (z2) → ô trắng ấy úp xuống', facing(S(`${DEMO.flip} z2`), find(S(`${DEMO.flip} z2`), DEMO.flipCorner).pos, 'D') === 'D');
// B19–B20: góc trắng–đỏ–xanh dương ở tầng trên, chưa ở trên chỗ của nó; tầng dưới còn lại đã xong
DEMO.find = search('B19 góc trắng ở tầng trên', (a, s) => find(s, 'DFL').pos[1] === 1 && !eq(find(s, 'DFL').pos, [-1, 1, 1]) && otherD(s, 'DFL') && UP.filter((p) => atP(s, p).st.some((t) => t.f === 'D')).length === 1, {min: 3, max: 6, seed: 5});
DEMO.findU = ['U', 'U2', "U'"].find((u) => eq(find(S(`${DEMO.find} ${u}`), 'DFL').pos, [-1, 1, 1]));
check('B19: xoay tầng trên đưa góc tới ngay trên chỗ của nó', !!DEMO.findU);
check('B20: xoay cả khối (mặt trái ra trước) đưa nó về trên–trước–phải', eq(find(S(`${DEMO.find} ${DEMO.findU} y'`), 'DFL').pos, [1, 1, 1]));
// B20: ba hướng của ô trắng ở trên–trước–phải → 1, 3, 5 lượt vòng nhỏ
const lap = (n) => Array(n).fill(VONG_NHO).join(' ');
DEMO.c = {R: lap(5), U: lap(3), F: lap(1)};
for (const [d, n, txt] of [['R', 1, 'nhìn sang phải'], ['U', 3, 'ngửa lên'], ['F', 5, 'nhìn về phía bạn']]) {
  const s = S(DEMO.c[d]);
  check(`B20: ô trắng ${txt} → ${n} lượt vòng nhỏ`, eq(find(s, 'DFR').pos, [1, 1, 1]) && facing(s, [1, 1, 1], 'D') === d && otherD(s, 'DFR') && layer1(S(`${DEMO.c[d]} ${lap(n)}`)));
}
// B26–B27: kẹt sai chiều (góc trắng đúng chỗ, trắng không úp) và đáy trắng hết nhưng mặt bên lệch
DEMO.twist = search('B26 kẹt sai chiều ở dưới–trước–phải', (a, s) => placedRel(s, 'DFR') && !solvedRel(s, 'DFR') && otherD(s, 'DFR') && UP.every((p) => !atP(s, p).st.some((t) => t.f === 'D')), {pool: ['R', "R'", 'U', "U'", 'R2', 'U2'], min: 4, max: 9, seed: 3});
DEMO.swap = "x2 R U R' U' R' F R2 U' R' U' R U R' F' x2";
{
  const s = S(DEMO.swap);
  check('B26: đáy trắng hết mà một mặt bên có hai ô dưới khác màu', whiteDown(s) === 4 && !layer1(s) && solvedRel(s, ANCHOR) && UP.every((p) => !atP(s, p).st.some((t) => t.f === 'D')));
  DEMO.swapBad = DN.map((p) => keyAt(s, p)).filter((k) => !solvedRel(s, k));
  const fr = [[-1, -1, 1], [1, -1, 1]].map((p) => atP(s, p).st.find((t) => eq(t.n, [0, 0, 1])).f);
  check('B26: lệch thấy được ở hàng dưới mặt trước', fr[0] !== fr[1]);
}
DEMO.stuckL = `y' ${DEMO.twist} y`;
{
  const s = S(DEMO.stuckL);
  check('B27: góc kẹt ở dưới–trước–trái, ba góc dưới kia đã xong', placedRel(s, 'DFL') && !solvedRel(s, 'DFL') && otherD(s, 'DFL') && solvedRel(s, ANCHOR));
  const s2 = S(`${DEMO.stuckL} y'`);
  check('B27: xoay cả khối đưa góc ấy về dưới–trước–phải', eq(find(s2, 'DFL').pos, [1, -1, 1]));
  check('B27: một lượt vòng nhỏ kéo nó lên tầng trên', find(S(`${DEMO.stuckL} y' ${VONG_NHO}`), 'DFL').pos[1] === 1);
}
// B33: nấc đang cầm không có 1 góc đúng; xoay tầng trên một nấc thì có đúng 1 góc; xoay cả khối + một lượt đổi góc là xong
DEMO.rule = (() => {
  for (const pre of ['', 'U', 'U2', "U'"])
    for (const a of [DOI_GOC, `${DOI_GOC} ${DOI_GOC}`, `y ${DOI_GOC} y'`, `y ${DOI_GOC} ${DOI_GOC} y'`, `y2 ${DOI_GOC} y2`, `y' ${DOI_GOC} y`, `y' ${DOI_GOC} ${DOI_GOC} y`])
      for (const post of ['U', 'U2', "U'"]) {
        const alg = `${pre} ${a} ${post}`.trim();
        const n = notchCounts(alg);
        if (n[0] === 4 || n[0] === 1 || n[1] !== 1) continue;
        const s1 = S(`${alg} U`);
        const k = rightKeys(s1)[0];
        const yy = ['y', 'y2', "y'"].find((y) => eq(find(S(`${alg} U ${y}`), k).pos, [1, 1, 1]));
        if (!yy) continue; // cần đúng một lần xoay cả khối để minh họa câu "Rồi xoay cả khối"
        if (rightKeys(S(`${alg} U ${yy} ${DOI_GOC}`)).length === 4) return {alg, y: yy, key: k, n0: n[0]};
      }
  throw new Error('Không tìm được thế khối cho B33');
})();
check('B33: nấc đang cầm không có 1 góc, xoay một nấc có đúng 1 góc, xoay cả khối + một lượt đổi góc là xong', true);
// B42: vàng nhìn phải → 2 lượt vòng dưới; nhìn về bạn → 4 lượt (vặn tại chỗ để minh họa)
DEMO.tw = {};
for (const [d, n] of [['R', 2], ['F', 4]]) {
  const by = [1, 2].find((x) => facing(R.twistCubie(S(''), 'UFR', x), [1, 1, 1], 'U') === d);
  const s = R.twistCubie(S(''), 'UFR', by);
  R.applyAlg(s, Array(n).fill(VONG_DUOI).join(' '));
  check(`B42: vàng nhìn ${d === 'R' ? 'sang phải' : 'về phía bạn'} → ${n} lượt vòng dưới`, !!by && yellowUp(s, [1, 1, 1]));
  DEMO.tw[d] = by;
}
// B41: giữa lượt, góc trắng tạm rời tầng dưới
DEMO.leave = R.key(S("R'").find((c) => c.st.length === 3 && c.st.some((t) => t.f === 'D') && c.pos[1] === 1));
check('B41: sau "phải xuống" có góc trắng lên tầng trên; trọn lượt thì khối nguyên màu chưa về như cũ (vẫn hợp lệ)', !!DEMO.leave);

// ---------- mô tả từng khối ----------
// Mỗi khối → danh sách cảnh con {start (khung tuyệt đối; cảnh đầu = c.s0), tpl, props, ost?, asset?, camera?, music?}
const okSets = (alg, us, start, gap) => {
  // ok theo từng nấc khi xoay tầng trên lần lượt: [{at, ok}]
  const out = [{at: 0, ok: rightKeys(S(alg))}];
  let cur = alg;
  us.forEach((u, i) => { cur = `${cur} ${u.m}`; out.push({at: u.at - start + gap, ok: rightKeys(S(cur))}); });
  return out;
};
const SPEC = {
  B01: (c) => {
    const at = c.f('viên cạnh') - c.s0 - 4, end = c.fe('còn lại') - c.s0 + 6;
    return [{start: c.s0, ...rub({setup: '', mini: {at, dur: end - at}, spin: 110, scale: 1.1, arrows: false, strip: false, hl: ['edges', 'centers'], hl_from: Math.max(0, at - 10), phases: [{at: at + Math.round((end - at) * 0.4), hl: []}, {at: c.f('hai nhân hai') - c.s0, ok: ['all']}], caption_from: c.f('hai nhân hai') - c.s0})}];
  },
  B02: (c) => [{start: c.s0, ...rub({setup: '', spin: 80, scale: 1.05, strip: false, stepbar: {labels: STEPS, from: c.f('tự giải xong') - c.s0}, caption_from: c.f('ba công thức') - c.s0})}],
  B03: (c) => [{start: c.s0, ...rub({panels: [
    {setup: '', label: 'Nguyên màu: xáo cùng 9 nước, giải cùng'},
    {setup: SCR, label: 'Đã rối sẵn: bỏ qua đoạn xáo', from: c.f('Khối đã rối sẵn') - c.s0},
  ], caption_from: c.f('Xáo cùng video') - c.s0})}],
  B04: (c) => {
    const t = c.f('Gần cuối');
    return [
      {start: c.s0, ...rub({setup: SCR, ...VIEW_DBL, pos: [0.42, 0.47], strip: false, hl: ['DBL'], hl_from: c.f('có một góc') - c.s0, tags: [{text: '?', at: [0.76, 0.45], size: 220, color: 'accent', from: c.f('có một góc') - c.s0}], caption_from: c.f('không hề nhúc nhích') - c.s0})},
      {start: t, ost: null, ...rub({setup: after('B44'), pos: [0.42, 0.47], bottom: true, spin: 40, strip: false, bad: ['layer:D'], tags: [{text: '?', at: [0.76, 0.45], size: 220, color: 'red'}]})},
    ];
  },
  B05: (c) => {
    const t = c.f('Vậy mặt đỏ');
    return [
      {start: c.s0, ...rub({setup: '', explode: 1, spin: 50, strip: false, hl: ['corners']})}, // chữ "không viên tâm" đã có ở tiêu đề
      {start: t, ost: null, ...rub({setup: SCR, pos: [0.42, 0.47], strip: false, tags: [{text: 'Mặt đỏ là mặt nào?', at: [0.5, 0.12], size: 56, color: 'red'}]})},
    ];
  },
  B06: (c) => {
    const y = c.f('xoay cả khối sang ngang') - c.s0;
    return [{start: c.s0, ...rub({setup: '', moves: [{m: 'y', at: y}, {m: "y'", at: y + 40}], strip: false, pos: [0.4, 0.47], tags: [
      {text: 'Trắng ở dưới', at: [0.8, 0.62], color: 'fg', size: 48, from: c.f('trắng ở dưới') - c.s0, to: y},
      {text: 'Vàng ở trên', at: [0.8, 0.3], color: 'accent', size: 48, from: c.f('vàng ở trên') - c.s0, to: y},
      {text: 'ĐƯỢC: xoay ngang', at: [0.8, 0.45], color: 'green', size: 52, from: y},
      {text: 'KHÔNG: lật ngược', at: [0.8, 0.62], color: 'red', size: 52, from: c.f('lật ngược') - c.s0},
    ]})}];
  },
  B07: (c) => {
    const mv = cube('', c.anchor([['R'], ["R'"], ['U'], ["U'"], ['L'], ["L'"], ["D'"], ['D']]), c.s0);
    return [{start: c.s0, ...rub({...mv, pos: [0.4, 0.47], big_move: {pos: [0.8, 0.5]}, move_names: NAMES, strip: false, tags: [{text: 'Luôn nhìn từ mặt trước', at: [0.5, 0.12], size: 46, color: 'accent', to: mv.moves[0].at}]})}];
  },
  B08: (c) => {
    const mv = cube('', c.anchor([["F'", 'trước ngược'], ['F2', 'xoay hai nấc']]), c.s0);
    return [{start: c.s0, ...rub({...mv, pos: [0.4, 0.47], big_move: {pos: [0.8, 0.5]}, move_names: NAMES, strip: false, tags: [{text: 'Hai lần = nửa vòng', at: [0.5, 0.12], size: 50, color: 'accent', from: c.f('Thêm chữ hai lần') - c.s0}]})}];
  },
  B09: (c) => {
    const t = c.f('Lặp đủ');
    const mv = cube('', c.anchor([['R'], ['U'], ["R'"], ["U'"]]), c.s0, t);
    const from = 4, to = c.f('Nhớ con số sáu') - t - 14;
    const step = (to - from) / 20;
    const rounds = [0, 1, 2, 3, 4].map((k) => Math.round(from + k * 4 * step));
    const six = c.f('Nhớ con số sáu') - t;
    return [
      {start: c.s0, ...rub({...mv, pos: [0.4, 0.47], big_move: {pos: [0.8, 0.5]}, move_names: NAMES, strip_label: 'Vòng nhỏ'})},
      {start: t, ...rub({setup: VONG_NHO, play: {alg: `(${VONG_NHO})x5`, from, to}, strip: false, pos: [0.33, 0.47], scale: 0.92, counter: {label: 'Lượt', at: rounds, from: 2, of: 6}, loop: {stops: 6, done: 1, at: rounds.map((r) => r + Math.round(step * 3)), pos: [0.76, 0.5], size: 0.25}, phases: [{at: to + 2, ok: ['all']}], tags: [{text: 'Nhớ: 6', at: [0.5, 0.12], size: 70, color: 'accent', from: six}], caption_from: 2})},
    ];
  },
  B10: (c) => {
    const g = (ph) => c.f(ph) - c.s0;
    const t = c.f('Ba công thức kia');
    const rows = [
      ['Vòng nhỏ', VONG_NHO, 'Vòng nhỏ'], ['Sang phải · sang trái', SANG_PHAI, null], ['Bánh mì kẹp', BANH_MI, null],
      ['Khớp cạnh', KHOP, null], ['Đổi góc', DOI_GOC, 'đổi góc'], ['Vòng dưới', VONG_DUOI, 'vòng dưới'],
    ];
    return [
      {start: c.s0, ...rub({cube: false, card: {title: 'Bài 3x3 của kênh: 6 công thức', layout: 'table', names: false, rows: rows.map(([label, alg, ph]) => ({label, alg, ...(ph ? {glow: [g(ph), t - c.s0]} : {})}))}})},
      {start: t, ost: null, ...rub({panels: [
        {setup: '', mini: false, hl: ['edges'], grey: 'rest', label: '3x3: 12 viên cạnh'},
        {setup: '', label: '2x2: không có viên cạnh', label_color: 'green', from: c.f('khối này không có') - t},
      ]})},
    ];
  },
  B11: (c) => {
    const t = c.f('Khối nguyên màu');
    const mv = cube('', c.x1, t);
    return [
      {start: c.s0, ost: null, ...rub({setup: SCR, pos: [0.5, 0.47], strip: false, tags: [{text: 'Khối đã rối: nhảy tới chương Góc mốc', at: [0.5, 0.12], size: 48, color: 'accent'}]})},
      {start: t, ost: c.ost, ...rub({...mv, pos: [0.4, 0.47], big_move: {pos: [0.8, 0.52]}, move_names: NAMES, strip_label: 'Xáo', counter: {label: 'Nước', at: mv.moves.map((x) => x.at), from: 1, of: 9}, caption_from: c.f('Năm nước đầu') - t, tags: [{text: 'Vàng trên\nĐỏ trước\nXanh lá phải', at: [0.79, 0.45], size: 48, color: 'fg', from: c.f('cầm vàng trên') - t, to: mv.moves[0].at - 6}]})},
    ];
  },
  B12: (c) => {
    const t = c.f('Xong');
    const mv = cube(c.before, c.x1, c.s0, t);
    return [
      {start: c.s0, ost: null, ...rub({...mv, pos: [0.4, 0.47], big_move: {pos: [0.8, 0.52]}, move_names: NAMES, strip_label: 'Xáo', counter: {label: 'Nước', at: mv.moves.map((x) => x.at), from: 6, of: 9}})},
      {start: t, ost: c.ost, ...rub({setup: c.after, scale: 1.08, strip: false, phases: [{at: c.f('hàng trên') - t, hl: ['at:-1,1,1', 'at:1,1,1']}, {at: c.f('hàng dưới') - t, hl: ['at:-1,-1,1', 'at:1,-1,1']}, {at: c.f('Không giống hình') - t, hl: []}], caption_from: c.f('Mặt trước của bạn') - t})},
    ];
  },
  B13: (c) => {
    const t = c.f('Suốt chín nước');
    const vi = c.f('Vì cả ba mặt') - t;
    return [
      {start: c.s0, ost: null, ...rub({setup: SCR, ...VIEW_DBL, strip: false, hl: ['DBL'], hl_from: c.f('nhìn góc dưới') - c.s0, tags: [{text: 'Góc dưới · sau · trái', at: [0.5, 0.12], size: 50, color: 'accent', from: c.f('nhìn góc dưới') - c.s0}]})},
      {start: t, ost: c.ost, ...rub({setup: '', ...VIEW_DBL, play: {alg: SCR, from: 4, to: c.f('trắng vẫn úp xuống') - t - 4}, arrows: false, strip: false, ok: ['DBL'], caption_from: c.f('không hề nhúc nhích') - t, tags: [
        {text: 'Trắng úp xuống · cam sau · xanh dương trái', at: [0.5, 0.2], size: 40, color: 'fg', from: c.f('trắng vẫn úp xuống') - t, to: vi},
        {text: 'Phải · trên · trước: không chạm tới', at: [0.5, 0.2], size: 40, color: 'accent', from: vi},
      ]})},
    ];
  },
  B14: (c) => {
    const t = c.f('Chưa có thì');
    const t3 = c.f('Góc ấy là góc mốc');
    const z = c.f('lật khối') - t;
    return [
      {start: c.s0, ...rub({setup: DEMO.rand, bottom: true, strip: false, phases: [{at: c.f('Chọn một góc') - c.s0, ok: [DEMO.randCorner]}]})},
      {start: t, ost: null, ...rub({setup: DEMO.flip, strip: false, hl: [DEMO.flipCorner], moves: [{m: 'z2', at: z, dur: 20}], arrows: false, tags: [{text: 'Lật khối: ô trắng xuống dưới', at: [0.5, 0.12], size: 48, color: 'accent', from: z}]})},
      {start: t3, ost: null, ...rub({setup: `${DEMO.flip} z2`, bottom: true, strip: false, ok: [DEMO.flipCorner], tags: [{text: 'Góc mốc: thay cho viên tâm', at: [0.5, 0.12], size: 50, color: 'green'}, {text: 'Hai ô bên = màu hai mặt bên', at: [0.5, 0.21], size: 42, color: 'fg', from: c.f('Hai ô màu bên') - t3}]})},
    ];
  },
  B15: (c) => {
    const t = c.f('Khối mẫu có sẵn');
    const t3 = c.f('vậy mặt trước đỏ');
    return [
      {start: c.s0, ...rub({setup: '', spin: 180, strip: false})}, // tiêu đề đã là "Mặt đối diện, màu đối diện"
      {start: t, ost: null, ...rub({setup: SCR, ...VIEW_DBL, strip: false, ok: ['DBL'], tags: [{text: 'Góc mốc của khối mẫu', at: [0.5, 0.12], size: 48, color: 'green'}, {text: 'Sau: cam · Trái: xanh dương', at: [0.5, 0.21], size: 44, color: 'fg', from: c.f('Mặt sau màu cam') - t}]})},
      {start: t3, ost: null, ...rub({setup: SCR, strip: false, tags: [{text: 'Trước: đỏ · Phải: xanh lá', at: [0.5, 0.12], size: 50, color: 'accent'}]})},
    ];
  },
  B16: (c) => {
    const t = c.f('Trên khối màu chuẩn');
    return [
      {start: c.s0, asset: IMG.table, camera: 'slow_zoom_in', ...rub({cube: false, strip: false, bg_dim: 0.05})}, // tiêu đề "Góc mốc như ghế đầu tiên" đã nói ý này
      {start: t, ost: null, ...rub({cube: false, card: {title: 'Khối màu chuẩn: màu đối diện', rows: [
        {text: 'Trắng ↔ Vàng', from: c.f('trắng đối diện vàng') - t},
        {text: 'Đỏ ↔ Cam', from: c.f('đỏ đối diện cam') - t},
        {text: 'Xanh lá ↔ Xanh dương', from: c.f('xanh lá đối diện') - t},
      ]}})},
    ];
  },
  B17: (c) => {
    const t = c.f('Video nói vàng');
    return [
      {start: c.s0, ...rub({setup: '', explode: 1, explode_in: false, spin: 60, strip: false, tags: [{text: 'Không viên nào có cả trắng lẫn vàng', at: [0.5, 0.12], size: 46, color: 'accent', from: c.f('hai màu không bao giờ') - c.s0}]})},
      {start: t, ost: c.ost, ...rub({panels: [
        {setup: '', hl: ['layer:U'], label: 'Video nói: vàng'},
        {setup: '', colors: {U: '#1D5FD9', L: '#FFD21F'}, hl: ['layer:U'], label: 'Khối của bạn: màu đối diện trắng', from: c.f('bạn hiểu là') - t},
      ], caption_from: 2})},
    ];
  },
  B18: (c) => [{start: c.s0, ...rub({panels: [
    {setup: '', bottom: true, hl: ['layer:D'], grey: 'rest', label: 'Mặt dưới trắng hết', from: c.f('mặt dưới trắng hết') - c.s0},
    {setup: '', hl: ['layer:D'], grey: 'rest', label: 'Hàng dưới mỗi mặt: hai ô cùng màu', from: c.f('hàng dưới mỗi mặt') - c.s0},
  ], stepbar: {labels: STEPS, active: 1}})}],
  B19: (c) => {
    const u = c.f('Xoay tầng trên') - c.s0;
    return [{start: c.s0, ...rub({setup: DEMO.find, strip: false, pos: [0.4, 0.47], hl: ['DFL'], hl_from: c.f('tìm một góc') - c.s0, moves: R.tokens(DEMO.findU).map((m, i) => ({m, at: u + 6 + i * 14})), phases: [{at: c.f('ở tầng dưới') - c.s0, hl: ['DFL', 'at:-1,-1,1']}, {at: u + 30, hl: ['DFL']}], tags: [
      {text: 'Trắng · đỏ · xanh dương', at: [0.8, 0.3], size: 44, color: 'fg', from: c.f('Hai màu ngoài trắng') - c.s0},
      {text: 'Chỗ: giữa mặt đỏ\nvà mặt xanh dương', at: [0.8, 0.55], size: 44, color: 'accent', from: c.f('ở tầng dưới') - c.s0},
    ]})}];
  },
  B20: (c) => {
    const t = c.f('Ô trắng nhìn sang phải');
    const y = c.f('xoay cả khối') - c.s0;
    const a = c.anchor([['R'], ['U'], ["R'"], ["U'"]]);
    const mv = cube(`${DEMO.find} ${DEMO.findU}`, [{m: "y'", at: c.s0 + y}, ...a], c.s0, t);
    return [
      {start: c.s0, ...rub({...mv, pos: [0.4, 0.47], strip_label: 'Vòng nhỏ', big_move: {pos: [0.8, 0.52]}, move_names: NAMES, hl: ['DFL']})},
      {start: t, ost: c.ost, ...rub({panels: [
        {setup: DEMO.c.R, hl: ['DFR'], grey: 'rest', label: 'Nhìn phải: 1 lượt', from: 0},
        {setup: DEMO.c.U, hl: ['DFR'], grey: 'rest', label: 'Ngửa lên: 3 lượt', from: c.f('Ô trắng ngửa lên') - t},
        {setup: DEMO.c.F, hl: ['DFR'], grey: 'rest', label: 'Nhìn về bạn: 5 lượt', from: c.f('Ô trắng nhìn về phía bạn') - t},
      ], caption_from: 2})},
    ];
  },
  B21: (c) => {
    const t = c.f('Khối mẫu');
    return [
      {start: c.s0, ...rub({panels: [
        {setup: '', bottom: true, hl: ['layer:D'], grey: 'rest', label: 'Đáy trắng hết?'},
        {setup: '', hl: ['layer:D'], grey: 'rest', label: 'Hàng dưới cùng màu?'},
      ], tags: [{text: 'Chưa đủ: tìm góc trắng kế tiếp', at: [0.5, 0.12], size: 46, color: 'accent', from: c.f('Chưa đủ') - c.s0}]})},
      {start: t, ost: c.ost, ...rub({setup: SCR, strip: false, pos: [0.4, 0.47], hl: ['DFR'], phases: [{at: c.f('ngay phía trên') - t, hl: ['DFR', 'at:1,-1,1']}], caption_from: c.f('trắng ngửa lên') - t})},
    ];
  },
  B26: (c) => [{start: c.s0, ...rub({panels: [
    {setup: DEMO.twist, bad: ['DFR'], label: 'Sai chiều: trắng không úp xuống', from: c.f('sai chỗ hoặc sai chiều') - c.s0},
    {setup: DEMO.swap, bad: DEMO.swapBad, label: 'Đáy trắng hết, mặt bên lệch', from: c.f('Kể cả khi') - c.s0},
  ], tags: [{text: 'Tầng trên hết góc trắng → kẹt', at: [0.5, 0.12], size: 48, color: 'red'}]})}],
  B27: (c) => {
    const t = c.f('Gỡ thế này');
    const y = c.f('Xoay cả khối') - t;
    const v = c.f('Một lượt vòng nhỏ') - t;
    return [
      {start: c.s0, tpl: 'stat_callout', ost: null, props: {value_text: '1/3', label: 'khối xáo ngẫu nhiên gặp chỗ kẹt ở bước một', source: 'Máy của kênh: 100.000 khối xáo ngẫu nhiên, giải đúng cách trong video (F12)', fact_id: 'F12'}},
      {start: t, ost: c.ost, ...rub({setup: DEMO.stuckL, strip_label: 'Vòng nhỏ', pos: [0.4, 0.47], moves: [{m: "y'", at: y}, ...spaced(VONG_NHO, v + 4, 10)], phases: [{at: 0, hl: []}, {at: c.f('tìm góc dưới bị sai') - t, bad: ['DFL']}, {at: v + 44, bad: [], hl: ['DFL']}], tags: [{text: 'Rồi tìm lại chỗ, làm như thường', at: [0.5, 0.12], size: 46, color: 'accent', from: c.f('rồi tìm lại') - t}], caption_from: v})},
    ];
  },
  B30: (c) => [{start: c.s0, ...rub({panels: [
    {setup: c.before, bottom: true, hl: ['layer:D'], grey: 'rest', label: 'Mặt dưới trắng hết', label_color: 'green'},
    {setup: c.before, hl: ['layer:D'], grey: 'rest', label: 'Hàng dưới mỗi mặt cùng màu', label_color: 'green', from: c.f('hàng dưới mỗi mặt') - c.s0},
  ], stepbar: {labels: STEPS, active: 1, done: 1, done_at: c.f('Hình kiểm tra') - c.s0}, tags: [{text: 'Lưu video lại', at: [0.5, 0.12], size: 52, color: 'accent', from: c.f('Lưu video') - c.s0}]})}],
  B31: (c) => {
    const t = c.f('Góc vàng đúng chỗ khi');
    const t3 = c.f('Khối mẫu sắp gặp');
    return [
      {start: c.s0, ...rub({setup: c.before, top2d: 'all', strip: false, hl: ['layer:U'], stepbar: {labels: STEPS, active: 2, done: 1}})},
      {start: t, ost: null, ...rub({setup: '', twist: [{c: 'UFR', by: 1}], strip: false, pos: [0.4, 0.47], hl: ['UFR'], phases: [{at: c.f('góc bên dưới') - t, hl: ['UFR', 'DFR']}], tags: [{text: 'Vàng · đỏ · xanh lá', at: [0.8, 0.32], size: 44, color: 'accent', from: c.f('hai màu ngoài vàng') - t}, {text: 'Trắng · đỏ · xanh lá', at: [0.8, 0.62], size: 44, color: 'fg', from: c.f('góc bên dưới') - t}, {text: 'Cặp đỏ + xanh lá trùng: đúng chỗ', at: [0.5, 0.12], size: 44, color: 'green', from: c.f('góc bên dưới') - t + 20}]})},
      {start: t3, ost: null, ...rub({setup: c.before, top2d: 'all', strip: false, tags: [{text: '?', at: [0.5, 0.15], size: 160, color: 'red'}]})},
    ];
  },
  B32: (c) => {
    const t = c.f('Hết tám nước');
    const a = c.anchor(R.tokens(DOI_GOC).map((m) => [m])).map((x) => x.at - c.s0);
    const sB = S(DOI_GOC);
    const arrows = ['UFL', 'UBR', 'UBL'].map((k) => { const p0 = find(S(''), k).pos, p1 = find(sB, k).pos; return [[p0[0], p0[2]], [p1[0], p1[2]]]; });
    return [
      {start: c.s0, ...rub({cube: false, move_names: NAMES, card: {title: 'Đổi góc', rows: [{label: 'Nửa đầu', alg: "U R U' L'", at: a.slice(0, 4)}, {label: 'Nửa sau', alg: "U R' U' L", at: a.slice(4)}]}})},
      {start: t, ost: c.ost, ...rub({setup: '', play: {alg: DOI_GOC, from: 2, to: 44}, strip_label: 'Đổi góc', top2d: 'all', top2d_arrows: arrows, phases: [{at: 46, ok: ['at:1,1,1']}, {at: c.f('Ba góc kia') - t, ok: ['at:1,1,1'], hl: ['UFL', 'UBR', 'UBL']}], caption_from: c.f('Ba góc kia') - t})},
    ];
  },
  B33: (c) => {
    const D = DEMO.rule;
    const u = c.f('từng nấc') - c.s0;
    const one = c.f('Gặp nấc đúng một góc') - c.s0;
    const y = c.f('Rồi xoay cả khối') - c.s0;
    const b = c.f('làm đổi góc') - c.s0;
    const moves = [{m: 'U', at: u}, ...(D.y ? [{m: D.y, at: y}] : []), ...spaced(DOI_GOC, b + 4, 6)];
    const endB = b + 4 + 8 * 6;
    return [{start: c.s0, ...rub({setup: D.alg, moves, strip_label: 'Đổi góc', strip_from: D.y ? 2 : 1, top2d: 'all', phases: [
      {at: 0, ok: rightKeys(S(D.alg))},
      {at: u + 10, ok: rightKeys(S(`${D.alg} U`))},
      {at: one, ok: [D.key], hl: [D.key]},
      {at: endB + 2, ok: UP.map((p) => keyAt(S(`${D.alg} U ${D.y} ${DOI_GOC}`), p)), hl: []},
    ], tags: [
      {text: `Nấc đang cầm: ${D.n0} góc`, at: [0.5, 0.12], size: 46, color: 'fg', to: u + 10},
      {text: 'Xoay một nấc: 1 góc → dừng', at: [0.5, 0.12], size: 46, color: 'accent', from: u + 10, to: endB},
      {text: 'Chưa xong thì thêm một lượt', at: [0.5, 0.12], size: 46, color: 'accent', from: Math.max(endB, c.f('Chưa xong') - c.s0)},
    ], caption_from: one})}];
  },
  B34: (c) => {
    const us = c.anchor([['U', 'Trên sang trái'], ['U', 'Lần nữa'], ['U', 'Lần nữa'], ['U', 'Lần nữa']]);
    const base = c.before;
    const sets = okSets(base, us, c.s0, 10);
    const n = sets.map((x) => x.ok.length);
    check('B34: số góc đúng sau từng nước thử = 0 · 2 · 0 · 2 · 0', n.join(',') === '0,2,0,2,0');
    const lab = ['Nấc đầu: 0 góc', '2 góc', '0 góc', '2 góc', 'Về nấc đầu'];
    return [{start: c.s0, ...rub({setup: base, moves: us.map((x) => ({m: x.m, at: x.at - c.s0})), top2d: 'all', strip: false, phases: sets.map((x) => ({at: x.at, ok: x.ok})), tags: sets.map((x, i) => ({text: lab[i], at: [0.5, 0.12], size: 50, color: x.ok.length ? 'green' : 'red', from: x.at, to: sets[i + 1] ? sets[i + 1].at : 1e9}))})}];
  },
  B35: (c) => {
    const t = c.f('Máy xáo thử');
    return [
      {start: c.s0, ...rub({setup: c.before, top2d: 'all', strip: false, tags: [{text: '0 · 2 · 0 · 2', at: [0.5, 0.12], size: 70, color: 'red'}]})}, // "Không nấc nào có 1 góc" = tiêu đề
      {start: t, tpl: 'stat_callout', ost: null, props: {value_text: '1/6', label: 'khối xáo ngẫu nhiên gặp kiểu “không nấc nào có một góc đúng”', source: 'Máy của kênh: 100.000 khối xáo ngẫu nhiên, giải đúng cách trong video (F12)', fact_id: 'F12'}},
    ];
  },
  B39: (c) => {
    const t = c.f('Cuối video');
    return [
      {start: c.s0, ...rub({setup: c.before, top2d: 'all', strip: false, ok: ['layer:U'], stepbar: {labels: STEPS, active: 2, done: 2, done_at: c.f('Hình kiểm tra') - c.s0}, tags: [{text: 'Vàng ngửa hay chưa: kệ', at: [0.5, 0.12], size: 46, color: 'accent', from: c.f('Màu vàng ngửa') - c.s0}]})},
      {start: t, ost: null, ...rub({setup: '', twist: [{c: 'UFR', by: 1}], spin: 40, strip: false, pos: [0.42, 0.47], bad: ['UFR'], tags: [{text: '?', at: [0.76, 0.45], size: 220, color: 'red'}]})},
    ];
  },
  B40: (c) => [{start: c.s0, ...rub({setup: c.before, top2d: 'all', strip: false, stepbar: {labels: STEPS, active: 3, done: 2}, tags: [{text: 'Hai luật', at: [0.5, 0.12], size: 56, color: 'red', from: c.f('Bước này có hai luật') - c.s0}]})}],
  B41: (c) => {
    const t = c.f('Giữa lượt');
    const a = c.anchor(R.tokens(VONG_DUOI).map((m) => [m])).map((x) => x.at - c.s0);
    return [
      {start: c.s0, ...rub({cube: false, move_names: NAMES, card: {rows: [
        {text: 'Luật 1: chọn góc đầu, rồi cầm yên khối', from: c.f('Luật một') - c.s0},
        {text: 'Luật 2: mỗi lượt trọn 4 nước', from: c.f('Luật hai') - c.s0},
        {label: 'Vòng dưới', alg: VONG_DUOI, at: a, from: a[0] - 6},
      ]}})},
      {start: t, ost: null, ...rub({setup: '', moves: spaced(VONG_DUOI, 6, 16), strip_label: 'Vòng dưới', pos: [0.4, 0.47], hl: [DEMO.leave], tags: [{text: 'Góc trắng tạm lên: bình thường', at: [0.5, 0.12], size: 46, color: 'green', from: 20}]})},
    ];
  },
  B42: (c) => [{start: c.s0, ...rub({panels: [
    {setup: '', twist: [{c: 'UFR', by: DEMO.tw.R}], hl: ['UFR'], label: 'Vàng nhìn phải: 2 lượt', from: c.f('nhìn sang phải') - c.s0},
    {setup: '', twist: [{c: 'UFR', by: DEMO.tw.F}], hl: ['UFR'], label: 'Vàng nhìn về bạn: 4 lượt', from: c.f('nhìn về phía bạn') - c.s0},
  ], tags: [{text: 'Xong một góc → chỉ xoay tầng trên → góc kế tiếp', at: [0.5, 0.135], size: 42, color: 'accent', from: c.f('Xong một góc') - c.s0}]})}],
  B45: (c) => {
    const t = c.f('Giờ nhìn đáy');
    const s = S(c.before);
    const white = DN.filter((p) => facing(s, p, 'D') === 'D').map(at3);
    const notWhite = DN.filter((p) => facing(s, p, 'D') !== 'D').map(at3);
    return [
      {start: c.s0, music: 'low', ...rub({setup: c.before, top2d: 'all', strip: false, ok: [keyAt(s, [1, 1, 1])]})},
      // chữ "Đừng sửa!" hiện bằng dấu đỏ lớn, không lặp ở góc tiêu đề
      {start: t, ost: null, music: 'off', ...rub({setup: c.before, bottom: true, strip: false, pos: [0.5, 0.45], phases: [{at: c.f('chỉ còn một ô trắng') - t, bad: notWhite, ok: white}], tags: [{text: 'Đừng sửa!', at: [0.5, 0.15], size: 110, color: 'red', solid: true, from: c.f('Đừng') - t}], caption_from: c.f('Đừng') - t})},
    ];
  },
  B46: (c) => [{start: c.s0, music: 'low', ...rub({setup: c.before, strip: false, pos: [0.4, 0.47], ok: [keyAt(S(c.before), [1, 1, 1])], tags: [{text: 'Mặt trắng chờ góc cuối', at: [0.78, 0.6], size: 44, color: 'fg', from: c.f('mặt trắng chỉ đang chờ') - c.s0}]})}],
  B47: (c) => {
    const mv = cube(c.before, c.x1, c.s0);
    const last = keyAt(S(upTo(RANGE.B47[0] + 1)), [1, 1, 1]);
    return [{start: c.s0, music: 'low', ...rub({...mv, top2d: 'all', strip_label: 'Vòng dưới', strip_from: 1, counter: {label: 'Lượt', at: [mv.moves[1].at], from: 1, of: 2}, hl: [last], caption_from: c.f('Màu vàng nhìn sang phải') - c.s0})}];
  },
  B48: (c) => {
    const t = c.f('Nhớ con số sáu');
    const mv = cube(c.before, c.x1, c.s0, t);
    const lp = c.f('đi tròn') - t;
    return [
      {start: c.s0, ost: null, music: 'low', ...rub({...mv, top2d: 'all', strip_label: 'Vòng dưới', counter: {label: 'Lượt', at: [mv.moves[0].at], from: 2, of: 2}, phases: [{at: c.f('Bốn ô trắng về đủ') - c.s0, ok: ['layer:D']}]})},
      {start: t, ost: c.ost, music: 'low', ...rub({setup: c.after, pos: [0.3, 0.5], scale: 0.85, strip: false, ok: ['layer:D'], loop: {stops: 6, done: 0, at: [lp, lp + 8, lp + 16, lp + 24, lp + 44, lp + 52], pos: [0.73, 0.5], size: 0.26}, caption_from: c.f('bốn cộng hai') - t})},
    ];
  },
  B50: (c) => {
    const t = c.f('Sáu mặt liền màu') - c.s0;
    return [{start: c.s0, ...rub({setup: c.before, strip: false, spin: 360, spin_from: 0, ok: ['all'], ok_from: t, confetti_at: t, caption_from: t, stepbar: {labels: STEPS, active: 3, done: 2, done_at: t}})}];
  },
  B51: (c) => [{start: c.s0, ...rub({setup: '', twist: [{c: 'UFR', by: 1}], spin: 40, strip: false, pos: [0.42, 0.47], phases: [{at: c.f('bảy góc đều đúng') - c.s0, ok: ['UFL', 'UBR', 'UBL', 'DFR', 'DFL', 'DBR', 'DBL']}, {at: c.f('chỉ một góc') - c.s0, bad: ['UFR']}], caption_from: c.f('chỉ một góc') - c.s0})}],
  B52: (c) => {
    const t = c.f('Lệch hơn một góc');
    const pop = c.f('tháo riêng') - c.s0;
    return [
      {start: c.s0, ...rub({setup: '', twist: [{c: 'UFR', by: 1}], strip: false, pos: [0.45, 0.47], bad: ['UFR'], pop: {c: 'UFR', at: pop, dur: 46, fix: 2}, phases: [{at: pop + 46, bad: [], ok: ['all']}]})}, // tiêu đề đã là "Tháo góc, lắp đúng chiều"
      {start: t, ost: null, ...rub({panels: [
        {setup: after('B29'), hl: ['layer:D'], grey: 'rest', label: 'Hình kiểm tra bước 1'},
        {setup: after('B38'), top2d: 'all', label: 'Hình kiểm tra bước 2'},
        {setup: '', ok: ['all'], label: 'Sáu mặt liền màu'},
      ], tags: [{text: 'Lệch hơn một góc: quay lại hình kiểm tra', at: [0.5, 0.12], size: 44, color: 'red'}]})},
    ];
  },
  B53: (c) => {
    const g = (ph) => c.f(ph) - c.s0;
    const rows = [['Bước 1 · Vòng nhỏ', VONG_NHO, 'vòng nhỏ', 'đổi góc'], ['Bước 2 · Đổi góc', DOI_GOC, 'đổi góc', 'vòng dưới'], ['Bước 3 · Vòng dưới', VONG_DUOI, 'vòng dưới', null]];
    return [{start: c.s0, ost: null, ...rub({cube: false, card: {title: '3 công thức · chụp lại để dành', layout: 'table', names: false, rows: rows.map(([label, alg, a, b]) => ({label, alg, glow: [g(a), b ? g(b) : g(a) + 60]}))}})}];
  },
  B54: (c) => {
    const t = c.f('Video ấy');
    return [
      {start: c.s0, ...rub({cube: false, card: {title: 'Thêm 3 công thức là giải được 3x3', layout: 'table', names: false, rows: [
        {label: 'Sang phải · sang trái', alg: SANG_PHAI, from: c.f('sang phải và sang trái') - c.s0},
        {label: 'Bánh mì kẹp', alg: BANH_MI, from: c.f('bánh mì kẹp') - c.s0},
        {label: 'Khớp cạnh', alg: KHOP, from: c.f('khớp cạnh') - c.s0},
      ]}})},
      {start: t, tpl: 'outro_cta', ost: null, camera: 'slow_zoom_out', props: {cta_text: 'Giờ thử khối 3x3!', next_video_hint: 'Bài giải 3x3: video bên trái', end_screen_layout: 'video_left_subscribe_right'}},
    ];
  },
};
// khối X1 có nước: dựng từ X1SCENE
const X1SCENE = {
  B22: {hl: ['DFR'], strip_label: 'Vòng nhỏ', counter: 'Lượt', per: 4, of: 3, ok_end: ['DFR']},
  B23: {hl: ['DFL'], hl_at: ['ngay phía trên', ['DFL', 'at:-1,-1,1']], hl2_at: ['Xoay cả khối', ['DFL']]},
  B24: {hl: ['DFL'], strip_label: 'Vòng nhỏ', counter: 'Lượt', per: 4, of: 5},
  B25: {hl: ['DFL'], strip_label: 'Vòng nhỏ', counter: 'Lượt', per: 4, of: 5, from: 4, ok_at: ['Thêm một góc', ['DFL', 'DFR']]},
  B28: {bad: ['DBR'], strip_label: 'Vòng nhỏ', tag: ['Góc kẹt ở phía sau', 'Khối mẫu', 'Xoay cả khối']},
  B29: {hl: ['DBR'], strip_label: 'Vòng nhỏ', ok_at: ['Đủ bốn góc trắng', ['layer:D']]},
  B36: {top2d: 'all', strip_label: 'Đổi góc'}, // tiêu đề đã là "Nấc 0 góc: đổi góc một lượt"
  B37: {top2d: 'all', ok_at: ['chỉ có một góc đúng', [kk('UFR')]]},
  B38: {top2d: 'all', strip_label: 'Đổi góc', ok_at: ['Cả bốn góc vàng', ['layer:U']]},
  B43: {top2d: 'all', strip_label: 'Vòng dưới', counter: 'Lượt', per: 4, of: 4, music: 'low', ok_at: ['Hai góc bên trái', 'LEFTUP'], hl_at: ['Góc trên, trước', ['at:1,1,1']]},
  B44: {top2d: 'all', strip_label: 'Vòng dưới', counter: 'Lượt', per: 4, of: 4, from: 2, music: 'low', hl: ['CORNER43']},
  B49: {top2d: 'all', big_move: true, music: 'low', ok_end: ['all']},
};
// cảnh tĩnh: hết (mọi khối X1 tĩnh đã có SPEC riêng)
function x1Scene(c, o) {
  const mv = cube(c.before, c.x1, c.s0);
  const props = {...mv};
  const c43 = keyAt(S(after('B38')), [1, 1, 1]);
  const sub = (arr) => arr.map((k) => (k === 'CORNER43' ? c43 : k));
  if (o.hl) props.hl = sub(o.hl);
  if (o.bad) props.bad = o.bad;
  if (o.top2d) props.top2d = o.top2d;
  if (o.strip_label) props.strip_label = o.strip_label;
  if (o.music) props.music = o.music;
  if (o.big_move) Object.assign(props, {big_move: {pos: [0.8, 0.52]}, move_names: NAMES});
  const phases = [];
  if (o.ok_at) {
    let keys = o.ok_at[1];
    if (keys === 'LEFTUP') keys = [[-1, 1, 1], [-1, 1, -1]].map((p) => keyAt(S(c.before), p));
    phases.push({at: c.f(o.ok_at[0]) - c.s0, ok: keys});
  }
  if (o.hl_at) phases.push({at: c.f(o.hl_at[0]) - c.s0, hl: o.hl_at[1]});
  if (o.hl2_at) phases.push({at: c.f(o.hl2_at[0]) - c.s0, hl: o.hl2_at[1]});
  if (o.ok_end) phases.push({at: mv.moves[mv.moves.length - 1].at + 12, ok: sub(o.ok_end)});
  if (phases.length) props.phases = phases.sort((a, b) => a.at - b.at);
  if (o.counter) {
    const at = [];
    for (let i = 0; i < mv.moves.length; i += o.per) at.push(mv.moves[i].at);
    props.counter = {label: o.counter, at, of: o.of, from: o.from ?? 1};
  }
  if (o.tag) props.tags = [{text: o.tag[0], at: [0.5, 0.12], size: 46, color: 'accent', from: c.f(o.tag[1]) - c.s0, to: o.tag[2] ? c.f(o.tag[2]) - c.s0 : 1e9}];
  return [{start: c.s0, ost: c.ost, music: o.music, ...rub(props)}];
}

// ---------- tiếng động: [cụm từ, tên tiếng, dB] — tạo sau G3 (lấy lại bộ tiếng của ep32) ----------
const SFX = {
  B01: ['viên cạnh', 'whoosh', -18],
  B30: ['Hình kiểm tra', 'ding', -12], B39: ['Hình kiểm tra', 'ding', -12],
  B45: ['Đừng', 'buzz', -14],
  B50: ['Sáu mặt liền màu', 'tada', -10],
  B52: ['tháo riêng', 'pop', -10],
};
const SFX_DONE = [];
// ---------- dựng ----------
const CHAPTER_TITLE = {
  B05: 'Làm quen\n8 viên góc, tên các nước', B11: 'Xáo khối giống hệt video', B14: 'Góc mốc\nthay cho viên tâm', B18: 'Bước 1\nMặt trắng',
  B31: 'Bước 2\nGóc vàng về đúng chỗ', B40: 'Bước 3\nXoay góc vàng', B51: 'Khối không giải được\nvà 3 công thức',
};
const TEXT_ONLY = {kind: 'text_only', generator: 'none', file: null, status: 'generated', negative_prompt: null, aspect_ratio: '16:9', source_license: null};
const out = [];
const nextB = (b) => `B${String(Number(b.slice(1)) + 1).padStart(2, '0')}`;
for (const scene of sb.scenes) {
  const b = scene.script_ref;
  const c = ctx(b, scene);
  let subs;
  if (SPEC[b]) subs = SPEC[b](c);
  else if (X1SCENE[b]) subs = x1Scene(c, X1SCENE[b]);
  else throw new Error(`${b}: chưa có mô tả cảnh`);
  if (subs[0].start !== c.s0) throw new Error(`${b}: cảnh con đầu phải bắt đầu ở đầu khối`);
  // thẻ chương nằm trong khoảng lặng trước chương sau
  const nb = nextB(b);
  if (CHAPTER_TITLE[nb]) {
    let cs = c.last + 4;
    if (c.e0 - cs > 60) cs = c.e0 - 60;
    if (c.e0 - cs < 30) throw new Error(`${b}: khoảng lặng trước chương ${nb} chỉ ${c.e0 - cs} khung`);
    if (ROWS[nb].chapter === ROWS[b].chapter) throw new Error(`${nb}: không phải đầu chương`);
    subs.push({start: cs, tpl: 'chapter_card', ost: null, chapter: ROWS[nb].chapter, transition: 'crossfade', props: {title: CHAPTER_TITLE[nb], wipe_out: false}});
  }
  subs.forEach((sub, i) => {
    const end = subs[i + 1]?.start ?? c.e0;
    if (end - sub.start < 15) throw new Error(`${b}: cảnh con ${i} quá ngắn (${end - sub.start} khung)`);
    const words = c.W.filter((w) => w.start_frame >= sub.start && w.start_frame < end).map((w) => w.text).join(' ');
    const isImg = !!sub.asset;
    let sfx = null;
    if (sub.tpl === 'chapter_card') sfx = {name: 'whoosh', offset_frames: 0, gain_db: -16};
    else if (SFX[b]) {
      const fr = c.f(SFX[b][0]);
      if (fr >= sub.start && fr < end) { sfx = {name: SFX[b][1], offset_frames: fr - sub.start, gain_db: SFX[b][2]}; SFX_DONE.push(b); }
    }
    const props = {...sub.props};
    if (sub.music && !props.music) props.music = sub.music;
    if (sub.tpl === 'rubik_cube') {
      // phụ đề hạ xuống dưới khối, khối lớn nâng lên để không bị chữ đè
      if (props.subtitle_y === undefined) props.subtitle_y = 0.87;
      if (Array.isArray(props.pos) && props.pos[1] > 0.45 && (props.scale ?? 1) >= 0.8) props.pos = [props.pos[0], 0.45];
    }
    const ostShown = sub.ost !== undefined ? sub.ost : i === 0 ? c.ost : null;
    if (ostShown && Array.isArray(props.tags)) {
      // tiêu đề góc trên trái chiếm tới y≈0.12: thẻ chữ ở trên cùng hạ xuống 0.2 để không đè
      props.tags = props.tags.map((g) => (g.at && g.at[1] < 0.17 ? {...g, at: [g.at[0], 0.2]} : g));
    }
    out.push({
      ...scene,
      scene_id: `${scene.scene_id}${String.fromCharCode(97 + i)}`,
      chapter: sub.chapter ?? scene.chapter,
      start_frame: sub.start,
      duration_frames: end - sub.start,
      template_type: sub.tpl,
      template_props: props,
      voice_text: sub.tpl === 'chapter_card' ? '' : words,
      on_screen_text: sub.ost !== undefined ? sub.ost : i === 0 ? c.ost : null,
      visual_asset_prompt: isImg ? sub.asset.prompt : null,
      asset: isImg ? {kind: 'ai_image', generator: 'other', file: sub.asset.file, ...(fs.existsSync(path.join(EP, sub.asset.file)) ? {status: 'generated', source_license: 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu'} : {status: 'todo', source_license: null}), negative_prompt: NEG, aspect_ratio: '16:9'} : {...TEXT_ONLY},
      camera_motion: sub.camera ?? (sub.tpl === 'outro_cta' ? 'slow_zoom_out' : 'static'),
      sfx_cue: sfx,
      transition_in: sub.transition ?? 'cut',
      notes: i === 0 ? scene.notes : `${b} (tiếp)`,
    });
  });
}
// cảnh đầu mỗi chương vào bằng crossfade sau thẻ chương
out.forEach((s, i) => { if (i && out[i - 1].template_type === 'chapter_card') s.transition_in = 'crossfade'; });
// mỗi tiếng trong SFX phải gắn đúng một cảnh
for (const b of Object.keys(SFX)) if (SFX_DONE.filter((x) => x === b).length !== 1) throw new Error(`${b}: tiếng động không gắn được`);
// dải chữ cái mang nhãn công thức chỉ được hiện đúng công thức đó (lặp nguyên lượt) — người xem chép theo dải
{
  const ALG_OF = {'Vòng nhỏ': VONG_NHO, 'Đổi góc': DOI_GOC, 'Vòng dưới': VONG_DUOI};
  const bad = [];
  for (const s of out) {
    const p = s.template_props;
    if (s.template_type !== 'rubik_cube' || !ALG_OF[p.strip_label] || p.strip === false) continue;
    const seq = p.play ? p.play.alg : (p.moves ?? []).filter((m, i) => i >= (p.strip_from ?? 0) && !/^[xyz]/.test(m.m)).map((m) => m.m).join(' ');
    const a = ALG_OF[p.strip_label];
    if (!seq || seq.split(a).join('').trim() !== '' || !seq.startsWith(a)) bad.push(`${s.scene_id} "${p.strip_label}": ${seq}`);
  }
  check(`Dải chữ cái "Vòng nhỏ/Đổi góc/Vòng dưới" chỉ chứa đúng công thức${bad.length ? ' — lệch: ' + bad.join('; ') : ''}`, bad.length === 0);
}
// tổng khung không đổi
const tot = out.reduce((a, s) => a + s.duration_frames, 0);
if (tot !== sb.audio.total_frames) throw new Error(`Tổng khung ${tot} ≠ ${sb.audio.total_frames}`);
sb.scenes = out;
if (fs.existsSync(path.join(EP, 'assets/music/bed.wav'))) sb.audio.music_file = 'assets/music/bed.wav';
sb.gate.notes = '';
fs.writeFileSync(sbPath, JSON.stringify(sb, null, 2) + '\n');
fs.writeFileSync(path.join(__dirname, 'demo44.json'), JSON.stringify(DEMO, null, 1) + '\n');
console.log(`✓ ${out.length} cảnh · ${CHECKS.length} khẳng định đúng · tổng ${tot} khung`);
const byT = {};
out.forEach((s) => (byT[s.template_type] = (byT[s.template_type] ?? 0) + 1));
console.log(byT);
console.log('Thế khối minh họa:', JSON.stringify(DEMO));
