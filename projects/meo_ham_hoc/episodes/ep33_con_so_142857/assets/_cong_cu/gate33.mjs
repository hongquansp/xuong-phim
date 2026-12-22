// Ghi G3 = approved theo lời duyệt nguyên văn của chủ kênh (2026-12-16) + tóm tắt storyboard đã trình.
// Chạy sau sb33.mjs (sb33 đặt lại review) khi chỉ chỉnh tọa độ/lớp theo ảnh thật trong lúc dựng (skill 05) — như gate30.mjs của ep30.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep33_con_so_142857/assets/_cong_cu/gate33.mjs
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep33_con_so_142857/';
const s = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
s.gate = {
  gate: 'G3',
  status: 'approved',
  approved_by: 'Chủ kênh',
  approved_at: '2026-12-16',
  notes: [
    'Chủ kênh duyệt trong hội thoại 2026-12-16, nguyên văn: "OK" — trả lời câu hỏi "Anh/chị có duyệt G3 storyboard tập 142857 để tôi vẽ 4 ảnh nền và 1 tờ nhân vật bằng ChatGPT, làm nhạc nền rồi dựng bản nháp không?" (Claude ghi kèm nguyên văn).',
    '30 cảnh · 1.897 khung = 63,23 giây · timing measured (giọng Tony Hoang eleven_v4 đo thật; B02 lượt seed 11, các khối khác seed 104; chưa có tai người nghe). Mở đầu: "Một chia bảy mà ra mật mã kim tự tháp ư?" từ khung 3 đến ~75 (2,50 s); khung 0 = vách đá có dòng 142857 + con dấu LỜI ĐỒN + điện thoại trong tay.',
    'Vẽ sau G3 bằng Codex: 4 nền (P01 vách kim tự tháp, P02 lòng kim tự tháp, P03 phòng khách Chủ nhật, P05 sân đêm Trung thu) + 1 tờ nhân vật 2 tư thế (be_nam, be_nhay_mat). 17 cảnh dựng bằng mã (studio_remotion/src/templates/AnimMath.tsx).',
    'Đổi so với gợi ý hình ở G2 (đã nói khi trình G3): S020 dòng số trên vách tắt dần thay vì con dấu phai. Giọng AI + hình AI: bật khai báo nội dung tổng hợp khi đăng.',
  ].join(' '),
};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(s, null, 2) + '\n');
console.log('G3', s.gate.status, s.gate.approved_at);
