// Đặt G3 = review và xuất bảng hình tiếng Việt cho chủ kênh
import fs from 'node:fs';
const D='projects/meo_ham_hoc/episodes/ep31_yet_kieu_xich_bich/';
const s=JSON.parse(fs.readFileSync(D+'03_storyboard.json','utf8'));
s.gate={gate:'G3',status:'review',approved_by:null,approved_at:null,notes:[
'45 cảnh, 1950 khung = 65,0 s (giọng 64,3 s + 0,7 s hình kết), timing measured, giọng Tony Hoang kể hào hùng theo lời chủ kênh.',
'Mốc mở đầu đo từng từ: "Tào Tháo thua trận Xích Bích" xong ở khoảng 1,5 s; trọn câu "vì thiếu một người Việt" xong ở 2,7 s. Hình: 0–1,5 s Tào Tháo trước biển lửa; 1,5–3 s bóng người lặn dưới nước. Ba giây đầu chỉ một dòng chữ "THIẾU 1 NGƯỜI", không phụ đề.',
'Khoảnh khắc mạnh nhất: S024–S030 (33,4–41,9 s): tường lửa → tắt hẳn nhạc → giật dây → hơn 1 giây không lời, nút giẻ bung hàng loạt → "Chìm sạch".',
'Câu đáng kể lại: S043–S045, tranh P40 là tranh lớn nhất phim.',
'Cần vẽ: 40 tranh bằng Codex, theo phong cách tranh đã duyệt của ep28. Mọi cảnh là anim_scene có chủ ý, mỗi cảnh một tranh hoặc một góc cắt khác.',
'Cảnh dưới 1 s (S004, S007, S008, S015, S016, S018, S026, S031, S042) là cắt nhanh có chủ ý. Không có outro_cta: cảnh cuối hạ xuống mặt nước, nối về khung 0.',
'Chữ GIẢ SỬ hiện từ S007 đến S031, trừ S011–S012 (đoạn kịch lớp 4, hiện dòng nguồn). Chính sử S035–S038 có dòng nguồn Toàn thư.',
'Hiệu ứng "rewind" (tua băng) chưa có trong khuôn dựng: viết sau khi G3 được duyệt.',
'Diện mạo nhân vật, thuyền, trang phục là hình dung nghệ thuật. Giọng AI + tranh AI: bật khai báo nội dung tổng hợp khi đăng.'].join(' ')};
fs.writeFileSync(D+'03_storyboard.json',JSON.stringify(s,null,2)+'\n');
const t=(f)=>(f/30).toFixed(1).replace('.',',');
const seen=new Set();let ch='';
const L=['# Bảng hình tiếng Việt — ep31_yet_kieu_xich_bich','','> Bản đọc nhanh để chủ kênh duyệt G3, xuất từ `03_storyboard.json` (bản gốc). Mô tả vẽ đầy đủ bằng tiếng Anh nằm ở `03_broll_prompts.md`.','> Cột Tranh: **mới** = phải vẽ · *dùng lại* = tranh đã vẽ, đổi góc cắt. Cột Chữ trên hình: dòng chữ nhỏ ở đỉnh khung, ngoài phụ đề.',''];
for(const c of s.scenes){
 if(c.chapter!==ch){ch=c.chapter;L.push('',`## ${ch}`,'','| Giây | Lời đọc | Hình | Chữ trên hình | Tranh |','|---|---|---|---|---|');}
 const k=c.asset.file.match(/P\d\d/)[0],m=seen.has(k)?'*dùng lại*':'**mới**';seen.add(k);
 const n=c.notes.replace(/^P\d\d \(tham chiếu [^)]*\) · /,'').replace(/\s*\[F\d+\]/g,'').replace(/\[F[^\]]*\]/g,'').trim();
 L.push(`| ${t(c.start_frame)}–${t(c.start_frame+c.duration_frames)} | ${c.voice_text||'*(lặng)*'} | ${n} | ${c.on_screen_text??c.template_props.source_note??'—'} | ${k} ${m} |`);
}
fs.writeFileSync(D+'03_bang_hinh_tieng_viet.md',L.join('\n')+'\n');
console.log('tranh',seen.size);
