// Dựng 03_storyboard.json cho ep32 từ khung scaffold-storyboard (1 cảnh/khối) — Claude, 15/12/2026.
// Máy làm hết phần tính: trạng thái khối của từng cảnh lấy từ chuỗi X1 (loi_giai_x1.json, đã kiểm bằng giai_rubik.js),
// mốc từng nước = mốc từ đọc tên nước trong audio_timing.json, khẳng định của lời đọc được kiểm bằng bộ mô phỏng của khuôn dựng.
// Chạy: node dung_sb32.cjs   (sau scaffold-storyboard --force; rồi studio.mjs retime + validate)
const fs = require('fs');
const path = require('path');
const R = require('./rubik.cjs');

const EP = path.resolve(__dirname, '../..');
const sbPath = path.join(EP, '03_storyboard.json');
const sb = JSON.parse(fs.readFileSync(sbPath, 'utf8'));
const AT = JSON.parse(fs.readFileSync(path.join(EP, 'audio_timing.json'), 'utf8'));
const X1 = JSON.parse(fs.readFileSync(path.join(__dirname, 'loi_giai_x1.json'), 'utf8'));
const SCRIPT = fs.readFileSync(path.join(EP, '02_script_voice.md'), 'utf8');

if (sb.scenes.length !== 98 || sb.scenes.some((s, i) => s.script_ref !== `B${String(i + 1).padStart(2, '0')}`))
  throw new Error('Storyboard không phải khung 1 cảnh/khối — chạy lại scaffold-storyboard --force trước');

// ---------- dữ liệu chung ----------
const NAMES = {R: 'phải lên', "R'": 'phải xuống', R2: 'phải hai lần', L: 'trái xuống', "L'": 'trái lên', L2: 'trái hai lần', U: 'trên sang trái', "U'": 'trên sang phải', U2: 'trên hai lần', D: 'dưới sang phải', "D'": 'dưới sang trái', F: 'trước xuôi', "F'": 'trước ngược', F2: 'trước hai lần'};
const STEPS = ['Bông hoa', 'Góc trắng', 'Tầng giữa', 'Cộng vàng', 'Khớp cạnh', 'Góc về chỗ', 'Xoay góc'];
const COLOR_WORD = {'đỏ': 'F', cam: 'B', 'xanh lá': 'R', 'xanh dương': 'L', 'vàng': 'U', 'trắng': 'D'};
const SANG_PHAI = "U R U' R' U' F' U F", SANG_TRAI = "U' L' U L U F U' F'", BANH_MI = "F R U R' U' F'", KHOP = "R U R' U R U2 R' U", DOI_GOC = "U R U' L' U R' U' L", VONG_DUOI = "R' D' R D";
const NEG = 'people, person, hands, face, text, letters, numbers, writing, logo, brand, watermark, Rubik cube, puzzle cube, blood';
const IMG = {
  desk: {
    file: 'assets/broll/P01_ban_1974.png',
    prompt:
      'A cozy 1970s design workshop desk seen from a slightly high three-quarter angle: a worn wooden desktop with loose sheets of graph paper covered in pencil sketches of simple geometric blocks and arrows (no letters, no numbers), sharpened pencils, a steel ruler, a few small plain wooden blocks, rubber bands and a brass desk lamp casting warm golden light. The CENTER of the desk is clear and empty, a calm open area where an object will be added later. Soft shadows, gentle film grain, painterly semi-realistic illustration, warm amber and walnut palette, no people, no hands, no text, no logos, no puzzle cube. 16:9.',
  },
  server: {
    file: 'assets/broll/P60_phong_may.png',
    prompt:
      'A stylized wide view of a modern data center aisle at night: long rows of identical dark server racks with tiny blue and green status lights fading into the distance, cool blue haze, reflections on a polished floor, a soft glow at the vanishing point. Clean graphic illustration style with depth, calm and slightly futuristic, generous dark negative space in the center for a big number. No people, no text, no logos, no brand names, no screens with writing. 16:9.',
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
const x1Of = (notes) => {
  const i = notes.indexOf('X1:');
  if (i < 0) return [];
  const out = [];
  for (const seg of notes.slice(i + 3).split('·')) {
    const s = seg.replace(/\(chuẩn bị\)/g, '').trim();
    if (!s || !/^[RLUDFBxyz2'()×\d\s]+$/.test(s)) break;
    out.push(...R.tokens(s));
  }
  return out;
};
const ALL = [], RANGE = {};
for (const b of Object.keys(ROWS)) {
  const t = x1Of(ROWS[b].notes);
  RANGE[b] = [ALL.length, ALL.length + t.length];
  ALL.push(...t);
}
const WANT = [...R.tokens(X1.scramble), ...X1.moves];
if (ALL.join(' ') !== WANT.join(' ')) throw new Error(`Chuỗi X1 ghép từ ghi chú kịch bản khác loi_giai_x1.json:\n${ALL.join(' ')}\n${WANT.join(' ')}`);
const SCR = R.tokens(X1.scramble).join(' ');
const SOL = X1.moves.join(' ');
const upTo = (n) => ALL.slice(0, n).join(' ');
const before = (b) => upTo(RANGE[b][0]);
const after = (b) => upTo(RANGE[b][1]);

// ---------- bộ mô phỏng: kiểm khẳng định ----------
const eq = (a, b) => a.every((v, i) => v === b[i]);
const S = (alg) => R.applyAlg(R.solved(), alg);
const kk = (k) => k.split('').sort().join('');
const find = (s, k) => s.find((c) => R.key(c) === kk(k));
const stk = (c, f) => c.st.find((t) => t.f === f);
const centerAt = (s, n) => s.find((c) => c.st.length === 1 && eq(c.pos, n)).st[0].f;
const front = (s) => centerAt(s, [0, 0, 1]);
const solvedRel = (s, k) => find(s, k).st.every((t) => centerAt(s, t.n) === t.f);
const placedRel = (s, k) => {
  const c = find(s, k);
  const want = c.pos.map((v, ax) => (v ? centerAt(s, ax === 0 ? [v, 0, 0] : ax === 1 ? [0, v, 0] : [0, 0, v]) : null)).filter(Boolean).sort().join('');
  return want === c.st.map((t) => t.f).sort().join('');
};
const U_EDGES = ['UF', 'UR', 'UB', 'UL'], U_CORNERS = ['UFR', 'UFL', 'UBR', 'UBL'];
const LOWER = ['DF', 'DR', 'DB', 'DL', 'DFR', 'DFL', 'DBR', 'DBL', 'FR', 'FL', 'BR', 'BL'];
const yellowUp = (s, k) => eq(stk(find(s, k), 'U').n, [0, 1, 0]);
const sideMatch = (s, k) => { const c = find(s, k); const t = c.st.find((x) => x.f !== 'U'); return centerAt(s, t.n) === t.f; };
const atPos = (s, k, p) => eq(find(s, k).pos, p);
const faceUniform = (s) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].every((n) => {
  const cols = new Set(s.flatMap((c) => c.st.filter((t) => eq(t.n, n)).map((t) => t.f)));
  return cols.size === 1;
});
const CHECKS = [];
const check = (name, ok) => { CHECKS.push([name, ok]); if (!ok) throw new Error(`Khẳng định sai: ${name}`); };

// ---------- mốc từ ----------
const norm = (t) => t.toLowerCase().replace(/[.,;:!?…"“”()]/g, '').trim();
const BLK = Object.fromEntries(AT.blocks.map((b) => [b.block_id, b]));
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
    // mốc tuần tự của danh sách [nước, cụm từ] (cụm từ mặc định = tên đọc của nước)
    anchor(list) {
      let p = 0;
      return list.map(([m, ph]) => {
        const i = idx(ph ?? NAMES[m], p);
        if (i < 0) throw new Error(`${b}: không thấy "${ph ?? NAMES[m]}" cho nước ${m} (sau từ #${p})`);
        p = i + (ph ?? NAMES[m]).split(/\s+/).length;
        return {m, at: W[i].start_frame + 2};
      });
    },
  };
  // mốc các nước X1 của khối: tên đọc tuần tự; xoay cả khối = "mặt <màu> ra trước" (hoặc "xoay cả khối" ngay trước đó)
  const toks = ALL.slice(...RANGE[b]);
  let p = 0, st = S(before(b));
  c.x1 = toks.map((m) => {
    let at;
    if ('xyz'.includes(m[0])) {
      const i = idx('ra trước', p);
      if (i < 0) throw new Error(`${b}: không thấy "ra trước" cho ${m}`);
      let j = i - 1;
      while (j >= 0 && W[j].n !== 'mặt') j--;
      const color = W.slice(j + 1, i).map((w) => w.n).join(' ');
      R.applyMove(st, R.parseMove(m));
      check(`${b}: ${m} → mặt ${color} ra trước`, COLOR_WORD[color] === front(st));
      let k = j - 1;
      while (k >= Math.max(0, j - 8) && !(W[k].n === 'xoay' && W[k + 1]?.n === 'cả' && W[k + 2]?.n === 'khối')) k--;
      at = W[k >= Math.max(0, j - 8) ? k : j].start_frame + 2;
      p = i + 2;
    } else {
      const i = idx(NAMES[m], p);
      if (i < 0) throw new Error(`${b}: không thấy "${NAMES[m]}" cho nước ${m}`);
      at = W[i].start_frame + 2;
      p = i + NAMES[m].split(/\s+/).length;
      R.applyMove(st, R.parseMove(m));
    }
    return {m, at};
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
const rub = (props) => ({tpl: 'rubik_cube', props});

// ---------- kiểm các khẳng định của lời đọc trên khối X1 ----------
{
  const s20 = S(SCR);
  check('B20: hàng trên mặt trước = xanh lá, trắng, xanh dương', ['R', 'D', 'L'].every((f, i) => { const c = s20.find((x) => eq(x.pos, [i - 1, 1, 1])); return stk(c, f) && eq(stk(c, f).n, [0, 0, 1]); }));
  const s25 = S(after('B25'));
  check('B26: cạnh trắng–xanh dương ở bên phải, trắng nhìn ra trước', atPos(s25, 'DL', [1, 0, 1]) && eq(stk(find(s25, 'DL'), 'D').n, [0, 0, 1]));
  const s33 = S(after('B33'));
  check('B34: dấu cộng trắng đúng màu hông', ['DF', 'DR', 'DB', 'DL'].every((k) => solvedRel(s33, k)));
  check('B35: góc trắng–đỏ–xanh lá ở trên–trước–phải', atPos(s33, 'DFR', [1, 1, 1]) && front(s33) === 'F');
  check('B38: góc trắng–đỏ–xanh dương đã đúng, góc trắng–đỏ–xanh lá trắng nhìn phải', solvedRel(s33, 'DFL') && eq(stk(find(s33, 'DFR'), 'D').n, [1, 0, 0]));
  const s40 = S(after('B40'));
  check('B40: góc trắng–cam–xanh dương ở trên–trước–phải, trắng ngửa lên', atPos(s40, 'DBL', [1, 1, 1]) && eq(stk(find(s40, 'DBL'), 'D').n, [0, 1, 0]));
  check('B42: trước 3 vòng nhỏ góc trắng–cam–xanh lá nằm trong ô', atPos(s40, 'DBR', [1, -1, 1]));
  const s41 = S(after('B41'));
  check('B42: góc trắng–cam–xanh lá bị đẩy lên tầng trên', find(s41, 'DBR').pos[1] === 1 && solvedRel(s41, 'DBL'));
  const s43a = S(upTo(RANGE.B43[0] + 2));
  check('B43: sau "trên sang trái" + mặt xanh lá ra trước, góc trắng–cam–xanh lá ở trên–trước–phải, trắng nhìn phải', atPos(s43a, 'DBR', [1, 1, 1]) && eq(stk(find(s43a, 'DBR'), 'D').n, [1, 0, 0]));
  const s43 = S(after('B43'));
  check('B45: xong tầng 1', ['DF', 'DR', 'DB', 'DL', 'DFR', 'DFL', 'DBR', 'DBL'].every((k) => solvedRel(s43, k)));
  check('B51: cạnh đỏ–xanh dương đã đúng; cột xanh lá, đỉnh cam, tâm phải cam', solvedRel(s43, 'FL') && front(s43) === 'R' && atPos(s43, 'RB', [0, 1, 1]) && eq(stk(find(s43, 'RB'), 'R').n, [0, 0, 1]) && centerAt(s43, [1, 0, 0]) === 'B');
  const s53 = S(after('B53'));
  check('B53: cột xanh lá, đỉnh đỏ, tâm trái đỏ', atPos(s53, 'FR', [0, 1, 1]) && eq(stk(find(s53, 'FR'), 'R').n, [0, 0, 1]) && centerAt(s53, [-1, 0, 0]) === 'F');
  const s55 = S(after('B55'));
  check('B55: mặt cam trước, cạnh cam–xanh dương ở giữa–trước–phải bị lật', front(s55) === 'B' && atPos(s55, 'BL', [1, 0, 1]) && eq(stk(find(s55, 'BL'), 'L').n, [0, 0, 1]));
  check('B55: tầng trên chỉ còn cạnh dính vàng', [[0, 1, 1], [1, 1, 0], [0, 1, -1], [-1, 1, 0]].every((p) => s55.find((c) => eq(c.pos, p)).st.some((t) => t.f === 'U')));
  const s57 = S(after('B57'));
  check('B57: cột cam, đỉnh xanh dương, tâm phải xanh dương', atPos(s57, 'BL', [0, 1, 1]) && eq(stk(find(s57, 'BL'), 'B').n, [0, 0, 1]) && centerAt(s57, [1, 0, 0]) === 'L');
  const s58 = S(after('B58'));
  check('B59: xong 2 tầng', LOWER.every((k) => solvedRel(s58, k)));
  const upPat = (s) => U_EDGES.filter((k) => yellowUp(s, k)).map((k) => ({'0,1,1': 'F', '1,1,0': 'R', '0,1,-1': 'B', '-1,1,0': 'L'})[find(s, k).pos.join(',')]).sort().join('');
  check('B65: mặt trên là một chấm, mặt cam trước', upPat(s58) === '' && front(s58) === 'B');
  const s66a = S(upTo(RANGE.B66[0] + 1));
  check('B66: sau "trên hai lần" chữ L nằm sau–trái', upPat(s66a) === 'BL');
  const s66 = S(after('B66'));
  check('B67: đường thẳng nằm ngang', upPat(s66) === 'LR');
  const s67 = S(after('B67'));
  check('B67: dấu cộng vàng', upPat(s67) === 'BFLR');
  const matched = (s) => U_EDGES.filter((k) => sideMatch(s, k)).map((k) => ({'0,1,1': 'F', '1,1,0': 'R', '0,1,-1': 'B', '-1,1,0': 'L'})[find(s, k).pos.join(',')]).sort().join('');
  const s72 = S(after('B72'));
  check('B72: hai cạnh trùng màu đối diện trái–phải', matched(s72) === 'LR');
  const s74a = S(upTo(RANGE.B74[0] + 1));
  check('B74: sau "trên sang trái" hai cạnh đúng kề nhau (sau, trái)', matched(s74a) === 'BL');
  const s74 = S(after('B74'));
  check('B74: mặt xanh dương trước, hai cạnh đúng ở sau và phải', front(s74) === 'L' && matched(s74) === 'BR');
  const s75 = S(after('B75'));
  check('B75: bốn cạnh đã khớp', matched(s75) === 'BFLR' && LOWER.every((k) => solvedRel(s75, k)));
  check('B80: không góc vàng nào đúng chỗ', U_CORNERS.every((k) => !placedRel(s75, k)));
  const s80 = S(after('B80'));
  check('B81: góc vàng–cam–xanh dương đúng chỗ, chưa ngửa vàng', placedRel(s80, 'UBL') && !yellowUp(s80, 'UBL') && U_CORNERS.filter((k) => placedRel(s80, k)).length === 1);
  const s81 = S(after('B81'));
  check('B81: mặt cam trước, góc ấy ở trên–trước–phải', front(s81) === 'B' && atPos(s81, 'UBL', [1, 1, 1]));
  const s82 = S(after('B82'));
  check('B82: bốn góc vàng đúng chỗ', U_CORNERS.every((k) => placedRel(s82, k)));
  check('B86: đúng 2 góc đã ngửa vàng; góc trên–trước–phải vàng nhìn ra trước; mặt cam trước', U_CORNERS.filter((k) => yellowUp(s82, k)).length === 2 && front(s82) === 'B' && eq(stk(s82.find((c) => eq(c.pos, [1, 1, 1])), 'U').n, [0, 0, 1]));
  const s88 = S(after('B88'));
  const c86 = R.key(s82.find((c) => eq(c.pos, [1, 1, 1])));
  check('B88: góc ấy ngửa vàng sau 4 lượt', yellowUp(s88, c86));
  check('B89: hai tầng dưới rối', LOWER.filter((k) => !solvedRel(s88, k)).length >= 4);
  const s91 = S(after('B91'));
  const c91 = R.key(s91.find((c) => eq(c.pos, [1, 1, 1])));
  check('B91: góc vàng–cam–xanh lá tới trên–trước–phải, vàng nhìn phải', c91 === kk('UBR') && eq(stk(find(s91, 'UBR'), 'U').n, [1, 0, 0]));
  const s92 = S(after('B92'));
  check('B92: hai tầng dưới lành, bốn góc ngửa vàng', LOWER.every((k) => solvedRel(s92, k)) && U_CORNERS.every((k) => yellowUp(s92, k)));
  check('B93: sáu mặt liền màu', faceUniform(S(after('B93'))));
}
// thế khối minh họa (không phải khối X1)
const DEMO = {
  daisy: 'F2 R2 B2 L2',
  k1: 'D R', k2: "F L' U'", k3: '', k4: 'F L D',
  c_right: "F'", c_up: "F2 U'", c_front: 'R',
  stuck_twist: 'R F', stuck_wrong: "D'",
  sp: "F' U' F U R U R' U'", st: "F U F' U' L' U' L U",
  oll_dot: "F R U R' U' F' F R U R' U' F' U F R U R' U' F'", oll_L: "F R U R' U' F'", oll_line: "F R U R' U' F' F R U R' U' F'",
  kc_adj: KHOP, kc_opp: `U ${KHOP} U2 ${KHOP}`,
};
{
  const s = S(DEMO.sp);
  check('Minh họa B48 sang phải: cột đỏ ở trước, đỉnh xanh lá trùng tâm phải', atPos(s, 'FR', [0, 1, 1]) && eq(stk(find(s, 'FR'), 'F').n, [0, 0, 1]));
  const t = S(DEMO.st);
  check('Minh họa B48 sang trái: cột đỏ ở trước, đỉnh xanh dương trùng tâm trái', atPos(t, 'FL', [0, 1, 1]) && eq(stk(find(t, 'FL'), 'F').n, [0, 0, 1]));
  check('Minh họa B23 kiểu 1–4', atPos(S(DEMO.k1), 'DF', [1, 0, 1]) && atPos(S(DEMO.k2), 'DF', [0, 1, 1]) && atPos(S(DEMO.k4), 'DF', [0, -1, 1]) && eq(stk(find(S(DEMO.k4), 'DF'), 'D').n, [0, 0, 1]));
}

// ---------- mô tả từng khối ----------
// Mỗi khối → danh sách cảnh con {start (khung tuyệt đối; cảnh đầu = c.s0), tpl, props, ost?, asset?, camera?, music?}
const EXAMPLE_CHECK = (step) => {
  // panel hình kiểm tra cho B21 (khối nguyên màu, tô xám phần chưa xét)
  const sides = ['F', 'R', 'B', 'L'];
  return [
    {setup: '', hl: ['DF', 'DR', 'DB', 'DL', 'D', ...sides], grey: 'rest', bottom: true},
    {setup: '', hl: ['layer:D', ...sides], grey: 'rest', bottom: true},
    {setup: '', hl: ['layer:D', 'FR', 'FL', 'BR', 'BL', ...sides], grey: 'rest'},
    {setup: `${KHOP} U2`, hl: ['layer:D', 'FR', 'FL', 'BR', 'BL', ...U_EDGES, 'U', ...sides], grey: 'rest'},
    {setup: '', hl: ['layer:D', 'FR', 'FL', 'BR', 'BL', ...U_EDGES, 'U', ...sides], grey: 'rest'},
    {setup: '', twist: [{c: 'UFR', by: 1}, {c: 'UBL', by: 2}], hl: ['all']},
    {setup: '', ok: ['all']},
  ][step];
};
const capAt = (c, phrase, start) => c.f(phrase) - start;
const SPEC = {
  B01: (c) => {
    const t = c.f('Theo lời');
    return [
      {start: c.s0, ost: null, ...rub({setup: SCR, play: {alg: SOL, from: 6, to: t - c.s0 - 24}, arrows: false, strip: false, scale: 1.12, phases: [{at: t - c.s0 - 18, ok: ['all']}]})},
      {start: t, asset: IMG.desk, camera: 'slow_zoom_in', ...rub({setup: SCR, pos: [0.5, 0.6], scale: 0.6, pitch: 34, yaw: -24, strip: false, arrows: false, bg_dim: 0.05, caption_from: c.f('một tháng') - t})},
    ];
  },
  B02: (c) => [{start: c.s0, ...rub({setup: '', spin: 80, scale: 1.05, stepbar: {labels: STEPS, from: c.f('Bảy bước') - c.s0}, caption_from: c.f('Bảy bước') - c.s0})}],
  B03: (c) => [{start: c.s0, ...rub({panels: [
    {setup: '', label: 'Nguyên màu: xáo cùng 20 nước', hl: []},
    {setup: SCR, label: 'Đã rối sẵn: giữ nguyên', from: c.f('Khối đã rối sẵn') - c.s0},
  ]})}],
  B04: (c) => {
    const t = c.f('Còn có một kiểu');
    return [
      {start: c.s0, ost: null, ...rub({setup: after('B88'), pos: [0.42, 0.47], spin: 40, bad: ['layer:D'], strip: false, tags: [{text: '?', at: [0.76, 0.45], size: 220, color: 'accent'}]})},
      {start: t, ost: null, ...rub({setup: '', twist: [{c: 'UF', by: 1}], pos: [0.42, 0.47], bad: ['UF'], strip: false, tags: [{text: '?', at: [0.76, 0.45], size: 220, color: 'red'}]})},
    ];
  },
  B05: (c) => [{start: c.s0, ...rub({setup: '', explode: 1, spin: 50, strip: false, moves: c.anchor([['R', 'xoay mặt nào'], ["R'", 'quay tại chỗ']]).map((x) => ({m: x.m, at: x.at - c.s0})), phases: [{at: c.f('Sáu viên') - c.s0, hl: ['centers'], grey: 'rest'}], caption_from: c.f('Xoay mặt nào') - c.s0})}],
  B06: (c) => {
    const t = c.f('Mỗi viên có');
    return [
      {start: c.s0, ...rub({setup: '', explode: 1, explode_in: false, yaw: 18, hl: ['edges'], grey: 'rest', phases: [{at: c.f('Viên mang ba màu') - c.s0, hl: ['corners'], grey: 'rest'}]})},
      {start: t, ost: null, ...rub({setup: 'F2', bottom: true, strip: false, hl: ['DF', 'D', 'F'], grey: 'rest', moves: [{m: 'F2', at: c.f('phải về giữa') - t}]})},
    ];
  },
  B07: (c) => {
    const y = c.f('xoay cả khối sang ngang') - c.s0;
    return [{start: c.s0, ...rub({setup: '', moves: [{m: 'y', at: y}, {m: "y'", at: y + 40}], tags: [
      {text: 'Vàng ở trên', at: [0.8, 0.3], color: 'accent', size: 48, from: c.f('mặt vàng') - c.s0},
      {text: 'Đỏ hướng về bạn', at: [0.8, 0.62], color: 'red', size: 48, from: c.f('mặt đỏ') - c.s0, to: y},
      {text: 'ĐƯỢC: xoay ngang', at: [0.8, 0.45], color: 'green', size: 52, from: y},
      {text: 'KHÔNG: lật ngược', at: [0.8, 0.62], color: 'red', size: 52, from: c.f('lật ngược') - c.s0},
    ], pos: [0.4, 0.47]})}];
  },
  B08: (c) => [{start: c.s0, caption: true, ...rub({panels: [
    {setup: '', label: 'Khối trong video: đỉnh vàng', hl: ['U']},
    {setup: '', colors: {U: '#1D5FD9', L: '#FFD21F'}, label: 'Khối khác: đỉnh xanh dương', hl: ['U'], from: c.f('Lấy tâm trắng') - c.s0},
  ], caption_from: c.f('Lấy tâm trắng') - c.s0})}],
  B09: (c) => [{start: c.s0, ...rub({setup: '', moves: c.anchor([['R', 'đẩy lên'], ["R'", 'kéo xuống']]).map((x) => ({m: x.m, at: x.at - c.s0})), phases: [{at: c.f('Luôn nhìn') - c.s0, hl: ['layer:F']}, {at: c.f('Mỗi nước') - c.s0, hl: []}], caption_from: c.f('Cột bên phải') - c.s0})}],
  B10: (c) => [{start: c.s0, ...rub({setup: '', moves: c.anchor([['L'], ["L'"], ['U', 'gạt sang trái'], ["U'", 'gạt sang phải']]).map((x) => ({m: x.m, at: x.at - c.s0}))})}],
  B11: (c) => {
    const m = c.anchor([['D'], ["D'"], ['F', 'quay như kim'], ["F'", 'quay ngược lại'], ['F2', 'hai lần nghĩa']]).map((x) => ({m: x.m, at: x.at - c.s0}));
    m.push({m: 'F2', at: Math.min(c.fe('nửa vòng') - c.s0 + 12, c.e0 - c.s0 - 16)});
    return [{start: c.s0, ...rub({setup: '', moves: m, tags: [{text: 'Hai lần = nửa vòng', at: [0.8, 0.5], size: 46, color: 'accent', from: c.f('hai lần nghĩa') - c.s0}], pos: [0.42, 0.47]})}];
  },
  B12: (c) => {
    const t = c.f('Khi phải xoay cả khối');
    const y = c.f('video sẽ nói') - t;
    return [
      {start: c.s0, ...rub({cube: false, card: {title: 'Ký hiệu: chưa cần nhớ', rows: [{alg: "R R' L L' U U'"}, {alg: "D D' F F'"}, {text: 'Không dùng mặt sau', from: c.f('không cần xoay mặt sau') - c.s0}]}, move_names: NAMES})},
      {start: t, ost: null, ...rub({setup: '', moves: [{m: 'y', at: y}, {m: "y'", at: Math.min(y + 50, c.e0 - t - 18)}], tags: [{text: 'Mặt xanh lá ra trước', at: [0.5, 0.14], size: 50, color: 'green', from: y + 14, to: y + 50}]})},
    ];
  },
  B13: (c) => [{start: c.s0, ...rub({setup: '', pos: [0.4, 0.47], big_move: {pos: [0.8, 0.5]}, move_names: NAMES, strip_label: 'Vòng nhỏ', moves: c.anchor([['R'], ['U'], ["R'"], ["U'"]]).map((x) => ({m: x.m, at: x.at - c.s0})), caption_from: c.f('Đây là vòng nhỏ') - c.s0})}],
  B14: (c) => {
    const from = c.fe('sáu lần') - c.s0 + 6, to = c.e0 - c.s0 - 24;
    const step = (to - from) / 20;
    const rounds = [0, 1, 2, 3, 4].map((k) => Math.round(from + k * 4 * step));
    return [{start: c.s0, ...rub({setup: "R U R' U'", play: {alg: "(R U R' U')x5", from, to}, strip: false, pos: [0.33, 0.47], scale: 0.92, counter: {label: 'Lần', at: rounds, from: 2, of: 6}, loop: {stops: 6, done: 1, at: rounds.map((r) => r + Math.round(step * 3)), pos: [0.76, 0.5], size: 0.25}, phases: [{at: to + 2, ok: ['all']}]})}];
  },
  B15: (c) => {
    const a = c.anchor([['R', 'lật cổ tay phải'], ['U', 'ngón trỏ phải'], ["R'", 'lật cổ tay về'], ["U'", 'ngón trỏ trái']]).map((x) => ({m: x.m, at: x.at - c.s0}));
    const tx = ['Lật cổ tay phải', 'Ngón trỏ phải gạt', 'Lật cổ tay về', 'Ngón trỏ trái gạt'];
    return [{start: c.s0, ...rub({setup: '', pos: [0.4, 0.5], strip_label: 'Vòng nhỏ', moves: a, tags: [{text: 'Chỉ xem, chưa làm theo', at: [0.5, 0.12], size: 44, color: 'red'}, ...a.map((x, i) => ({text: tx[i], at: [0.79, 0.5], size: 50, color: 'accent', from: x.at - 4, to: a[i + 1] ? a[i + 1].at - 4 : 1e9}))]})}];
  },
  B16: (c) => {
    const t = c.f('Khối nguyên màu');
    const mv = cube('', c.x1, t);
    return [
      {start: c.s0, ost: null, ...rub({setup: SCR, pos: [0.5, 0.45], strip: false, stepbar: {labels: STEPS, active: 1}, tags: [{text: 'Khối đã rối: nhảy tới Bước 1', at: [0.5, 0.12], size: 50, color: 'accent'}]})},
      {start: t, ...rub({...mv, pos: [0.4, 0.47], big_move: {pos: [0.8, 0.52]}, move_names: NAMES, strip_label: 'Xáo', counter: {label: 'Nước', at: mv.moves.map((x) => x.at), from: 1, of: 20}, caption_from: c.f('Năm nước đầu') - t, tags: [{text: 'Vàng trên\nĐỏ trước\nXanh lá phải', at: [0.79, 0.45], size: 48, color: 'fg', from: c.f('vàng trên') - t, to: mv.moves[0].at - 6}]})},
    ];
  },
  ...Object.fromEntries([['B17', 6], ['B18', 11], ['B19', 16]].map(([b, n]) => [b, (c) => {
    const mv = cube(c.before, c.x1, c.s0);
    return [{start: c.s0, ...rub({...mv, pos: [0.4, 0.47], big_move: {pos: [0.8, 0.52]}, move_names: NAMES, strip_label: 'Xáo', counter: {label: 'Nước', at: mv.moves.map((x) => x.at), from: n, of: 20}})}];
  }])),
  B20: (c) => [{start: c.s0, ...rub({setup: SCR, scale: 1.08, phases: [{at: c.f('Hàng trên cùng') - c.s0, hl: ['at:-1,1,1', 'at:0,1,1', 'at:1,1,1']}]})}],
  B21: (c) => [{start: c.s0, ...rub({panels: [0, 1, 2, 3, 4, 5, 6].map((k) => ({...EXAMPLE_CHECK(k), label: `Bước ${k + 1}`, from: 6 + k * 8})), caption_from: c.f('Lệch thì') - c.s0})}],
  B22: (c) => [{start: c.s0, ...rub({setup: DEMO.daisy, spin: 40, hl: ['DF', 'DR', 'DB', 'DL', 'U'], grey: 'rest', hl_from: c.f('một bông hoa') - c.s0, stepbar: {labels: STEPS, active: 1}})}],
  B23: (c) => {
    const f0 = c.f('Viên cạnh trắng nằm đâu') - c.s0;
    const L = ['Kiểu 1: tầng giữa', 'Kiểu 2: trên, nhìn ra', 'Kiểu 3: dưới, úp', 'Kiểu 4: dưới, nhìn ra'];
    return [{start: c.s0, ...rub({panels: [DEMO.k1, DEMO.k2, DEMO.k3, DEMO.k4].map((s, k) => ({setup: s, hl: ['DF', 'U', 'D'], grey: 'rest', bottom: k === 2, label: L[k], from: f0 + k * 12}))})}];
  },
  B24: (c) => [{start: c.s0, ...rub({panels: [
    {setup: 'F2', bad: ['at:0,1,1'], label: 'Có cánh: xoay tầng trên đã'},
    {setup: 'F2 U', ok: ['at:0,1,1'], label: 'Ô trống: vặn được', from: c.f('xoay tầng trên') - c.s0},
  ]})}],
};
// khối X1 thường: khối + các nước khớp lời; tô sáng theo bảng dưới
const X1SCENE = {
  B25: {hl: ['DL']},
  B26: {hl: ['DL'], ok_at: ['cánh thứ nhất', ['DL']]},
  B27: {hl: ['DF'], phases: (c) => [{at: c.f('Ô trên đỉnh mặt phải') - c.s0, ok: ['at:1,1,0']}, {at: c.x1[2].at - c.s0 + 10, ok: []}]},
  B28: {hl: ['DR'], phases: (c) => [{at: c.f('ô trên đã trống') - c.s0, ok: ['at:0,1,1']}, {at: c.x1[1].at - c.s0, ok: []}]},
  B29: {hl: ['DB'], phases: (c) => [{at: c.f('Ô trên đỉnh mặt trước') - c.s0, bad: ['at:0,1,1']}, {at: c.x1[1].at - c.s0 + 14, bad: []}]},
  B30: {hl: ['DB'], spin_after: 360, phases: (c) => [{at: c.f('ô trên đỉnh mặt trái') - c.s0, bad: ['at:-1,1,0']}, {at: c.x1[1].at - c.s0 + 10, bad: []}, {at: c.f('Đủ bốn cánh') - c.s0, hl: ['DF', 'DR', 'DB', 'DL', 'U'], ok: []}], cap: 'Đủ bốn cánh'},
  B32: {phases: (c) => [{at: 0, hl: ['DL']}, {at: c.x1[1].at - c.s0 + 14, hl: [], ok: ['DL']}, {at: c.f('Cánh cam') - c.s0, hl: ['DB']}, {at: c.x1[4].at - c.s0 + 14, hl: [], ok: ['DL', 'DB']}]},
  B33: {phases: (c) => [{at: 0, hl: ['DR'], ok: ['DL', 'DB']}, {at: c.x1[1].at - c.s0 + 14, hl: [], ok: ['DL', 'DB', 'DR']}, {at: c.f('Cánh đỏ') - c.s0, hl: ['DF']}, {at: c.x1[4].at - c.s0 + 14, hl: [], ok: ['DL', 'DB', 'DR', 'DF']}]},
  B39: {hl: ['DFR'], strip_label: 'Vòng nhỏ', ok_at: ['Thêm một góc', ['DFL', 'DFR']]},
  B40: {hl: ['DBL']},
  B41: {hl: ['DBL'], strip_label: 'Vòng nhỏ', counter: 'Lần', per: 4, of: 3},
  B43: {hl: ['DBR'], strip_label: 'Vòng nhỏ'},
  B52: {hl: ['RB'], strip_label: 'Sang phải'},
  B53: {hl: ['FR', 'R', 'F']},
  B54: {hl: ['FR'], strip_label: 'Sang trái'},
  B55: {bad: ['BL'], bad_at: 'Ở đây là'},
  B56: {bad: ['BL'], strip_label: 'Sang phải'},
  B57: {hl: ['BL', 'B', 'L']},
  B58: {hl: ['BL'], strip_label: 'Sang phải'},
  B65: {top2d: 'edges', strip_label: 'Bánh mì kẹp'},
  B66: {top2d: 'edges', strip_label: 'Bánh mì kẹp'},
  B67: {top2d: 'edges', strip_label: 'Bánh mì kẹp', hl_at: ['Dấu cộng vàng', [...U_EDGES, 'U']]},
  B72: {top2d: 'edges', dots: true, ok_at: ['hai cạnh trùng màu', 'MATCHED']},
  B73: {top2d: 'edges', dots: true, strip_label: 'Khớp cạnh'},
  B74: {top2d: 'edges', dots: true, ok_at: ['Giờ hai cạnh', 'MATCHED_AFTER1']},
  B75: {top2d: 'edges', dots: true, strip_label: 'Khớp cạnh', ok_at: ['Cả bốn cạnh', U_EDGES]},
  B80: {top2d: 'all', dots: true, strip_label: 'Đổi góc', bad: ['at:1,1,1', 'at:-1,1,1', 'at:1,1,-1', 'at:-1,1,-1']},
  B81: {top2d: 'all', dots: true, ok: ['UBL']},
  B87: {strip_label: 'Vòng dưới', counter: 'Lượt', per: 4, of: 4, from: 1, hl: ['CORNER86'], music: 'low'},
  B88: {strip_label: 'Vòng dưới', counter: 'Lượt', per: 4, of: 4, from: 3, hl: ['CORNER86'], music: 'low', ok_end: ['CORNER86']},
  B91: {hl_at: ['Màu vàng nhìn sang phải', ['UBR']], music: 'low'},
};
// cảnh tĩnh trên khối X1 (không có nước): trạng thái sau khối `at`
const STATIC = {
  B31: null, // panels riêng
  B34: null,
  B35: {state: 'B33', stepbar: 2, hl_at: ['Tìm một góc', ['DFR']]},
  B36: {state: 'B33', hl: ['DFR']},
  B38: {state: 'B33', ok_at: ['đã tự nằm đúng', ['DFL']], hl_at: ['Góc trắng đỏ xanh lá', ['DFR']]},
  B45: {state: 'B43', check: ['layer:D', 'F', 'R', 'B', 'L'], pos: [0.4, 0.47], tag: ['Lưu lại video này', 'Lưu video này lại']},
  B47: {state: 'B43', stepbar: 3, hl_at: ['Chọn một viên cạnh', ['RB']], hl2_at: ['thành cột hai ô', ['RB', 'R']]},
  B51: {state: 'B43', ok_at: ['đã nằm sẵn', ['FL']], hl_at: ['Mặt xanh lá', ['RB', 'R', 'B']]},
  B59: {state: 'B58', check: ['layer:D', 'FR', 'FL', 'BR', 'BL', 'centers']},
  B62: {state: 'B58', stepbar: 4, top2d: 'edges', hl_at: ['chỉ nhìn bốn viên cạnh', U_EDGES]},
  B68: {state: 'B67', top2d: 'edges', hl: [...U_EDGES, 'U'], grey: ['at:1,1,1', 'at:-1,1,1', 'at:1,1,-1', 'at:-1,1,-1']},
  B69: {state: 'B67', stepbar: 5, top2d: 'edges', dots: true},
  B76: {state: 'B75', top2d: 'edges', dots: true, hl: [...U_EDGES, 'U'], grey: ['at:1,1,1', 'at:-1,1,1', 'at:1,1,-1', 'at:-1,1,-1']},
  B77: {state: 'B75', stepbar: 6, top2d: 'all', dots: true, hl_at: ['Đúng nhà nghĩa là', ['at:1,1,1', 'U', 'F', 'R']]},
  B83: {state: 'B82', stepbar: 7, music: 'low'},
  B86: {state: 'B82', ok_at: ['Hai góc đã ngửa vàng', 'UPCORNERS'], hl_at: ['Góc trên, trước', ['at:1,1,1']], music: 'low'},
};
Object.assign(SPEC, {
  B31: (c) => [{start: c.s0, ...rub({panels: [
    {setup: `${DEMO.daisy} U`, hl: ['DF', 'F'], label: 'Cánh đỏ chưa khớp'},
    {setup: DEMO.daisy, hl: ['DF', 'F'], label: 'Đứng trên tâm đỏ', from: c.f('xoay tầng trên') - c.s0},
    {setup: `${DEMO.daisy} F2`, hl: ['DF', 'F', 'D'], bottom: true, label: 'Hai lần: xuống đáy', from: c.f('xoay mặt đó hai lần') - c.s0},
  ]})}],
  B34: (c) => {
    const t = c.f('Xem xong');
    return [
      {start: c.s0, ...rub({setup: after('B33'), bottom: true, scale: 1.05, hl: ['DF', 'DR', 'DB', 'DL', 'D', 'F', 'R', 'B', 'L'], grey: 'rest'})},
      {start: t, ost: null, ...rub({setup: after('B33'), tags: [{text: 'Cầm lại: vàng trên', at: [0.5, 0.13], size: 50, color: 'accent'}]})},
    ];
  },
  B37: (c) => [{start: c.s0, ...rub({panels: [
    {setup: DEMO.c_right, hl: ['DFR', 'U'], grey: 'rest', label: 'Nhìn phải: 1 lần', from: c.f('nhìn sang phải') - c.s0},
    {setup: DEMO.c_up, hl: ['DFR', 'U'], grey: 'rest', label: 'Nhìn lên: 3 lần', from: c.f('Nhìn lên trên') - c.s0},
    {setup: DEMO.c_front, hl: ['DFR', 'U'], grey: 'rest', label: 'Nhìn về bạn: 5 lần', from: c.f('Nhìn về phía bạn') - c.s0},
  ]})}],
  B42: (c) => [{start: c.s0, ...rub({panels: [
    {setup: after('B40'), ok: ['DBL'], bad: ['DBR'], label: 'Trước 3 vòng nhỏ'},
    {setup: after('B41'), ok: ['DBL'], bad: ['DBR'], label: 'Sau 3 vòng nhỏ', from: c.f('bị đẩy lên') - c.s0},
  ]})}],
  B44: (c) => [{start: c.s0, ...rub({panels: [
    {setup: DEMO.stuck_twist, bad: ['DFR'], label: 'Sai chiều: vòng nhỏ tiếp', from: c.f('Sai chiều') - c.s0},
    {setup: DEMO.stuck_wrong, bad: ['DBR'], label: 'Sai chỗ: đẩy lên trước', from: c.f('Sai chỗ') - c.s0},
  ]})}],
  B46: (c) => [{start: c.s0, ...rub({cube: false, sandwich: {mid: "R U R' U'", mid_label: 'Vòng nhỏ', mid_at: c.f('kẹp giữa') - c.s0}})}],
  B48: (c) => [{start: c.s0, ...rub({panels: [
    {setup: DEMO.sp, hl: ['FR', 'R'], label: 'Đỉnh trùng tâm phải: sang phải', from: c.f('Trùng tâm bên phải') - c.s0},
    {setup: DEMO.st, hl: ['FL', 'L'], label: 'Đỉnh trùng tâm trái: sang trái', from: c.f('Trùng tâm bên trái') - c.s0},
  ]})}],
  B49: (c) => {
    const a = c.anchor(R.tokens(SANG_PHAI).map((m) => [m])).map((x) => x.at - c.s0);
    return [{start: c.s0, ...rub({cube: false, move_names: NAMES, card: {title: 'Sang phải', rows: [{label: 'Nửa đầu', alg: "U R U' R'", at: a.slice(0, 4)}, {label: 'Nửa sau', alg: "U' F' U F", at: a.slice(4)}]}})}];
  },
  B50: (c) => {
    const a = c.anchor(R.tokens(SANG_TRAI).map((m) => [m])).map((x) => x.at - c.s0);
    return [{start: c.s0, ...rub({cube: false, move_names: NAMES, card: {title: 'Sang trái: soi gương', rows: [{label: 'Nửa đầu', alg: "U' L' U L", at: a.slice(0, 4)}, {label: 'Nửa sau', alg: "U F U' F'", at: a.slice(4)}]}})}];
  },
  B60: (c) => [{start: c.s0, tpl: 'stat_callout', asset: IMG.server, camera: 'slow_zoom_in', props: {value: 20, suffix: ' nước', label: 'xáo kiểu gì cũng giải lại được trong 20 nước trở xuống (2010)', source: 'cube20.org — Rokicki, Kociemba, Davidson, Dethridge (F5)', fact_id: 'F5'}}],
  B61: (c) => [{start: c.s0, tpl: 'split_compare', props: {left: {title: 'Máy tính (2010)', items: ['20 nước trở xuống']}, right: {title: 'Cách trong video', items: ['Khối mẫu: gần 150 nước', 'Tầng 3: chỉ 4 công thức']}, verdict: 'Nhân của công thức đầu: vòng nhỏ'}}],
  B63: (c) => [{start: c.s0, ...rub({cube: false, sandwich: {top: 'F · trước xuôi', top_at: c.f('Lát bánh đầu') - c.s0, mid: "R U R' U'", mid_label: 'Vòng nhỏ', mid_at: c.f('Nhân là') - c.s0, bottom: "F' · trước ngược", bottom_at: c.f('Lát bánh cuối') - c.s0}})}],
  B64: (c) => [{start: c.s0, ...rub({panels: [
    {setup: DEMO.oll_dot, top2d: 'edges', label: 'Chấm: làm 1 lần', from: c.f('một chấm') - c.s0},
    {setup: DEMO.oll_L, top2d: 'edges', label: 'Chữ L: để sau–trái', from: c.f('chữ L') - c.s0},
    {setup: DEMO.oll_line, top2d: 'edges', label: 'Đường thẳng: nằm ngang', from: c.f('đường thẳng') - c.s0},
    {setup: '', top2d: 'edges', label: 'Dấu cộng: xong', from: c.f('hoặc dấu cộng') - c.s0},
  ]})}],
  B70: (c) => {
    const a = c.anchor(R.tokens(KHOP).map((m) => [m])).map((x) => x.at - c.s0);
    return [{start: c.s0, ...rub({cube: false, move_names: NAMES, card: {title: 'Khớp cạnh', rows: [{label: 'Nửa đầu', alg: "R U R' U", at: a.slice(0, 4)}, {label: 'Nửa sau', alg: "R U2 R' U", at: a.slice(4)}]}})}];
  },
  B71: (c) => [{start: c.s0, ...rub({panels: [
    {setup: DEMO.kc_adj, top2d: 'edges', dots: true, label: 'Kề nhau: để sau và phải'},
    {setup: DEMO.kc_opp, top2d: 'edges', dots: true, label: 'Đối diện: làm 1 lần rồi tìm lại', from: c.f('Đối diện nhau') - c.s0},
  ]})}],
  B78: (c) => {
    const a = c.anchor(R.tokens(DOI_GOC).map((m) => [m])).map((x) => x.at - c.s0);
    return [{start: c.s0, ...rub({cube: false, move_names: NAMES, card: {title: 'Đổi góc', rows: [{label: 'Nửa đầu', alg: "U R U' L'", at: a.slice(0, 4)}, {label: 'Nửa sau', alg: "U R' U' L", at: a.slice(4)}]}})}];
  },
  B79: (c) => [{start: c.s0, ...rub({setup: '', ok: ['at:1,1,1'], top2d: 'corners', top2d_arrows: [[[-1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]]]})}],
  B82: (c) => {
    const t = c.f('Hình kiểm tra');
    const mv = cube(c.before, c.x1, c.s0, t);
    return [
      {start: c.s0, ost: null, ...rub({...mv, top2d: 'all', top2d_dots: true, strip_label: 'Đổi góc', ok: ['UBL']})},
      {start: t, ...rub({setup: c.after, top2d: 'corners', top2d_dots: true, ok: U_CORNERS, grey: ['at:0,1,1', 'at:1,1,0', 'at:0,1,-1', 'at:-1,1,0']})},
    ];
  },
  B84: (c) => {
    const a = c.anchor(R.tokens(VONG_DUOI).map((m) => [m])).map((x) => x.at - c.s0);
    return [{start: c.s0, music: 'low', ...rub({cube: false, move_names: NAMES, music: 'low', card: {rows: [
      {text: 'Luật 1: không xoay cả khối nữa', from: c.f('Luật một') - c.s0},
      {text: 'Luật 2: mỗi lượt trọn 4 nước', from: c.f('Luật hai') - c.s0},
      {label: 'Vòng dưới', alg: VONG_DUOI, at: a, from: a[0] - 6},
    ]}})}];
  },
  B85: (c) => [{start: c.s0, ...rub({music: 'low', panels: [
    {setup: '', twist: [{c: 'UFR', by: 2}], hl: ['UFR'], label: 'Vàng nhìn phải: 2 lượt', from: c.f('nhìn sang phải') - c.s0},
    {setup: '', twist: [{c: 'UFR', by: 1}], hl: ['UFR'], label: 'Vàng nhìn về bạn: 4 lượt', from: c.f('nhìn về phía bạn') - c.s0},
  ], tags: [{text: 'Xong góc → chỉ xoay tầng trên → góc kế tiếp', at: [0.5, 0.135], size: 42, color: 'accent', from: c.f('Xong một góc') - c.s0}]})}],
  B89: (c) => {
    const s = S(after('B88'));
    const messy = LOWER.filter((k) => !solvedRel(s, k));
    const corner = R.key(S(after('B82')).find((x) => eq(x.pos, [1, 1, 1])));
    return [{start: c.s0, ost: null, ...rub({setup: after('B88'), music: 'off', spin: 360, pitch: 16, strip: false, phases: [{at: c.f('Nhìn hai tầng') - c.s0, bad: messy}, {at: c.f('Góc này') - c.s0, ok: [corner]}], tags: [{text: 'Đừng sửa!', at: [0.5, 0.15], size: 110, color: 'red', solid: true, from: c.f('Đừng') - c.s0}]})}];
  },
  B90: (c) => [{start: c.s0, ...rub({setup: after('B88'), music: 'low', pos: [0.3, 0.5], scale: 0.85, strip: false, loop: {stops: 6, done: 4, pos: [0.73, 0.5], size: 0.26}})}],
  B92: (c) => {
    const mv = cube(c.before, c.x1, c.s0);
    const rounds = [mv.moves[0].at, mv.moves[4].at];
    const lastEnd = mv.moves[7].at + 10;
    return [{start: c.s0, ...rub({...mv, music: 'low', pos: [0.36, 0.5], strip_label: 'Vòng dưới', counter: {label: 'Lượt', at: rounds, from: 5, of: 6}, loop: {stops: 6, done: 4, at: rounds.map((r) => r + 30), pos: [0.77, 0.56], size: 0.2}, hl: ['UBR'], phases: [{at: lastEnd, hl: [], ok: LOWER}]})}];
  },
  B93: (c) => {
    const mv = cube(c.before, c.x1, c.s0);
    const t = c.f('Sáu mặt liền màu') - c.s0;
    return [{start: c.s0, ...rub({...mv, strip_label: 'Nước cuối', ok: U_CORNERS, phases: [{at: mv.moves[0].at + 10, ok: ['all']}], spin: 360, spin_from: t, confetti_at: t, caption_from: t, stepbar: {labels: STEPS, active: 7, done: 6, done_at: t}})}];
  },
  B94: (c) => [{start: c.s0, ost: null, asset: IMG.desk, camera: 'slow_zoom_out', ...rub({setup: after('B93'), pos: [0.5, 0.6], scale: 0.6, pitch: 34, yaw: -24, strip: false, arrows: false, bg_dim: 0.05})}],
  B95: (c) => [{start: c.s0, ...rub({panels: [
    {setup: '', twist: [{c: 'UF', by: 1}], bad: ['UF'], label: '1 cạnh lật ngược', from: c.f('một cạnh lật') - c.s0},
    {setup: '', twist: [{c: 'UFR', by: 1}], bad: ['UFR'], label: '1 góc vặn lệch', from: c.f('một góc vặn') - c.s0},
    {setup: '', twist: [{c: 'UF', by: 1}], top2d: 'edges', label: 'Bước 4: 3 cạnh vàng ngửa', from: c.f('Hay ở bước bốn') - c.s0},
  ]})}],
  B96: (c) => {
    const t = c.f('Nếu mọi viên khác');
    const pop = c.f('Tháo viên ấy ra') - t;
    return [
      {start: c.s0, ...rub({panels: Array.from({length: 12}, (_, k) => (k === 5 ? {setup: '', ok: ['all'], label: '1/12', label_color: 'green', from: 4 + k * 3} : {setup: '', grey: 'rest', from: 4 + k * 3}))})},
      {start: t, ost: null, ...rub({setup: '', twist: [{c: 'UF', by: 1}], strip: false, ok: ['all'], bad: ['UF'], pop: {c: 'UF', at: pop, dur: 46, fix: 1}, phases: [{at: pop + 46, bad: []}], tags: [{text: 'Viên lỗi', at: [0.76, 0.3], size: 50, color: 'red', from: c.f('đó là viên lỗi') - t, to: pop + 46}]})},
    ];
  },
  B97: (c) => {
    const g = (ph) => c.f(ph) - c.s0;
    const rows = [
      ['Bước 2 · Vòng nhỏ', "R U R' U'", 'Vòng nhỏ', 'Sang phải'],
      ['Bước 3 · Sang phải', SANG_PHAI, 'Sang phải', 'Bánh mì'],
      ['Bước 3 · Sang trái', SANG_TRAI, 'Sang phải', 'Bánh mì'],
      ['Bước 4 · Bánh mì kẹp', BANH_MI, 'Bánh mì', 'Khớp cạnh'],
      ['Bước 5 · Khớp cạnh', KHOP, 'Khớp cạnh', 'Đổi góc'],
      ['Bước 6 · Đổi góc', DOI_GOC, 'Đổi góc', 'Vòng dưới'],
      ['Bước 7 · Vòng dưới', VONG_DUOI, 'Vòng dưới', null],
    ];
    return [{start: c.s0, ost: null, ...rub({cube: false, card: {title: '6 công thức · chụp lại để dành', layout: 'table', names: false, rows: rows.map(([label, alg, a, b]) => ({label, alg, glow: [g(a), b ? g(b) : g(a) + 50]}))}})}];
  },
  B98: (c) => {
    const t = c.last + 10;
    const sc = R.tokens(SCR);
    return [
      {start: c.s0, ...rub({cube: false, move_names: NAMES, card: {title: 'Xáo lại: 20 nước ở đầu video', rows: [{alg: sc.slice(0, 10).join(' ')}, {alg: sc.slice(10).join(' ')}]}})},
      {start: t, tpl: 'outro_cta', ost: null, camera: 'slow_zoom_out', props: {cta_text: 'Xáo lại, giải lần hai!', next_video_hint: 'Xem tiếp ở video bên trái', end_screen_layout: 'video_left_subscribe_right'}},
    ];
  },
});

// khối X1 có nước: dựng từ X1SCENE
function x1Scene(c, o) {
  const mv = cube(c.before, c.x1, c.s0);
  const props = {...mv};
  const s82corner = R.key(S(after('B82')).find((x) => eq(x.pos, [1, 1, 1])));
  const sub = (arr) => arr.map((k) => (k === 'CORNER86' ? s82corner : k));
  if (o.hl) props.hl = sub(o.hl);
  if (o.bad) props.bad = o.bad;
  if (o.ok) props.ok = o.ok;
  if (o.bad_at) props.bad_from = c.f(o.bad_at) - c.s0;
  if (o.top2d) props.top2d = o.top2d;
  if (o.dots) props.top2d_dots = true;
  if (o.strip_label) props.strip_label = o.strip_label;
  if (o.music) props.music = o.music;
  const phases = o.phases ? o.phases(c) : [];
  if (o.ok_at) {
    let keys = o.ok_at[1];
    if (keys === 'MATCHED' || keys === 'MATCHED_AFTER1') {
      const s = S(keys === 'MATCHED' ? c.after : upTo(RANGE[c.b][0] + 1));
      keys = U_EDGES.filter((k) => sideMatch(s, k));
    }
    phases.push({at: c.f(o.ok_at[0]) - c.s0, ok: keys});
  }
  if (o.hl_at) phases.push({at: c.f(o.hl_at[0]) - c.s0, hl: o.hl_at[1]});
  if (o.ok_end) phases.push({at: mv.moves[mv.moves.length - 1].at + 12, ok: sub(o.ok_end)});
  if (phases.length) props.phases = phases.sort((a, b) => a.at - b.at);
  if (o.counter) {
    const at = [];
    for (let i = 0; i < mv.moves.length; i += o.per) at.push(mv.moves[i].at);
    props.counter = {label: o.counter, at, of: o.of, from: o.from ?? 1};
  }
  if (o.spin_after) {
    props.spin = o.spin_after;
    props.spin_from = mv.moves[mv.moves.length - 1].at + 12;
  }
  if (o.cap) props.caption_from = c.f(o.cap) - c.s0;
  return [{start: c.s0, music: o.music, ...rub(props)}];
}
function staticScene(c, o) {
  const props = {setup: after(o.state)};
  const phases = [];
  if (o.stepbar) props.stepbar = {labels: STEPS, active: o.stepbar};
  if (o.top2d) props.top2d = o.top2d;
  if (o.dots) props.top2d_dots = true;
  if (o.hl) props.hl = o.hl;
  if (o.grey) props.grey = o.grey;
  if (o.pos) props.pos = o.pos;
  if (o.music) props.music = o.music;
  if (o.check) Object.assign(props, {hl: o.check, grey: 'rest'});
  if (o.hl_at) phases.push({at: c.f(o.hl_at[0]) - c.s0, hl: o.hl_at[1]});
  if (o.hl2_at) phases.push({at: c.f(o.hl2_at[0]) - c.s0, hl: o.hl2_at[1]});
  if (o.ok_at) {
    let keys = o.ok_at[1];
    if (keys === 'UPCORNERS') keys = U_CORNERS.filter((k) => yellowUp(S(after(o.state)), k));
    phases.push({at: c.f(o.ok_at[0]) - c.s0, ok: keys});
  }
  if (phases.length) props.phases = phases.sort((a, b) => a.at - b.at);
  if (o.tag) props.tags = [{text: o.tag[0], at: [0.78, 0.47], size: 50, color: 'accent', from: c.f(o.tag[1]) - c.s0}];
  return [{start: c.s0, music: o.music, ...rub({strip: false, ...props})}];
}

// ---------- tiếng động: [cụm từ, tên tiếng, dB] — tạo sau G3 (whoosh lấy lại ep18) ----------
const SFX = {
  B30: ['Đủ bốn cánh', 'ding', -12],
  B34: ['Hình kiểm tra', 'ding', -12], B45: ['Hình kiểm tra', 'ding', -12], B59: ['Hình kiểm tra', 'ding', -12],
  B68: ['Hình kiểm tra', 'ding', -12], B76: ['Hình kiểm tra', 'ding', -12], B82: ['Hình kiểm tra', 'ding', -12],
  B89: ['Đừng', 'buzz', -14],
  B93: ['Sáu mặt liền màu', 'tada', -10],
  B96: ['Tháo viên ấy ra', 'pop', -10],
};

const SFX_DONE = [];
// ---------- dựng ----------
const CHAPTER_TITLE = {
  B05: 'Làm quen\nViên, cách cầm, nước xoay', B16: 'Xáo khối giống hệt video', B21: 'Bước 1\nBông hoa, dấu cộng trắng', B35: 'Bước 2\nGóc trắng, xong tầng 1',
  B47: 'Bước 3\nTầng giữa', B62: 'Bước 4\nDấu cộng vàng', B69: 'Bước 5\nKhớp cạnh vàng', B77: 'Bước 6\nGóc vàng về đúng chỗ', B83: 'Bước 7\nXoay góc vàng', B95: 'Khối không giải được\nvà 6 công thức',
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
  else if (STATIC[b]) subs = staticScene(c, STATIC[b]);
  else throw new Error(`${b}: chưa có mô tả cảnh`);
  if (subs[0].start !== c.s0) throw new Error(`${b}: cảnh con đầu phải bắt đầu ở đầu khối`);
  // thẻ chương nằm trong khoảng lặng trước chương sau
  const nb = nextB(b);
  if (CHAPTER_TITLE[nb]) {
    let cs = c.last + 4;
    if (c.e0 - cs > 60) cs = c.e0 - 60;
    if (c.e0 - cs < 30) throw new Error(`${b}: khoảng lặng trước chương ${nb} chỉ ${c.e0 - cs} khung`);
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
// tổng khung không đổi
const tot = out.reduce((a, s) => a + s.duration_frames, 0);
if (tot !== sb.audio.total_frames) throw new Error(`Tổng khung ${tot} ≠ ${sb.audio.total_frames}`);
sb.scenes = out;
if (fs.existsSync(path.join(EP, 'assets/music/bed.wav'))) sb.audio.music_file = 'assets/music/bed.wav';
sb.gate.notes = '';
fs.writeFileSync(sbPath, JSON.stringify(sb, null, 2) + '\n');
console.log(`✓ ${out.length} cảnh · ${CHECKS.length} khẳng định đúng · tổng ${tot} khung`);
const byT = {};
out.forEach((s) => (byT[s.template_type] = (byT[s.template_type] ?? 0) + 1));
console.log(byT);
