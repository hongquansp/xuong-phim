import React from 'react';
import {Easing, interpolate, random} from 'remotion';
import {displayFont} from '../lib/theme';
import type {Storyboard} from '../lib/types';
import {chalkFont} from './AnimCards';

/**
 * Sân gạch vuông n × n dựng bằng mã cho anim_scene (2026-12-23 — ep51) — cảnh không khai báo `gach` thì không đổi gì.
 * Vẽ đúng từng viên theo phối cảnh thật (đường nét véc-tơ nên phóng to không vỡ). Mọi mốc khung tính từ đầu cảnh.
 * Tọa độ sân: u = cột (0–n, sang phải), v = hàng (0–n, về phía người xem), đơn vị = một viên gạch. Lỗ thủng d × d ở góc DƯỚI PHẢI.
 *   gach: {
 *     cam       [[khung, u, v, w, pitch, yaw, sx, sy]…] nhìn vào điểm (u,v) của sân, đặt ở (sx,sy) trên khung hình; w = số viên vừa bề ngang khung;
 *               pitch 90 = từ trên thẳng xuống, 30–50 = nhìn chéo · cam_ease? "inout" | "out" | "linear"
 *     n, hole?  số viên mỗi cạnh · lỗ thủng d × d (mặc định 0) · grid_only? true = chỉ kẻ ô phấn trên đất, chưa lát
 *     lay?      [[khung, 0–1]…] phần gạch đã lát (từng hàng, từ xa tới gần), mặc định 1
 *     strip?    [[khung, 0–1]…] d cột cạnh lỗ xoay quanh góc ngoài của sân xuống thành d hàng dưới (1 = nằm khít, ra hình (n−d) × (n+d))
 *     strip_lit? [[khung, 0–1]…] tô vàng d cột ấy · lift? độ cao khi xoay (mặc định 7 viên)
 *     fill?     {from, step, by: "tile" | "row", h?} d × d viên rơi vào lỗ · fill_lit? [[khung, 0–1]…] tô vàng chín viên ấy
 *     hole_lit? [[khung, 0–1]…] lỗ đỏ rực · hole_pulse? [khung đầu, bước] từng ô trống nháy sáng
 *     dims[]    {from [u,v], to [u,v], text, at?, until?, color?, size?, dx?, dy?} vạch đo hai đầu có gạch chặn, chữ phấn giữa vạch (dx, dy: phần bề ngang khung)
 *     boxes[]   {rect [u0,v0,u1,v1], at?, until?, color?, w?} viền phấn quanh một vùng
 *     texts[]   {text, at [x,y] trên khung hình, size (phần bề ngang khung), color?, from?, until?, style? "chalk" | "card" | "paper", rot?, write? (số khung viết dần)}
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
const pop = (t: number, d = 6): number => (t <= 0 ? 0 : t >= d + 5 ? 1 : interpolate(t, [0, d * 0.6, d, d + 5], [0.2, 1.16, 0.96, 1], clamp));
const F1 = (n: number) => n.toFixed(1);

const SHADES = ['#C9573A', '#BF4E33', '#D26243', '#C5533A', '#B94A31', '#D76B49'];
const LIT = ['#FFC93C', '#F9BE2E', '#FFD255', '#FFC93C', '#F5B728', '#FFD766'];
const GAP = 0.055;

export const GachStage: React.FC<{g: Bag; sb: Storyboard; f: number; seed: string}> = ({g, sb, f, seed}) => {
  const W = sb.width;
  const H = sb.height;
  const n = Math.max(1, Math.round(num(g.n, 47)));
  const d = Math.max(0, Math.round(num(g.hole, 0)));
  const ks = keysOf(g.cam, 8);
  const ce = (['inout', 'out', 'linear'].includes(str(g.cam_ease)) ? str(g.cam_ease) : 'inout') as keyof typeof EASE;
  const c = (i: number, dv: number) => track(ks, f, i, dv, ce);
  const [cu, cv, cw, sx, sy] = [c(1, n / 2), c(2, n / 2), c(3, n * 1.15), c(6, 0.5), c(7, 0.42)];
  const pitch = (c(4, 90) * Math.PI) / 180;
  const yaw = (c(5, 0) * Math.PI) / 180;
  const D = cw * 1.7;
  const px = W / cw;
  const [sinP, cosP, sinY, cosY] = [Math.sin(pitch), Math.cos(pitch), Math.sin(yaw), Math.cos(yaw)];
  /** điểm trong sân → điểm trên khung hình */
  const pr = (u: number, v: number, h = 0): P => {
    const x = (u - cu) * cosY - (v - cv) * sinY;
    const y = (u - cu) * sinY + (v - cv) * cosY;
    const s = D / Math.max(D * 0.08, D - y * cosP - h * sinP);
    return [sx * W + x * px * s, sy * H + (y * sinP - h * cosP) * px * s];
  };
  const poly = (ps: P[]) => `M${ps.map((q) => `${F1(q[0])} ${F1(q[1])}`).join('L')}Z`;
  const rect = (u0: number, v0: number, u1: number, v1: number, h = 0) => poly([pr(u0, v0, h), pr(u1, v0, h), pr(u1, v1, h), pr(u0, v1, h)]);

  const T = 0.42; // bề dày viên gạch
  const lay = track(keysOf(g.lay, 2), f, 1, 1, 'linear');
  const sp = d ? track(keysOf(g.strip, 2), f, 1, 0) : 0;
  const lit = track(keysOf(g.strip_lit, 2), f, 1, 0, 'linear');
  const ang = (sp * Math.PI) / 2;
  const [ca, sa] = [Math.cos(ang), Math.sin(ang)];
  const up = num(g.lift, 7) * Math.sin(Math.PI * Math.max(0, Math.min(1, sp)));
  const swing = (u: number, v: number): P => [n + (u - n) * ca + (v - n) * sa, n - (u - n) * sa + (v - n) * ca];
  const shade = (u: number, v: number) => Math.floor(random(`g${u}-${v}`) * SHADES.length);

  const flat: string[] = SHADES.map(() => '');
  const strip: string[] = SHADES.map(() => '');
  const total = n * n - d * d;
  const laid = Math.round(total * lay);
  let i = 0;
  let edge = ''; // mặt trước của các viên ở mép (thấy khi nhìn chéo)
  const inset = (u: number, v: number, h: number, m: (a: number, b: number) => P) =>
    poly([m(u + GAP, v + GAP), m(u + 1 - GAP, v + GAP), m(u + 1 - GAP, v + 1 - GAP), m(u + GAP, v + 1 - GAP)].map((q) => pr(q[0], q[1], h)));
  const side = (a: P, b: P, h: number) => poly([pr(a[0], a[1], h), pr(b[0], b[1], h), pr(b[0], b[1], h - T), pr(a[0], a[1], h - T)]);
  const onYard = (u: number, v: number) => u >= 0 && v >= 0 && u < n && v < n && !(u >= n - d && v >= n - d);
  const big = px > 34;
  let hi = '';
  if (g.grid_only !== true) {
    for (let v = 0; v < n; v++) {
      for (let u = 0; u < n; u++) {
        if (!onYard(u, v)) continue;
        if (i++ >= laid) continue;
        const k = shade(u, v);
        const inStrip = d > 0 && u >= n - d;
        if (inStrip && (sp > 0 || lit > 0)) {
          strip[k] += inset(u, v, T + up, swing);
        } else {
          flat[k] += inset(u, v, T, (a, b) => [a, b]);
          if (big) hi += `M${pr(u + GAP * 2, v + 1 - GAP * 2, T).map(F1).join(' ')}L${pr(u + GAP * 2, v + GAP * 2, T).map(F1).join(' ')}L${pr(u + 1 - GAP * 2, v + GAP * 2, T).map(F1).join(' ')}`;
        }
        if (cosP > 0.02 && !(inStrip && sp > 0) && (!onYard(u, v + 1) || (inStrip === false && d > 0 && sp > 0 && v === n - 1) || (lay < 1 && i >= laid - n))) edge += side([u + GAP, v + 1 - GAP], [u + 1 - GAP, v + 1 - GAP], T);
      }
    }
  }

  // lỗ thủng và các viên rơi vào
  const cells = Array.from({length: d * d}, (_, k) => ({u: n - d + (k % d), v: n - d + Math.floor(k / d), k}));
  const holeLit = track(keysOf(g.hole_lit, 2), f, 1, 0, 'linear');
  const hp = Array.isArray(g.hole_pulse) ? (g.hole_pulse as number[]) : null;
  const fill = isBag(g.fill) ? g.fill : null;
  const fillLit = track(keysOf(g.fill_lit, 2), f, 1, 0, 'linear');
  const dropH = (k: number): number | null => {
    if (!fill) return null;
    const order = str(fill.by, 'tile') === 'row' ? Math.floor(k / d) : k;
    const t = f - (num(fill.from, 0) + order * num(fill.step, 5));
    if (t < 0) return null;
    const fall = 6;
    if (t < fall) return num(fill.h, 10) * (1 - (t / fall) ** 2);
    return Math.max(0, 0.55 * Math.exp(-(t - fall) / 2.5) * Math.abs(Math.sin(((t - fall) / 4) * Math.PI)));
  };
  const fallen = cells.map((q) => ({...q, h: dropH(q.k)})).filter((q) => q.h !== null) as {u: number; v: number; k: number; h: number}[];
  const holeOpen = d > 0 && sp < 0.02 && lay > 0.98 && g.grid_only !== true;

  const lw = Math.max(1.2, px * 0.05);
  const gridLines = () => {
    let s = '';
    for (let k = 0; k <= n; k++) s += `M${pr(k, 0).map(F1).join(' ')}L${pr(k, n).map(F1).join(' ')}M${pr(0, k).map(F1).join(' ')}L${pr(n, k).map(F1).join(' ')}`;
    return s;
  };

  const uu = W / 1080;
  const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: Math.round(num(g.z, 3))}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <filter id={`mo-${seed}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={F1(6 * uu + up * px * 0.12)} />
          </filter>
          <radialGradient id={`do-${seed}`}>
            <stop offset="0" stopColor="#FF3B22" stopOpacity={0.95} />
            <stop offset="0.55" stopColor="#FF5A2C" stopOpacity={0.5} />
            <stop offset="1" stopColor="#FF7A3C" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* nền xi măng dưới gạch, sân đã trộn vữa */}
        {(g.grid_only === true || lay < 0.999) && (
          <g>
            <path d={rect(-0.4, -0.4, n + 0.4, n + 0.4)} fill="#8E7355" opacity={0.55} />
            <path d={gridLines()} stroke="#F6EBD2" strokeWidth={F1(Math.max(0.8, Math.min(2.4 * uu, px * 0.06)))} opacity={0.42} fill="none" />
            <path d={rect(0, 0, n, n)} fill="none" stroke="#FFF8E6" strokeWidth={5 * uu} opacity={0.95} strokeLinejoin="round" />
          </g>
        )}
        {laid > 0 && g.grid_only !== true && (
          <g>
            {lay > 0.98 && <path d={poly([pr(0, 0, 0), pr(n - (sp > 0 || lit > 0 ? d : 0), 0, 0), pr(n - (sp > 0 || lit > 0 ? d : 0), n - (sp > 0 || lit > 0 ? 0 : d), 0), pr(n - d, n - (sp > 0 || lit > 0 ? 0 : d), 0), pr(n - d, n, 0), pr(0, n, 0)])} fill="#3A2415" stroke="#3A2415" strokeWidth={px * 0.4} opacity={0.35} filter={`url(#mo-${seed})`} />}
            <path d={rect(0, 0, d && lay > 0.98 ? n - d : n, Math.ceil((n * laid) / total), T * 0.6)} fill="#6B4630" />
            {d > 0 && lay > 0.98 && sp <= 0 && <path d={rect(n - d - 0.02, 0, n, n - d, T * 0.6)} fill="#6B4630" />}
          </g>
        )}
        {holeOpen && (
          <g>
            <path d={rect(n - d, n - d, n, n)} fill="#6E4A2C" />
            <path d={rect(n - d, n - d, n, n - d + 0.35)} fill="#2E1A0D" opacity={0.55} />
            <path d={rect(n - d, n - d, n - d + 0.3, n)} fill="#2E1A0D" opacity={0.45} />
            {cells.map((q) => {
              const t = hp ? f - num(hp[0], 0) - q.k * num(hp[1], 3) : -1;
              const e = t < 0 ? 0 : interpolate(t, [0, 2, 12], [0, 1, 0.35], clamp);
              return <path key={q.k} d={rect(q.u + 0.09, q.v + 0.09, q.u + 0.91, q.v + 0.91, 0.02)} fill={e > 0 ? '#FFD54A' : 'none'} fillOpacity={e * 0.85} stroke="#FFF3D6" strokeWidth={F1(lw)} strokeDasharray={`${F1(px * 0.16)} ${F1(px * 0.1)}`} opacity={0.95} />;
            })}
            {holeLit > 0 && (
              <g opacity={holeLit}>
                <path d={rect(n - d, n - d, n, n, 0.03)} fill="#F0341E" opacity={0.62 + 0.18 * Math.sin(f / 3)} />
                <ellipse cx={F1(pr(n - d / 2, n - d / 2)[0])} cy={F1(pr(n - d / 2, n - d / 2)[1])} rx={F1(px * d * (1.25 + 0.08 * Math.sin(f / 3)))} ry={F1(px * d * (1.25 + 0.08 * Math.sin(f / 3)) * Math.max(0.5, sinP))} fill={`url(#do-${seed})`} opacity={0.75} />
              </g>
            )}
          </g>
        )}
        {flat.map((p, k) => (p ? <path key={`f${k}`} d={p} fill={SHADES[k]} /> : null))}
        {edge && <path d={edge} fill="#8A3522" />}
        {hi && <path d={hi} fill="none" stroke="#F3A07F" strokeWidth={F1(px * 0.035)} strokeLinecap="round" opacity={0.55} />}

        {(sp > 0 || lit > 0) && (
          <g>
            {up > 0.05 && <path d={poly([[n - d, 0], [n, 0], [n, n - d], [n - d, n - d]].map((q) => { const m = swing(q[0], q[1]); return pr(m[0] + up * 0.12, m[1] + up * 0.18, T); }))} fill="#2B170A" opacity={0.42} filter={`url(#mo-${seed})`} />}
            <path d={poly([[n - d, 0], [n, 0], [n, n - d], [n - d, n - d]].map((q) => { const m = swing(q[0], q[1]); return pr(m[0], m[1], T + up); }))} fill="#7A5410" stroke="#7A5410" strokeWidth={px * 0.12} strokeLinejoin="round" />
            {strip.map((p, k) => (p ? <path key={`s${k}`} d={p} fill={SHADES[k]} /> : null))}
            {lit > 0 && strip.map((p, k) => (p ? <path key={`l${k}`} d={p} fill={LIT[k]} opacity={lit} /> : null))}
            {lit > 0 && <path d={Array.from({length: d + 1}, (_, k) => [swing(n - d + k, 0), swing(n - d + k, n - d)].map((q, j) => `${j ? 'L' : 'M'}${pr(q[0], q[1], T + up).map(F1).join(' ')}`).join('')).join('')} stroke="#5A2A08" strokeWidth={F1(Math.max(3 * uu, px * 0.14))} strokeLinecap="round" fill="none" opacity={lit} />}
          </g>
        )}

        {fallen.map((q) => (
          <g key={`r${q.k}`}>
            {q.h > 0.6 && <path d={rect(q.u + 0.1, q.v + 0.1, q.u + 0.9, q.v + 0.9, 0.05)} fill="#1E0F05" opacity={0.35} />}
            <path d={side([q.u + GAP, q.v + 1 - GAP], [q.u + 1 - GAP, q.v + 1 - GAP], T + q.h)} fill="#8A3522" />
            <path d={rect(q.u, q.v, q.u + 1, q.v + 1, T * 0.6 + q.h)} fill="#6B4630" />
            <path d={inset(q.u, q.v, T + q.h, (a, b) => [a, b])} fill={SHADES[shade(q.u, q.v)]} />
            {fillLit > 0 && <path d={inset(q.u, q.v, T + q.h, (a, b) => [a, b])} fill={LIT[shade(q.u, q.v)]} opacity={fillLit} />}
          </g>
        ))}

        {bags(g.boxes).map((b, k) => {
          const r = Array.isArray(b.rect) ? (b.rect as number[]) : null;
          const t = f - num(b.at, -99);
          if (!r || r.length < 4 || t < 0 || f >= num(b.until, 1e9)) return null;
          return <path key={`b${k}`} d={rect(r[0], r[1], r[2], r[3], T)} fill="none" stroke={str(b.color, '#FFFDF2')} strokeWidth={num(b.w, 8) * uu} strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - interpolate(t, [0, 9], [0, 1], clamp)} style={{filter: 'drop-shadow(0 2px 3px rgba(40,15,0,0.7))'}} />;
        })}
        {bags(g.dims).map((m, k) => {
          const a0 = m.from as number[];
          const b0 = m.to as number[];
          const t = f - num(m.at, -99);
          if (!Array.isArray(a0) || !Array.isArray(b0) || t < 0 || f >= num(m.until, 1e9)) return null;
          const a = pr(a0[0], a0[1], T);
          const b = pr(b0[0], b0[1], T);
          const p = num(m.at, -99) < -50 ? 1 : interpolate(t, [0, 8], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
          const o = mid(a, b);
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          const [nx, ny] = [(-(b[1] - a[1]) / L) * 20 * uu, ((b[0] - a[0]) / L) * 20 * uu];
          const e = (q: P): P => [o[0] + (q[0] - o[0]) * p, o[1] + (q[1] - o[1]) * p];
          const [A, B] = [e(a), e(b)];
          const size = num(m.size, 0.1) * W;
          const col = str(m.color, '#FFFDF2');
          const s = num(m.at, -99) < -50 ? 1 : pop(t - 2);
          return (
            <g key={`d${k}`} style={{filter: 'drop-shadow(0 3px 4px rgba(40,15,0,0.75))'}}>
              <path d={`M${A.map(F1).join(' ')}L${B.map(F1).join(' ')}M${F1(A[0] - nx)} ${F1(A[1] - ny)}L${F1(A[0] + nx)} ${F1(A[1] + ny)}M${F1(B[0] - nx)} ${F1(B[1] - ny)}L${F1(B[0] + nx)} ${F1(B[1] + ny)}`} stroke={col} strokeWidth={7 * uu} strokeLinecap="round" fill="none" />
              <text transform={`translate(${F1(o[0] + num(m.dx, 0) * W)} ${F1(o[1] + num(m.dy, 0) * W)}) scale(${s.toFixed(3)})`} x={0} y={size * 0.34} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={size} fill={col} stroke="#4A2312" strokeWidth={size * 0.13} strokeLinejoin="round" paintOrder="stroke">
                {str(m.text)}
              </text>
            </g>
          );
        })}
      </svg>
      {bags(g.texts).map((m, k) => {
        const t = f - num(m.from, -99);
        const at = Array.isArray(m.at) ? (m.at as number[]) : [0.5, 0.15];
        if (t < 0 || f >= num(m.until, 1e9)) return null;
        const size = num(m.size, 0.1) * W;
        const style = str(m.style, 'chalk');
        const old = num(m.from, -99) < -50;
        const wr = num(m.write, 0);
        const p = old || !wr ? 1 : interpolate(t, [0, wr], [0, 1], clamp);
        const s = old || wr ? 1 : pop(t + 1);
        const base: React.CSSProperties = {position: 'absolute', left: at[0] * W, top: at[1] * H, whiteSpace: 'pre', textAlign: 'center', lineHeight: 1.12, fontSize: size, transform: `translate(-50%,-50%) rotate(${num(m.rot, style === 'chalk' ? -2 : 0)}deg) scale(${s})`};
        const look: React.CSSProperties =
          style === 'card'
            ? {fontFamily: displayFont, fontWeight: 800, color: str(m.color, '#FFFFFF'), background: 'rgba(58,28,14,0.93)', borderRadius: size * 0.24, padding: `${size * 0.14}px ${size * 0.34}px`, border: `${5 * uu}px solid #FFE3A8`, boxShadow: `0 ${8 * uu}px ${18 * uu}px rgba(30,10,0,0.45)`}
            : style === 'paper'
              ? {fontFamily: displayFont, fontWeight: 800, color: str(m.color, '#B3281B'), background: '#FFFBEF', borderRadius: size * 0.08, padding: `${size * 0.4}px ${size * 0.42}px`, border: `${3 * uu}px solid #C9B48A`, boxShadow: `0 ${10 * uu}px ${20 * uu}px rgba(30,10,0,0.4)`}
              : {fontFamily: chalkFont, color: str(m.color, '#FFFDF2'), WebkitTextStroke: `${size * 0.028}px ${str(m.color, '#FFFDF2')}`, textShadow: `0 ${3 * uu}px ${6 * uu}px rgba(0,0,0,0.55)`, clipPath: wr ? `inset(-30% ${(1 - p) * 100}% -30% 0)` : undefined};
        return (
          <div key={`t${k}`} style={{...base, ...look}}>
            {str(m.text)}
          </div>
        );
      })}
    </div>
  );
};
