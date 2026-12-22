import fs from 'node:fs';
const f='projects/meo_ham_hoc/episodes/ep28_pham_ngu_lao/03_storyboard.json';
const s=JSON.parse(fs.readFileSync(f,'utf8'));
s.gate={gate:'G3',status:'review',approved_by:null,approved_at:null,notes:[
'43 cảnh, 1944 khung = 64,8 s, timing measured (giọng Tony Hoang đã chọn).',
'Mốc mở đầu đo từng từ: "Quan Vũ, Triệu Vân từng thua" xong ở 1,8 s; "thì chưa" xong ở 3,0 s. Hình: 0–0,7 s Quan Vũ khuỵu gối; 0,7–1,9 s Triệu Vân lui quân; 1,9–3,2 s Phạm Ngũ Lão bước ra từ khói. Không headline, chỉ phụ đề.',
'Khoảnh khắc mạnh nhất: S024–S026 (33,8–36,9 s) — tắt nhạc, một người trước bức tường voi, rồi trống vào đúng chữ "xông".',
'Cần vẽ: 37 tranh + 1 tờ năm tấm phù (03_cast_prompts.md) = 38 ảnh, Codex. Mọi cảnh là anim_scene có chủ ý: cùng một khuôn nhưng mỗi cảnh một tranh hoặc một góc cắt khác.',
'Cảnh dưới 1 s (S001, S010, S011, S018, S025, S038) là cắt nhanh có chủ ý. Không có outro_cta: cảnh cuối nối vòng về khung 0.',
'Thuộc tính depth / air / smoke_close chưa có trong khuôn dựng: viết sau khi G3 được duyệt (kỹ thuật đã thử ở renders/thu_chuyen_dong_anh_mau.mp4).',
'Hình dáng năm tấm phù và diện mạo nhân vật là phỏng đoán nghệ thuật. Giọng AI + ảnh AI: bật khai báo nội dung tổng hợp khi đăng.'].join(' ')};
fs.writeFileSync(f,JSON.stringify(s,null,2)+'\n');
