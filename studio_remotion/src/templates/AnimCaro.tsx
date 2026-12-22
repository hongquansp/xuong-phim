import React from 'react';
import {Easing, Img, interpolate, random} from 'remotion';
import {assetSrc, isAvailable} from '../components';
import {displayFont} from '../lib/theme';
import type {Storyboard} from '../lib/types';
import {chalkFont} from './AnimCards';

/**
 * Tờ giấy chơi cờ ca-rô 3x3 dựng bằng mã cho anim_scene (2026-12-23 — ep50) — cảnh không khai báo `caro` thì không đổi gì.
 * Nét bút tay (hơi run) tự chạy theo mốc khung, bàn tay cầm bút tự bám đầu nét; mọi thế cờ do dữ liệu quyết định nên luôn đúng.
 * Mọi mốc khung tính từ đầu cảnh; mốc âm = đã có từ trước. Ô đánh số 0–8 (hàng trên 0 1 2, giữa 3 4 5, dưới 6 7 8).
 * Tọa độ trong tờ giấy: u ngang 0–1, v dọc CÙNG ĐƠN VỊ với u (tờ cao ratio lần chiều ngang).
 *   caro: {
 *     place     [[khung, x, y, w, độ nghiêng]…] tâm tờ giấy trên khung hình (0–1), w = bề ngang tờ giấy / bề ngang khung · place_ease? "inout" | "out" | "linear"
 *     ratio?    chiều cao / chiều ngang tờ giấy (mặc định 1.28) · tilt? độ ngả ra sau (tờ giấy nằm trên bàn) · z? (mặc định 3)
 *     rule?     "oly" (vở ô ly, mặc định) | "none" · light? [u,v] chỗ sáng nhất dưới đèn · age? 0–1 giấy ngả vàng, có nếp gấp · tape? true miếng băng dính ở góc
 *     bare?     true = không vẽ tờ giấy (chỉ bàn cờ, chữ)
 *     score?    {at [u,v], size, left, right, steps [[khung, số trái, số phải]…]} tỉ số viết tay, đổi số thì nảy
 *     boards[]  {at [u,v], s (cạnh bàn cờ), path? [[khung,u,v,s]…], op? [[khung,0–1]…], in? (khung bật vào),
 *                grid? [khung, số khung] kẻ bốn đường · grid_by? "X" | "O" (tay ai kẻ),
 *                moves [["X"|"O", ô, khung, số khung?]…], keep? [số thứ tự nước cờ…] + faint? [[khung, 0–1]…] làm mờ các nước còn lại,
 *                win? {line [ô,ô,ô], at}, stamp? {text, at, color?, size?, rot?, dy?, out?},
 *                tint? [[ô, khung, màu?]…] tô nền ô, pulse? [[ô, khung]…] ô chớp sáng, glow? [[ô, từ, đến?]…] ô tỏa sáng,
 *                q? [[ô, từ, đến?]…] dấu "?", dot? khung (vết chấm bút chì ở ô giữa) + dot_glow? khung (vết chấm sáng lên),
 *                note? {text, at khung, size?, color?} chữ viết tay phía trên bàn cờ}
 *     fly[]     {from (bàn số), cell, to (bàn số), at, dur} quân O bay từ bàn này sang đúng ô đó ở bàn kia
 *     hands[]   {file, who "X" | "O", tip [px,py] đầu bút trong ảnh, h (cao, theo bề ngang tờ giấy), rot?, rest [u,v], from?, to?,
 *                touch? [[bàn số, ô | "dot", khung, số khung]…] chạm bút không vẽ, only? [bàn số…]}
 *     notes[]   {text, at [u,v], size, color?, from?, rot?} chữ viết tay
 *   }
 */
type Bag = Record<string, unknown>;
type P = [number, number];
type Key = number[];
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const str = (v: unknown, d = '') => (typeof v === 'string' ? v : d);
const isBag = (v: unknown): v is Bag => !!v && typeof v === 'object' && !Array.isArray(v);
const bags = (v: unknown): Bag[] => (Array.isArray(v) ? v.filter(isBag) : []);
const pair = (v: unknown, d: P): P => (Array.isArray(v) && v.length >= 2 ? [num(v[0], d[0]), num(v[1], d[1])] : d);
const rows = (v: unknown): unknown[][] => (Array.isArray(v) ? (v.filter(Array.isArray) as unknown[][]) : []);
const keysOf = (v: unknown, w: number): Key[] =>
  Array.isArray(v) ? (v.filter((k) => Array.isArray(k) && k.length >= w && k.every((x) => typeof x === 'number')) as Key[]).slice().sort((a, b) => a[0] - b[0]) : [];
const EASE = {inout: Easing.inOut(Easing.cubic), out: Easing.out(Easing.cubic), linear: Easing.linear} as const;
const track = (ks: Key[], f: number, i: number, d: number, ease: keyof typeof EASE = 'inout'): number => {
  if (!ks.length) return d;
  if (f <= ks[0][0]) return ks[0][i];
  const last = ks[ks.length - 1];
  if (f >= last[0]) return last[i];
  const k = ks.findIndex((a, j) => j < ks.length - 1 && f >= a[0] && f <= ks[j + 1][0]);
  return interpolate(f, [ks[k][0], Math.max(ks[k][0] + 1, ks[k + 1][0])], [ks[k][i], ks[k + 1][i]], {...clamp, easing: EASE[ease]});
};
const pop = (t: number, d = 7): number => (t <= 0 ? 0 : t >= d + 5 ? 1 : interpolate(t, [0, d * 0.6, d, d + 5], [0.2, 1.16, 0.96, 1], clamp));

const U = 1000; // đơn vị vẽ: bề ngang tờ giấy = 1000
const RED = '#D8392C';
const BLUE = '#2563B8';
const PENCIL = '#4A4038';
const F1 = (n: number) => n.toFixed(1);

// ───── nét bút tay ─────
const noise = (seed: string, t: number): number => {
  let s = 0;
  for (let k = 1; k <= 3; k++) s += Math.sin(t * Math.PI * 2 * (k * 0.55 + random(`${seed}f${k}`) * 0.6) + random(`${seed}p${k}`) * 6.283) / k;
  return s / 1.83;
};
const lineStroke = (a: P, b: P, amp: number, seed: string, n = 14): P[] => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const bow = (random(`${seed}bow`) - 0.5) * amp * 2.4;
  return Array.from({length: n + 1}, (_, i) => {
    const t = i / n;
    const w = bow * Math.sin(Math.PI * t) + noise(seed, t) * amp * 0.55;
    return [a[0] + dx * t - (dy / len) * w, a[1] + dy * t + (dx / len) * w] as P;
  });
};
const ringStroke = (c: P, r: number, seed: string): P[] => {
  const n = 46;
  const a0 = -1.85 + (random(`${seed}a`) - 0.5) * 0.7;
  const ex = 1 + (random(`${seed}e`) - 0.5) * 0.14;
  return Array.from({length: n + 1}, (_, i) => {
    const t = i / n;
    const a = a0 - Math.PI * 2 * 1.05 * t;
    const rr = r * (1.03 + noise(seed, t) * 0.045 - 0.07 * t);
    return [c[0] + Math.cos(a) * rr * ex, c[1] + (Math.sin(a) * rr) / ex] as P;
  });
};
/** Phần nét đã vẽ tới p (0–1) và vị trí đầu bút */
const partOf = (pts: P[], p: number): {d: string; tip: P} => {
  if (p <= 0) return {d: '', tip: pts[0]};
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let left = seg.reduce((a, b) => a + b, 0) * Math.min(1, p);
  let d = `M${F1(pts[0][0])} ${F1(pts[0][1])}`;
  let tip = pts[0];
  for (let i = 0; i < seg.length; i++) {
    const k = seg[i] <= 0 ? 1 : Math.min(1, left / seg[i]);
    tip = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    d += `L${F1(tip[0])} ${F1(tip[1])}`;
    left -= seg[i];
    if (left <= 0) break;
  }
  return {d, tip};
};

// ───── bàn cờ ─────
type Mark = {who: 'X' | 'O'; cell: number; at: number; dur: number; strokes: P[][]};
type Board = {b: Bag; idx: number; c: P; cell: number; op: number; marks: Mark[]; grid: P[][]; gridAt: number; gridDur: number; dot: P};
const cellAt = (bd: {c: P; cell: number}, i: number): P => [bd.c[0] + ((i % 3) - 1) * bd.cell, bd.c[1] + (Math.floor(i / 3) - 1) * bd.cell];
/** Mốc từng nét của một nước cờ: X = hai nét có nhấc bút, O = một nét */
const strokeTime = (m: Mark, i: number): [number, number] => (m.strokes.length === 1 ? [m.at, m.at + m.dur] : i === 0 ? [m.at, m.at + m.dur * 0.42] : [m.at + m.dur * 0.56, m.at + m.dur]);

const boardOf = (b: Bag, idx: number, f: number, seed: string): Board => {
  const pk = keysOf(b.path, 4);
  const [u0, v0] = pair(b.at, [0.5, 0.5]);
  const s = pk.length ? track(pk, f, 3, 0.25) : num(b.s, 0.25);
  const c: P = pk.length ? [track(pk, f, 1, 0.5) * U, track(pk, f, 2, 0.5) * U] : [u0 * U, v0 * U];
  const cell = (s * U) / 3;
  const sd = str(b.seed, `${seed}-bc${idx}`);
  const bd = {c, cell};
  const marks: Mark[] = rows(b.moves).flatMap((m, k) => {
    if ((m[0] !== 'X' && m[0] !== 'O') || typeof m[1] !== 'number') return [];
    const who = m[0] as 'X' | 'O';
    const q = cellAt(bd, m[1]);
    const r = cell * 0.29;
    const j = (n: string) => (random(`${sd}-m${k}${n}`) - 0.5) * cell * 0.07;
    const strokes =
      who === 'X'
        ? [
            lineStroke([q[0] - r + j('a'), q[1] - r + j('b')], [q[0] + r + j('c'), q[1] + r + j('d')], cell * 0.028, `${sd}-m${k}x1`),
            lineStroke([q[0] + r + j('e'), q[1] - r + j('g')], [q[0] - r + j('h'), q[1] + r + j('i')], cell * 0.028, `${sd}-m${k}x2`),
          ]
        : [ringStroke([q[0] + j('a') * 0.5, q[1] + j('b') * 0.5], r * 1.02, `${sd}-m${k}o`)];
    return [{who, cell: m[1], at: num(m[2], -99), dur: Math.max(1, num(m[3], who === 'X' ? 9 : 8)), strokes}];
  });
  const h = cell * 1.5;
  const o = cell * 0.5;
  const g = (a: P, b2: P, n: number) => lineStroke([c[0] + a[0], c[1] + a[1]], [c[0] + b2[0], c[1] + b2[1]], cell * 0.022, `${sd}-g${n}`, 18);
  const grid = [g([-o, -h], [-o, h], 0), g([o, -h], [o, h], 1), g([-h, -o], [h, -o], 2), g([-h, o], [h, o], 3)];
  const gr = Array.isArray(b.grid) ? b.grid : [];
  const ctr = cellAt(bd, 4);
  return {b, idx, c, cell, op: track(keysOf(b.op, 2), f, 1, 1, 'linear'), marks, grid, gridAt: num(gr[0], -99), gridDur: num(gr[1], 16), dot: [ctr[0] - cell * 0.33, ctr[1] + cell * 0.13]};
};
const gridTime = (bd: Board, i: number): [number, number] => {
  const d = bd.gridDur / 4;
  return [bd.gridAt + d * i, bd.gridAt + d * (i + 0.8)];
};
const prog = (f: number, [a, b]: [number, number]) => interpolate(f, [a, Math.max(a + 0.5, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});

const Ink: React.FC<{d: string; w: number; color: string; o?: number}> = ({d, w, color, o = 1}) =>
  d ? (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke={color} strokeWidth={F1(w)} />
      <path d={d} stroke="#FFFFFF" strokeWidth={F1(w * 0.22)} opacity={0.2} transform={`translate(${F1(-w * 0.17)} ${F1(-w * 0.17)})`} />
    </g>
  ) : null;

/** Dấu mộc đóng xuống: to rồi áp vào giấy */
const Stamp: React.FC<{s: Bag; bd: Board; f: number}> = ({s, bd, f}) => {
  const t = f - num(s.at, 0);
  const out = num(s.out, 1e9);
  if (t < 0 || f >= out + 6) return null;
  const k = num(s.at, 0) < -50 ? 1 : 1 + 1.5 * Math.exp(-t / 1.7);
  const o = Math.min(1, (t + 1) / 2) * (f < out ? 1 : 1 - (f - out) / 6);
  const text = str(s.text, 'THUA');
  const size = bd.cell * 3 * num(s.size, 0.27);
  const w = size * (0.62 * text.length + 0.55);
  const h = size * 1.14;
  const col = str(s.color, RED);
  return (
    <g transform={`translate(${F1(bd.c[0])} ${F1(bd.c[1] + bd.cell * 3 * num(s.dy, 0))}) rotate(${num(s.rot, -13)}) scale(${k.toFixed(3)})`} opacity={o}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.16} fill="#FCF7E8" opacity={0.9} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.16} fill="none" stroke={col} strokeWidth={size * 0.085} />
      <text x={0} y={size * 0.335} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={size} letterSpacing={size * 0.03} fill={col}>
        {text}
      </text>
    </g>
  );
};

const BoardView: React.FC<{bd: Board; f: number}> = ({bd, f}) => {
  const {b, cell, c} = bd;
  const inAt = typeof b.in === 'number' ? b.in : null;
  const k = inAt === null ? 1 : pop(f - inAt + 1);
  if (bd.op <= 0.003 || k <= 0) return null;
  const pen = cell * num(b.pen, 0.115);
  const faint = track(keysOf(b.faint, 2), f, 1, 1, 'linear');
  const keep = new Set((Array.isArray(b.keep) ? b.keep : []) as number[]);
  const win = isBag(b.win) ? b.win : null;
  const line = win && Array.isArray(win.line) ? (win.line as number[]) : null;
  const stamp = isBag(b.stamp) ? b.stamp : null;
  const note = isBag(b.note) ? b.note : null;
  const box = (i: number, pad: number) => {
    const q = cellAt(bd, i);
    return {x: q[0] - cell / 2 + cell * pad, y: q[1] - cell / 2 + cell * pad, width: cell * (1 - pad * 2), height: cell * (1 - pad * 2), rx: cell * 0.1};
  };
  const dotAt = typeof b.dot === 'number' ? b.dot : null;
  const dotGlow = typeof b.dot_glow === 'number' ? f - b.dot_glow : -1;
  let winD = '';
  if (win && line && line.length >= 2 && f >= num(win.at, 0)) {
    const a = cellAt(bd, line[0]);
    const z = cellAt(bd, line[line.length - 1]);
    const L = Math.hypot(z[0] - a[0], z[1] - a[1]) || 1;
    const ex = (cell * 0.4) / L;
    const p0: P = [a[0] - (z[0] - a[0]) * ex, a[1] - (z[1] - a[1]) * ex];
    const p1: P = [z[0] + (z[0] - a[0]) * ex, z[1] + (z[1] - a[1]) * ex];
    winD = partOf(lineStroke(p0, p1, cell * 0.03, `${str(b.seed, String(bd.idx))}w`), num(win.at, 0) < -50 ? 1 : interpolate(f, [num(win.at, 0), num(win.at, 0) + 6], [0.05, 1], {...clamp, easing: Easing.out(Easing.quad)})).d;
  }
  return (
    <g opacity={bd.op} transform={k === 1 ? undefined : `translate(${F1(c[0])} ${F1(c[1])}) scale(${k.toFixed(3)}) translate(${F1(-c[0])} ${F1(-c[1])})`}>
      {rows(b.tint).map((t, i) => {
        const at = num(t[1], 0);
        if (typeof t[0] !== 'number' || f < at) return null;
        return <rect key={`t${i}`} {...box(t[0], 0.05)} fill={str(t[2], RED)} opacity={at < -50 ? 0.26 : interpolate(f - at, [0, 2, 10], [0.7, 0.62, 0.26], clamp)} />;
      })}
      {rows(b.pulse).map((t, i) => {
        const d = f - num(t[1], 0);
        if (typeof t[0] !== 'number' || d < 0 || d > 16) return null;
        const e = interpolate(d, [0, 3, 16], [0, 1, 0], clamp);
        return <rect key={`p${i}`} {...box(t[0], 0.05)} fill="#FFD54A" stroke="#E8973A" strokeWidth={cell * 0.05} opacity={e * 0.85} />;
      })}
      {rows(b.glow).map((t, i) => {
        const at = num(t[1], 0);
        if (typeof t[0] !== 'number' || f < at || f > num(t[2], 1e9)) return null;
        const q = cellAt(bd, t[0]);
        const e = interpolate(f - at, [0, 6], [0, 1], clamp) * (0.82 + 0.18 * Math.sin((f - at) / 4));
        return (
          <g key={`gl${i}`} opacity={e}>
            <circle cx={q[0]} cy={q[1]} r={cell * 0.92} fill="url(#caro-glow)" />
            {Array.from({length: 10}, (_, r) => {
              const a = (r / 10) * Math.PI * 2 + (f - at) * 0.02;
              const r0 = cell * (0.6 + 0.05 * Math.sin((f - at) / 3 + r));
              const r1 = r0 + cell * (r % 2 ? 0.13 : 0.22);
              return <line key={r} x1={q[0] + Math.cos(a) * r0} y1={q[1] + Math.sin(a) * r0} x2={q[0] + Math.cos(a) * r1} y2={q[1] + Math.sin(a) * r1} stroke="#F2A71B" strokeWidth={cell * 0.045} strokeLinecap="round" />;
            })}
          </g>
        );
      })}
      {bd.grid.map((g, i) => (
        <Ink key={`g${i}`} d={partOf(g, bd.gridAt < -50 ? 1 : prog(f, gridTime(bd, i))).d} w={cell * 0.062} color={PENCIL} />
      ))}
      {dotAt !== null && f >= dotAt && (
        <g>
          {dotGlow >= 0 && <circle cx={bd.dot[0]} cy={bd.dot[1]} r={cell * (0.18 + 0.34 * Math.min(1, dotGlow / 7))} fill="none" stroke="#2E86FF" strokeWidth={cell * 0.07} opacity={0.55 + 0.45 * Math.exp(-dotGlow / 14)} />}
          <circle cx={bd.dot[0]} cy={bd.dot[1]} r={cell * (dotGlow >= 0 ? 0.2 * pop(dotGlow + 1) : 0.07)} fill={dotGlow >= 0 ? '#1E74F0' : BLUE} stroke={dotGlow >= 0 ? '#FFFFFF' : 'none'} strokeWidth={dotGlow >= 0 ? cell * 0.035 : 0} opacity={dotGlow >= 0 ? 1 : 0.85} />
        </g>
      )}
      {bd.marks.map((m, i) => {
        const o = keep.size && !keep.has(i) ? faint : 1;
        if (f < m.at || o <= 0.003) return null;
        return m.strokes.map((s, j) => <Ink key={`m${i}-${j}`} d={partOf(s, m.at < -50 ? 1 : prog(f, strokeTime(m, j))).d} w={pen} color={m.who === 'X' ? RED : BLUE} o={o} />);
      })}
      {winD && <Ink d={winD} w={pen * 1.25} color="#B3121B" o={0.92 * (keep.size ? faint : 1)} />}
      {rows(b.q).map((t, i) => {
        const at = num(t[1], 0);
        if (typeof t[0] !== 'number' || f < at || f >= num(t[2], 1e9)) return null;
        const q = cellAt(bd, t[0]);
        const s = pop(f - at + 1) * (1 + 0.07 * Math.sin((f - at) / 5 + t[0]));
        return (
          <text key={`q${i}`} transform={`translate(${F1(q[0])} ${F1(q[1])}) scale(${s.toFixed(3)})`} x={0} y={cell * 0.24} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={cell * 0.68} fill="#E07B1F" stroke="#FFF6DC" strokeWidth={cell * 0.05} paintOrder="stroke">
            ?
          </text>
        );
      })}
      {note && f >= num(note.at, -99) && (
        <text x={c[0]} y={c[1] - cell * 1.5 - cell * 0.22} textAnchor="middle" fontFamily={chalkFont} fontSize={cell * 3 * num(note.size, 0.2)} fill={str(note.color, PENCIL)} stroke={str(note.color, PENCIL)} strokeWidth={cell * 0.012}>
          {str(note.text)}
        </text>
      )}
      {stamp && <Stamp s={stamp} bd={bd} f={f} />}
    </g>
  );
};

// ───── bàn tay cầm bút ─────
type Ev = {t0: number; t1: number; at: (t: number) => P};
const HandView: React.FC<{h: Bag; boards: Board[]; f: number; k: number; sb: Storyboard}> = ({h, boards, f, k, sb}) => {
  const file = str(h.file);
  const from = num(h.from, -1e9);
  const to = num(h.to, 1e9);
  if (!file || f < from || f >= to) return null;
  const who = str(h.who, 'X');
  const only = Array.isArray(h.only) ? new Set(h.only as number[]) : null;
  const evs: Ev[] = [];
  for (const bd of boards) {
    if (only && !only.has(bd.idx)) continue;
    if (str(bd.b.grid_by) === who && bd.gridAt > -50) bd.grid.forEach((g, i) => evs.push({t0: gridTime(bd, i)[0], t1: gridTime(bd, i)[1], at: (t) => partOf(g, Math.max(0.001, prog(t, gridTime(bd, i)))).tip}));
    for (const m of bd.marks) if (m.who === who && m.at > -50) m.strokes.forEach((s, j) => evs.push({t0: strokeTime(m, j)[0], t1: strokeTime(m, j)[1], at: (t) => partOf(s, Math.max(0.001, prog(t, strokeTime(m, j)))).tip}));
  }
  for (const t of rows(h.touch)) {
    const bd = boards.find((x) => x.idx === t[0]);
    if (!bd) continue;
    const q = t[1] === 'dot' ? bd.dot : cellAt(bd, num(t[1], 4));
    evs.push({t0: num(t[2], 0), t1: num(t[2], 0) + num(t[3], 4), at: () => q});
  }
  evs.sort((a, b) => a.t0 - b.t0);
  const [ru, rv] = pair(h.rest, [1.1, 1.3]);
  const rest: P = [ru * U, rv * U];
  const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const go = (a: P, b: P, t0: number, t1: number): P => lerp(a, b, interpolate(f, [t0, Math.max(t0 + 1, t1)], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)}));
  let p: P = rest;
  let lift = 1;
  const on = evs.find((e) => f >= e.t0 && f <= e.t1);
  if (on) {
    p = on.at(f);
    lift = 0;
  } else if (evs.length) {
    const next = evs.find((e) => e.t0 > f);
    const prev = [...evs].reverse().find((e) => e.t1 < f);
    if (!prev && next) p = go(rest, next.at(next.t0), Math.max(from, next.t0 - num(h.lead, 9)), next.t0);
    else if (prev && next) {
      const gap = next.t0 - prev.t1;
      p = go(prev.at(prev.t1), next.at(next.t0), Math.max(prev.t1, next.t0 - 9), next.t0);
      lift = Math.min(1, gap / 6) * Math.sin(Math.PI * interpolate(f, [prev.t1, next.t0], [0, 1], clamp));
    } else if (prev) {
      p = go(prev.at(prev.t1), rest, prev.t1 + num(h.stay, 2), prev.t1 + num(h.stay, 2) + 11);
    }
  }
  const hh = num(h.h, 0.4) * U * k;
  const [tx, ty] = pair(h.tip, [0.05, 0.05]);
  const sway = Math.sin(f / 7) * 0.8 * lift;
  if (!isAvailable(sb, file)) {
    // bản nháp thiếu ảnh bàn tay: vẽ tạm cây bút để kiểm chuyển động
    return (
      <div style={{position: 'absolute', left: p[0] * k, top: p[1] * k, width: hh * 0.75, height: hh * 0.1, background: who === 'X' ? RED : BLUE, transformOrigin: '0% 50%', transform: `rotate(${who === 'X' ? 48 : 58}deg)`, borderRadius: 8, border: '3px dashed #fff', boxSizing: 'border-box'}} />
    );
  }
  return (
    <div style={{position: 'absolute', left: p[0] * k, top: (p[1] - lift * 14) * k, height: hh, transformOrigin: `${tx * 100}% ${ty * 100}%`, transform: `translate(${-tx * 100}%, ${-ty * 100}%) rotate(${(num(h.rot, 0) + sway).toFixed(2)}deg)`, filter: `drop-shadow(${F1((10 + 16 * lift) * k)}px ${F1((14 + 22 * lift) * k)}px ${F1((9 + 9 * lift) * k)}px rgba(40,22,6,0.38))`}}>
      <Img src={assetSrc(file)} style={{height: hh, width: 'auto', display: 'block', maxWidth: 'none'}} />
    </div>
  );
};

// ───── tờ giấy ─────
const Paper: React.FC<{c: Bag; h: number; seed: string}> = ({c, h, seed}) => {
  const age = Math.max(0, Math.min(1, num(c.age, 0)));
  const j = (n: string, a: number) => (random(`${seed}-giay-${n}`) - 0.5) * a;
  const pts: P[] = [];
  const n = 12;
  for (let i = 0; i <= n; i++) pts.push([(U * i) / n + j(`t${i}`, 3), j(`tt${i}`, 5 + age * 7)]);
  for (let i = 1; i <= n; i++) pts.push([U + j(`r${i}`, 5 + age * 7), (h * i) / n + j(`rr${i}`, 3)]);
  for (let i = n - 1; i >= 0; i--) pts.push([(U * i) / n + j(`b${i}`, 3), h + j(`bb${i}`, 5 + age * 7)]);
  for (let i = n - 1; i >= 1; i--) pts.push([j(`l${i}`, 5 + age * 7), (h * i) / n + j(`ll${i}`, 3)]);
  const d = `M${pts.map((q) => `${F1(q[0])} ${F1(q[1])}`).join('L')}Z`;
  const [lu, lv] = pair(c.light, [0.2, 0.1]);
  const step = 50;
  return (
    <>
      <defs>
        <clipPath id="caro-giay">
          <path d={d} />
        </clipPath>
        <radialGradient id="caro-den" gradientUnits="userSpaceOnUse" cx={lu * U} cy={lv * U} r={h * 1.15}>
          <stop offset="0" stopColor="#FFE9B8" stopOpacity={0.55} />
          <stop offset="0.42" stopColor="#FFDFA0" stopOpacity={0.12} />
          <stop offset="1" stopColor="#5A2E08" stopOpacity={0.4} />
        </radialGradient>
        <linearGradient id="caro-nep-d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A4E1E" stopOpacity={0} />
          <stop offset="0.48" stopColor="#7A4E1E" stopOpacity={0.4} />
          <stop offset="0.52" stopColor="#FFF9E6" stopOpacity={0.85} />
          <stop offset="1" stopColor="#FFF9E6" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="caro-nep-n" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A4E1E" stopOpacity={0} />
          <stop offset="0.48" stopColor="#7A4E1E" stopOpacity={0.4} />
          <stop offset="0.52" stopColor="#FFF9E6" stopOpacity={0.85} />
          <stop offset="1" stopColor="#FFF9E6" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={d} fill="#FCF8EA" />
      <g clipPath="url(#caro-giay)">
        {age > 0 && <rect x={-20} y={-20} width={U + 40} height={h + 40} fill="#D9A95A" opacity={0.42 * age} />}
        {str(c.rule, 'oly') !== 'none' && (
          <g stroke="#7FB2DE" opacity={0.42 - 0.2 * age}>
            {Array.from({length: Math.ceil(U / step) - 1}, (_, i) => (
              <line key={`d${i}`} x1={(i + 1) * step} y1={0} x2={(i + 1) * step} y2={h} strokeWidth={(i + 1) % 4 === 0 ? 2.2 : 1} />
            ))}
            {Array.from({length: Math.ceil(h / step) - 1}, (_, i) => (
              <line key={`n${i}`} x1={0} y1={(i + 1) * step} x2={U} y2={(i + 1) * step} strokeWidth={(i + 1) % 4 === 0 ? 2.2 : 1} />
            ))}
          </g>
        )}
        {age > 0 &&
          Array.from({length: 7}, (_, i) => {
            const x = random(`${seed}-o${i}`) * U;
            const y = random(`${seed}-p${i}`) * h;
            return <ellipse key={`o${i}`} cx={x} cy={y} rx={60 + random(`${seed}-q${i}`) * 130} ry={40 + random(`${seed}-r${i}`) * 90} fill="#B47A2C" opacity={0.1 * age} />;
          })}
        {age > 0 && (
          <g opacity={age}>
            <rect x={0} y={h / 3 - 16} width={U} height={32} fill="url(#caro-nep-d)" />
            <rect x={0} y={(h * 2) / 3 - 16} width={U} height={32} fill="url(#caro-nep-d)" />
            <rect x={U / 2 - 16} y={0} width={32} height={h} fill="url(#caro-nep-n)" />
          </g>
        )}
        <rect x={-20} y={-20} width={U + 40} height={h + 40} fill="url(#caro-den)" />
      </g>
      {c.tape === true && <rect x={U - 150} y={-34} width={190} height={62} fill="#F3E6B0" opacity={0.82} transform={`rotate(38 ${U - 55} -3)`} stroke="#D9C78A" strokeWidth={2} />}
    </>
  );
};

const Score: React.FC<{s: Bag; f: number}> = ({s, f}) => {
  const [u, v] = pair(s.at, [0.5, 0.13]);
  const size = num(s.size, 0.13) * U;
  const steps = rows(s.steps).filter((r) => typeof r[0] === 'number').sort((a, b) => (a[0] as number) - (b[0] as number));
  const cur = [...steps].reverse().find((r) => f >= (r[0] as number));
  if (!cur) return null;
  const idx = steps.indexOf(cur);
  const prev = steps[idx - 1];
  const bump = (i: number) => (prev && prev[i] !== cur[i] && (cur[0] as number) > -50 ? 1 + 0.75 * Math.exp(-(f - (cur[0] as number)) / 3.2) : 1);
  const word = (text: string, x: number, col: string, anchor: 'start' | 'middle' | 'end', k = 1, sz = 1) => (
    <text transform={`translate(${F1(x)} ${F1(v * U)}) scale(${k.toFixed(3)})`} x={0} y={size * 0.33} textAnchor={anchor} fontFamily={chalkFont} fontSize={size * sz} fill={col} stroke={col} strokeWidth={size * 0.035} strokeLinejoin="round">
      {text}
    </text>
  );
  const x = u * U;
  return (
    <g>
      {word(str(s.left, 'BỐ'), x - size * 1.32, BLUE, 'end')}
      {word(String(cur[1] ?? 0), x - size * 0.78, BLUE, 'middle', bump(1), 1.22)}
      {word('–', x, PENCIL, 'middle')}
      {word(String(cur[2] ?? 0), x + size * 0.78, RED, 'middle', bump(2), 1.22)}
      {word(str(s.right, 'CON'), x + size * 1.32, RED, 'start')}
    </g>
  );
};

export const CaroStage: React.FC<{c: Bag; sb: Storyboard; f: number; seed: string}> = ({c, sb, f, seed}) => {
  const W = sb.width;
  const H = sb.height;
  const pk = keysOf(c.place, 4);
  const pe = (['inout', 'out', 'linear'].includes(str(c.place_ease)) ? str(c.place_ease) : 'inout') as keyof typeof EASE;
  const x = track(pk, f, 1, 0.5, pe) * W;
  const y = track(pk, f, 2, 0.42, pe) * H;
  const w = track(pk, f, 3, 0.8, pe) * W;
  const rot = pk.length && pk[0].length >= 5 ? track(pk, f, 4, 0, pe) : 0;
  const h = num(c.ratio, 1.28) * U; // cao, đơn vị vẽ
  const k = w / U;
  const M = 60;
  const sd = str(c.seed, seed);
  const boards = bags(c.boards).map((b, i) => boardOf(b, i, f, sd));
  const vb = `${-M} ${-M} ${U + M * 2} ${h + M * 2}`;
  const box: React.CSSProperties = {position: 'absolute', left: -M * k, top: -M * k, width: (U + M * 2) * k, height: (h + M * 2) * k, overflow: 'visible'};
  const tilt = num(c.tilt, 0);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, zIndex: 10 + Math.round(num(c.z, 3)), pointerEvents: 'none', perspective: tilt ? 1600 : undefined, perspectiveOrigin: tilt ? `${(x / W) * 100}% ${(y / H) * 100}%` : undefined}}>
      <div style={{position: 'absolute', left: x - w / 2, top: y - (h * k) / 2, width: w, height: h * k, transform: `${tilt ? `rotateX(${tilt}deg) ` : ''}rotate(${rot.toFixed(3)}deg)`}}>
        {c.bare !== true && (
          <svg viewBox={vb} style={{...box, filter: `drop-shadow(${F1(8 * k)}px ${F1(18 * k)}px ${F1(16 * k)}px rgba(20,10,0,0.5))`}}>
            <Paper c={c} h={h} seed={sd} />
          </svg>
        )}
        <svg viewBox={vb} style={box}>
          <defs>
            <radialGradient id="caro-glow">
              <stop offset="0" stopColor="#FFE680" stopOpacity={1} />
              <stop offset="0.55" stopColor="#FFC93C" stopOpacity={0.75} />
              <stop offset="1" stopColor="#FFB300" stopOpacity={0} />
            </radialGradient>
          </defs>
          {isBag(c.score) && <Score s={c.score} f={f} />}
          {boards.map((bd) => (
            <BoardView key={bd.idx} bd={bd} f={f} />
          ))}
          {bags(c.fly).map((fl, i) => {
            const a = boards[num(fl.from, 0)];
            const z = boards[num(fl.to, 0)];
            const at = num(fl.at, 0);
            const dur = Math.max(1, num(fl.dur, 9));
            if (!a || !z || f < at || f >= at + dur + 5) return null;
            const p = interpolate(f, [at, at + dur], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
            const q0 = cellAt(a, num(fl.cell, 4));
            const q1 = cellAt(z, num(fl.cell, 4));
            const cc = a.cell + (z.cell - a.cell) * p;
            const q: P = [q0[0] + (q1[0] - q0[0]) * p, q0[1] + (q1[1] - q0[1]) * p - Math.sin(Math.PI * p) * 40];
            return <Ink key={`f${i}`} d={partOf(ringStroke(q, cc * 0.3, `${sd}-bay${i}`), 1).d} w={cc * 0.115} color={BLUE} o={f < at + dur ? 1 : 1 - (f - at - dur) / 5} />;
          })}
          {bags(c.notes).map((n, i) => {
            const from = num(n.from, -99);
            if (f < from) return null;
            const [u, v] = pair(n.at, [0.5, 0.5]);
            const size = num(n.size, 0.07) * U;
            const t = from < -50 ? 1 : pop(f - from + 1);
            return (
              <text key={`n${i}`} transform={`translate(${F1(u * U)} ${F1(v * U)}) rotate(${num(n.rot, 0)}) scale(${t.toFixed(3)})`} x={0} y={size * 0.33} textAnchor="middle" fontFamily={chalkFont} fontSize={size} fill={str(n.color, PENCIL)} stroke={str(n.color, PENCIL)} strokeWidth={size * 0.03}>
                {str(n.text)}
              </text>
            );
          })}
        </svg>
        {bags(c.hands).map((h2, i) => (
          <HandView key={`h${i}`} h={h2} boards={boards} f={f} k={k} sb={sb} />
        ))}
      </div>
    </div>
  );
};
