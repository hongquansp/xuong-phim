import React from 'react';
import {AbsoluteFill, Easing, interpolate, random} from 'remotion';
import {theme} from '../lib/theme';
import type {Storyboard} from '../lib/types';

/**
 * anim_scene — phần thêm `ran`: con rắn, cái cưa và BÓNG của chúng trên tường, dựng bằng mã (thêm 2026-12-22 — ep49).
 * Thân rắn chạy theo một đường cong nên trườn, vắt qua, quấn, siết, đứt khúc được thật; bóng trên tường vẽ lại đúng dáng đó
 * (phóng to, đen, nhòe) nên rắn cử động là bóng cử động theo. Nét phẳng, viền nâu sẫm, má hồng — cùng khuôn nhân vật của kênh.
 * Cảnh không khai báo `ran` thì không đổi. Mọi mốc khung tính TỪ ĐẦU CẢNH; tọa độ 0–1 theo khung; độ dài tính theo bề ngang khung (1 = W).
 *
 * template_props.ran = {
 *   saw?     {at [x,y] (giữa cạnh dưới lưỡi cưa), w (dài lưỡi, mặc định 0,74), blocks? (hai khúc gỗ kê, mặc định true), opacity?, glint? [[khung, 0–1]…] vệt sáng chạy trên lưỡi}
 *   snake?   {
 *     paths    [[ [x,y,z]… ]…] một hay nhiều dáng, mỗi dáng là dãy điểm ĐUÔI → ĐẦU, cùng số điểm; z của điểm = đoạn NGAY SAU nó nằm trước (1) hay sau (0) lưỡi cưa
 *     pose     [[khung, k]…] dáng đang ở (0 = dáng đầu; 0,5 = giữa hai dáng) · pose_ease "inout" (mặc định) | "linear" | "out"
 *     go       [[khung, g]…] đầu rắn đang ở phần nào của đường (0–1, mặc định 1 = cuối đường) — tăng dần = trườn, thân theo đúng vết đầu
 *     len      dài thân (mặc định 1,7) · r bán kính thân (mặc định 0,03) · taper phần đuôi thuôn (mặc định 0,34)
 *     head     hệ số cỡ đầu (mặc định 1,2) · face 1 | -1 (mặc định theo hướng đi) · head_rot [[khung, độ]…] · head_max (mặc định 38)
 *     mood     [[khung, "calm" | "ouch" | "doubt" | "angry" | "bite" | "clamp" | "rage" | "strain" | "relax"]…]
 *     look     [[khung, dx, dy]…] hướng con ngươi (−1…1, theo chiều mặt)
 *     sway     biên độ đung đưa phần đầu (mặc định 0,004) · tremble [[khung, biên độ]…] run bần bật
 *     scratch? {d (cách đầu, W), w (dài vết, mặc định 0,06), at (khung hiện), dur?, side? 1 lưng | -1 bụng}
 *     hide?    true = chỉ vẽ bóng
 *   }
 *   shadow?  {pivot [x,y] (điểm giữ nguyên chỗ khi phóng — đặt đúng NGỌN ĐÈN thì bóng chiếu đúng như thật), k [[khung, hệ số]…],
 *             shift? [dx,dy] hoặc [[khung,dx,dy]…], op? [[khung, 0–1]…], blur? (px), floor? (mép dưới tường, 0–1 — bóng bị cắt ở đó)
 *             sun? true = bóng nắng (không bập bùng, không tắt theo đèn) · monster? [[khung, 0–1]…] (đầu bóng há miệng thành quái vật, mắt sáng), saw? (mặc định true), snake? (mặc định true),
 *             pieces? {at, every, n | cuts [d…] (chỗ đứt, cách đầu, W), to?, up?, slow?, crack?, light?} thân bóng đứt thành khúc, mặt cắt phẳng: `crack` khung trước đó
 *               vạch sáng (`light`) xé ngang từng chỗ; khúc đầu đứt ở khung `at`, mỗi khúc cách `every` khung; khúc nằm trên lưỡi bật lên (`up`, W, mặc định 0,12)
 *               rồi văng ra hai bên và rơi (`slow` > 1 = chậm hơn); khúc đầu rắn rơi SAU CÙNG}
 *   ruler?   {at [x,y] (vạch 0), w (dài 4 cm), tall? (cao, theo 1 cm — mặc định 0,8), from?, mark? (số phân tô nổi, mặc định 2), rot?} thước gỗ có số 1–4
 *   scales?  {from [x,y], land [[x,y]…], at, every?, dur?, still?} vài chiếc vảy xanh bay lả tả rồi nằm yên (still = nằm sẵn) — nói cái chết bằng biểu tượng
 *   sparks?  [{at [x,y], from, n?, r? (bán kính văng, W), dur?, color?}…] tia lửa nhỏ văng ra (răng cưa cứa, răng cắn vào thép)
 *   plasters? [{at [x,y], w, rot?, from?}…] miếng băng cá nhân (chỗ "bị xước" của người) — đặt `z` ≥ 40 để nằm trên nhân vật
 *   more?    [{như snake, thêm hue? (độ, đổi màu da), o? (hệ số độ dày viền, mặc định theo r), from? (khung bắt đầu hiện)}…] rắn phụ, vẽ SAU LƯNG con chính, không quấn cưa, không có bóng trên tường (gia đình nó đứng chờ ngoài cửa)
 *   z?       thứ tự lớp (mặc định 9 = dưới mọi `layers`) · flip? true = lật ngang cả sân khấu này (không dùng cùng `ruler`)
 *   lamp?    {at [x,y] (chân đèn), h? (cao, H; 0 = chỉ có quầng sáng), on? [[khung, 0–1]…] ngọn lửa (về 0 = tắt, có sợi khói), r, op} đèn dầu + quầng sáng bập bùng
 *   dim?     [[khung, 0–1]…] tối cả cảnh (nằm dưới rắn và cưa)
 * }
 */

type Bag = Record<string, unknown>;
type XY = {x: number; y: number};
type Pt = XY & {z: number};
type Sm = Pt & {nx: number; ny: number; d: number; cv: number}; // cv > 0: thân đang cong về phía BỤNG (1/px)
type V = {W: number; H: number; f: number};

const OUT = '#2B1408';
const BODY = '#93CE45';
const SPOT = '#4F9633';
const BELLY = '#F5E7B5';
const BLUSH = '#D8432E';
const SHADE = '#120A08';

const isBag = (v: unknown): v is Bag => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const pt = (v: unknown, d: [number, number]): [number, number] => (Array.isArray(v) && v.length >= 2 ? [num(v[0], d[0]), num(v[1], d[1])] : d);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const F2 = (x: number) => x.toFixed(1);

/** Giá trị theo mốc [[khung, v1, v2…]…]; số trần = cố định */
const keyed = (v: unknown, f: number, d: number, i = 1, ease = 'inout'): number => {
  if (typeof v === 'number') return v;
  const ks = Array.isArray(v) ? (v.filter((k) => Array.isArray(k) && k.length > i && typeof k[0] === 'number' && typeof k[i] === 'number') as number[][]) : [];
  if (!ks.length) return d;
  if (f <= ks[0][0]) return ks[0][i];
  for (let k = 0; k < ks.length - 1; k++) {
    const a = ks[k];
    const b = ks[k + 1];
    if (f >= a[0] && f <= b[0]) {
      const e = ease === 'linear' ? Easing.linear : ease === 'out' ? Easing.out(Easing.cubic) : Easing.inOut(Easing.quad);
      return interpolate(f, [a[0], Math.max(a[0] + 1, b[0])], [a[i], b[i]], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
    }
  }
  return ks[ks.length - 1][i];
};
/** Trạng thái chữ theo mốc [[khung, "tên"]…] */
const stepped = (v: unknown, f: number, d: string): string => {
  if (typeof v === 'string') return v;
  let out = d;
  if (Array.isArray(v)) for (const k of v) if (Array.isArray(k) && typeof k[0] === 'number' && typeof k[1] === 'string' && f >= k[0]) out = k[1];
  return out;
};

// ───── đường sống của thân ─────
const cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
const SUB = 14;

type Spine = {s: Sm[]; R: number; len: number; rad: (d: number) => number};
const spineOf = (s: Bag, v: V): Spine | null => {
  const raw = Array.isArray(s.paths) ? (s.paths as unknown[]) : [];
  const lists = raw.map((p) => (Array.isArray(p) ? (p.filter((q) => Array.isArray(q) && q.length >= 2) as number[][]) : [])).filter((p) => p.length >= 2);
  if (!lists.length) return null;
  const pose = Math.max(0, Math.min(lists.length - 1, keyed(s.pose, v.f, 0, 1, typeof s.pose_ease === 'string' ? s.pose_ease : 'inout')));
  const i0 = Math.floor(pose);
  const A = lists[i0];
  const B = lists[Math.min(lists.length - 1, i0 + 1)];
  const t = pose - i0;
  const n = Math.min(A.length, B.length);
  const c: Pt[] = Array.from({length: n}, (_, i) => ({
    x: (A[i][0] + (B[i][0] - A[i][0]) * t) * v.W,
    y: (A[i][1] + (B[i][1] - A[i][1]) * t) * v.H,
    z: num((t < 0.5 ? A : B)[i][2], 1),
  }));
  const dense: Pt[] = [];
  for (let i = 0; i < c.length - 1; i++) {
    const p0 = c[Math.max(0, i - 1)];
    const p3 = c[Math.min(c.length - 1, i + 2)];
    for (let k = 0; k < SUB; k++) dense.push({x: cr(p0.x, c[i].x, c[i + 1].x, p3.x, k / SUB), y: cr(p0.y, c[i].y, c[i + 1].y, p3.y, k / SUB), z: c[i].z});
  }
  dense.push({...c[c.length - 1], z: c[c.length - 2].z});
  const cum = [0];
  for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + Math.hypot(dense[i].x - dense[i - 1].x, dense[i].y - dense[i - 1].y));
  const total = cum[cum.length - 1];
  const R = num(s.r, 0.03) * v.W;
  const len = num(s.len, 1.7) * v.W;
  const sh = total * clamp01(keyed(s.go, v.f, 1, 1, typeof s.go_ease === 'string' ? s.go_ease : 'linear'));
  const step = Math.max(5, R * 0.2);
  let j = dense.length - 2;
  const at = (q: number): Pt => {
    if (q <= 0) {
      // đuôi còn ngoài đường: kéo thẳng theo hướng vào
      const dx = dense[1].x - dense[0].x;
      const dy = dense[1].y - dense[0].y;
      const l = Math.hypot(dx, dy) || 1;
      return {x: dense[0].x + (dx / l) * q, y: dense[0].y + (dy / l) * q, z: dense[0].z};
    }
    while (j > 0 && cum[j] > q) j--;
    const e = (q - cum[j]) / Math.max(1e-6, cum[j + 1] - cum[j]);
    return {x: dense[j].x + (dense[j + 1].x - dense[j].x) * e, y: dense[j].y + (dense[j + 1].y - dense[j].y) * e, z: dense[j].z};
  };
  const sway = num(s.sway, 0.004) * v.W;
  const tr = keyed(s.tremble, v.f, 0) * v.W;
  const out: Sm[] = [];
  for (let d = 0; d <= len; d += step) {
    const q = at(sh - d);
    const near = Math.exp(-d / (R * 7));
    out.push({
      x: q.x + sway * Math.sin(v.f / 11) * near + tr * ((random(`tx${v.f}`) - 0.5) * 1.2 + Math.sin(d / R + v.f * 2.3) * 0.5),
      y: q.y + sway * 0.7 * Math.sin(v.f / 8 + 1) * near + tr * ((random(`ty${v.f}`) - 0.5) * 1.2 + Math.cos(d / R + v.f * 1.9) * 0.5),
      z: q.z,
      nx: 0,
      ny: 0,
      d,
      cv: 0,
    });
  }
  for (let i = 0; i < out.length; i++) {
    const a = out[Math.max(0, i - 1)];
    const b = out[Math.min(out.length - 1, i + 1)];
    const l = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    out[i].nx = (a.y - b.y) / l; // pháp tuyến phía LƯNG (đi sang phải thì hướng lên)
    out[i].ny = -(a.x - b.x) / l;
  }
  for (let i = 0; i < out.length; i++) {
    const a = out[Math.max(0, i - 3)];
    const b = out[Math.min(out.length - 1, i + 3)];
    // pháp tuyến quay bao nhiêu trên quãng ±3 mẫu (i tăng = lùi về đuôi)
    let g = Math.atan2(a.ny, a.nx) - Math.atan2(b.ny, b.nx);
    if (g > Math.PI) g -= 2 * Math.PI;
    if (g < -Math.PI) g += 2 * Math.PI;
    out[i].cv = g / Math.max(1, b.d - a.d);
  }
  const taper = len * num(s.taper, 0.34);
  const rad = (d: number) => {
    const tp = clamp01((len - d) / taper);
    const neck = d < R * 2.4 ? 0.86 + (0.14 * d) / (R * 2.4) : 1;
    return R * (0.07 + 0.93 * Math.pow(Math.sin((tp * Math.PI) / 2), 0.85)) * neck;
  };
  return {s: out, R, len, rad};
};

/** Dải giữa hai độ lệch (tính theo pháp tuyến) từ mẫu a tới mẫu b */
const band = (sp: Spine, a: number, b: number, hi: (d: number) => number, lo: (d: number) => number, trim: 'ends' | 'all' | null = null): string => {
  let A = Math.max(0, a);
  let B = Math.min(sp.s.length - 1, b);
  // mẫu nằm trong khúc cong gấp mà dải ở phía trong: hai đầu đoạn thì bỏ ('ends'), miếng nối thì bỏ hết ('all')
  const bent = (i: number) => {
    const p = sp.s[i];
    return lo(p.d) < 0 && p.cv > 0 && 0.8 / p.cv < -lo(p.d);
  };
  if (trim) {
    while (A < B && bent(A)) A++;
    while (B > A && bent(B)) B--;
  }
  if (B <= A) return '';
  const seg: {up: string[]; dn: string[]}[] = [];
  let cur: {up: string[]; dn: string[]} | null = null;
  for (let i = A; i <= B; i++) {
    const p = sp.s[i];
    // phía trong khúc cong gấp: không để độ lệch vượt bán kính cong (khỏi gãy thành hình sao)
    const lim = (x: number) => (x < 0 && p.cv > 0 ? Math.max(x, -0.8 / p.cv) : x > 0 && p.cv < 0 ? Math.min(x, -0.8 / p.cv) : x);
    const h = lim(hi(p.d));
    const l = lim(lo(p.d));
    if (Math.abs(h - l) < Math.abs(hi(p.d) - lo(p.d)) * 0.3 || (trim === 'all' && bent(i))) {
      cur = null; // bị bóp gần hết → bỏ mẫu này, khỏi thành gai mảnh
      continue;
    }
    if (!cur) seg.push((cur = {up: [], dn: []}));
    cur.up.push(`${F2(p.x + p.nx * h)} ${F2(p.y + p.ny * h)}`);
    cur.dn.push(`${F2(p.x + p.nx * l)} ${F2(p.y + p.ny * l)}`);
  }
  // mảnh vụn ở hai đầu thì bỏ; các đoạn dài thì nối thẳng qua khúc cong gấp
  const longest = Math.max(0, ...seg.map((g) => g.up.length));
  const keep = seg.filter((g) => g.up.length >= Math.min(8, longest));
  const up = keep.flatMap((g) => g.up);
  const dn = keep.flatMap((g) => g.dn);
  if (up.length < 2) return '';
  return `M${up.join('L')}L${dn.reverse().join('L')}Z`;
};

/** Thân vẽ bằng nét đầu tròn (chỗ quấn gấp vẫn tròn đều); nhóm các mẫu gần cùng bề dày vào một nét */
const tube = (sp: Spine, a: number, b: number, extra: number, off = 0, wide = 1): {d: string; w: number}[] => {
  const A = Math.max(0, a);
  const B = Math.min(sp.s.length - 1, b);
  const out: {d: string; w: number}[] = [];
  let i = A;
  while (i < B) {
    const w0 = 2 * sp.rad(sp.s[i].d) * wide + extra * 2;
    const g: string[] = [];
    let k = i;
    for (; k <= B; k++) {
      const q = sp.s[k];
      const r = sp.rad(q.d);
      g.push(`${F2(q.x + q.nx * r * off)} ${F2(q.y + q.ny * r * off)}`);
      if (k > i && Math.abs(2 * r * wide + extra * 2 - w0) > 1.2) break;
    }
    out.push({d: `M${g.join('L')}`, w: w0});
    i = Math.max(i + 1, Math.min(k - 1, B));
  }
  return out;
};
const Tube: React.FC<{sp: Spine; a: number; b: number; extra: number; color: string; off?: number; wide?: number; butt?: boolean}> = ({sp, a, b, extra, color, off, wide, butt}) => (
  <g fill="none" stroke={color} strokeLinecap={butt ? 'butt' : 'round'} strokeLinejoin="round">
    {tube(sp, a, b, extra, off, wide).map((q, i) => (
      <path key={i} d={q.d} strokeWidth={F2(q.w)} />
    ))}
  </g>
);

/** Các đoạn liền nhau cùng nằm trước/sau lưỡi cưa, thứ tự ĐUÔI → ĐẦU */
const runsOf = (sp: Spine): {a: number; b: number; z: number}[] => {
  const r: {a: number; b: number; z: number}[] = [];
  let a = 0;
  for (let i = 1; i <= sp.s.length; i++) {
    if (i === sp.s.length || sp.s[i].z !== sp.s[a].z) {
      r.push({a, b: Math.min(sp.s.length - 1, i), z: sp.s[a].z});
      a = i;
    }
  }
  return r.reverse();
};

const Run: React.FC<{sp: Spine; a: number; b: number; o: number; mono?: string; flat?: boolean; blade?: (x: number, y: number, pad: number) => boolean}> = ({sp, a, b, o, mono, flat, blade}) => {
  const {rad, R} = sp;
  if (mono) return <Tube sp={sp} a={a} b={b} extra={o} color={mono} butt={flat} />;
  const spots: React.ReactNode[] = [];
  const gap = R * 2.5;
  const m = flat ? Math.ceil((R * 0.8) / Math.max(1, sp.s[1].d - sp.s[0].d)) : 0; // miếng nối: vẽ lại cả đốm chạm mép, khỏi bị cắt cụt
  for (let i = Math.max(1, a - m); i <= Math.min(b + m, sp.s.length - 1); i++) {
    const p = sp.s[i];
    if (p.d < R * 4.2 || Math.floor(p.d / gap) === Math.floor((p.d - (sp.s[1].d - sp.s[0].d)) / gap)) continue;
    const r = rad(p.d);
    if (r < R * 0.3) continue;
    if (p.z !== 1 && blade?.(p.x + p.nx * r * 0.42, p.y + p.ny * r * 0.42, r * 0.4)) continue; // khuất sau lưỡi cưa: bỏ hẳn, khỏi lòi nửa đốm
    const g = (Math.atan2(-p.nx, p.ny) * 180) / Math.PI;
    spots.push(<ellipse key={i} cx={0} cy={0} rx={r * 0.62} ry={r * 0.36} fill={SPOT} transform={`translate(${F2(p.x + p.nx * r * 0.42)} ${F2(p.y + p.ny * r * 0.42)}) rotate(${g.toFixed(1)})`} />);
  }
  const e = flat ? 2 : 0; // miếng nối: màu thân dài hơn viền một chút → không lộ vạch mảnh ở hai đầu
  return (
    <g>
      <Tube sp={sp} a={a} b={b} extra={o} color={OUT} butt={flat} />
      <Tube sp={sp} a={a - e} b={b + e} extra={0} color={BODY} butt={flat} />
      <path d={band(sp, a - e, b + e, (d) => -rad(d) * 0.36, (d) => -rad(d) * 1.01, flat ? 'all' : 'ends')} fill={BELLY} />
      {spots}
    </g>
  );
};

// ───── đầu rắn (đơn vị = bán kính thân; mặt quay sang phải; cổ nối ở gốc tọa độ) ─────
const SKULL = 'M-0.95 -0.5C-0.75 -1.9 0.55 -2.5 1.7 -2.4C2.95 -2.3 3.62 -1.5 3.68 -0.62C3.72 0.22 3.1 0.88 2.1 1.05C1 1.2 -0.2 1.2 -0.78 0.8C-1.1 0.5 -1.05 -0.05 -0.95 -0.5Z';
const JAW = 'M3.64 -0.1C3.1 0.42 2.1 0.52 1.15 0.3C0.4 0.14 -0.35 0.3 -0.86 0.72C-0.3 1.2 1 1.2 2.1 1.05C3.05 0.9 3.6 0.35 3.64 -0.1Z';
const UPPER = 'M-0.95 -0.5C-0.75 -1.9 0.55 -2.5 1.7 -2.4C2.95 -2.3 3.72 -1.6 3.86 -0.72C3.92 -0.32 3.7 -0.14 3.4 -0.12C2.5 -0.06 1.6 0.05 0.7 0.32L-0.86 0.74C-1.1 0.5 -1.05 -0.05 -0.95 -0.5Z';
const LOWER = 'M-0.9 0.35L0.8 0.2C1.7 0.22 2.5 0.2 3.1 0.12C3.5 0.1 3.55 0.5 3.25 0.75C2.5 1.25 0.4 1.45 -0.7 0.95Z';

type Mood = {open: number; brow: number; browUp: number; lid: number; pup: number; white: string; mouth: string; tears: boolean; sweat: boolean; shut: 'no' | 'pain' | 'happy'};
const MOOD: Record<string, Mood> = {
  calm: {open: 0, brow: 0, browUp: 0.12, lid: 0, pup: 0.33, white: '#FFFFFF', mouth: 'smile', tears: false, sweat: false, shut: 'no'},
  ouch: {open: 0, brow: -15, browUp: 0.04, lid: 0, pup: 0.2, white: '#FFFFFF', mouth: 'o', tears: false, sweat: true, shut: 'no'},
  doubt: {open: 0, brow: 15, browUp: -0.04, lid: 0.36, pup: 0.3, white: '#FFFFFF', mouth: 'flat', tears: false, sweat: false, shut: 'no'},
  angry: {open: 0, brow: 24, browUp: -0.12, lid: 0.26, pup: 0.24, white: '#FFF1EA', mouth: 'frown', tears: false, sweat: false, shut: 'no'},
  bite: {open: 1, brow: 25, browUp: -0.12, lid: 0.18, pup: 0.22, white: '#FFF1EA', mouth: 'open', tears: false, sweat: false, shut: 'no'},
  clamp: {open: 0, brow: 20, browUp: -0.05, lid: 0.12, pup: 0.24, white: '#FFFFFF', mouth: 'wavy', tears: true, sweat: false, shut: 'no'},
  rage: {open: 0, brow: 28, browUp: -0.16, lid: 0.2, pup: 0.17, white: '#F0452F', mouth: 'grit', tears: false, sweat: false, shut: 'no'},
  strain: {open: 0, brow: 26, browUp: -0.1, lid: 0, pup: 0, white: '#FFFFFF', mouth: 'grit', tears: false, sweat: true, shut: 'pain'},
  relax: {open: 0, brow: -6, browUp: 0.02, lid: 0, pup: 0, white: '#FFFFFF', mouth: 'smile', tears: false, sweat: false, shut: 'happy'},
};

const Eye: React.FC<{x: number; y: number; r: number; m: Mood; look: [number, number]; side: 1 | -1; id: string}> = ({x, y, r, m, look, side, id}) => {
  if (m.shut === 'pain') return <path d={`M${x - 0.42 * side} ${y - 0.42}L${x + 0.34 * side} ${y}L${x - 0.42 * side} ${y + 0.42}`} fill="none" stroke={OUT} strokeWidth={0.24} strokeLinecap="round" strokeLinejoin="round" />;
  if (m.shut === 'happy') return <path d={`M${x - r * 0.72} ${y + 0.12}Q${x} ${y - r * 0.95} ${x + r * 0.72} ${y + 0.12}`} fill="none" stroke={OUT} strokeWidth={0.22} strokeLinecap="round" />;
  return (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <circle cx={x} cy={y} r={r + 0.13} fill={OUT} />
      <circle cx={x} cy={y} r={r} fill={m.white} />
      <circle cx={x + look[0] * r * 0.42} cy={y + look[1] * r * 0.42 + m.lid * 0.22} r={m.pup} fill="#120806" />
      <circle cx={x + look[0] * r * 0.42 + m.pup * 0.35} cy={y + look[1] * r * 0.42 + m.lid * 0.22 - m.pup * 0.35} r={m.pup * 0.28} fill="#FFFFFF" />
      {m.lid > 0 && <rect x={x - r * 1.3} y={y - r * 2.6} width={r * 2.6} height={r * 1.6 + r * 2 * m.lid} fill={BODY} stroke={OUT} strokeWidth={0.13} clipPath={`url(#${id})`} transform={`rotate(${side * m.brow * 0.55} ${x} ${y})`} />}
    </g>
  );
};

const Mouth: React.FC<{kind: string}> = ({kind}) => {
  const line = {fill: 'none', stroke: OUT, strokeWidth: 0.17, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (kind) {
    case 'smile':
      return <path d="M3.4 0.02C2.9 0.42 2 0.46 1.3 0.16" {...line} />;
    case 'flat':
      return <path d="M3.4 0.12L1.7 0.26" {...line} />;
    case 'frown':
      return <path d="M3.4 0.38C2.9 0.02 2.2 0.02 1.6 0.4" {...line} />;
    case 'o':
      return <ellipse cx={2.75} cy={0.3} rx={0.3} ry={0.34} fill="#7A2318" stroke={OUT} strokeWidth={0.14} />;
    case 'wavy':
      return <path d="M3.42 0.1L3.06 0.34L2.72 0.1L2.38 0.36L2.04 0.12L1.7 0.38L1.4 0.16" {...line} />;
    case 'grit':
      return (
        <g>
          <path d="M3.44 -0.06C3.3 0.62 1.9 0.78 1.46 0.42C1.38 0.2 1.5 0.02 1.7 0C2.3 0.06 2.9 0 3.44 -0.06Z" fill="#FFFDF4" stroke={OUT} strokeWidth={0.14} strokeLinejoin="round" />
          <path d="M1.5 0.32C2.1 0.38 2.8 0.34 3.32 0.24M1.95 0.04L1.93 0.6M2.42 0.04L2.42 0.64M2.9 0L2.95 0.52" fill="none" stroke={OUT} strokeWidth={0.08} />
        </g>
      );
    default:
      return null;
  }
};

type HeadPose = {x: number; y: number; deg: number; face: 1 | -1; k: number};
const headPose = (s: Bag, sp: Spine, v: V): HeadPose => {
  const a = sp.s[0];
  const far = sp.s[Math.min(sp.s.length - 1, Math.max(2, Math.round((sp.R * 1.8) / Math.max(1, sp.s[1].d - sp.s[0].d))))];
  const tx = a.x - far.x;
  const ty = a.y - far.y;
  const face = (s.face === 1 || s.face === -1 ? s.face : tx >= 0 ? 1 : -1) as 1 | -1;
  let deg = (Math.atan2(face === 1 ? ty : -ty, face === 1 ? tx : -tx) * 180) / Math.PI;
  const lim = num(s.head_max, 38);
  deg = Math.max(-lim, Math.min(lim, deg));
  if (s.head_rot !== undefined) deg = keyed(s.head_rot, v.f, 0);
  return {x: a.x, y: a.y, deg, face, k: sp.R * num(s.head, 1.2)};
};
const headT = (h: HeadPose) => `translate(${F2(h.x)} ${F2(h.y)}) rotate(${h.deg.toFixed(2)}) scale(${(h.k * h.face).toFixed(3)} ${h.k.toFixed(3)})`;

/** Đầu rắn phủ lên cổ: viền đầu nằm DƯỚI lớp màu cổ nên không có vạch ngang cổ */
const Head: React.FC<{s: Bag; sp: Spine; v: V; o: number; id: string}> = ({s, sp, v, o, id}) => {
  const h = headPose(s, sp, v);
  const name = stepped(s.mood, v.f, 'calm');
  const m = MOOD[name] ?? MOOD.calm;
  const look: [number, number] = [keyed(s.look, v.f, 0.45), keyed(s.look, v.f, 0.1, 2)];
  const so = (o * 2) / h.k;
  const nk = Math.round((sp.R * 1.7) / Math.max(1, sp.s[1].d - sp.s[0].d));
  const rot = (deg: number, x: number, y: number) => `rotate(${deg} ${x} ${y})`;
  const up = m.open ? rot(-13 * m.open, 0.1, 0.3) : undefined;
  const lo = m.open ? rot(30 * m.open, 0.1, 0.45) : undefined;
  const flick = name === 'calm' || name === 'relax' ? Math.max(0, Math.sin(v.f / 5) * (Math.floor(v.f / 31) % 2 === 0 ? 1 : 0)) : 0;
  const tear = (v.f % 26) / 26;
  return (
    <g>
      <g transform={headT(h)}>
        {flick > 0.05 && <path d={`M3.55 0.05L${3.6 + 0.8 * flick} 0.12M${3.6 + 0.8 * flick} 0.12L${3.6 + 1.25 * flick} -0.12M${3.6 + 0.8 * flick} 0.12L${3.6 + 1.25 * flick} 0.38`} stroke="#C8382B" strokeWidth={0.15} strokeLinecap="round" fill="none" />}
        {m.open > 0 ? (
          <g>
            <path d={UPPER} fill={OUT} stroke={OUT} strokeWidth={so} strokeLinejoin="round" transform={up} />
            <path d={LOWER} fill={OUT} stroke={OUT} strokeWidth={so} strokeLinejoin="round" transform={lo} />
          </g>
        ) : (
          <path d={SKULL} fill={OUT} stroke={OUT} strokeWidth={so} strokeLinejoin="round" />
        )}
      </g>
      <path d={band(sp, 0, nk, sp.rad, (d) => -sp.rad(d))} fill={BODY} />
      <path d={band(sp, 0, nk, (d) => -sp.rad(d) * 0.36, (d) => -sp.rad(d))} fill={BELLY} />
      <g transform={headT(h)}>
        {m.open > 0 ? (
          <g>
            <path d="M0.5 0.25L3.5 -0.85L3.05 1.95L0.4 0.7Z" fill="#7A2318" />
            <path d="M0.9 0.6C1.6 0.55 2.3 0.95 2.75 1.35L2.5 1.62C1.9 1.3 1.3 1.05 0.8 0.95Z" fill="#E0705F" />
            <path d={LOWER} fill={BELLY} transform={lo} />
            <g transform={up}>
              <path d="M3.32 -0.16L3.06 0.66L2.8 -0.1ZM2.5 -0.08L2.28 0.6L2.04 -0.02Z" fill="#FFFDF4" stroke={OUT} strokeWidth={0.1} strokeLinejoin="round" />
              <path d={UPPER} fill={BODY} />
              <path d="M3.4 -0.12C2.5 -0.06 1.6 0.05 0.7 0.32" fill="none" stroke={OUT} strokeWidth={0.14} strokeLinecap="round" />
            </g>
          </g>
        ) : (
          <g>
            <path d={SKULL} fill={BODY} />
            <path d={JAW} fill={BELLY} />
            <Mouth kind={m.mouth} />
          </g>
        )}
        <g transform={up}>
          <circle cx={3.36} cy={-0.62} r={0.08} fill={OUT} />
          <circle cx={3.02} cy={-0.56} r={0.08} fill={OUT} />
          <path d="M0.05 -0.16L0.62 -0.22M0.08 0.12L0.65 0.06" stroke={BLUSH} strokeWidth={0.17} strokeLinecap="round" fill="none" />
          <Eye x={2.66} y={-1.22} r={0.62} m={m} look={look} side={-1} id={`${id}b`} />
          <Eye x={1.2} y={-1.16} r={0.76} m={m} look={look} side={1} id={`${id}a`} />
          {/* lông mày ngắn dày, mang cảm xúc */}
          <path d="M-0.62 0L0.62 0" stroke={OUT} strokeWidth={0.3} strokeLinecap="round" transform={`translate(1.16 ${-2.02 - m.browUp}) rotate(${m.brow})`} />
          <path d="M-0.5 0L0.5 0" stroke={OUT} strokeWidth={0.28} strokeLinecap="round" transform={`translate(2.66 ${-1.88 - m.browUp}) rotate(${-m.brow})`} />
          {m.tears && (
            <g fill="#8FD3F5" stroke={OUT} strokeWidth={0.08}>
              <path d="M0 -0.42C0.26 -0.08 0.3 0.12 0 0.24C-0.3 0.12 -0.26 -0.08 0 -0.42Z" transform={`translate(${0.78 - tear * 0.3} ${-0.32 + tear * 1.7}) scale(${1.15 - tear * 0.3})`} opacity={1 - tear * tear} />
              <path d="M0 -0.42C0.26 -0.08 0.3 0.12 0 0.24C-0.3 0.12 -0.26 -0.08 0 -0.42Z" transform={`translate(2.95 ${-0.42 + ((tear + 0.5) % 1) * 1.5}) scale(0.95)`} opacity={1 - ((tear + 0.5) % 1) ** 2} />
              <path d="M0.55 -0.62Q1.2 -0.28 1.84 -0.62Q1.2 -0.5 0.55 -0.62Z" stroke="none" />
            </g>
          )}
          {m.sweat && <path d="M0 -0.42C0.26 -0.08 0.3 0.12 0 0.24C-0.3 0.12 -0.26 -0.08 0 -0.42Z" fill="#8FD3F5" stroke={OUT} strokeWidth={0.08} transform={`translate(${-0.35 - tear * 0.25} ${-1.75 + tear * 1.1}) scale(1.1)`} opacity={1 - tear * tear} />}
        </g>
      </g>
    </g>
  );
};

/** Đầu của BÓNG: đen đặc; monster > 0 thì há miệng răng nhọn, mắt sáng */
const HeadShade: React.FC<{s: Bag; sp: Spine; v: V; o: number; mon: number}> = ({s, sp, v, o, mon}) => {
  const h = headPose(s, sp, v);
  const m = MOOD[stepped(s.mood, v.f, 'calm')] ?? MOOD.calm;
  const open = Math.max(m.open, mon);
  const so = (o * 2) / h.k;
  const grow = 1 + 0.28 * mon;
  return (
    <g transform={`${headT(h)} scale(${grow.toFixed(3)})`} fill={SHADE} stroke={SHADE} strokeWidth={so} strokeLinejoin="round">
      {open > 0.02 ? (
        <g>
          <path d={UPPER} transform={`rotate(${-18 * open} 0.1 0.3)`} />
          <path d={LOWER} transform={`rotate(${32 * open} 0.1 0.45)`} />
          {mon > 0.02 && (
            <g strokeWidth={0.05}>
              <path d="M3.5 -0.2L3.2 0.75L2.86 -0.12ZM2.76 -0.12L2.46 0.62L2.12 -0.06ZM2 -0.05L1.75 0.52L1.45 0.05Z" transform={`rotate(${-18 * open} 0.1 0.3)`} />
              <path d="M3.3 0.24L3.02 -0.5L2.7 0.2ZM2.6 0.22L2.36 -0.4L2.02 0.22Z" transform={`rotate(${32 * open} 0.1 0.45)`} />
              <path d="M-0.7 -0.9L-1.9 -1.55L-0.5 -1.5ZM-0.3 -1.6L-1.1 -2.5L0.3 -2.1Z" />
            </g>
          )}
        </g>
      ) : (
        <path d={SKULL} />
      )}
      {mon > 0.05 && (
        <g fill="#FFD98A" stroke="none" opacity={mon} transform={`rotate(${-18 * open} 0.1 0.3)`}>
          <path d="M0.75 -1.62L1.95 -1.02C1.5 -0.78 0.95 -0.95 0.75 -1.62Z" />
          <path d="M3.3 -1.6L2.4 -1.04C2.75 -0.82 3.2 -1 3.3 -1.6Z" />
        </g>
      )}
    </g>
  );
};

// ───── cái cưa ─────
/** Hình lưỡi cưa theo tọa độ px: gốc = giữa cạnh dưới lưỡi, L = dài lưỡi; răng quay lên, tay cầm bên trái */
const sawGeo = (L: number) => {
  const x0 = -L / 2;
  const h0 = L * 0.225; // cao ở gốc (sát tay cầm)
  const h1 = L * 0.125; // cao ở mũi
  const N = 17;
  const th = L * 0.036;
  const top = (x: number) => -(h0 + ((h1 - h0) * (x - x0)) / L);
  let teeth = '';
  for (let i = 0; i < N; i++) {
    const a = x0 + (L * i) / N;
    const b = x0 + (L * (i + 1)) / N;
    teeth += `L${F2(a + (b - a) * 0.62)} ${F2(top(a + (b - a) * 0.62) - th)}L${F2(b)} ${F2(top(b))}`;
  }
  const blade = `M${F2(x0)} 0L${F2(x0)} ${F2(top(x0))}${teeth}L${F2(x0 + L)} 0Z`;
  const bevel = `M${F2(x0)} ${F2(top(x0) * 0.8)}L${F2(x0 + L)} ${F2(top(x0 + L) * 0.76)}L${F2(x0 + L)} ${F2(top(x0 + L))}L${F2(x0)} ${F2(top(x0))}Z`;
  const u = L * 0.01;
  const hx = x0 - u * 1.5;
  // tay cầm gỗ: khối tròn có lỗ luồn tay
  const handle =
    `M${F2(hx + u * 6)} ${F2(u * 1.2)}C${F2(hx - u * 4)} ${F2(u * 3.4)} ${F2(hx - u * 18)} ${F2(u * 3)} ${F2(hx - u * 21)} ${F2(-u * 3)}` +
    `C${F2(hx - u * 23)} ${F2(-u * 8)} ${F2(hx - u * 20)} ${F2(-u * 12)} ${F2(hx - u * 21)} ${F2(-u * 17)}` +
    `C${F2(hx - u * 22)} ${F2(-u * 24)} ${F2(hx - u * 15)} ${F2(-u * 28)} ${F2(hx - u * 9)} ${F2(-u * 27)}` +
    `C${F2(hx - u * 3)} ${F2(-u * 27.5)} ${F2(hx + u * 3)} ${F2(-u * 26)} ${F2(hx + u * 6)} ${F2(-u * 21)}Z` +
    `M${F2(hx - u * 6)} ${F2(-u * 20)}C${F2(hx - u * 12)} ${F2(-u * 21)} ${F2(hx - u * 14.5)} ${F2(-u * 17)} ${F2(hx - u * 14)} ${F2(-u * 12)}` +
    `C${F2(hx - u * 14)} ${F2(-u * 6)} ${F2(hx - u * 11)} ${F2(-u * 4)} ${F2(hx - u * 6)} ${F2(-u * 5)}` +
    `C${F2(hx - u * 2.5)} ${F2(-u * 6)} ${F2(hx - u * 2.5)} ${F2(-u * 19)} ${F2(hx - u * 6)} ${F2(-u * 20)}Z`;
  return {x0, h0, h1, top, blade, bevel, handle, u, hx};
};

const Saw: React.FC<{s: Bag; v: V; o: number; mono?: string}> = ({s, v, o, mono}) => {
  const [cx, cy] = pt(s.at, [0.54, 0.64]);
  const L = num(s.w, 0.74) * v.W;
  const g = sawGeo(L);
  const gl = keyed(s.glint, v.f, 0);
  const x = cx * v.W;
  const y = cy * v.H;
  if (mono)
    return (
      <g transform={`translate(${F2(x)} ${F2(y)})`} fill={mono} stroke={mono} strokeWidth={o * 1.4} strokeLinejoin="round">
        <path d={g.blade} />
        <path d={g.handle} fillRule="evenodd" />
      </g>
    );
  const gx = g.x0 + L * (gl * 1.2 - 0.1);
  return (
    <g transform={`translate(${F2(x)} ${F2(y)})`} opacity={num(s.opacity, 1)}>
      <clipPath id="luoi-cua">
        <path d={g.blade} />
      </clipPath>
      <path d={g.blade} fill="#B9C6D2" stroke={OUT} strokeWidth={o * 2} strokeLinejoin="round" />
      <path d={g.blade} fill="#B9C6D2" />
      <path d={g.bevel} fill="#DCE6EE" />
      <path d={`M${F2(g.x0 + L * 0.1)} ${F2(-g.h0 * 0.3)}L${F2(g.x0 + L * 0.72)} ${F2(-g.h1 * 0.42)}`} stroke="#93A3B2" strokeWidth={o * 0.7} strokeLinecap="round" />
      {gl > 0 && gl < 1 && (
        <g clipPath="url(#luoi-cua)">
          <path d={`M${F2(gx)} 20L${F2(gx + 60)} ${F2(-g.h0 * 1.4)}L${F2(gx + 130)} ${F2(-g.h0 * 1.4)}L${F2(gx + 70)} 20Z`} fill="#FFFFFF" opacity={0.75} />
        </g>
      )}
      <path d={g.handle} fillRule="evenodd" fill="#C2723A" stroke={OUT} strokeWidth={o * 2} strokeLinejoin="round" />
      <path d={g.handle} fillRule="evenodd" fill="#C2723A" />
      <path d={`M${F2(g.hx - g.u * 17.5)} ${F2(-g.u * 5)}C${F2(g.hx - g.u * 18.5)} ${F2(-g.u * 11)} ${F2(g.hx - g.u * 17)} ${F2(-g.u * 17)} ${F2(g.hx - g.u * 14)} ${F2(-g.u * 23)}`} stroke="#96521F" strokeWidth={o * 0.7} strokeLinecap="round" fill="none" />
      <circle cx={g.hx + g.u * 1.5} cy={-g.u * 6} r={g.u * 1.5} fill="#F1D28C" stroke={OUT} strokeWidth={o * 0.6} />
      <circle cx={g.hx + g.u * 1.5} cy={-g.u * 16} r={g.u * 1.5} fill="#F1D28C" stroke={OUT} strokeWidth={o * 0.6} />
    </g>
  );
};

/** Hai khúc gỗ kê dưới lưỡi cưa: có khe hở nên thân rắn luồn xuống dưới quấn được */
const Blocks: React.FC<{s: Bag; v: V; o: number}> = ({s, v, o}) => {
  const [cx, cy] = pt(s.at, [0.54, 0.64]);
  const L = num(s.w, 0.74) * v.W;
  const w = L * 0.13;
  const h = L * 0.095;
  return (
    <g transform={`translate(${F2(cx * v.W)} ${F2(cy * v.H)})`}>
      <ellipse cx={0} cy={h * 1.02} rx={L * 0.66} ry={h * 0.32} fill="rgba(0,0,0,0.32)" />
      {[-0.4, 0.4].map((k) => (
        <g key={k} transform={`translate(${F2(L * k)} 0)`}>
          <rect x={-w / 2} y={-o} width={w} height={h + o} rx={o * 1.2} fill="#9C6233" stroke={OUT} strokeWidth={o * 1.7} />
          <path d={`M${F2(-w * 0.34)} ${F2(h * 0.42)}L${F2(w * 0.28)} ${F2(h * 0.42)}M${F2(-w * 0.2)} ${F2(h * 0.7)}L${F2(w * 0.36)} ${F2(h * 0.7)}`} stroke="#74431C" strokeWidth={o * 0.6} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

/** Vết xước mảnh như sợi chỉ trên thân (không máu): vạch chạy ra rồi còn lại nét mảnh */
const Scratch: React.FC<{c: Bag; sp: Spine; v: V; o: number}> = ({c, sp, v, o}) => {
  const at = num(c.at, 0);
  if (v.f < at) return null;
  const p = clamp01((v.f - at + 1) / Math.max(1, num(c.dur, 5)));
  const d0 = num(c.d, 0.5) * v.W;
  const w = num(c.w, 0.06) * v.W;
  const side = num(c.side, 1);
  const ps = sp.s.filter((q) => q.d <= d0 + w / 2 && q.d >= d0 + w / 2 - w * p);
  if (ps.length < 2) return null;
  const off = (q: Sm) => sp.rad(q.d) * 0.1 * side;
  const line = `M${ps.map((q) => `${F2(q.x + q.nx * off(q))} ${F2(q.y + q.ny * off(q))}`).join('L')}`;
  const fl = clamp01(1 - (v.f - at) / 12);
  const e = ps[ps.length - 1];
  return (
    <g>
      <path d={line} stroke="#FFFFFF" strokeWidth={o * 1.9} strokeLinecap="round" fill="none" opacity={0.85 + 0.15 * fl} />
      <path d={line} stroke="#C8301F" strokeWidth={o * 0.95} strokeLinecap="round" fill="none" />
      {fl > 0.35 && <circle cx={e.x + e.nx * off(e)} cy={e.y + e.ny * off(e)} r={o * 2.6 * fl} fill="#FFFFFF" opacity={fl} />}
    </g>
  );
};

/** Thân bóng đứt thành khúc (mặt cắt phẳng): vạch sáng xé ngang trước, rồi mỗi khúc bật ra và rơi xuống chân tường */
const Pieces: React.FC<{p: Bag; sp: Spine; s: Bag; v: V; o: number; mon: number}> = ({p, sp, s, v, o, mon}) => {
  const at = num(p.at, 0);
  const every = num(p.every, 2);
  const last = sp.s.length - 1;
  const step = sp.s[1].d - sp.s[0].d;
  const end = Math.round(last * num(p.to, 1));
  const cuts = (
    Array.isArray(p.cuts)
      ? (p.cuts.filter((x) => typeof x === 'number') as number[]).map((d) => Math.round((d * v.W) / step))
      : Array.from({length: Math.max(1, Math.round(num(p.n, 6)) - 1)}, (_, i) => Math.round((end * (i + 1)) / Math.max(2, Math.round(num(p.n, 6)))))
  ).filter((i) => i > 1 && i < end);
  const bounds = [0, ...cuts, end];
  const n = bounds.length - 1;
  // khúc 0 là đầu rắn: rơi sau cùng; các khúc khác đứt xen kẽ, gần như cùng lúc
  const order = [...Array.from({length: n - 1}, (_, i) => i + 1).sort((i, j) => random(`thu-tu-${i}`) - random(`thu-tu-${j}`)), 0];
  const up = num(p.up, 0.12) * v.W;
  const slow = Math.max(0.3, num(p.slow, 1));
  const G = (0.0011 * v.W) / (slow * slow); // px / khung²
  const cx = bounds.slice(1, -1).reduce((q, i) => q + sp.s[i].x, 0) / Math.max(1, n - 1);
  const cy = bounds.slice(1, -1).reduce((q, i) => q + sp.s[i].y, 0) / Math.max(1, n - 1);
  const lead = Math.max(1, num(p.crack, 9));
  const ck = v.f < at ? clamp01((v.f - (at - lead)) / lead) : 0;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const a = bounds[i];
        const b = bounds[i + 1];
        const m = sp.s[Math.round((a + b) / 2)];
        const t = v.f - (at + order.indexOf(i) * every);
        const q = Math.max(0, t);
        const out = Math.max(-1, Math.min(1, (m.x - cx) / (0.22 * v.W))) + (random(`huong-${i}`) - 0.5) * 0.8; // văng ra khỏi tâm
        const turn = random(`chieu-${i}`) > 0.5 ? 1 : -1;
        const v0 = i === 0 ? 0 : Math.sqrt(2 * G * up * (0.6 + 0.5 * random(`bat-${i}`)) * (m.y < cy ? 1 : 0.18));
        const dx = (out * q * (i === 0 ? 0.6 : 1) * 0.0024 * v.W) / slow;
        const dy = -v0 * q + 0.5 * G * q * q;
        const rot = (turn * q * (i === 0 ? 0.5 : 1 + random(`xoay-${i}`) * 1.6)) / slow;
        return (
          <g key={i} transform={`translate(${F2(dx)} ${F2(dy)}) rotate(${rot.toFixed(2)} ${F2(m.x)} ${F2(m.y)})`}>
            <Run sp={sp} a={a + (t >= 0 && i > 0 ? 1 : 0)} b={b - (t >= 0 ? 1 : 0)} o={o} mono={SHADE} flat />
            {i === 0 && <HeadShade s={s} sp={sp} v={v} o={o} mon={mon * clamp01(1 - (v.f - at) / 7)} />}
          </g>
        );
      })}
      {ck > 0 &&
        cuts.map((i) => {
          const q = sp.s[i];
          const r = (sp.rad(q.d) + o * 1.6) * ck;
          return <path key={`c${i}`} d={`M${F2(q.x + q.nx * r)} ${F2(q.y + q.ny * r)}L${F2(q.x - q.nx * r)} ${F2(q.y - q.ny * r)}`} stroke={typeof p.light === 'string' ? p.light : '#FFE2A8'} strokeWidth={o * (0.5 + 0.9 * ck)} strokeLinecap="round" />;
        })}
    </g>
  );
};

/** Vài chiếc vảy xanh bay lả tả rồi nằm yên */
const Scales: React.FC<{c: Bag; v: V; o: number}> = ({c, v, o}) => {
  const [x0, y0] = pt(c.from, [0.55, 0.3]);
  const land = Array.isArray(c.land) ? (c.land.filter((q) => Array.isArray(q) && q.length >= 2) as number[][]) : [];
  const dur = Math.max(1, num(c.dur, 60));
  const r = v.W * num(c.size, 0.015);
  return (
    <g>
      {land.map((q, i) => {
        const k = c.still === true ? 1 : clamp01((v.f - num(c.at, 0) - i * num(c.every, 7)) / dur);
        if (k <= 0) return null;
        const w = Math.sin(k * Math.PI * 3.2 + i * 1.9) * (1 - k);
        const x = (x0 + (random(`vay-${i}`) - 0.5) * 0.18) * (1 - k) + q[0] * k + w * 0.055;
        const y = y0 * (1 - k) + q[1] * k;
        const rot = (random(`vay-r-${i}`) - 0.5) * 70 + w * 75;
        return (
          <g key={i} transform={`translate(${F2(x * v.W)} ${F2(y * v.H)}) rotate(${rot.toFixed(1)}) scale(${(r * (0.8 + 0.4 * random(`vay-c-${i}`))).toFixed(2)} ${(r * (0.55 + 0.45 * Math.abs(w))).toFixed(2)})`}>
            <path d="M0 -1C0.95 -0.75 1.05 0.4 0 1.1C-1.05 0.4 -0.95 -0.75 0 -1Z" fill={i % 2 ? SPOT : BODY} stroke={OUT} strokeWidth={o * 1.3} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
};

/** Tia lửa nhỏ: vạch ngắn văng ra rồi rơi */
const Sparks: React.FC<{p: Bag; v: V; o: number; seed: string}> = ({p, v, o, seed}) => {
  const t = v.f - num(p.from, 0);
  const dur = Math.max(4, num(p.dur, 11));
  if (t < 0 || t > dur) return null;
  const [x, y] = pt(p.at, [0.5, 0.5]);
  const n = Math.round(num(p.n, 9));
  const r = num(p.r, 0.09) * v.W;
  const k = Easing.out(Easing.cubic)(t / dur);
  const tail = Easing.out(Easing.cubic)(Math.max(0, t - 2.5) / dur);
  return (
    <g strokeLinecap="round">
      {Array.from({length: n}, (_, i) => {
        const a = -Math.PI * (0.08 + (0.84 * (i + 0.7 * random(`${seed}-tia-${i}`))) / n); // văng lên hai bên
        const l = r * (0.55 + 0.6 * random(`${seed}-dai-${i}`));
        const q = (e: number): string => `${F2(x * v.W + Math.cos(a) * l * e)} ${F2(y * v.H + Math.sin(a) * l * e + 0.55 * l * e * e)}`;
        const d = `M${q(tail)}L${q(k)}`;
        return (
          <g key={i} opacity={1 - Math.max(0, t / dur - 0.7) / 0.3}>
            <path d={d} stroke={OUT} strokeWidth={o * 1.5} />
            <path d={d} stroke={i % 3 === 0 ? '#FFFFFF' : typeof p.color === 'string' ? p.color : '#FFD257'} strokeWidth={o * 0.75} />
          </g>
        );
      })}
    </g>
  );
};

/** Băng cá nhân: chỗ "bị xước" của người */
const Plaster: React.FC<{p: Bag; v: V; o: number}> = ({p, v, o}) => {
  const t = v.f - num(p.from, -30);
  if (t < 0) return null;
  const [x, y] = pt(p.at, [0.5, 0.5]);
  const w = num(p.w, 0.08) * v.W;
  const h = w * 0.36;
  const k = t >= 9 ? 1 : interpolate(t, [0, 5, 9], [0.3, 1.22, 1], {extrapolateRight: 'clamp'});
  return (
    <g transform={`translate(${F2(x * v.W)} ${F2(y * v.H)}) rotate(${num(p.rot, -20)}) scale(${k.toFixed(3)})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#EDBE8C" stroke={OUT} strokeWidth={o * 0.9} />
      <rect x={-w * 0.17} y={-h / 2 + o * 0.3} width={w * 0.34} height={h - o * 0.6} fill="#FBE3C6" stroke={OUT} strokeWidth={o * 0.45} />
      {[-0.36, -0.28, 0.28, 0.36].flatMap((a) => [-0.16, 0.16].map((b) => <circle key={`${a}${b}`} cx={w * a} cy={h * b} r={h * 0.055} fill="#B07A48" />))}
    </g>
  );
};

/** Đèn dầu: chân đồng, bầu dầu, thông phong thủy tinh; ngọn lửa bập bùng, tắt thì còn sợi khói */
const Lamp: React.FC<{l: Bag; v: V; o: number}> = ({l, v, o}) => {
  const h = num(l.h, 0) * v.H;
  if (h <= 0) return null;
  const [x, y] = pt(l.at, [0.8, 0.735]);
  const on = clamp01(keyed(l.on, v.f, 1));
  const u = h / 10; // đèn cao 10 đơn vị, rộng ~5
  const fk = 1 + 0.1 * Math.sin(v.f / 2.3) + 0.07 * Math.sin(v.f / 1.3 + 1);
  const sw = 0.12 * Math.sin(v.f / 4.1);
  const off = Array.isArray(l.on) ? Math.max(0, v.f - num((l.on as number[][]).filter((q) => Array.isArray(q) && q[1] === 0)[0]?.[0], 1e9)) : 0;
  const w = (o * 1.7) / u;
  return (
    <g transform={`translate(${F2(x * v.W)} ${F2(y * v.H)}) scale(${u.toFixed(3)})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={0.05} rx={2.9} ry={0.55} fill="rgba(0,0,0,0.35)" />
      <path d="M-2 0L2 0L1.5 -0.75L0.55 -1.1L0.5 -1.7L-0.5 -1.7L-0.55 -1.1L-1.5 -0.75Z" fill="#C08A2E" stroke={OUT} strokeWidth={w} />
      <path d="M-1.9 -2.9C-1.9 -1.9 -1 -1.6 0 -1.6C1 -1.6 1.9 -1.9 1.9 -2.9C1.9 -3.9 1 -4.2 0 -4.2C-1 -4.2 -1.9 -3.9 -1.9 -2.9Z" fill="#E2A63C" stroke={OUT} strokeWidth={w} />
      <path d="M-1.2 -3.2C-1 -3.7 -0.5 -3.8 -0.1 -3.85" fill="none" stroke="#FFE3A0" strokeWidth={w * 0.8} />
      <path d="M-1 -4.2L1 -4.2L0.85 -4.9L-0.85 -4.9Z" fill="#8A5A1C" stroke={OUT} strokeWidth={w} />
      <path d="M-0.75 -4.9C-1.75 -5.9 -1.7 -7.1 -0.85 -8C-0.65 -8.4 -0.62 -9.2 -0.62 -10L0.62 -10C0.62 -9.2 0.65 -8.4 0.85 -8C1.7 -7.1 1.75 -5.9 0.75 -4.9Z" fill={on > 0 ? 'rgba(255,214,130,0.42)' : 'rgba(190,210,225,0.3)'} stroke={OUT} strokeWidth={w} />
      {on > 0.03 && (
        <g transform={`translate(0 -5) scale(${(0.55 + 0.45 * on).toFixed(3)} ${(on * fk).toFixed(3)}) skewX(${(sw * 40).toFixed(1)})`}>
          <path d="M0 0.05C-0.85 -0.3 -0.72 -1.2 0 -2.5C0.72 -1.2 0.85 -0.3 0 0.05Z" fill="#FF9C2B" />
          <path d="M0 0C-0.42 -0.2 -0.38 -0.75 0 -1.5C0.38 -0.75 0.42 -0.2 0 0Z" fill="#FFF3B0" />
        </g>
      )}
      <path d="M-1.05 -5.7C-1.25 -6.3 -1.15 -6.9 -0.85 -7.4" fill="none" stroke="#FFFFFF" strokeWidth={w * 0.7} opacity={0.75} />
      {off > 0 && off < 80 && (
        <path
          d={`M0 -10.2C${(0.8 * Math.sin(off / 9)).toFixed(2)} ${(-10.2 - off * 0.05).toFixed(2)} ${(-0.9 * Math.sin(off / 11)).toFixed(2)} ${(-10.2 - off * 0.1).toFixed(2)} ${(0.7 * Math.sin(off / 8)).toFixed(2)} ${(-10.2 - off * 0.15).toFixed(2)}`}
          fill="none"
          stroke="#E8E2D8"
          strokeWidth={0.4}
          opacity={0.6 * clamp01(1 - off / 80)}
        />
      )}
    </g>
  );
};

const Ruler: React.FC<{r: Bag; v: V; o: number}> = ({r, v, o}) => {
  const from = num(r.from, -20);
  if (v.f < from) return null;
  const [x, y] = pt(r.at, [0.3, 0.7]);
  const w = num(r.w, 0.32) * v.W;
  const cm = w / 4;
  const h = cm * num(r.tall, 0.8);
  const mk = num(r.mark, 2);
  return (
    <g transform={`translate(${F2(x * v.W)} ${F2(y * v.H)}) rotate(${num(r.rot, 0)})`}>
      <rect x={-cm * 0.25} y={0} width={w + cm * 0.5} height={h} rx={o * 0.8} fill="#F2C879" stroke={OUT} strokeWidth={o * 1.1} />
      {mk > 0 && <rect x={0} y={o * 0.5} width={cm * mk} height={h - o} fill="#E04A33" />}
      {Array.from({length: 9}, (_, i) => (
        <path key={i} d={`M${F2((cm * i) / 2)} ${F2(o * 0.8)}L${F2((cm * i) / 2)} ${F2(h * (i % 2 ? 0.26 : 0.42))}`} stroke={OUT} strokeWidth={o * (i % 2 ? 0.4 : 0.6)} strokeLinecap="round" />
      ))}
      {[1, 2, 3, 4].map((i) => (
        <text key={`so${i}`} x={F2(cm * i)} y={F2(h * 0.88)} fontSize={F2(h * 0.46)} fontFamily={theme.font} fontWeight={800} textAnchor={i === 4 ? 'end' : 'middle'} fill={i <= mk ? '#FFFFFF' : OUT}>
          {i}
        </text>
      ))}
    </g>
  );
};

export const SnakeStage: React.FC<{r: Bag; sb: Storyboard; f: number; seed: string}> = ({r, sb, f, seed}) => {
  const W = sb.width;
  const H = sb.height;
  const v: V = {W, H, f};
  const o = W * 0.0068; // độ dày viền
  const saw = isBag(r.saw) ? r.saw : null;
  const sn = isBag(r.snake) ? r.snake : null;
  const sh = isBag(r.shadow) ? r.shadow : null;
  const sp = sn ? spineOf(sn, v) : null;
  const runs = sp ? runsOf(sp) : [];
  /** Điểm (px) có nằm trong lưỡi cưa (nới thêm pad) không */
  const blade = (() => {
    if (!saw || saw.hide === true) return undefined;
    const [cx, cy] = pt(saw.at, [0.54, 0.64]);
    const L = num(saw.w, 0.74) * W;
    const g = sawGeo(L);
    return (x: number, y: number, pad: number) => {
      const X = x - cx * W;
      const Y = y - cy * H;
      return X > g.x0 - pad && X < g.x0 + L + pad && Y > g.top(X) - L * 0.036 - pad && Y < pad;
    };
  })();
  const svg = {position: 'absolute' as const, left: 0, top: 0, width: W, height: H, overflow: 'visible' as const};
  const dim = keyed(r.dim, f, 0);
  const lamp = isBag(r.lamp) ? r.lamp : null;
  const lit = lamp ? clamp01(keyed(lamp.on, f, 1)) : 1;
  const flick = 0.86 + 0.09 * Math.sin(f / 3.7) + 0.05 * Math.sin(f / 1.9 + 2);

  let shade: React.ReactNode = null;
  if (sh) {
    const [px, py] = pt(sh.pivot, [0.45, 0.66]);
    const moves = Array.isArray(sh.shift) && Array.isArray(sh.shift[0]);
    const [dx, dy] = moves ? [keyed(sh.shift, f, 0, 1), keyed(sh.shift, f, 0, 2)] : pt(sh.shift, [0, 0]);
    const sun = sh.sun === true;
    const k = keyed(sh.k, f, 1.9) * (sun ? 1 : 1 + 0.006 * Math.sin(f / 3.7));
    const op = keyed(sh.op, f, 0.62) * (sun ? 1 : (0.93 + 0.07 * flick) * lit);
    const mon = keyed(sh.monster, f, 0);
    const floor = num(sh.floor, 1) * H;
    const pcs = isBag(sh.pieces) ? sh.pieces : null;
    shade = (
      <svg viewBox={`0 0 ${W} ${H}`} style={{...svg, opacity: op, filter: `blur(${num(sh.blur, 5)}px)`}}>
        <clipPath id={`${seed}-tuong`}>
          <rect x={-W} y={-H} width={W * 3} height={H + floor} />
        </clipPath>
        <g clipPath={`url(#${seed}-tuong)`}>
          <g transform={`translate(${F2((px + dx) * W)} ${F2((py + dy) * H)}) scale(${k.toFixed(4)}) translate(${F2(-px * W)} ${F2(-py * H)})`}>
            {saw && sh.saw !== false && <Saw s={saw} v={v} o={o} mono={SHADE} />}
            {sp && sn && sh.snake !== false && (pcs ? <Pieces p={pcs} sp={sp} s={sn} v={v} o={o} mon={mon} /> : (
              <g>
                {runs.map((q, i) => <Run key={i} sp={sp} a={q.a} b={q.b} o={o} mono={SHADE} />)}
                <HeadShade s={sn} sp={sp} v={v} o={o} mon={mon} />
              </g>
            ))}
          </g>
        </g>
      </svg>
    );
  }

  const show = sp && sn && sn.hide !== true;
  const front = runs.length ? runs[runs.length - 1].z === 1 : true; // đầu nằm trước hay sau lưỡi cưa
  const headEl = show && sp && sn ? <Head s={sn} sp={sp} v={v} o={o} id={`${seed}-mat`} /> : null;
  const headAlwaysFront = sn?.head_front === true;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: Math.round(num(r.z, 9)), transform: r.flip === true ? 'scaleX(-1)' : undefined}}>
      {dim > 0 && <AbsoluteFill style={{background: `rgba(6,8,18,${dim.toFixed(3)})`}} />}
      {lamp && lit > 0 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at ${pt(lamp.at, [0.1, 0.7])[0] * 100}% ${(pt(lamp.at, [0.1, 0.7])[1] - num(lamp.h, 0) * 0.62) * 100}%, rgba(255,186,92,${(num(lamp.op, 0.4) * flick * lit).toFixed(3)}) 0%, rgba(255,150,60,0) ${num(lamp.r, 0.6) * 100}%)`,
          }}
        />
      )}
      {shade}
      <svg viewBox={`0 0 ${W} ${H}`} style={svg}>
        {saw && (
          <mask id={`${seed}-ngoai`} maskUnits="userSpaceOnUse" x={-W} y={-H} width={3 * W} height={3 * H}>
            <path
              fill="#FFFFFF"
              fillRule="evenodd"
              transform={`translate(${F2(pt(saw.at, [0.54, 0.64])[0] * W)} ${F2(pt(saw.at, [0.54, 0.64])[1] * H)})`}
              d={`M${-3 * W} ${-3 * H}H${3 * W}V${3 * H}H${-3 * W}Z${sawGeo(num(saw.w, 0.74) * W).blade}`}
            />
          </mask>
        )}
        {saw && saw.hide !== true && saw.blocks !== false && <Blocks s={saw} v={v} o={o} />}
        {(Array.isArray(r.more) ? r.more : []).filter(isBag).map((m, i) => {
          if (f < num(m.from, 0)) return null;
          const mp = spineOf(m, v);
          if (!mp) return null;
          const oo = o * num(m.o, Math.min(1, num(m.r, 0.03) / 0.03 + 0.12));
          return (
            <g key={`m${i}`} style={num(m.hue, 0) ? {filter: `hue-rotate(${num(m.hue, 0)}deg)`} : undefined}>
              {runsOf(mp).map((q, k) => <Run key={k} sp={mp} a={q.a} b={q.b} o={oo} />)}
              {isBag(m.scratch) && <Scratch c={m.scratch} sp={mp} v={v} o={oo} />}
              <Head s={m} sp={mp} v={v} o={oo} id={`${seed}-mat${i}`} />
            </g>
          );
        })}
        {show && sp && runs.filter((q) => q.z !== 1).map((q, i) => <Run key={`s${i}`} sp={sp} a={q.a} b={q.b} o={o} blade={blade} />)}
        {!front && !headAlwaysFront && headEl}
        {saw && saw.hide !== true && <Saw s={saw} v={v} o={o} />}
        {isBag(r.ruler) && <Ruler r={r.ruler} v={v} o={o} />}
        {show && sp && (
          <g transform={`translate(${F2(W * 0.004)} ${F2(W * 0.013)})`} opacity={0.26} style={{filter: `blur(${F2(W * 0.005)}px)`}}>
            {runs.filter((q) => q.z === 1).map((q, i) => <Run key={`d${i}`} sp={sp} a={q.a} b={q.b} o={0} mono="#000000" />)}
          </g>
        )}
        {show && sp && runs.filter((q) => q.z === 1).map((q, i) => <Run key={`t${i}`} sp={sp} a={q.a} b={q.b} o={o} blade={blade} />)}
        {show && sp && saw && saw.hide !== true && (
          <g mask={`url(#${seed}-ngoai)`}>
            {/* chỗ thân vòng qua mép lưỡi: ngoài lưỡi cưa thì thân liền mạch, trên lưỡi thì giữ đầu tròn có viền */}
            {runs.slice(1).map((q, i) => <Run key={`n${i}`} sp={sp} a={q.b - 9} b={q.b + 9} o={o} flat blade={blade} />)}
          </g>
        )}
        {show && sp && sn && isBag(sn.scratch) && <Scratch c={sn.scratch} sp={sp} v={v} o={o} />}
        {(front || headAlwaysFront) && headEl}
        {isBag(r.scales) && <Scales c={r.scales} v={v} o={o} />}
        {(Array.isArray(r.sparks) ? r.sparks : []).filter(isBag).map((q, i) => <Sparks key={`l${i}`} p={q} v={v} o={o} seed={`${seed}-${i}`} />)}
        {(Array.isArray(r.plasters) ? r.plasters : []).filter(isBag).map((q, i) => <Plaster key={`b${i}`} p={q} v={v} o={o} />)}
        {lamp && <Lamp l={lamp} v={v} o={o} />}
      </svg>
    </AbsoluteFill>
  );
};
