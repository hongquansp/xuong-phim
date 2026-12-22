// Ghi G3 = approved theo lời duyệt nguyên văn của chủ kênh (2026-12-16) + tóm tắt storyboard đã trình.
// Chạy sau sb35.mjs (sb35 đặt lại review) khi chỉ chỉnh tọa độ/lớp theo ảnh thật trong lúc dựng (skill 05) — như gate34.mjs.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep35_da_tuong/assets/_cong_cu/gate35.mjs
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep35_da_tuong/';
const s = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
s.gate = {
  gate: 'G3',
  status: 'approved',
  approved_by: 'Chủ kênh',
  approved_at: '2026-12-16',
  notes: [
    'Chủ kênh duyệt trong hội thoại 2026-12-16, nguyên văn: "OK hoàn thiện đi" — trả lời câu hỏi "Anh/chị có duyệt G3 storyboard tập Dã Tượng (35 cảnh, 64,9 giây, 28 tranh cần vẽ) để tôi vẽ tranh và dựng bản nháp không?" (Claude ghi kèm nguyên văn; lời duyệt này chỉ phủ G3 — bản nháp vẫn trình G4 riêng).',
    '35 cảnh · 1.947 khung = 64,9 giây (giọng 1.929 khung + 18 khung không lời để vòng về khung 0) · timing measured (giọng Tony Hoang eleven_v4 đo thật, nhanh 7%; chưa có tai người nghe; chữ "hiềm" B03 cần chủ kênh nghe). Mở đầu: "Trần Hưng Đạo giành ngôi vua" khung 16–74 (0,53–2,47 s); khung 0 = giường bệnh, người cha gầy nắm tay con trai trẻ, bóng ngai vàng trên vách; chữ GIÀNH NGÔI VUA từ khung 0.',
    'Vẽ sau G3 bằng Codex: 28 tranh sử thi; cảnh chia đôi P30 ghép bằng máy từ P18 + P27. Cấu trúc gương P10 (ấm) / P19 (lạnh); P28 lặp bố cục khung 0. Tiếng động mới: lamp_wick, whisper_crowd, iron_drop, staff_steps, sword_draw, coffin_lid.',
    'Thêm so với kịch bản G2 (đã nói khi trình G3): "Năm 1300", "Tranh minh họa lời Quốc Tảng", cảnh máy lùi bắt đầu ở 2,6 s, B14 gộp vào chương "Người con". Giọng AI + hình AI: bật khai báo nội dung tổng hợp khi đăng.',
  ].join(' '),
};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(s, null, 2) + '\n');
console.log('G3', s.gate.status, s.gate.approved_at);
