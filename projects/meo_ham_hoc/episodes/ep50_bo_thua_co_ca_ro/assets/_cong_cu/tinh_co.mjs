// Tính hết cờ ca-rô 3x3 cho ep50: nước đáp nào thua, thắng cưỡng bức ra sao, sau nước giữa thì đi tiếp thế nào.
// Ô đánh số 0..8 (hàng trên 0 1 2 · giữa 3 4 5 · dưới 6 7 8). X = con gái (đi trước), O = bố.  node tinh_co.mjs [--json]
const L = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const thang = b => { for (const l of L) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return [b[l[0]], l]; return null; };
const trong = b => b.map((v, i) => v ? -1 : i).filter(i => i >= 0);
const nho = new Map();
// Giá trị với X (1 X thắng · 0 hòa · -1 O thắng) + số nước tới lúc xong khi hai bên chơi tốt nhất
export function gt(b, t) {
  const k = b.map(v => v || '.').join('') + t; if (nho.has(k)) return nho.get(k);
  const w = thang(b), e = trong(b); let r;
  if (w) r = [w[0] === 'X' ? 1 : -1, 0]; else if (!e.length) r = [0, 0];
  else { const c = e.map(i => { const n = [...b]; n[i] = t; const [v, d] = gt(n, t === 'X' ? 'O' : 'X'); return [v, d + 1, i]; }); const s = t === 'X' ? 1 : -1;
    c.sort((a, z) => (z[0] - a[0]) * s || (a[0] * s > 0 ? a[1] - z[1] : z[1] - a[1])); r = c[0]; }
  nho.set(k, r); return r;
}
const ten = ['góc trên trái','cạnh trên','góc trên phải','cạnh trái','chính giữa','cạnh phải','góc dưới trái','cạnh dưới','góc dưới phải'];
const kq = { mo_goc: [], sau_giua: [], van: [] };
// 1. X mở góc trên trái, O đáp từng ô
for (let o = 1; o < 9; o++) { const b = Array(9).fill(null); b[0] = 'X'; b[o] = 'O'; const [v] = gt(b, 'X'); kq.mo_goc.push({ o, ten: ten[o], kq: v > 0 ? 'thua' : v < 0 ? 'thắng' : 'hòa' });
  if (v > 0) { // ván cụ thể: hai bên đi tốt nhất, X thắng nhanh nhất, O chống lâu nhất
    const n = [[0,'X'],[o,'O']]; let t = 'X'; while (!thang(b) && trong(b).length) { const m = gt(b, t)[2]; b[m] = t; n.push([m, t]); t = t === 'X' ? 'O' : 'X'; }
    const bay = n.findIndex((_, i) => { const c = Array(9).fill(null); n.slice(0, i + 1).forEach(([p, s]) => { c[p] = s; }); return L.filter(l => l.filter(p => c[p] === 'X').length === 2 && l.some(p => !c[p])).length >= 2; });
    kq.van.push({ dap: o, nuoc: n.map(([p, s]) => s + p), vach: thang(b)[1], bay_doi_o_nuoc: bay + 1 }); } }
// 2. O đáp giữa rồi X đi ô nào, O phải đi ô nào để không thua
for (const x2 of [8, 2, 1, 5]) { const b = Array(9).fill(null); b[0] = 'X'; b[4] = 'O'; b[x2] = 'X'; kq.sau_giua.push({ x2: ten[x2], o_khong_thua: trong(b).filter(o => { const c = [...b]; c[o] = 'O'; return gt(c, 'X')[0] <= 0; }).map(i => ten[i]), o_thua: trong(b).filter(o => { const c = [...b]; c[o] = 'O'; return gt(c, 'X')[0] > 0; }).map(i => ten[i]) }); }
// 3. Đếm mọi ván
const dem = { X: 0, O: 0, hoa: 0 }; (function di(b, t) { const w = thang(b); if (w) { dem[w[0]]++; return; } const e = trong(b); if (!e.length) { dem.hoa++; return; } for (const i of e) { b[i] = t; di(b, t === 'X' ? 'O' : 'X'); b[i] = null; } })(Array(9).fill(null), 'X');
kq.moi_van = { ...dem, tong: dem.X + dem.O + dem.hoa }; kq.choi_dung_ca_hai = gt(Array(9).fill(null), 'X')[0] === 0 ? 'hòa' : 'khác';
kq.mo_khac = [1, 4].map(m => { const b = Array(9).fill(null); b[m] = 'X'; return { mo: ten[m], o_thua: trong(b).filter(o => { const c = [...b]; c[o] = 'O'; return gt(c, 'X')[0] > 0; }).length, tren: 8 }; });
// 4. Nếu bố đi bừa bảy ván (mỗi ván chọn ngẫu nhiên 1 trong 8 ô): xác suất trúng đủ bảy ô thua khác nhau, và xác suất cả bảy ván đều tránh ô giữa
let f = 1; for (let i = 0; i < 7; i++) f *= (7 - i) / 8; kq.xac_suat = { du_bay_o_thua_khac_nhau: f, tranh_o_giua_ca_bay_van: (7 / 8) ** 7 };
if (process.argv.includes('--json')) console.log(JSON.stringify(kq)); else console.log(JSON.stringify(kq, null, 1).replace(/\n\s+(?=[\d"'\]]{1,4})/g, ' '));
