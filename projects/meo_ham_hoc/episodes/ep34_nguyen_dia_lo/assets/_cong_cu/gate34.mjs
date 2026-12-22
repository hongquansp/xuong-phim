// Ghi G3 = approved theo lời duyệt nguyên văn của chủ kênh (2026-12-16) + tóm tắt storyboard đã trình.
// Chạy sau sb34.mjs (sb34 đặt lại review) khi chỉ chỉnh tọa độ/lớp theo ảnh thật trong lúc dựng (skill 05) — như gate33.mjs của ep33.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/assets/_cong_cu/gate34.mjs
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep34_nguyen_dia_lo/';
const s = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
s.gate = {
  gate: 'G3',
  status: 'approved',
  approved_by: 'Chủ kênh',
  approved_at: '2026-12-16',
  notes: [
    'Chủ kênh duyệt trong hội thoại 2026-12-16, nguyên văn: "duyệt G3, vẽ ảnh và dựng bản nháp đi" — trả lời câu hỏi "Anh/chị có duyệt G3 storyboard tập Nguyễn Địa Lô để tôi vẽ 31 ảnh bằng ChatGPT, tạo 4 tiếng động mới, làm nhạc nền rồi dựng bản nháp không?" (Claude ghi kèm nguyên văn).',
    '37 cảnh · 1.919 khung = 63,97 giây (giọng 1.907 khung + 12 khung lặng cuối) · timing measured (giọng Tony Hoang eleven_v4 đo thật; B01 lượt r11 đọc liền "cháu vua Trần theo giặc Nguyên"; chưa có tai người nghe). Mở đầu: "cháu vua Trần, theo giặc Nguyên" từ khung 31 đến 86 (1,03–2,87 s); khung 0 = hẻm núi đêm, dòng đuốc giặc, ông hoàng áo đỏ ngựa trắng, bóng người cầm cung trên vách đá; chữ CHÁU VUA THEO GIẶC từ khung 0.',
    'Vẽ sau G3 bằng Codex: 30 tranh sử thi + 1 bản đồ nền (3 cảnh battle_map: chấm xanh, đường nét đứt, biên giới đỏ nháy, vòng vây). Hai cảnh chữ dựng bằng mã: cột chữ Hán trang sử (B11), TRẦN → MAI (B12). Tiếng động mới: bow_draw, bow_twang, bow_drop, arrow_hit_target.',
    'Thêm so với kịch bản G2 (đã nói khi trình G3): "Năm 1289", "Tranh minh họa" ở cảnh vách đá, dải lụa đỏ trong chồng sách, chữ lớn thay phụ đề ở hai cảnh cùng lời. Giọng AI + hình AI: bật khai báo nội dung tổng hợp khi đăng.',
  ].join(' '),
};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(s, null, 2) + '\n');
console.log('G3', s.gate.status, s.gate.approved_at);
