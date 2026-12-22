// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep49 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/_cong_cu/sb49.mjs
// Khuôn: ep46 (sb46.mjs). Con rắn, cái cưa, đèn dầu, thước, vảy và mọi cái BÓNG trên tường vẽ bằng mã (template_props.ran —
// studio_remotion/src/templates/AnimSnake.tsx; hình học: hinh49.mjs). Ngựa, dơi, người, xe máy và 6 nền mới vẽ bằng Codex SAU G3.
// Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi). Vạch chân tường trên nền và chỗ đứng của nhân vật
// đặt tạm — đo lại trên ảnh thật sau khi vẽ (skill 05), như ep42, ep45, ep46.
import fs from 'node:fs';
import {SAW, FLOOR, LAMP, LIGHT, LOOSE, TIGHT, SINK, LIMP, LIE, GOON, OVER, BACK, BITE, HURT, HOI, RAVUON, CHO_LON, CHO_BE, dx, VT, GO, CAT, DAI} from './hinh49.mjs';
const D = 'projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/';
const EP = 'projects/meo_ham_hoc/episodes/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const WE = (bl, i) => B[bl].words[i].end_frame;
const VOICE = tm.total_frames;
const TAILF = 33;                                // giữ hình cuối 1,1 giây (kịch bản bản 3)
const TOTAL = VOICE + TAILF;
// kiểm thứ tự từ: chỉ số từ trong bảng T dựa trên cách tách này — giọng đổi thì báo ngay
const EXPECT = {B01: 11, B02: 14, B03: 15, B04: 14, B05: 16, B06: 11, B07: 9, B08: 10, B081: 6, B09: 37, B10: 17, B11: 27, B12: 15, B13: 11, B14: 18};
for (const [k, n] of Object.entries(EXPECT)) if (B[k].words.length !== n) throw new Error(`${k}: ${B[k].words.length} từ, cần ${n} — sửa chỉ số từ trong bảng T`);
const DUT = W('B07', 3); // chữ "đứt": bóng con rắn đứt khúc, nhạc tắt hẳn
const REO = W('B01', 10); // chữ "chết" ở câu mở đầu: bóng rũ xuống

// ───── nền ─────
const BA = 'Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination).';
const NB = 'No people, no characters, no animals, no text, no letters, no numbers, no flags with symbols, no watermark, no logo, no blood.';
const NEG = 'people, human characters, animals, text, letters, numbers, digits, labels with writing, logos, watermark, photorealistic, blood';
const cu = (ep, k) => { const s = JSON.parse(fs.readFileSync(`${EP}${ep}/03_storyboard.json`, 'utf8')).scenes.find((x) => x.asset.file?.includes(k)); if (!s) throw new Error(`không thấy ${k} ở ${ep}`); return s.visual_asset_prompt.replace(/^\[Dùng lại[^\]]*\]\s*/, ''); };
// id: [tên tiếng Việt, tham chiếu ('—' = dùng lại, không vẽ), prompt, nguồn dùng lại]
const IMG = {
  N01_xuong_moc_dem: ['Xưởng mộc nhỏ ban đêm: bức tường trống lớn, sàn gỗ', 'ref',
    `${BA} Camera: eye level close to the floor, looking straight at the wall. The inside of a small old Vietnamese carpenter's workshop at NIGHT. One large PLAIN warm-ochre plaster wall faces the camera squarely and fills the whole upper part of the picture, completely empty and smooth in the middle (it will be used as a screen for shadows); only at the far left edge a few long wooden planks lean against it. The wall meets a dark wooden plank floor in one straight horizontal line at 58 percent of the image height from the top. The lower 42 percent is an empty wooden floor with a little sawdust and a few curled wood shavings near the edges. Light: the middle of the wall is lit softly by warm amber lamplight coming from outside the picture, the corners fall into deep brown-blue darkness, a thin strip of cool moonlight lies on the floor at the right edge. Quiet, a little mysterious. Empty, ready for characters to be added later. Do NOT draw a lamp, a saw, any tool or any furniture. ${NB}`],
  N02_cua_mo_ra_vuon: ['Cũng xưởng mộc đó, bên phải là cửa mở ra vườn trăng', 'N01, ref',
    `${BA} The SAME workshop as in attached image 1 (same ochre plaster wall, same dark plank floor, same light, same straight wall-to-floor line at 58 percent of the image height from the top), the camera has only moved to the right along the wall. LEFT half: the plain empty ochre wall. RIGHT half: a tall wooden double door standing WIDE OPEN, its threshold level with the floor line; outside is a peaceful moonlit garden with soft grass, a small earth path leading away, banana leaves, a few fireflies and a big soft moon. Cool blue moonlight falls through the door in a long bright patch on the wooden floor. The way out looks close, easy and inviting. Empty, ready for characters to be added later. Do NOT draw a lamp, a saw or any tool. ${NB}`],
  N03_xuong_moc_sang: ['Cũng xưởng mộc đó, sáng hôm sau', 'N01, ref',
    `${BA} EXACTLY the same workshop, the same camera, the same wall, the same planks and the same straight wall-to-floor line at 58 percent of the image height as in attached image 1, but now it is EARLY MORNING: soft golden sunlight comes in low from the right and lays a warm patch with gentle leaf shadows on the plain ochre wall, light dust floats in the air, the floor is dry and clean. Calm, silent, fresh. Empty, ready for characters to be added later. Do NOT draw a lamp, a saw or any tool. ${NB}`],
  N04_dong_co_chieu: ['Đồng cỏ lúc hoàng hôn, trời cam rộng', 'ref',
    `${BA} Camera: wide establishing shot, low camera angle. A vast open grassland at DUSK: tall golden-green grass, low rolling hills far away, two or three small round trees near the horizon. The horizon line is at 56 percent of the image height from the top. The whole upper half is a big empty glowing sky, from orange at the horizon to deep violet at the top, with a few thin clouds. In the front there is a flat open patch of short grass. Peaceful and lonely. Empty, ready for characters to be added later. No fences, no buildings. ${NB}`],
  N05_dong_co_dem: ['Đồng cỏ ban đêm có trăng (nền cuộn ngang khi ngựa chạy)', 'N04, ref',
    `${BA} Camera: exactly side-on, eye level, for a side-scrolling chase. The same grassland as in attached image 1 but deep in the NIGHT: dark blue-green grass, black silhouettes of low hills, a big round moon high in the middle, many stars, a cold wind bending the grass. The horizon line is at 56 percent of the image height from the top; below it a flat strip of short dark grass runs straight across the whole width. Left and right edges are plain (no tree, no rock near the edges) so that the picture can repeat. Tense and empty. Empty, ready for characters to be added later. No fences, no buildings. ${NB}`],
  N06_binh_minh_canh_cay: ['Đồng cỏ lúc bình minh nhìn từ trên cây xuống', 'N04, ref',
    `${BA} Camera: HIGH angle looking down from a tree. The same grassland as in attached image 1 at pale pink-gold DAWN, thin mist over the grass, one narrow trail of trampled grass winding far away. In the near foreground one thick bare tree branch enters from the LEFT edge at about 24 percent of the height and ends at about 60 percent of the width; there is free empty space under the branch. The lower two thirds show the wide quiet meadow from above, with an open patch of short grass at about 66 percent of the width and 62 percent of the height. Still, sad and quiet. Empty, ready for characters to be added later. No fences, no buildings. ${NB}`],
  N07_phong_ngu_tuong_trong: ['Phòng ngủ ban đêm, bức tường trống sau giường', 'ref, ref42 P07',
    `${BA} Camera: eye level, looking straight at the wall. A simple modern Vietnamese bedroom late at NIGHT, in the same colours and mood as attached image 2 but much emptier. One large PLAIN pale blue-violet wall faces the camera squarely and fills the picture from the top down to 64 percent of the image height, completely empty and smooth (it will be used as a screen for a shadow): no window, no shelf, no picture frame, no plant, no curtain. Below it a low wooden bed with a plain mattress runs straight across the whole width, its front edge at about 74 percent of the image height; under it a plain wooden floor. Light: one small warm bedside lamp at the far LEFT edge of the bed lights the middle of the wall softly, the corners are deep night blue. Silent, sleepless. Empty, ready for a character to be added sitting on the edge of the bed in the middle. ${NB}`],
  P27_hem_sang_som: ['Con hẻm sáng sớm, nắng cuối đường (dùng lại nền ep30)', '—', cu('ep30_tau_san_bay_card', 'P27_'), 'ep30_tau_san_bay_card/assets/broll/P27_hem_sang_som.png'],
  P03_phong_khach_chu_nhat: ['Phòng khách (dùng lại nền ep33/ep45)', '—', cu('ep33_con_so_142857', 'P03_'), 'ep45_so_1089/assets/broll/P03_phong_khach_chu_nhat.png'],
  P20_pho_hom_nay: ['Đường phố hôm nay (dùng lại nền ep20)', '—', cu('ep20_vo_thi_sau', 'P20_'), 'ep20_vo_thi_sau/assets/broll/P20_pho_hom_nay.png'],
};
const bgPrompt = (k) => (IMG[k][1] === '—' ? `[Dùng lại ảnh đã vẽ (${IMG[k][3]}) — không vẽ lại] ${IMG[k][2]}` : IMG[k][2]);
const lic = (k) => (IMG[k][1] === '—' ? `Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (dùng lại ${IMG[k][3].split('/')[0].split('_')[0]})` : 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu');

// ───── nhân vật & đồ vật tách lớp (Codex, sau G3) — khối phong cách chép nguyên văn từ characters/char_chibi_2d_trong_3d.md ─────
const STY = `VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.`;
const CUT = 'Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.';
const NC = 'Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.';
const HEAD = 'Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).';
const AHEAD = 'Create one image: a pose sheet of ONE original 2D cartoon animal for a vertical Vietnamese educational video, in the same outline, flat colors and blush style as the attached reference sheets: thick uniform dark-brown outlines, flat solid colors, no shading, very few details, a big round head and a small body, round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheek (the channel\'s signature).';
const AN = 'Avoid: realistic animals, 3D rendering, saddle, bridle, rope, rider, text, letters, numbers, watermark, logo, magenta or pink on the animal (except the small vermilion blush), blood, wounds, bones, scary or gory details.';
const HORSE = 'THE WILD HORSE, the same in every pose: the chestnut-brown horse of attached reference sheet 2 (the first animal on the left of that sheet), redrawn as a WILD horse with longer strong legs, a long messy dark-brown mane and a long flowing tail, a pale yellow muzzle and dark hooves; no saddle, no bridle, no rope.';
const BATN = 'THE LITTLE BAT, the same in every pose: a very small round chocolate-brown bat with big ears, thin dark-brown wings and two tiny white fangs, looking harmless.';
const MAN = 'THE MAN: the SAME friendly Vietnamese man as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, dark slippers), about 40. Generic face, no likeness of any real person.';
const BUB = 'a speech bubble made of steel-grey metal: a rounded rectangle whose bottom edge is a row of sharp saw teeth like a saw blade, with two short plain darker-grey lines inside instead of writing (no letters)';
// id: [tên tiếng Việt, tham chiếu, [[file, mô tả]…], prompt]
const CAST = {
  C1: ['Ngựa hoang (đứng yên · giật mình)', 'ref, ref40 Z2', [['ngua_dung', 'đứng gặm cỏ, mắt lim dim, bình yên'], ['ngua_giat', 'giật mình, co một chân trước, cúi nhìn chân mình']],
    `${AHEAD}\n${HORSE}\nPose 1: standing calmly, side view facing RIGHT, head a little lowered, eyes half closed, peaceful. Pose 2: startled and angry, side view facing RIGHT, one front leg lifted, head turned down to look at that leg, eyes wide open, eyebrows pulled down hard, mane bristling.\nDraw the 2 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${AN}`],
  C2: ['Ngựa hoang phi nước đại (hai nhịp chân)', 'ref, C1', [['ngua_phi_a', 'chân duỗi hết cỡ'], ['ngua_phi_b', 'chân thu dưới bụng']],
    `${AHEAD}\n${HORSE.replace('the chestnut-brown horse of attached reference sheet 2 (the first animal on the left of that sheet), redrawn as a WILD horse', 'EXACTLY the horse of attached reference sheet 2')}\nThe horse gallops at full speed, side view facing RIGHT, the head at the same place and the same size in both poses, eyes wide and furious, eyebrows pulled down, teeth clenched, a few sweat drops, mane and tail streaming to the left. Pose 1: legs stretched wide apart, front legs reaching forward, back legs pushed far back. Pose 2: all four legs gathered under the belly.\nDraw the 2 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${AN}`],
  C3: ['Ngựa hoang kiệt sức (lảo đảo · nằm xuống)', 'ref, C1', [['ngua_kiet', 'đứng run chân, đầu gục, thở dốc'], ['ngua_nam', 'nằm nghiêng trên cỏ, mắt nhắm']],
    `${AHEAD}\n${HORSE.replace('the chestnut-brown horse of attached reference sheet 2 (the first animal on the left of that sheet), redrawn as a WILD horse', 'EXACTLY the horse of attached reference sheet 2')}\nPose 1: exhausted, side view facing RIGHT, all four legs bent and trembling, head hanging low, eyes half closed, mouth open, several sweat drops. Pose 2: lying down on its side as if asleep, side view, legs folded, head resting flat, eyes closed as two gentle curved lines, calm; no wounds.\nDraw the 2 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${AN}`],
  C4: ['Con dơi nhỏ (vỗ cánh lên · xuống · ngủ treo ngược)', 'ref, ref40 Z2', [['doi_len', 'bay, cánh giơ lên'], ['doi_xuong', 'bay, cánh cụp xuống'], ['doi_ngu', 'treo ngược, cánh quấn quanh người, ngủ ngon']],
    `${AHEAD}\n${BATN}\nPose 1: flying to the LEFT, wings raised high. Pose 2: flying to the LEFT, wings pushed down, the same size as pose 1. Pose 3: hanging upside down by its feet, fast asleep, wings wrapped around its body like a blanket, eyes closed, a tiny satisfied smile (draw only the bat, no branch).\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${AN}`],
  C5: ['Người đàn ông (cầm điện thoại · ngồi ôm chặt · đi tiếp)', 'ref, ref42 C1', [['nguoi_dien_thoai', 'cầm điện thoại, tay kia đặt lên ngực, mặt đau'], ['nguoi_om_cua', 'ngồi, hai tay ôm siết khung thoại có răng cưa vào ngực, mặt bực'], ['nguoi_di', 'bước đi thong thả, mỉm cười, tay có miếng băng nhỏ']],
    `${HEAD}\n${STY}\nThe character, the same in all three poses — ${MAN}\nPose 1: STANDING, front three-quarter view facing LEFT, holding a plain dark smartphone (blank screen, no logo) in one hand at chest height, the other mitten hand pressed on his chest as if something has just grazed him, a hurt face: eyebrows tilted up, small wavy mouth. Pose 2: SITTING (do not draw the seat), front view, both arms squeezing ${BUB} tightly against his chest, a stubborn angry face: eyebrows pulled down hard, eyes glaring to the side, a clenched zigzag mouth. Pose 3: WALKING, side view facing RIGHT, relaxed, arms swinging, chin up, a light smile, one small beige adhesive bandage on his upper arm, empty hands.\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C6: ['Hai xe máy (bị tạt đầu · đứng lại bực · xe kia phóng đi)', 'ref, ref42 C1', [['xe_minh', 'người đàn ông phanh gấp, giật mình'], ['xe_minh_gian', 'xe dừng, chống chân, giơ nắm tay'], ['xe_kia', 'người áo đỏ chồm trên xe, phóng đi']],
    `${HEAD}\n${STY}\nPose 1: ${MAN} He rides a small simple teal motorbike and wears a plain white half helmet, side view facing RIGHT, braking hard, leaning back, eyes wide, startled. Pose 2: the SAME man on the SAME teal motorbike, stopped, one foot on the ground, one arm raised shaking a fist, eyebrows pulled down hard, angry. Pose 3: ANOTHER RIDER, a generic young man in a plain red jacket and a plain dark full helmet that hides his face, bending forward on a simple dark-red motorbike, side view facing RIGHT, speeding away. No brand names, no number plates, no writing on the motorbikes.\nDraw the 3 pictures side by side, evenly spaced, each complete and LARGE, all motorbikes the same size.\n${CUT}\n${NC}`],
  O1: ['Đồ vật (chân ngựa có con dơi bám · thìa sạch · khung thoại răng cưa)', 'ref40 Z2, C4', [['chan_ngua_doi', 'cẳng chân ngựa, con dơi bé tí bám gần móng'], ['cai_thia', 'cái thìa kim loại sạch, trống'], ['khung_thoai_cua', 'khung thoại bằng thép, mép dưới là răng cưa, không chữ']],
    `Create one image: a sticker sheet of three pictures for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheets: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, instantly recognizable at a small size.\nLeft to right: (1) the lower part of ONE chestnut-brown horse leg, from the knee down to the dark hoof, standing straight, with the very small round chocolate-brown bat of attached reference sheet 2 clinging to it just above the hoof, its mouth touching the leg; no blood, no wound; (2) one shiny metal tablespoon, clean and EMPTY, lying horizontally, handle to the right; (3) ${BUB}, with a small tail at the lower left.\nEach picture LARGE, complete and separate, wide clear gaps between them.\n${CUT.replace('between poses', 'between objects')}\nAvoid: text, letters, numbers, logos, magenta or pink on the objects, 3D rendering, photorealism, shadows, blood, wounds.`],
};
const REUSE = {be_buon: 'ep42_meo_nho_cung_dien/assets/cast/be_buon.png', anh_hut: 'ep46_on_thi_tu_hoi/assets/cast/anh_hut.png', be_cuoi: 'ep45_so_1089/assets/cast/be_cuoi.png', anh_cuoi: 'ep46_on_thi_tu_hoi/assets/cast/anh_hut.png, ghép nét cười của anh_voi.png bằng mã: _cong_cu/anh_cuoi.py', nguoi_dua_may: 'ep46_on_thi_tu_hoi/assets/cast/bo_trao.png, đổi phong bao đỏ thành điện thoại bằng mã: _cong_cu/dien_thoai.py'};

// ───── tiện ích ─────
const F = (n) => `assets/cast/${n}.png`;
const ASP = (n) => { try { const b = fs.readFileSync(D + F(n)); return b.readUInt32BE(16) / b.readUInt32BE(20); } catch { return 0.55; } };
// điểm (u, v) trên ảnh một lớp (0–1, v từ đỉnh ảnh) → tọa độ khung, theo điểm chân at và chiều cao h của lớp
const PT = (n, at, h, u, v) => [+(at[0] + ((u - 0.5) * h * ASP(n) * 1920) / 1080).toFixed(4), +(at[1] - (1 - v) * h).toFixed(4)];
const NGU = {source_note: 'Chuyện ngụ ngôn', source_note_y: 0.075, source_note_size: 26};
const MANG = {source_note: 'Chuyện kể trên mạng', source_note_y: 0.075, source_note_size: 26};
const sx = (name, offset, gain) => ({name, offset_frames: Math.max(0, Math.round(offset)), gain_db: gain});
const RED = '#D8392C';
const lamp = (o = {}) => ({...LAMP, r: 0.8, op: 0.42, ...o});
const glow = (o = {}) => ({at: LIGHT, h: 0, r: 0.8, op: 0.3, ...o});                                   // chỉ có quầng sáng (đèn ngoài khung)
const sh = (o = {}) => ({pivot: LIGHT, k: 1.9, op: 0.62, floor: FLOOR, ...o});                          // bóng chiếu từ đúng ngọn đèn
const shw = (o = {}) => ({pivot: [0.58, 0.6], k: 1.38, shift: [-0.2, -0.1], op: 0.8, blur: 4, ...o});    // cận bức tường: chỉ thấy bóng
const HID = {...SAW, hide: true};
const WALL = {bg_zoom: 1.7, bg_focus: [0.6, 0.1]};
// chữ đặt theo tọa độ MÀN HÌNH dù máy quay đang phóng: đổi về tọa độ sân khấu
const SC = ([, z, cx, cy], x, y) => [+(cx + (x - 0.5) / z).toFixed(4), +(cy + (y - 0.5) / z).toFixed(4)];
const vx = VT(LIE, 0.375);                                     // vết xước ở khung 0
const SCR = {d: 0.375, w: 0.08, side: -6.4};                    // vết xước 2 cm trên bụng
const RUL = {at: [+(vx[0] - 0.04).toFixed(4), +(vx[1] + 0.0235).toFixed(4)], w: 0.16};
const CM = (o = {}) => ({type: 'label', text: '2 cm', at: [vx[0], +(vx[1] + 0.066).toFixed(4)], size: 0.03, color: '#FFFFFF', bg: RED, from: -20, z: 40, ...o});
const CAM0 = [1.75, 0.66, 0.525];                               // khung 0 và khung cuối cùng một góc máy → xem lại nối liền
const goX = (x) => GO(GOON, x);

// Mỗi dòng: [khối, từ bắt đầu (0 = đầu khối), nền, góc máy, (R, S) => props, tiếng [tên, lệch, dB] | null, chữ chính | null, ghi chú]
// R(khung tuyệt đối) = khung tính từ đầu cảnh; S.dur = số khung của cảnh.
const T = [
  // ── B01 · mở đầu
  ['B01', 0, 'N01_xuong_moc_dem', 'G-VAT', (R, S) => ({
    ...NGU,
    cam: [[0, ...CAM0], [S.dur, 1.95, 0.68, 0.53]],
    ran: {saw: SAW, lamp: glow(), snake: {paths: [LIE], len: 1.6, face: -1, head_rot: 12, mood: 'ouch', look: [[0, 0.75, 0.85]], scratch: {...SCR, at: -20}}, ruler: RUL},
    math: {items: [CM()]},
  }), ['saw_shing', 0, -6], '2 cm', 'KHUNG 0: cận con rắn xanh nằm vắt trên hàng răng cưa, mặt đau, nhìn xuống bụng; trên bụng có một vết xước mảnh như sợi chỉ, cây thước gỗ đo ngay dưới vết, chữ đỏ "2 cm" có sẵn từ khung đầu'],
  ['B01', 8, 'N01_xuong_moc_dem', 'G-NGUOC', (R) => ({
    ...NGU, ...WALL,
    cam: [[0, 1.0, 0.5, 0.42], [R(REO), 1.12, 0.52, 0.42]],
    ran: {saw: HID, snake: {paths: [LOOSE, TIGHT, LIMP], pose: [[0, 0.3], [R(REO) - 3, 1], [R(REO), 1], [R(REO) + 7, 2]], len: 2.9, face: -1, hide: true, tremble: [[0, 0.002], [R(REO) - 1, 0.004], [R(REO), 0]]}, shadow: shw({monster: [[0, 1], [R(REO) - 1, 1], [R(REO) + 2, 0]]})},
    sfx_extra: [sx('low_boom', R(REO), -17)],
  }), ['rope_strain2', 0, -23], null, 'Trên tường chỉ còn cái bóng: bóng con rắn há miệng như quái vật, quấn siết cái cưa; đúng chữ "chết" thì bóng rũ xuống, đầu gục'],
  // ── B02 · tua lại: nó bò lên cái cưa
  ['B02', 0, 'N01_xuong_moc_dem', 'G-TOAN', (R, S) => ({
    ...NGU,
    cam: [[0, 1.12, 0.5, 0.5], [S.dur, 1.0, 0.5, 0.5]],
    fx: [{kind: 'rewind', from: 0, dur: 13}],
    ran: {saw: SAW, lamp: lamp(), snake: {paths: [GOON], go: [[0, goX(0.302) * 0.45], [S.dur, goX(0.5)]], len: 1.6, mood: 'calm'}, shadow: sh({k: 1.5, op: 0.4})},
    sfx_extra: [sx('night_crickets', 10, -16), sx('snake_slither', 14, -14)],
  }), ['tape_rewind', 0, -13], null, 'Tua ngược thời gian: đêm trong xưởng mộc nhỏ, ngọn đèn dầu trên sàn, cái cưa ai đó để quên. Con rắn bò vào, trườn lên cưa. Bóng nó trên tường lúc này còn nhỏ và hiền'],
  ['B02', 6, 'N01_xuong_moc_dem', 'G-VAT', (R, S) => {
    const c = R(W('B02', 8)); // "cứa"
    const xuoc = VT(GOON, 0.24, goX(0.68));
    return {
      ...NGU,
      cam: [[0, 2.2, 0.6, 0.54], [S.dur, 2.4, 0.585, 0.545]],
      ran: {saw: SAW, lamp: glow(), snake: {paths: [GOON], go: [[0, goX(0.56)], [c, goX(0.68)], [c + 5, goX(0.69)], [S.dur, goX(0.692)]], len: 1.6, mood: [[0, 'calm'], [c + 1, 'ouch']], look: [[c, 0.45, 0.1], [c + 6, -0.9, 0.6]], scratch: {d: 0.24, w: 0.08, at: c, side: -6.4}}, sparks: [{at: [xuoc[0], +(xuoc[1] + 0.016).toFixed(4)], from: c, n: 8, r: 0.07}]},
      sfx_extra: [sx('saw_shing', c - 5, -8)], // to nhất ở khung thứ 5 → trúng "cứa", dứt trước "vết nhỏ"
    };
  }, ['snake_slither', 0, -10], null, 'Cận bụng rắn trườn trên hàng răng cưa: "xoẹt" — đúng chữ "cứa" một vết mảnh như sợi chỉ hiện ra, con rắn khựng lại, liếc về sau'],
  // ── B03 · lối ra ở ngay kia — nhưng nó ngoái lại
  ['B03', 0, 'N02_cua_mo_ra_vuon', 'G-TOAN', (R, S) => {
    const G = dx(GOON, -0.42);
    return {
      ...NGU,
      cam: [[0, 1.12, 0.4, 0.52], [S.dur, 1.0, 0.5, 0.5]],
      ran: {saw: {...SAW, at: [0.16, 0.64]}, lamp: lamp({at: [0.36, 0.735]}), snake: {paths: [G], go: [[0, goX(0.8)], [S.dur, goX(0.88)]], len: 1.6, mood: 'calm', look: [[0, 0.7, 0]], scratch: {d: 0.3, w: 0.08, side: -6.4, at: -20}}, shadow: sh({pivot: [0.36, 0.664], k: 1.35, op: 0.32})},
      math: {items: [{type: 'trail', pts: [[0.6, 0.578], [0.66, 0.588], [0.728, 0.566], [0.784, 0.53], [0.774, 0.503], [0.734, 0.479], [0.692, 0.467]], run: [[R(W('B03', 3)), 0], [S.dur - 8, 6]], stops: false, ghost: false, color: '#D8F1FF', w: 0.0085, from: R(W('B03', 3)), z: 8}]},
      sfx_extra: [sx('snake_slither', 4, -10)],
    };
  }, ['night_crickets', 0, -14], null, 'Ngay trước mặt là cánh cửa mở ra vườn trăng: một vệt sáng chạy từ con rắn tới cửa — lối ra chỉ cách vài bước, vết xước bé tí'],
  ['B03', 7, 'N01_xuong_moc_dem', 'G-THAP', (R, S) => ({
    ...NGU,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.1, 0.52, 0.42]],
    ran: {saw: SAW, lamp: lamp(), snake: {paths: [OVER, BACK], pose: [[0, 0], [12, 1]], len: 1.6, face: -1, mood: [[0, 'doubt'], [R(W('B03', 12)), 'angry']], look: [[0, 0.5, 0.6], [14, 0.5, -0.7]], scratch: {d: 0.6, w: 0.07, side: -6.4, at: -20}}, shadow: sh({k: [[0, 1.4], [R(W('B03', 13)), 1.72]], monster: [[R(W('B03', 9)), 0], [R(W('B03', 12)) + 4, 1]]})},
    sfx_extra: [sx('low_boom', R(W('B03', 12)), -8), sx('snake_hiss', R(W('B03', 12)) + 2, -12)],
  }), ['tension_hold', 0, -12], null, 'Nó ngoái đầu lại. Trên tường, một cái bóng khổng lồ dựng lên, há miệng đầy răng — nó tưởng cái cưa đang tấn công mình'],
  // ── B04 · cắn
  ['B04', 0, 'N01_xuong_moc_dem', 'G-CAN', (R, S) => {
    const c = R(W('B04', 3)); // "cắn"
    return {
      ...NGU,
      cam: [[0, 1.55, 0.7, 0.5], [c, 1.75, 0.68, 0.5], [S.dur, 1.85, 0.68, 0.5]],
      ran: {saw: SAW, lamp: lamp(), snake: {paths: [BACK, BITE], pose: [[0, 0], [c - 3, 0], [c + 2, 1]], pose_ease: 'out', len: 1.6, face: -1, mood: [[0, 'angry'], [c - 5, 'bite']], head_rot: [[0, 4], [c - 6, 12], [c + 1, -32]], tremble: [[c + 2, 0.003], [S.dur, 0.004]]}, shadow: sh({k: 1.72, monster: 1}), sparks: [{at: [0.605, 0.556], from: c + 1, n: 13, r: 0.17, dur: 13}, {at: [0.62, 0.556], from: c + 9, n: 9, r: 0.12}]},
      fx: [{kind: 'shake', from: c + 1, dur: 10}],
      sfx_extra: [sx('metal_ting', c + 1, -9), sx('saw_shing', c + 9, -13)],
    };
  }, ['whoosh_fast', ['B04', 2], -11], null, 'Cận: nó há miệng lao tới, cắn phập vào lưỡi cưa — tia lửa bắn ra, máy rung'],
  ['B04', 6, 'N01_xuong_moc_dem', 'G-TOAN', (R, S) => ({
    ...NGU,
    cam: [[0, 1.3, 0.62, 0.45], [S.dur, 1.12, 0.55, 0.46]],
    ran: {saw: SAW, lamp: lamp(), snake: {paths: [BITE, HURT], pose: [[0, 0], [R(W('B04', 8)), 1]], pose_ease: 'out', len: 1.6, face: -1, mood: [[0, 'bite'], [R(W('B04', 7)), 'clamp']], head_rot: [[0, -32], [R(W('B04', 8)), 14]]}, shadow: sh({k: [[0, 1.72], [S.dur, 1.55]], monster: [[0, 1], [10, 0.4]]})},
    fx: [{kind: 'shake', from: R(W('B04', 7)), dur: 9}],
  }), ['saw_shing', ['B04', 7], -10], null, 'Toàn cảnh: nó giật bắn ra, miệng mím chặt, nước mắt ứa; cái bóng trên tường cũng giật lùi (không máu, không vết thương)'],
  ['B04', 9, 'N01_xuong_moc_dem', 'G-CAN', (R, S) => ({
    ...NGU, bg_blur: 6,
    cam: [[0, 2.7, 0.77, 0.4], [S.dur, 3.0, 0.77, 0.4]],
    ran: {saw: SAW, lamp: glow(), snake: {paths: [HURT], len: 1.6, face: -1, mood: [[0, 'clamp'], [R(W('B04', 12)), 'angry']], head_rot: [[0, 12], [R(W('B04', 12)), 2]], look: [[0, 0.4, 0.4], [R(W('B04', 12)), 0.6, 0.9]], tremble: 0.0015}},
  }), ['snake_hiss', ['B04', 12], -12], null, 'Rất cận mặt rắn: đau hơn vết xước lúc nãy, nước mắt chảy — rồi mắt liếc xuống cái cưa, căm tức'],
  // ── B05 · quấn, siết
  ['B05', 0, 'N01_xuong_moc_dem', 'G-CAN', (R, S) => ({
    ...NGU, bg_blur: 6,
    cam: [[0, 4.4, 0.615, 0.425], [R(W('B05', 2)), 5.2, 0.613, 0.421], [S.dur, 5.6, 0.613, 0.421]],
    ran: {saw: SAW, lamp: glow(), snake: {paths: [BACK], len: 1.6, face: -1, mood: [[0, 'angry'], [R(W('B05', 2)), 'rage']], head_rot: [[0, 4], [R(W('B05', 2)), -4]], look: [[0, 0.6, 0.6]], tremble: [[0, 0], [R(W('B05', 2)), 0.004]]}},
    fx: [{kind: 'flash', color: RED, from: R(W('B05', 2)), dur: 8, op: 0.42}],
    sfx_extra: [sx('snake_hiss', R(W('B05', 2)), -9), sx('heartbeat', R(W('B05', 2)) + 4, -6)],
  }), ['low_boom', ['B05', 2], -5], null, 'Cận đôi mắt: đúng chữ "điên" hai mắt đỏ rực, khung hình lóe đỏ'],
  ['B05', 3, 'N01_xuong_moc_dem', 'G-TOAN', (R, S) => ({
    ...NGU,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.08, 0.52, 0.46]],
    ran: {saw: SAW, lamp: lamp(), snake: {paths: [LOOSE], go: [[0, 0.36], [R(W('B05', 10)), 0.97], [S.dur, 1]], len: 2.9, mood: 'rage'}, shadow: sh({k: [[0, 1.45], [S.dur, 1.72]], monster: 1})},
    sfx_extra: [sx('whoosh_fast', R(W('B05', 7)), -18), sx('whoosh_fast', R(W('B05', 9)), -17), sx('rope_strain2', R(W('B05', 10)) - 4, -17)],
  }), ['snake_slither', 0, -12], null, 'Nó phóng cả thân mình quấn quanh cái cưa: một vòng, hai vòng, ba vòng; cái bóng trên tường cứ lớn dần'],
  ['B05', 11, 'N01_xuong_moc_dem', 'G-THAP', (R, S) => ({
    ...NGU,
    cam: [[0, 1.05, 0.5, 0.47], [R(W('B05', 15)), 1.28, 0.58, 0.46], [S.dur, 1.32, 0.58, 0.46]],
    ran: {saw: SAW, lamp: lamp(), snake: {paths: [LOOSE, TIGHT], pose: [[0, 0], [R(W('B05', 15)) + 3, 1]], len: 2.9, face: -1, mood: [[0, 'rage'], [R(W('B05', 12)), 'strain']], tremble: [[0, 0.001], [R(W('B05', 15)), 0.004]]}, shadow: sh({k: 1.72, monster: 1})},
    fx: [{kind: 'shake', from: R(W('B05', 15)), dur: 12}, {kind: 'dust', at: [0.5, 0.71], from: R(W('B05', 15)), dur: 18}],
    sfx_extra: [sx('wood_creak', R(W('B05', 15)), -14)],
  }), ['squeeze_steel', 0, -13], null, 'Nó nhắm nghiền mắt, nghiến răng, dồn hết sức siết; ba vòng thân thắt lại, bụi gỗ rung lên, bóng quái vật trùm kín tường'],
  // ── B06 · càng đau càng siết (nhịp cắt nhanh nhất phim)
  ['B06', 0, 'N01_xuong_moc_dem', 'G-CAN', (R, S) => ({
    ...NGU, bg_blur: 6,
    cam: [[0, 2.9, 0.7, 0.42], [S.dur, 3.1, 0.7, 0.42]],
    ran: {saw: SAW, lamp: glow(), snake: {paths: [TIGHT], len: 2.9, face: -1, mood: 'strain', tremble: 0.005}},
  }), ['heartbeat', 0, -12], null, 'Chớp nhanh: cận mặt nhăn nhúm vì đau'],
  ['B06', 2, 'N01_xuong_moc_dem', 'G-VAT', (R, S) => ({
    ...NGU,
    cam: [[0, 2.0, 0.58, 0.56], [S.dur, 2.2, 0.58, 0.56]],
    ran: {saw: SAW, lamp: glow(), snake: {paths: [LOOSE, TIGHT], pose: [[0, 0.3], [R(W('B06', 3)) + 6, 1]], len: 2.9, face: -1, mood: 'strain', tremble: 0.004}},
    fx: [{kind: 'shake', from: R(W('B06', 3)), dur: 9}],
  }), ['rope_strain2', 0, -15], null, 'Cận ba vòng thân đang thắt lại quanh lưỡi cưa'],
  ['B06', 4, 'N01_xuong_moc_dem', 'G-NGUOC', (R, S) => ({
    ...NGU, ...WALL,
    cam: [[0, 1.0, 0.5, 0.42], [S.dur, 1.18, 0.52, 0.4]],
    ran: {saw: HID, snake: {paths: [TIGHT], len: 2.9, face: -1, hide: true, tremble: 0.004}, shadow: shw({monster: 1})},
  }), ['heartbeat', 0, -11], null, 'Trên tường, cái bóng gầm lên, siết chặt hơn nữa'],
  ['B06', 6, 'N01_xuong_moc_dem', 'G-VAT', (R, S) => ({
    ...NGU,
    cam: [[0, 2.8, 0.455, 0.585], [S.dur, 3.3, 0.45, 0.575]],
    ran: {saw: SAW, lamp: glow({op: 0.22}), dim: [[0, 0], [S.dur, 0.35]], snake: {paths: [TIGHT, SINK], pose: [[0, 0], [R(W('B06', 10)), 1]], len: 2.9, face: -1, mood: 'strain', tremble: [[0, 0.003], [R(W('B06', 10)), 0.005]]}},
    sfx_extra: [sx('heartbeat', R(W('B06', 8)), -11), sx('strain_rise', S.dur - 5, -16)], // tiếng căng dứt ngay TRƯỚC chữ "đứt", không che nó
  }), ['wood_creak', 0, -15], null, 'Sát vòng thân đè lên răng cưa: mỗi lần siết, hàng răng lút sâu thêm một chút, khung hình tối dần (không thấy da thịt bị cắt, không máu)'],
  // ── B07 · khoảnh khắc nặng nhất phim
  ['B07', 0, 'N01_xuong_moc_dem', 'G-NGUOC', (R, S) => {
    const c = R(DUT);
    return {
      ...NGU, ...WALL,
      cam: [[0, 1.1, 0.5, 0.42], [c, 1.0, 0.5, 0.44], [S.dur, 1.04, 0.5, 0.44]],
      ran: {saw: HID, snake: {paths: [TIGHT], len: 2.9, r: 0.032, face: -1, hide: true, tremble: [[0, 0.004], [c - 2, 0.005], [c - 1, 0]]}, shadow: shw({monster: 1, pieces: {at: c, every: 1.5, cuts: [0.16, ...CAT(TIGHT)], up: 0.25, slow: 1.9, crack: 9}})},
      sfx_extra: [sx('low_boom', c, -14)],
    };
  }, ['rope_snap_em', ['B07', 3], -8], null, 'KHOẢNH KHẮC NẶNG NHẤT: vẫn chỉ là cái bóng trên tường. Những vạch sáng xé ngang thân bóng, đúng chữ "đứt" bóng con rắn vỡ thành nhiều khúc, bay chậm lên rồi rơi xuống; bóng cái cưa không hề nhúc nhích. Nhạc tắt hẳn từ chữ "đứt"'],
  ['B07', 7, 'N01_xuong_moc_dem', 'G-TOAN', (R, S) => {
    const off = R(WE('B07', 8)) + 7;
    return {
      ...NGU,
      cam: [[0, 1.12, 0.55, 0.52], [S.dur, 1.0, 0.5, 0.5]],
      night: [[off, 0], [off + 11, 0.8]],
      ran: {saw: SAW, lamp: lamp({on: [[0, 1], [off, 1], [off + 6, 0]]}), shadow: sh({snake: false}), scales: {size: 0.03, from: [0.6, 0.33], land: [[0.62, 0.553], [0.47, 0.705], [0.7, 0.72]], at: -14, every: 5, dur: 40}},
      sfx_extra: [sx('whoosh_soft', off, -18)],
    };
  }, ['scales_fall', 25, -12], null, 'Toàn cảnh lặng ngắt: chỉ còn cái cưa. Ba chiếc vảy xanh lả tả rơi xuống. Ngọn đèn dầu chao rồi tắt, tối hẳn — giữ im lặng hơn một giây'],
  // ── B08 · cái cưa vẫn nằm im
  ['B08', 0, 'N03_xuong_moc_sang', 'G-TOAN', (R, S) => ({
    ...NGU,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.1, 0.54, 0.53]],
    night: [[0, 0.8], [16, 0]],
    ran: {saw: SAW, lamp: lamp({on: 0}), shadow: {pivot: [0.58, 0.64], k: 1.06, shift: [[0, -0.05, -0.03], [S.dur, -0.02, -0.022]], op: 0.26, blur: 9, sun: true, floor: FLOOR, snake: false}, scales: {size: 0.03, land: [[0.62, 0.553], [0.47, 0.705], [0.7, 0.72]], still: true}},
  }), ['dawn_birds', 0, -12], null, 'Sáng hôm sau, vẫn đúng chỗ đó: nắng vàng, chim hót, cái cưa nằm y nguyên. Còn lại ba chiếc vảy nhỏ. Không nhạc'],
  ['B08', 7, 'N03_xuong_moc_sang', 'G-VAT', (R, S) => ({
    ...NGU,
    cam: [[0, 1.7, 0.55, 0.59], [S.dur, 1.95, 0.58, 0.59]],
    ran: {saw: {...SAW, glint: [[6, 0], [34, 1]]}, lamp: lamp({on: 0}), shadow: {pivot: [0.58, 0.64], k: 1.06, shift: [-0.02, -0.022], op: 0.26, blur: 9, sun: true, floor: FLOOR, snake: false}, scales: {size: 0.03, land: [[0.62, 0.553], [0.47, 0.705], [0.7, 0.72]], still: true}},
    sfx_extra: [sx('soft_chime', 10, -20)],
  }), ['birds_soft', 0, -14], null, 'Máy tiến lại gần: cái cưa im lìm, một vệt nắng lướt qua lưỡi, một chiếc vảy nằm trên răng cưa — giữ thêm một nhịp lặng'],
  // ── B081 · câu hỏi giữa phim (thêm ở bản 3 theo ý chủ kênh)
  ['B081', 0, 'N03_xuong_moc_sang', 'G-CAN', (R, S) => {
    const xong = R(W('B081', 4)); // "con": dấu hỏi thành hình
    return {
      ...NGU,
      cam: [[0, 1.55, 0.6, 0.52], [xong - 6, 1.22, 0.6, 0.462], [S.dur, 1.28, 0.6, 0.455]],
      ran: {saw: SAW, lamp: lamp({on: 0}), snake: {paths: [HOI], go: [[0, 0.1], [xong, 1]], go_ease: 'inout', len: DAI(HOI), taper: 0.3, face: -1, hide: true, sway: 0.006}, shadow: {pivot: [0.58, 0.64], k: 1, op: [[0, 0.3], [14, 0.62]], blur: 5, sun: true, floor: FLOOR}, scales: {size: 0.036, land: [[0.62, 0.553], [0.47, 0.705], [0.7, 0.72]], still: true}},
      sfx_extra: [sx('pop_soft', xong, -14)],
    };
  }, ['snake_slither', 0, -14], null, 'CÂU HỎI GIỮA PHIM: cái cưa vẫn nằm im trong nắng sớm. Trên tường, cái bóng con rắn từ sau lưỡi cưa trườn lên, cuộn lại thành một dấu hỏi lớn; chiếc vảy nằm trên răng cưa chính là dấu chấm. Không nhạc, giữ một nhịp cho người xem tự trả lời'],
  // ── B09 · con ngựa hoang
  ['B09', 0, 'N04_dong_co_chieu', 'G-TOAN', (R, S) => ({
    ...MANG,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.18, 0.58, 0.58]],
    layers: [{file: F('ngua_dung'), at: [0.55, 0.69], h: 0.2, bob: 'idle', z: 3}],
  }), ['wind_soft', 0, -14], null, 'Đồng cỏ mênh mông lúc hoàng hôn, một con ngựa hoang đứng gặm cỏ. Chữ nhỏ trên đỉnh: "Chuyện kể trên mạng"'],
  ['B09', 9, 'N04_dong_co_chieu', 'G-VAT', (R, S) => ({
    ...MANG, bg_zoom: 1.6, bg_focus: [0.5, 0.8], bg_blur: 8,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.08, 0.56, 0.45]],
    layers: [{file: F('chan_ngua_doi'), at: [0.52, 0.78], h: 0.8, bob: 'none', shadow: false, z: 3}],
  }), ['bat_wings', 0, -8], null, 'Cận cái chân ngựa to như cột nhà, một con dơi bé tí bám gần móng (không máu)'],
  ['B09', 14, 'N04_dong_co_chieu', 'G-VAT', (R, S) => ({
    ...MANG, bg_zoom: 1.6, bg_focus: [0.5, 0.2], bg_blur: 12,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.08, 0.5, 0.45]],
    layers: [{file: F('cai_thia'), at: [0.5, 0.5], h: 0.13, bob: 'float', shadow: false, z: 3, enter: 'pop', rotate: [[0, -8], [S.dur, 4]]}],
    math: {items: [{type: 'label', text: '1 thìa', at: [0.5, 0.6], size: 0.06, color: '#FFFFFF', bg: RED, from: R(W('B09', 16)), z: 40}]},
    sfx_extra: [sx('metal_ting', 0, -16)],
  }), ['pop_soft', ['B09', 16], -8], '1 thìa', 'Một chiếc thìa sạch xoay giữa khung hình, chữ "1 thìa" — mất có chừng ấy'],
  ['B09', 19, 'N04_dong_co_chieu', 'G-THAP', (R, S) => ({
    ...MANG, bg_zoom: 1.25, bg_focus: [0.5, 0.7],
    cam: [[0, 1.05, 0.5, 0.5], [S.dur, 1.0, 0.5, 0.48]],
    layers: [
      {file: F('ngua_giat'), at: [0.58, 0.72], h: 0.36, bob: 'idle', z: 3},
      {file: F('doi_len'), file_talk: F('doi_xuong'), alt_at: [2, 9, 16, 23, 30], path: [[0, 0.46, 0.6], [S.dur, -0.12, 0.16]], h: 0.08, bob: 'none', shadow: false, z: 6},
    ],
    sfx_extra: [sx('horse_snort', 8, -9)],
  }), ['bat_wings', 0, -5], null, 'Con dơi bay vút đi mất; con ngựa giật mình, trừng mắt nhìn xuống chân'],
  ['B09', 24, 'N05_dong_co_dem', 'G-THAP', (R, S) => ({
    ...MANG, bg_scroll: 1.25,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.08, 0.5, 0.52]],
    layers: [{file: F('ngua_phi_a'), file_talk: F('ngua_phi_b'), alt_at: Array.from({length: 8}, (_, i) => 4 + i * 8), at: [0.54, 0.715], h: 0.3, bob: 'gallop', z: 3}],
    fx: [{kind: 'speed_lines', from: 0, dur: S.dur}],
  }), ['horse_gallop', 0, -9], null, 'Đêm: con ngựa phi điên cuồng. Phía sau nó không có ai đuổi, trên lưng cũng không còn gì'],
  ['B09', 31, 'N06_binh_minh_canh_cay', 'G-CAO', (R, S) => {
    const c = R(W('B09', 34)); // "sức"
    return {
      ...MANG, bg_zoom: 1.75, bg_focus: [0.72, 0.72], night: [[0, 0.5], [S.dur, 0.4]],
      cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.06, 0.5, 0.55]],
      layers: [
        {file: F('ngua_kiet'), at: [0.5, 0.69], h: 0.24, bob: 'idle', z: 3, rotate: [[0, 0], [c, 4]], exit: 'none', exit_at: c + 2},
        {file: F('ngua_nam'), at: [0.51, 0.7], h: 0.184, bob: 'none', z: 3, enter: 'none', enter_at: c + 2},
      ],
    };
  }, ['horse_down', ['B09', 34], -8], null, 'Trời rạng: con ngựa lảo đảo rồi từ từ nằm xuống cỏ, nhắm mắt; chỉ còn dáng tối trên nền nắng sớm'],
  // ── B10 · tên của hiệu ứng
  ['B10', 0, 'N06_binh_minh_canh_cay', 'G-CAO', (R, S) => ({
    ...MANG, night: [[0, 0.4], [S.dur, 0.18]],
    cam: [[0, 1.3, 0.6, 0.56], [S.dur, 1.0, 0.5, 0.5]],
    layers: [
      {file: F('ngua_nam'), at: [0.62, 0.61], h: 0.05, bob: 'none', shadow: false, z: 3},
      {file: F('doi_ngu'), at: [0.3, 0.358], h: 0.15, bob: 'none', shadow: false, z: 6, pivot: [0.5, 0], rotate: [[0, -3], [22, 3], [44, -3], [S.dur, 2]]},
    ],
  }), ['wind_soft', 0, -12], null, 'Máy lùi ra từ trên cao: đồng cỏ trống trơn, con ngựa bé xíu nằm giữa; ngay gần máy, con dơi treo ngược trên cành ngủ ngon — nó chẳng hề biết gì'],
  ['B10', 9, 'N04_dong_co_chieu', 'G-NGUOC', (R, S) => ({
    ...MANG, bg_zoom: 1.75, bg_focus: [0.5, 0.06], bg_blur: 5,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.05, 0.5, 0.46]],
    ran: {saw: HID, snake: {paths: [LOOSE, TIGHT], pose: [[0, 0], [14, 1], [26, 0.4], [40, 1], [S.dur, 0.6]], len: 2.9, face: -1, hide: true, tremble: 0.0015}, shadow: {pivot: [0.58, 0.6], k: 0.8, shift: [-0.08, 0.045], op: 0.94, blur: 1.2, sun: true}},
    layers: [{file: F('ngua_phi_a'), file_talk: F('ngua_phi_b'), alt_at: Array.from({length: 9}, (_, i) => 3 + i * 7), at: [0.5, 0.3], h: 0.18, bob: 'gallop', shadow: false, dark: 1, z: 3}],
    math: {items: [
      {type: 'label', text: 'HIỆU ỨNG', at: [0.5, 0.344], size: 0.038, color: '#FFFFFF', bg: '#1B1410', from: R(W('B10', 13)), z: 40},
      {type: 'label', text: 'NGỰA HOANG', at: [0.5, 0.416], size: 0.052, color: '#FFFFFF', bg: RED, from: R(W('B10', 15)), z: 41},
    ]},
    sfx_extra: [sx('low_boom', R(W('B10', 15)), -11)],
  }), ['gallop_far', 0, -19], 'HIỆU ỨNG NGỰA HOANG', 'Hai cái bóng đen trên nền trời cam: phía trên con ngựa phi không ngừng, phía dưới con rắn siết cái cưa — cùng một kiểu tự hại mình. Chữ lớn "HIỆU ỨNG NGỰA HOANG" bật lên giữa hai bóng'],
  // ── B11 · ngoài đời
  ['B11', 0, 'P27_hem_sang_som', 'G-TOAN', (R, S) => {
    const A = [[0.2, 0.73], [0.5, 0.71], [0.81, 0.73]], H = [0.25, 0.33, 0.29];
    return {
      cam: [[0, 1.0, 0.5, 0.52], [S.dur, 1.1, 0.5, 0.55]],
      layers: [
        {file: F('be_buon'), at: A[0], h: H[0], bob: 'idle', z: 4},
        {file: F('nguoi_di'), at: A[1], h: H[1], bob: 'idle', z: 3},
        {file: F('anh_hut'), at: A[2], h: H[2], bob: 'idle', z: 4},
      ],
      ran: {z: 60, plasters: [
        {at: PT('be_buon', A[0], H[0], 0.72, 0.13), w: 0.07, rot: -24, from: R(W('B11', 2))},
        {at: PT('nguoi_di', A[1], H[1], 0.55, 0.12), w: 0.08, rot: 18, from: R(W('B11', 4))},
        {at: PT('anh_hut', A[2], H[2], 0.62, 0.1), w: 0.075, rot: -18, from: R(W('B11', 6))},
      ]},
      sfx_extra: [sx('pop_soft', R(W('B11', 4)), -10), sx('pop_soft', R(W('B11', 6)), -10)],
    };
  }, ['pop_soft', ['B11', 2], -10], null, 'Con hẻm buổi sáng, ba người đứng đó: cậu bé, người đàn ông, cậu sinh viên. Theo nhịp đọc, mỗi người bật lên một miếng băng nhỏ trên đầu — ai cũng có lúc bị xước'],
  ['B11', 8, 'P03_phong_khach_chu_nhat', 'G-CAN', (R, S) => ({
    bg_zoom: 1.4, bg_focus: [0.4, 0.4], bg_blur: 8,
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.1, 0.52, 0.5]],
    layers: [
      {file: F('nguoi_dien_thoai'), at: [0.55, 0.9], h: 0.62, bob: 'idle', z: 3},
      {file: F('khung_thoai_cua'), path: [[0, 0.3, 0.56], [R(W('B11', 9)) + 4, 0.22, 0.38], [R(W('B11', 11)), 0.24, 0.4], [R(W('B11', 12)), 0.64, 0.66], [S.dur, 1.35, 0.62]], h: 0.14, scale: [[0, 0.2], [R(W('B11', 9)) + 4, 1]], rotate: [[0, 0], [R(W('B11', 11)), -6], [R(W('B11', 12)), 14]], bob: 'none', shadow: false, z: 6},
    ],
    ran: {z: 60, sparks: [{at: [0.6, 0.64], from: R(W('B11', 12)), n: 7, r: 0.08, color: '#DCE6EE'}]},
    sfx_extra: [sx('saw_shing', R(W('B11', 12)), -12)],
  }), ['notify_ting', 0, -10], null, 'Người đàn ông mở điện thoại: một tin nhắn bật ra — khung thoại bằng thép, mép dưới là răng cưa — bay sượt qua ngực anh'],
  ['B11', 13, 'P20_pho_hom_nay', 'G-THAP', (R, S) => {
    const c = R(W('B11', 15)); // "tạt"
    return {
      bg_zoom: 1.6, bg_focus: [0.5, 1], bg_pan: [[0, -0.187], [c, 0.05], [c + 4, 0.105], [c + 8, 0.142], [c + 13, 0.168], [S.dur, 0.187]],
      cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.08, 0.5, 0.52]],
      layers: [
        {file: F('xe_minh'), at: [0.34, 0.71], h: 0.29, bob: 'run', z: 3, rotate: [[0, 0], [c + 4, -9], [S.dur, -3]], pivot: [0.2, 1]},
        {file: F('xe_kia'), path: [[0, -0.4, 0.735], [c, 0.42, 0.74], [c + 9, 0.82, 0.725], [S.dur, 1.45, 0.7]], h: 0.29, bob: 'run', ease: 'linear', z: 6, rotate: [[c - 4, 0], [c + 3, 7], [c + 12, 0]]},
      ],
      fx: [{kind: 'shake', from: c + 3, dur: 10}, {kind: 'speed_lines', from: 0, dur: c + 8}],
      sfx_extra: [sx('bike_cut', c - 9, -17), sx('car_brake', c + 1, -20)],
    };
  }, null, null, 'Trên đường, một chiếc xe máy vọt từ sau lên, tạt ngang trước đầu xe anh; anh phanh gấp, giật mình'],
  ['B11', 18, 'P20_pho_hom_nay', 'G-TOAN', (R, S) => ({
    bg_zoom: 1.6, bg_focus: [0.8, 1],
    cam: [[0, 1.06, 0.45, 0.5], [S.dur, 1.0, 0.5, 0.5]],
    layers: [
      {file: F('xe_minh_gian'), at: [0.3, 0.71], h: 0.29, bob: 'idle', z: 4},
      {file: F('xe_kia'), path: [[0, 0.62, 0.478], [S.dur, 1.08, 0.47]], h: 0.085, bob: 'none', ease: 'linear', shadow: false, z: 2},
    ],
  }), ['engine_away', 0, -14], null, 'Chiếc xe kia đã đi xa tít, mất hút. Chỉ còn anh đứng lại giữa đường, giơ nắm tay'],
  ['B11', 21, 'N07_phong_ngu_tuong_trong', 'G-CAN', (R, S) => ({
    cam: [[0, 1.0, 0.5, 0.5], [S.dur, 1.12, 0.5, 0.44]],
    night: [[0, 0], [S.dur, 0.25]],
    ran: {z: 1, flip: true, saw: HID, snake: {paths: [LOOSE, TIGHT], pose: [[0, 0], [S.dur, 1]], len: 2.9, face: -1, hide: true, tremble: 0.002}, shadow: {pivot: [0.58, 0.6], k: 1.12, shift: [-0.1, -0.2], op: 0.62, blur: 4, sun: true, monster: 1}},
    layers: [{file: F('nguoi_om_cua'), at: [0.5, 0.735], h: 0.31, bob: 'idle', z: 4, rotate: [[0, 0], [10, 1.2], [20, -1.2], [30, 1], [S.dur, 0]]}],
  }), ['clock_tick', 0, -8], null, 'Đêm khuya, anh vẫn ngồi trên giường, ôm siết cái khung thoại răng cưa vào ngực. Trên tường sau lưng anh: đúng cái bóng con rắn quấn cưa'],
  // ── B12 · câu đáng kể lại
  ['B12', 0, 'N01_xuong_moc_dem', 'G-VAT', (R, S) => ({
    cam: [[0, 2.0, 0.68, 0.545], [S.dur, 2.3, vx[0], 0.565]],
    ran: {saw: SAW, lamp: glow(), snake: {paths: [LIE], len: 1.6, face: -1, head_rot: 12, mood: 'ouch', look: [[0, 0.75, 0.85]], scratch: {...SCR, at: -20}}, ruler: RUL},
    math: {items: [CM(), {type: 'check', wrong: true, at: [+(vx[0] + 0.1).toFixed(4), +(vx[1] + 0.05).toFixed(4)], size: 0.075, from: R(W('B12', 6)), z: 50}]},
    music: 'low',
    sfx_extra: [sx('pop_soft', R(W('B12', 6)), -10)],
  }), ['night_crickets', 0, -18], null, 'Trở lại vết xước 2 cm và cây thước; đúng chữ "vết xước" một dấu ✗ đỏ hiện lên — không phải vì nó'],
  ['B12', 7, 'N01_xuong_moc_dem', 'G-THAP', (R, S) => ({
    cam: [[0, 2.95, 0.56, 0.235], [R(W('B12', 9)), 2.75, 0.56, 0.235], [R(W('B12', 12)), 1.0, 0.5, 0.5], [S.dur, 1.0, 0.5, 0.5]],
    ran: {saw: SAW, lamp: lamp(), snake: {paths: [LOOSE, TIGHT], pose: [[0, 0.5], [R(W('B12', 12)) + 4, 1]], len: 2.9, face: -1, mood: [[0, 'rage'], [R(W('B12', 12)), 'strain']], tremble: 0.003}, shadow: sh({monster: [[0, 1], [R(W('B12', 13)), 1], [R(W('B12', 14)) + 4, 0]]})},
    music: 'low',
    sfx_extra: [sx('strain_rise', R(W('B12', 11)), -8)],
  }), ['low_boom', 0, -6], null, 'CÂU ĐÁNG KỂ LẠI, hình rõ nhất phim: bắt đầu từ cái đầu quái vật trên tường, rồi máy lùi ra — thấy ngọn đèn, thấy con rắn đang tự siết mình. Con quái vật chính là cái bóng của nó; nanh và mắt sáng tan đi, còn bóng cái cưa từ đầu tới cuối vẫn nằm im'],
  // ── B13 · đi tiếp → nối về khung 0
  ['B13', 0, 'P27_hem_sang_som', 'G-CAN', (R, S) => ({
    cam: [[0, 1.35, 0.42, 0.56], [S.dur, 1.12, 0.52, 0.5]],
    layers: [
      {file: F('khung_thoai_cua'), path: [[0, 0.33, 0.6], [R(W('B13', 2)) - 6, 0.33, 0.6], [R(W('B13', 2)), 0.25, 0.74]], h: 0.09, rotate: [[R(W('B13', 2)) - 6, 0], [R(W('B13', 2)), 28]], bob: 'none', shadow: false, z: 2, exit: 'fade', exit_at: S.dur - 12},
      {file: F('nguoi_di'), path: [[0, 0.4, 0.75], [R(W('B13', 2)), 0.42, 0.745], [S.dur, 0.55, 0.66]], h: 0.36, scale: [[R(W('B13', 2)), 1], [S.dur, 0.72]], bob: 'walk', z: 4},
    ],
    sfx_extra: [sx('iron_drop', R(W('B13', 2)), -9)],
  }), ['morning_street', 0, -14], null, 'Sáng hôm sau, vẫn con hẻm ấy: anh buông cái khung thoại răng cưa rơi lại phía sau, tay dán miếng băng nhỏ, mỉm cười đi tiếp về phía có nắng'],
  ['B13', 5, 'N01_xuong_moc_dem', 'G-VAT', (R, S) => {
    const t = R(W('B13', 8)); // "siết"
    const c = [t, ...CAM0];
    return {
      cam: [[0, 1.2, 0.58, 0.5], [t - 2, ...CAM0], [S.dur, ...CAM0]],
      ran: {saw: SAW, lamp: lamp(), snake: {paths: [GOON], go: [[0, goX(0.68)], [S.dur, +(goX(0.68) + ((0.93 - goX(0.68)) * S.dur) / 82).toFixed(4)]], len: 1.6, mood: 'relax', scratch: {d: 0.17, w: 0.08, side: -6.4, at: -20}}, shadow: sh({k: 1.35, op: 0.3})},
      math: {items: [
        {type: 'label', text: 'ĐỪNG SIẾT', at: SC(c, 0.5, 0.185), size: +(0.052 / CAM0[0]).toFixed(4), color: '#FFFFFF', bg: '#1B1410', from: t, z: 40},
        {type: 'label', text: 'CÁI CƯA', at: SC(c, 0.5, 0.283), size: +(0.068 / CAM0[0]).toFixed(4), color: '#FFFFFF', bg: RED, from: R(W('B13', 9)), z: 41},
      ]},
      sfx_extra: [sx('snake_slither', 0, -12), sx('soft_chime', t, -12)],
    };
  }, ['night_crickets', 0, -14], 'ĐỪNG SIẾT CÁI CƯA', 'Đúng góc máy của khung 0: vẫn vết xước nhỏ ấy, nhưng lần này con rắn không ngoái lại, mặt nhẹ nhõm trườn đi về phía cửa. Chữ lớn "ĐỪNG SIẾT CÁI CƯA". Cái cưa nằm lại phía sau'],
  // ── B14 · lời dặn cuối (thêm ở bản 3 theo ý chủ kênh)
  ['B14', 0, 'P27_hem_sang_som', 'G-TOAN', (R, S) => {
    const A = [[0.225, 0.73], [0.585, 0.715], [0.835, 0.735]], H = [0.325, 0.325, 0.27];
    const b1 = R(W('B14', 4)), b2 = R(W('B14', 7)); // "bạn" · "người"
    return {
      cam: [[0, 1.0, 0.5, 0.52], [S.dur, 1.07, 0.5, 0.55]],
      layers: [
        {file: F('nguoi_dua_may'), path: [[0, 0.14, 0.73], [12, ...A[0]]], h: H[0], bob: 'idle', z: 4},
        {file: F('anh_hut'), at: A[1], h: H[1], flip: true, bob: 'idle', z: 3, exit: 'none', exit_at: b1},
        {file: F('anh_cuoi'), at: A[1], h: H[1], flip: true, bob: 'idle', z: 3, enter: 'none', enter_at: b1},
        {file: F('be_buon'), at: A[2], h: H[2], bob: 'idle', z: 5, exit: 'none', exit_at: b2},
        {file: F('be_cuoi'), at: A[2], h: H[2], flip: true, bob: 'idle', z: 5, enter: 'none', enter_at: b2},
      ],
      ran: {z: 60, plasters: [
        {at: PT('nguoi_dua_may', A[0], H[0], 0.34, 0.1), w: 0.08, rot: 18, from: -20},
        {at: PT('anh_cuoi', A[1], H[1], 0.42, 0.11), w: 0.075, rot: -18, from: -20},
        {at: PT('be_buon', A[2], H[2], 0.72, 0.13), w: 0.07, rot: -24, from: -20},
      ]},
      sfx_extra: [sx('pop_soft', b1, -9), sx('pop_soft', b2, -9)],
    };
  }, ['morning_street', 0, -14], null, 'Con hẻm buổi sáng, vẫn ba người ấy, ai cũng còn miếng băng nhỏ. Người đàn ông chìa điện thoại đang mở đoạn phim cho bạn bè và người thân xem: đúng chữ "bạn bè" cậu sinh viên hết lo, mỉm cười; đúng chữ "người thân" cậu bé đang buồn bật cười'],
  ['B14', 9, 'N02_cua_mo_ra_vuon', 'G-CAN', (R, S) => {
    const toi = R(W('B14', 16)); // "đi": tới nơi
    return {
      cam: [[0, 1.0, 0.5, 0.5], [toi + 8, 1.9, 0.705, 0.485], [S.dur, 2.0, 0.71, 0.487]],
      ran: {saw: {...SAW, at: [0.16, 0.64]}, lamp: lamp({at: [0.36, 0.735]}),
        snake: {paths: [RAVUON], go: [[0, 0.7], [toi + 10, 1]], go_ease: 'out', len: 0.95, r: 0.0195, mood: 'relax', scratch: {d: 0.2, w: 0.05, side: -6.4, at: -20}},
        more: [
          {paths: [CHO_LON], len: DAI(CHO_LON), r: 0.017, face: -1, mood: 'relax', sway: 0.006, hue: 24},
          {paths: [CHO_BE], len: DAI(CHO_BE), r: 0.0105, face: -1, mood: 'relax', sway: 0.009, hue: -18, head: 1.45},
        ],
        shadow: sh({pivot: [0.36, 0.664], k: 1.35, op: 0.32, snake: false})},
      sfx_extra: [sx('snake_slither', 2, -14), sx('soft_chime', toi + 4, -11)],
    };
  }, ['night_crickets', 0, -14], null, 'KHUNG CUỐI: đúng góc máy của cảnh cánh cửa đầu phim, nhưng lần này con rắn bỏ cái cưa lại, mang theo vết xước nhỏ trườn qua cửa. Ngoài vườn trăng, con rắn lớn và con rắn bé vẫn đứng chờ nó. Giữ hình 1,1 giây rồi xem lại từ đầu'],
];

const CHAP = {B01: 'Vết xước', B02: 'Vết xước', B03: 'Vết xước', B04: 'Ăn thua', B05: 'Ăn thua', B06: 'Ăn thua', B07: 'Ăn thua', B08: 'Ăn thua', B081: 'Ăn thua', B09: 'Ngựa hoang', B10: 'Ngựa hoang', B11: 'Bài học', B12: 'Bài học', B13: 'Bài học', B14: 'Bài học'};
const starts = T.map((r, i) => (i === 0 ? 0 : r[1] === 0 ? B[r[0]].start_frame : W(r[0], r[1]) - 1));
for (let i = 1; i < starts.length; i++) if (starts[i] - starts[i - 1] < 15) throw new Error(`cảnh ${i} ngắn hơn 15 khung`);
const goc = T.map((r) => r[3]);
for (let i = 2; i < goc.length; i++) if (goc[i] === goc[i - 1] && goc[i] === goc[i - 2]) console.log(`⚠ ba cảnh liền cùng góc máy ${goc[i]}: tới cảnh ${i + 1}`);
const scenes = T.map((r, i) => {
  const [bl, w0, img, angle, fn, sfx, text, note] = r;
  const b = B[bl];
  const next = T[i + 1];
  const same = next && next[0] === bl;
  const voice = b.words.slice(w0, same ? next[1] : b.words.length).map((w) => w.text).join(' ');
  const S0 = starts[i];
  const dur = (next ? starts[i + 1] : TOTAL) - S0;
  const R = (abs) => abs - S0;
  const tp = {subtitle_y: 0.76, ...fn(R, {dur})};
  const off = sfx ? Math.max(0, Array.isArray(sfx[1]) ? R(W(...sfx[1])) : sfx[1]) : 0;
  return {
    scene_id: `S${String(i + 1).padStart(3, '0')}`,
    chapter: CHAP[bl],
    script_ref: bl,
    start_frame: S0,
    duration_frames: dur,
    start_sec: +(S0 / 30).toFixed(3),
    duration_sec: +(dur / 30).toFixed(3),
    template_type: 'anim_scene',
    template_props: tp,
    voice_text: voice,
    on_screen_text: text,
    visual_asset_prompt: bgPrompt(img),
    asset: {kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: fs.existsSync(`${D}assets/broll/${img}.png`) ? 'generated' : 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: lic(img)},
    camera_motion: 'static',
    sfx_cue: sfx ? {name: sfx[0], offset_frames: off, gain_db: sfx[2]} : null,
    transition_in: 'cut',
    notes: `${img.slice(0, 3)} · ${angle} · ${note}`,
  };
});
// chữ chính đã nằm trong hình (nhãn dựng bằng mã) → không thêm hộp chữ trùng
for (const s of scenes) if (s.on_screen_text) s.template_props.caption_hidden = true;
const clean = (o) => JSON.parse(JSON.stringify(o));

sb.scenes = clean(scenes);
sb.timing_source = tm.timing_source ?? 'measured';
Object.assign(sb.audio, {voice_file: 'assets/voice/voice_full.wav', voice_frames: VOICE, total_frames: TOTAL, total_duration_sec: +(TOTAL / 30).toFixed(3)});
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, {music_file: 'assets/music/bed.wav', music_gain_db: 4});
const sec = (f) => (f / 30).toFixed(2).replace('.', ',');
const hookEnd = WE('B01', 10);
const NEWBG = Object.keys(IMG).filter((k) => IMG[k][1] !== '—');
const OLDBG = Object.keys(IMG).filter((k) => IMG[k][1] === '—');
const nCode = scenes.filter((s) => s.template_props.ran && !(s.template_props.layers ?? []).length).length;
const OLD_GATE = sb.gate;
const NEW_GATE = {
  gate: 'G3',
  status: 'review',
  approved_by: null,
  approved_at: null,
  notes: `Claude 2026-12-23, BẢN 3: thêm hai câu theo ý chủ kênh (câu hỏi giữa phim B081 "Vậy cái gì giết con rắn?" và lời dặn cuối B14 "Hãy chia sẻ đến bạn bè và người thân, để ai bị xước cũng nhẹ lòng đi tiếp.") → ba cảnh mới ở B081 và B14, cảnh cuối của B13 ngắn lại; các cảnh khác giữ nguyên như bản đã duyệt G3 ngày 2026-12-22. Không vẽ ảnh mới. Tổng: ${scenes.length} cảnh · ${TOTAL} khung = ${sec(TOTAL)} giây (giọng ${sec(VOICE)} giây + giữ hình cuối ${sec(TAILF)} giây) · timing measured (giọng Tony Hoang eleven_v4, audio_sync --gap 0.25 --tempo 1.2 --pause B07=1.0,B08=0.5,B081=0.55,B13=0.35 --level -18; lượt chọn: assets/voice/_takes/CHON.md — mới kiểm bằng máy, chưa ai nghe bằng tai). Mở đầu: cụm gây tò mò "Con rắn này chỉ bị xước hai phân, vậy mà chết" nghe từ giây 0,00 tới giây ${sec(hookEnd)} (đo bằng words[], trọn trong 3 giây đầu); khung 0 = con rắn nằm trên răng cưa, vết xước, thước đo, chữ "2 cm". Khoảnh khắc nặng nhất: "đứt" ở giây ${sec(DUT)}, nhạc tắt từ đó; im lặng sau "chết" ${sec(B.B08.start_frame - WE('B07', 8))} giây. Câu đáng kể lại B12 từ giây ${sec(B.B12.start_frame)} (10 giây cuối bắt đầu từ giây ${sec(TOTAL - 300)}). Khung cuối: con rắn qua cửa gặp gia đình nó, cùng xưởng mộc ban đêm với khung 0 nên xem lại vẫn liền. Nhịp cắt: ${scenes.length} cảnh ≈ ${Math.round((scenes.length * 1800) / TOTAL)} cắt/phút; nhanh nhất ở B06. Con rắn, cái cưa, đèn dầu, thước, vảy và mọi cái bóng VẼ BẰNG MÃ (${nCode} cảnh không cần ảnh nhân vật) — khác lệ thường của kênh (nhân vật là ảnh vẽ tách lớp, rules.md mục 1) để thân rắn trườn, quấn, siết được thật và bóng luôn đúng dáng rắn; đã có tiền lệ hình dựng bằng mã ở ep32, ep33, ep44, ep45. Không máu, không vết thương, không cảnh lưỡi cưa cắt da thịt: cái chết chỉ hiện bằng bóng trên tường, vảy rơi và ngọn đèn tắt. Cần vẽ sau G3 (Codex): ${NEWBG.length} nền mới + ${Object.keys(CAST).length} tờ nhân vật/đồ vật (${Object.values(CAST).reduce((a, c) => a + c[2].length, 0)} hình tách lớp). Dùng lại không vẽ: ${OLDBG.length} nền (${OLDBG.map((k) => IMG[k][3].split('/')[0].split('_')[0]).join(', ')}) và cậu bé (ep42, ep45), anh sinh viên và người đàn ông đưa điện thoại (ep46, đổi phong bao thành điện thoại và ghép nét cười bằng mã).`,
};
sb.gate = OLD_GATE?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLD_GATE : NEW_GATE;
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── tờ tư thế / tờ đồ vật ─────
const where = {};
for (const s of scenes) for (const l of s.template_props.layers ?? []) for (const f of [l.file, l.file_talk]) if (f) (where[f.slice(12, -4)] ??= new Set()).add(s.scene_id);
const REFS = {ref: 'episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png', 'ref40 Z2': 'episodes/ep40_can_chi_nam_sinh/assets/cast/_goc/Z2.png', 'ref42 C1': 'episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C1.png', 'ref42 P07': 'episodes/ep42_meo_nho_cung_dien/assets/broll/P07_phong_ngu_toi.png'};
let c = `---
ep_id: ep49_con_ran_va_cai_cua
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-22
---

# Ảnh tách lớp — ep49_con_ran_va_cai_cua

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ \`characters/char_chibi_2d_trong_3d.md\`. Ảnh tham chiếu (\`-i\`, theo thứ tự ghi ở từng tờ): \`ref\` = \`${REFS.ref}\` (tờ nhân vật chuẩn của kênh), \`ref40 Z2\` = \`${REFS['ref40 Z2']}\` (con ngựa của ep40, hình đầu tiên bên trái), \`ref42 C1\` = \`${REFS['ref42 C1']}\` (người đàn ông áo xanh của ep42, ep45, ep46), \`C1\`, \`C4\` = tờ vừa vẽ của tập này. Tách: \`uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>\`. Thứ tự vẽ: C1 → C2, C3 · C4 → O1 · C5, C6.
>
> - **Người đàn ông** là nhân vật hư cấu, không giống người thật.
> - **Không máu, không vết thương, không xác:** con dơi chỉ bám vào chân, cái thìa sạch và trống, con ngựa nằm như ngủ.
> - **Khung thoại răng cưa** thay cho "một câu nói khó nghe": bằng thép, mép dưới là răng cưa, không có chữ. Ở cảnh đêm anh ôm siết nó như con rắn siết cái cưa; ở B13 anh buông nó ra.
> - **Dùng lại, không vẽ:** ${Object.entries(REUSE).map(([k, v]) => `\`${k}.png\` (${v})`).join(' · ')}.
> - **Máy tự dựng, không cần vẽ:** con rắn (mọi dáng, mọi nét mặt), cái cưa và khúc gỗ kê, mọi cái bóng trên tường, đèn dầu, thước gỗ, vảy rơi, miếng băng, vệt sáng tới cửa, chữ "2 cm", "1 thìa", "HIỆU ỨNG NGỰA HOANG", "ĐỪNG SIẾT CÁI CƯA", dấu ✗, chữ nhỏ "Chuyện ngụ ngôn", "Chuyện kể trên mạng".

`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · \`--parts ${ps.length}\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${[...(where[p[0]] ?? [])].join(', ')} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
c += `## Nền mới (prompt đầy đủ ở \`03_broll_prompts.md\`) — ảnh tham chiếu khi vẽ\n\n| File | Tham chiếu |\n|---|---|\n${NEWBG.map((k) => `| \`${k}.png\` — ${IMG[k][0]} | ${IMG[k][1]} |`).join('\n')}\n\n\`ref42 P07\` = \`${REFS['ref42 P07']}\` (phòng ngủ ban đêm của ep42 — chỉ để giữ tông màu). N07: mép trước của giường ở khoảng 74% chiều cao, đo lại chỗ ngồi của người đàn ông sau khi vẽ.\n\nVạch chân tường của N01, N02, N03 phải nằm ngang ở 58% chiều cao (cái cưa và bóng dựng bằng mã khớp theo vạch này) — vẽ xong đo lại, lệch thì cắt/phóng cho khớp hoặc sửa \`FLOOR\` trong \`hinh49.mjs\`.\n\n`;
c += `## Dùng lại (không vẽ)\n\n| File | Lấy từ | Dùng ở |\n|---|---|---|\n${Object.entries(REUSE).map(([k, v]) => `| \`${k}.png\` | ${v} | ${[...(where[k] ?? [])].join(', ')} |`).join('\n')}\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
const v = `# Bảng hình tiếng Việt — Con rắn và cái cưa (ep49)

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật (${sec(VOICE)} giây) + giữ hình cuối ${sec(TAILF)} giây = **${sec(TOTAL)} giây**, ${scenes.length} cảnh. Con rắn, cái cưa, đèn dầu và mọi cái bóng do máy dựng bằng mã nên trườn, quấn, siết được thật. Ảnh đã vẽ xong từ bản 1 (${NEWBG.length} nền, ${Object.keys(CAST).length} tờ nhân vật); bản 3 không vẽ thêm. Không máu, không vết thương.
>
> **Mốc đo:** câu mở đầu nghe trọn ở giây ${sec(hookEnd)} · bóng con rắn đứt khúc giây ${sec(DUT)} (nhạc tắt) · câu đáng kể lại từ giây ${sec(B.B12.start_frame)} · câu hỏi giữa phim giây ${sec(B.B081.start_frame)} · lời dặn cuối từ giây ${sec(B.B14.start_frame)}. **Bản 3 (2026-12-23) thêm ba cảnh: câu hỏi giữa phim (khối B081) và lời dặn chia sẻ (khối B14); các cảnh khác giữ như bản đã duyệt.**

| Cảnh | Lúc | Dài | Lời đọc | Nền | Thấy gì trên hình |
|---|---|---|---|---|---|
${scenes.map((s) => { const k = s.asset.file.slice(13, -4); return `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text} | ${IMG[k][0]} | ${s.notes.split(' · ').slice(2).join(' · ')}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`; }).join('\n')}
`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', v);

const du = scenes.map((s) => s.duration_frames);
for (const [id, [, , ps]] of Object.entries(CAST)) for (const p of ps) if (!where[p[0]]) console.log('⚠ hình không dùng', id, p[0]);
for (const k of Object.keys(where)) if (!REUSE[k] && !Object.values(CAST).some((x) => x[2].some((p) => p[0] === k))) console.log('⚠ hình dùng mà không có nguồn', k);
for (const k of Object.keys(REUSE)) if (!where[k]) console.log('⚠ hình dùng lại không dùng', k);
console.log('cảnh', scenes.length, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0), '· chốt', sb.gate.status, '· cảnh toàn mã', nCode);
console.log('mốc: hook', sec(hookEnd), '· đứt', sec(DUT), '· B12', sec(B.B12.start_frame), '/ 10s cuối từ', sec(TOTAL - 300), '· tiếng', [...new Set(scenes.flatMap((s) => [s.sfx_cue?.name, ...(s.template_props.sfx_extra ?? []).map((x) => x.name)]).filter(Boolean))].join(', '));
if (process.argv.includes('-v')) for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.notes.slice(0, 13), s.voice_text);
