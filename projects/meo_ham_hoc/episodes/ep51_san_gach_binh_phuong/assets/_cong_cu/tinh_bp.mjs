// Kiểm mẹo bình phương của ep51: a² = (a−d)(a+d) + d², và phép chuyển gạch trên hình (đếm từng viên). Chạy: node tinh_bp.mjs
let sai = 0;
for (let a = 11; a <= 99; a++) for (let d = 1; d <= 9; d++) if ((a - d) * (a + d) + d * d !== a * a) sai++;
console.log('a² = (a−d)(a+d)+d², a 11..99, d 1..9 →', sai ? sai + ' sai' : 'đúng hết', 89 * 9, 'trường hợp');
// đếm viên: sân a×a, nhấc d cột bên phải (mỗi cột a viên) đặt nằm thành d hàng ở dưới; hàng mới chỉ dài a−d viên
const chuyen = (a, d) => { const giu = (a - d) * a, cot = d * a, hang = d * (a - d); return {chuNhat: `${a - d}×${a + d}`, trongChuNhat: giu + hang, thua: cot - hang, tong: giu + cot}; };
for (const [a, d] of [[47, 3], [48, 2], [97, 3], [52, 2], [96, 4]]) console.log(a, 'mượn', d, chuyen(a, d), a * a);
