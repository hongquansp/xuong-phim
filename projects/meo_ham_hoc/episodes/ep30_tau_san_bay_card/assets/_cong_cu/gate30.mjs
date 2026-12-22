// Ghi G3 = approved theo lời duyệt nguyên văn của chủ kênh (2026-12-15) + tóm tắt quyết định
import fs from 'node:fs';
const D='projects/meo_ham_hoc/episodes/ep30_tau_san_bay_card/';
const s=JSON.parse(fs.readFileSync(D+'03_storyboard.json','utf8'));
s.gate={gate:'G3',status:'approved',approved_by:'Chủ kênh',approved_at:'2026-12-15',notes:[
'Chủ kênh duyệt trong hội thoại 2026-12-15, nguyên văn: "ok" — trả lời câu hỏi "Bạn có duyệt G3 tập tàu sân bay Card, kèm hai chỗ chữ trên, để tôi vẽ khoảng 40 ảnh rồi dựng bản nháp không?". Hai chỗ chữ kèm theo (từ lượt ChatGPT trả lời 3 câu phản biện): S003 thêm dòng nhỏ "Theo lời ông Lâm Sơn Náo"; S004–S005 "Tàu Core · 12/1963" (thay "Tháng 12/1963"); S009–S010 "Tàu Card · 5/1964".',
'44 cảnh, 1937 khung = 64,6 s (giọng 63,9 s + 0,7 s hình kết), timing measured: giọng ElevenLabs Tony Hoang, mỗi khối chọn bản tốt nhất trong 3–5 lượt (assets/voice/_takes/CHON.md), chưa có tai người nghe.',
'Mốc mở đầu đo từng từ: "Quả mìn gắn dưới tàu sân bay Mỹ không nổ" từ khung 2 đến khung 76 = 2,5 s; "Vì pin yếu" xong ở khung 109 = 3,6 s. Hình: 0–1,7 s máy lao từ vỏ tàu khổng lồ vào cục pin đỏ; 1,7–2,8 s hai người nín thở nhìn nhau; từ 2,8 s cận pin đỏ. Từ khung 0 tới 2,7 s chỉ một dòng chữ "PIN YẾU", không phụ đề; dòng nguồn nhỏ chỉ hiện từ S003.',
'Khoảnh khắc mạnh nhất: S036–S038 (48,8–52,6 s): tắt hẳn nhạc, chỉ tích tắc → "Ba giờ sáng" → 1,2 s im phăng phắc → cửa sổ lóe cam, tiếng nổ vọng xa. Cảnh hoành tráng nhất: S040, bình minh đỏ, tàu nghiêng chìm tại bến.',
'Câu đáng kể lại: S043–S044, máy giật lùi lộ con tàu nghiêng đúng hai chữ "Đi làm".',
'Cần vẽ: 28 nền + 12 tờ tư thế (29 hình tách lớp) = 40 lần vẽ bằng Codex. Kim đồng hồ do máy dựng. Tọa độ lớp là ước lượng, đo lại trên ảnh thật.',
'Mọi cảnh là anim_scene có chủ ý (luật nhân vật tách lớp của kênh). Cảnh dưới 1 s (S007, S014, S019, S027, S031, S038) là cắt nhanh có chủ ý; S013–S014 cùng một nền, máy chạy liền. S043 máy đứng có chủ ý, để dành cú giật lùi ở S044. Không có outro_cta.',
'Khác kịch bản: thêm dòng chữ nhỏ "Thế chiến 2" ở S039 [F9]; S012 không vẽ lính gác vì hồ sơ không ghi; S001–S002 người đi cùng lần đầu là nhân vật chung vì nguồn lệch nhau.',
'An toàn: không cấu tạo mìn, không người bị nạn, tàu không số hiệu, không cờ, ông Náo không dựng giống mặt. Giọng AI + hình AI: bật khai báo nội dung tổng hợp khi đăng.'].join(' ')};
fs.writeFileSync(D+'03_storyboard.json',JSON.stringify(s,null,2)+'\n');
