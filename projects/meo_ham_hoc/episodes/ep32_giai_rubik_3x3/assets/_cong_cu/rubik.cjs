"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/lib/rubik.ts
var rubik_exports = {};
__export(rubik_exports, {
  NORM: () => NORM,
  applyAlg: () => applyAlg,
  applyMove: () => applyMove,
  clone: () => clone,
  key: () => key,
  parseMove: () => parseMove,
  rot: () => rot,
  rotA: () => rotA,
  select: () => select,
  solved: () => solved,
  tokens: () => tokens,
  twistCubie: () => twistCubie
});
module.exports = __toCommonJS(rubik_exports);
var MOVES = { R: [0, 1, -1], L: [0, -1, 1], U: [1, 1, -1], D: [1, -1, 1], F: [2, 1, -1], B: [2, -1, 1] };
var WHOLE = { x: [0, -1], y: [1, -1], z: [2, -1] };
var NORM = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0] };
function solved() {
  const out = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        if (!x && !y && !z) continue;
        const st = [];
        if (x === 1) st.push({ f: "R", n: [1, 0, 0] });
        if (x === -1) st.push({ f: "L", n: [-1, 0, 0] });
        if (y === 1) st.push({ f: "U", n: [0, 1, 0] });
        if (y === -1) st.push({ f: "D", n: [0, -1, 0] });
        if (z === 1) st.push({ f: "F", n: [0, 0, 1] });
        if (z === -1) st.push({ f: "B", n: [0, 0, -1] });
        out.push({ home: [x, y, z], pos: [x, y, z], st });
      }
  return out;
}
var clone = (s) => s.map((c) => ({ home: c.home, pos: [...c.pos], st: c.st.map((t) => ({ f: t.f, n: [...t.n] })) }));
function rot(v, axis, q) {
  let [x, y, z] = v;
  q = (q % 4 + 4) % 4;
  for (let i = 0; i < q; i++) {
    if (axis === 0) [y, z] = [-z, y];
    else if (axis === 1) [z, x] = [-x, z];
    else [x, y] = [-y, x];
  }
  return [x, y, z];
}
function rotA(v, axis, deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  const [x, y, z] = v;
  if (axis === 0) return [x, y * c - z * s, y * s + z * c];
  if (axis === 1) return [z * s + x * c, y, z * c - x * s];
  return [x * c - y * s, x * s + y * c, z];
}
function tokens(alg) {
  const out = [];
  const re = /\(([^)]*)\)\s*[x×]\s*(\d+)|([RLUDFBxyz])(2'|'2|'|2)?/g;
  let m;
  while (m = re.exec(alg)) {
    if (m[1] !== void 0) for (let i = 0; i < Number(m[2]); i++) out.push(...tokens(m[1]));
    else out.push(m[3] + (m[4] ? m[4].includes("2") ? "2" : "'" : ""));
  }
  return out;
}
function parseMove(tok) {
  const f = tok[0];
  const amt = tok.includes("2") ? 2 : tok.includes("'") ? -1 : 1;
  if (f in WHOLE) {
    const [axis2, q2] = WHOLE[f];
    return { token: tok, axis: axis2, layers: [-1, 0, 1], q: q2 * amt };
  }
  const [axis, layer, q] = MOVES[f];
  return { token: tok, axis, layers: [layer], q: q * amt };
}
function applyMove(s, m) {
  for (const c of s) {
    if (!m.layers.includes(c.pos[m.axis])) continue;
    c.pos = rot(c.pos, m.axis, m.q);
    for (const t of c.st) t.n = rot(t.n, m.axis, m.q);
  }
  return s;
}
function applyAlg(s, alg) {
  for (const t of tokens(alg)) applyMove(s, parseMove(t));
  return s;
}
var key = (c) => c.st.map((t) => t.f).sort().join("");
function twistCubie(s, k, by) {
  const want = k.toUpperCase().split("").sort().join("");
  const c = s.find((x) => key(x) === want);
  if (!c || c.st.length < 2) return s;
  const n = c.st.length, fs = c.st.map((t) => t.f);
  c.st.forEach((t, i) => t.f = fs[((i - by) % n + n) % n]);
  return s;
}
function select(s, sel) {
  const out = /* @__PURE__ */ new Set();
  for (const raw of sel) {
    const w = raw.trim();
    if (w === "all") s.forEach((c) => out.add(c));
    else if (w === "centers") s.filter((c) => c.st.length === 1).forEach((c) => out.add(c));
    else if (w === "edges") s.filter((c) => c.st.length === 2).forEach((c) => out.add(c));
    else if (w === "corners") s.filter((c) => c.st.length === 3).forEach((c) => out.add(c));
    else if (w.startsWith("at:")) {
      const p = w.slice(3).split(",").map(Number);
      s.filter((c) => c.pos[0] === p[0] && c.pos[1] === p[1] && c.pos[2] === p[2]).forEach((c) => out.add(c));
    } else if (w.startsWith("layer:")) {
      const n = NORM[w.slice(6)];
      const ax = n.findIndex((v) => v !== 0);
      s.filter((c) => c.pos[ax] === n[ax]).forEach((c) => out.add(c));
    } else {
      const k = w.toUpperCase().split("").sort().join("");
      s.filter((c) => key(c) === k).forEach((c) => out.add(c));
    }
  }
  return out;
}
