// Hình học sân khấu xưởng mộc của ep49 (tọa độ khung 0–1; độ dài tính theo bề ngang khung, W = 1) — dùng cho sb49.mjs.
// Rắn, cưa, đèn và bóng trên tường vẽ bằng mã: studio_remotion/src/templates/AnimSnake.tsx (template_props.ran).
// Mỗi điểm: [x, y, z] theo thứ tự ĐUÔI → ĐẦU; z = đoạn ngay sau điểm đó nằm trước (1) hay sau (0) lưỡi cưa.
export const SAW = {at: [0.58, 0.64], w: 0.68};          // giữa cạnh dưới lưỡi cưa; cưa đứng yên một chỗ suốt phim
export const FLOOR = 0.585;                               // vạch chân tường trên nền N01/N03 (đo lại trên ảnh thật)
export const LAMP = {at: [0.84, 0.772], h: 0.115};        // đèn dầu đặt dưới sàn, trước cưa (lệch phải và gần máy hơn điểm chiếu để khỏi chạm phụ đề, khỏi trông như đang đỡ cưa)
export const LIGHT = [0.8, 0.735 - 0.071];                // ngọn lửa = điểm chiếu bóng lên tường
const X0 = 0.24, X1 = 0.92, W = 1080, H = 1920;
export const top = (x) => 0.64 - (0.0861 + ((0.0478 - 0.0861) * (x - X0)) / (X1 - X0)); // chân răng cưa
const r = (x) => +x.toFixed(4);
const P = (x, y, z) => [r(x), r(y), z];
const TAIL = [P(-0.62, 0.79, 1), P(-0.38, 0.75, 1), P(-0.16, 0.718, 1), P(0.02, 0.704, 1), P(0.15, 0.708, 1)]; // đuôi nằm trên sàn, trên dải phụ đề 0,745

// quấn n vòng quanh lưỡi: 8 điểm mỗi vòng, đi lên phía sau, đi xuống phía trước; a = độ hở (phần H), âm = siết lút răng
const coil = (a, x0, pitch, n, neck) => {
  const p = [...TAIL, P(0.24, 0.697, 1)];
  for (let k = 0; k <= n * 8; k++) {
    const t = k / 8;
    const x = x0 + pitch * (t + 0.09 * Math.sin(2 * Math.PI * t));
    const mid = (0.64 + top(x)) / 2, amp = (0.64 - top(x)) / 2 + a;
    p.push(P(x, mid + amp * Math.cos(2 * Math.PI * t), t % 1 < 0.4999 ? 0 : 1));
  }
  return [...p, ...neck];
};
const NECK = [P(0.815, 0.6, 0), P(0.86, 0.54, 0), P(0.87, 0.48, 0), P(0.82, 0.437, 0), P(0.74, 0.43, 0)];
const NECK2 = [P(0.8, 0.6, 0), P(0.845, 0.55, 0), P(0.855, 0.495, 0), P(0.81, 0.455, 0), P(0.735, 0.45, 0)];
export const LOOSE = coil(0.02, 0.315, 0.145, 3, NECK);   // quấn lỏng
export const TIGHT = coil(0.006, 0.36, 0.13, 3, NECK2);   // siết chặt
export const SINK = coil(-0.003, 0.37, 0.126, 3, NECK2);  // siết lút răng cưa
export const LIMP = coil(0.012, 0.33, 0.13, 3, [P(0.79, 0.585, 0), P(0.85, 0.545, 0), P(0.925, 0.555, 1), P(0.965, 0.61, 1), P(0.968, 0.685, 1)]); // rũ xuống

const on = (x) => top(x) - 0.027; // tâm thân khi nằm trên hàng răng
const UPON = [...TAIL, P(0.235, 0.688, 1), P(0.295, 0.638, 1), P(0.345, 0.575, 1), P(0.4, on(0.4) - 0.004, 1), P(0.5, on(0.5), 1), P(0.6, on(0.6), 1), P(0.7, on(0.7), 1)];
export const LIE = [...UPON, P(0.78, on(0.78) - 0.004, 1), P(0.84, 0.535, 1), P(0.86, 0.49, 1), P(0.82, 0.457, 1), P(0.76, 0.455, 1)];       // nằm vắt dọc trên răng, ngoái nhìn
export const GOON = [...UPON, P(0.8, on(0.8), 1), P(0.89, on(0.9), 1), P(0.97, 0.585, 1), P(1.05, 0.6, 1), P(1.6, 0.6, 1), P(2.8, 0.6, 1)];     // trườn qua cưa rồi đi tiếp sang phải
const OVERFRONT = [...TAIL, P(0.26, 0.7, 1), P(0.36, 0.668, 1), P(0.43, 0.612, 1), P(0.49, 0.54, 1)];
export const OVER = [...OVERFRONT, P(0.545, 0.527, 0), P(0.61, 0.56, 0), P(0.69, 0.562, 0), P(0.76, 0.52, 0), P(0.84, 0.5, 0)];                // vắt ngang, đầu hướng ra ngoài
export const BACK = [...OVERFRONT, P(0.55, 0.53, 0), P(0.64, 0.562, 0), P(0.745, 0.545, 0), P(0.78, 0.48, 0), P(0.68, 0.44, 0)];               // ngoái đầu lại
export const BITE = [...TAIL, P(0.26, 0.7, 1), P(0.36, 0.668, 1), P(0.41, 0.615, 1), P(0.45, 0.548, 1), P(0.505, 0.535, 0), P(0.62, 0.566, 0), P(0.78, 0.55, 0), P(0.82, 0.468, 0), P(0.72, 0.492, 0)];
export const HURT = [...OVERFRONT, P(0.55, 0.53, 0), P(0.66, 0.562, 0), P(0.79, 0.548, 0), P(0.85, 0.475, 0), P(0.8, 0.415, 0)];               // giật lùi

// bản 3: bóng con rắn cuộn thành DẤU HỎI đứng trên lưỡi cưa (đuôi = chân dấu hỏi, đầu = đầu móc); cái chấm là chiếc vảy nằm trên răng cưa [0.62, 0.553]
export const HOI = [P(0.62, 0.507, 1), P(0.62, 0.468, 1), P(0.632, 0.436, 1), P(0.69, 0.402, 1), P(0.742, 0.36, 1), P(0.748, 0.31, 1), P(0.7, 0.267, 1), P(0.62, 0.251, 1), P(0.54, 0.267, 1), P(0.494, 0.308, 1), P(0.492, 0.337, 1)];
// bản 3: trườn qua sàn, qua ngưỡng cửa của N02 ra lối đất trong vườn trăng; con lớn và con bé đứng chờ ngoài cửa
export const RAVUON = [P(-0.5, 0.72, 1), P(-0.2, 0.716, 1), P(0.1, 0.712, 1), P(0.3, 0.708, 1), P(0.42, 0.7, 1), P(0.505, 0.676, 1), P(0.53, 0.644, 1), P(0.572, 0.617, 1), P(0.618, 0.6, 1), P(0.624, 0.577, 1), P(0.606, 0.555, 1), P(0.628, 0.536, 1)];
export const CHO_LON = [P(0.905, 0.55, 1), P(0.878, 0.556, 1), P(0.846, 0.551, 1), P(0.818, 0.556, 1), P(0.806, 0.541, 1), P(0.833, 0.527, 1), P(0.846, 0.505, 1), P(0.829, 0.482, 1), P(0.796, 0.471, 1)];
export const CHO_BE = [P(0.832, 0.573, 1), P(0.814, 0.577, 1), P(0.795, 0.572, 1), P(0.78, 0.576, 1), P(0.774, 0.564, 1), P(0.786, 0.554, 1), P(0.78, 0.542, 1), P(0.763, 0.537, 1)];

export const dx = (path, d) => path.map(([x, y, z]) => [r(x + d), y, z]);
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
const dense = (path) => {
  const c = path.map(([x, y]) => [x * W, y * H]), q = [];
  for (let i = 0; i < c.length - 1; i++) {
    const p0 = c[Math.max(0, i - 1)], p3 = c[Math.min(c.length - 1, i + 2)];
    for (let k = 0; k < 14; k++) q.push([cr(p0[0], c[i][0], c[i + 1][0], p3[0], k / 14), cr(p0[1], c[i][1], c[i + 1][1], p3[1], k / 14)]);
  }
  q.push(c[c.length - 1]);
  const cum = [0];
  for (let i = 1; i < q.length; i++) cum.push(cum[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  return {q, cum, L: cum[cum.length - 1]};
};
/** điểm trên thân cách đầu d (W) khi đầu ở phần `go` của đường — cùng phép nội suy với AnimSnake.tsx */
export const VT = (path, d, go = 1) => {
  const {q, cum, L} = dense(path);
  const s = L * go - d * W;
  let j = 0;
  while (j < cum.length - 2 && cum[j + 1] < s) j++;
  const e = (s - cum[j]) / Math.max(1e-6, cum[j + 1] - cum[j]);
  return [r((q[j][0] + (q[j + 1][0] - q[j][0]) * e) / W), r((q[j][1] + (q[j + 1][1] - q[j][1]) * e) / H)];
};
/** phần `go` của đường khi đầu tới hoành độ x (nhánh đi sang phải, tính từ 0,3) */
/** chiều dài cả đường (W) */
export const DAI = (path) => +(dense(path).L / W).toFixed(4);
export const GO = (path, x) => {
  const {q, cum, L} = dense(path);
  for (let i = 1; i < q.length; i++) if (q[i][0] >= x * W && q[i][0] > 0.3 * W) return +(cum[i] / L).toFixed(4);
  return 1;
};
/** chỗ thân cắt ngang giữa lưỡi cưa (cách đầu, W): mỗi nửa vòng quấn là một khúc khi bóng đứt */
export const CAT = (path, from = 0.3, to = 2.2) => {
  const out = [];
  let a = null;
  for (let d = from; d <= to; d += 0.004) {
    const [x, y] = VT(path, d);
    const v = y - (0.64 + top(x)) / 2;
    if (a !== null && a * v < 0 && x > 0.3 && x < 0.8) out.push(+d.toFixed(3));
    a = v;
  }
  return out;
};
