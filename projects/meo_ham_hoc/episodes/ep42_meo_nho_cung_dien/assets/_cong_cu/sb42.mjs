// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep42 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep42_meo_nho_cung_dien/assets/_cong_cu/sb42.mjs
// Nền 3D + nhân vật/đồ vật 2D tách lớp vẽ bằng Codex SAU G3; đường đi trên sơ đồ nhà, con dấu, dấu ✓, chữ dựng bằng mã
// (template_props.math — studio_remotion/src/templates/AnimMath.tsx, kiểu `trail` thêm cho tập này).
// Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi). Tọa độ các chỗ trên sơ đồ nhà (MAP) đo lại sau khi vẽ P02.
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep42_meo_nho_cung_dien/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const TOTAL = tm.total_frames;

// ───── nền vẽ bằng AI (Codex, sau G3) ─────
const A = 'Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination), matching the rendering style of the attached reference images.';
const Z = 'Keep the important content inside the central 80% of the width; keep the lowest 20% of the frame calm and simple. No people, no human characters, no animals, no text, no letters, no numbers, no symbols, no screen content, no watermark, no logo, no blood.';
const NEG = 'people, human characters, animals, text, letters, numbers, digits, labels with writing, screen content, logos, watermark, photorealistic, blood';
// mã: [tên tiếng Việt, góc máy, nội dung]
const IMG = {
  P02_so_do_nha: ['Sơ đồ căn nhà nhìn từ trên cao (bỏ mái), có đủ 10 chỗ quen', 'high three-quarter top-down angle, isometric cutaway', 'A cozy small Vietnamese family apartment seen as an isometric cutaway dollhouse with the roof and the two front walls removed, like a colorful 3D video-game level map. Inside, clearly separated, each piece with open floor space next to it: an entrance with a closed front door that has a big round door handle; a living room with a small sofa and a TV on a low cabinet (the TV screen is dark and blank); a bedroom with a bed, a pillow and a folded blanket; a study desk with a chair; a wardrobe; a window with curtains; a small bathroom with a washbasin; a kitchen with a fridge and a stove; a small dining table. The whole apartment fits inside the upper 70% of the frame with a small margin on every side; the lowest 28% of the frame is a plain soft warm-beige floor with nothing on it. Warm cozy evening lamps, clean and readable like a board-game map.'],
  P03_phong_khach_chu_nhat: ['Phòng khách, ghế sofa vàng (dùng lại nền ep33)', '—', '(Không vẽ — chép từ ep33_con_so_142857/assets/broll/P03_phong_khach_chu_nhat.png)'],
  P04_trung_tay_nam_cua: ['Quả trứng vỡ trên tay nắm cửa', 'close-up, slightly low angle, shallow depth of field', 'Close-up of the inside of a wooden front door of a Vietnamese apartment: a big round brass door handle in the center of the frame at 45% of the height, and a cartoonish white egg cracked open on top of the handle, bright yellow yolk sliding down over the handle in a funny glossy drip, a few eggshell pieces. The egg has a tiny simple surprised cartoon face (two small dot eyes, a small round mouth) on its shell. Warm evening hallway light, softly blurred hallway in the background. Funny and clean, not disgusting.'],
  P05_nuoc_mam_xem_tivi: ['Chai nước mắm ngồi xem ti vi', 'medium shot from behind and to the side of the sofa, eye level', 'A cozy Vietnamese living room in the evening: a tall glass bottle of amber-brown fish sauce with a red cap and a plain blank cream label (no writing) is sitting upright on a mustard-yellow sofa cushion like a person, leaning back relaxed, with a tiny simple happy cartoon face on the bottle, watching a TV on a low cabinet in front of it. The TV is seen at an angle from the side so its screen shows only a soft glow, no picture; the bluish TV light shines on the bottle. A bowl of snacks next to the bottle. Funny and cozy.'],
  P07_phong_ngu_toi: ['Phòng ngủ của cậu bé buổi tối (trống, chờ ghép nhân vật)', 'medium shot at eye level', 'A cozy Vietnamese kid bedroom in the evening: a single bed against the back wall with a fluffy pillow and a colorful patterned blanket neatly folded at the foot, completely empty and ready for characters to sit on it later; a small study desk with a lamp glowing warm, a few books, a window with light curtains showing a deep-blue night sky and a crescent moon, a small rug on the wooden floor. The floor in front of the bed is open and empty. Warm lamp light against cool blue night, calm and cozy.'],
  P06_chuoi_dap_chan: ['Quả chuối đắp chăn ngủ trên giường', 'medium shot, slightly high angle', 'The SAME kid bedroom as the attached reference image (same bed, blanket pattern, desk lamp, window and colors), now later at night: a big bright yellow banana is lying in the bed, tucked under the blanket up to its middle, its top resting on the pillow, with a tiny simple sleeping cartoon face (closed curved eyes, a small smile). A small warm bedside lamp glows, moonlight through a window with curtains. Funny, calm and cozy.'],
};
const P03_GOC = (() => {
  const s33 = JSON.parse(fs.readFileSync('projects/meo_ham_hoc/episodes/ep33_con_so_142857/03_storyboard.json', 'utf8'));
  return s33.scenes.find((s) => s.asset.file?.includes('P03_')).visual_asset_prompt;
})();
const bgPrompt = (k) => (k === 'P03_phong_khach_chu_nhat' ? `[Dùng lại ảnh đã vẽ của ep33 — không vẽ lại] ${P03_GOC}` : `${A} Camera: ${IMG[k][1]}. ${IMG[k][2]} ${Z}`);
const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const LIC33 = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (dùng lại nền ep33)';

// ───── nhân vật & đồ vật tách lớp (Codex, sau G3) — khối phong cách chép nguyên văn từ characters/char_chibi_2d_trong_3d.md ─────
const STY = `VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.`;
const CUT = 'Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.';
const NC = 'Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.';
const HEAD = 'Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).';
const BO = 'THE FATHER: a friendly Vietnamese dad of about 40, warm medium-tan skin, short neat black hair, a small friendly smile, a plain light-blue short-sleeved polo shirt (no logo), grey trousers, dark slippers. Generic face, no likeness of any real person.';
const BE = 'THE BOY: the SAME cheerful boy as in attached reference sheet 1 (same face, same short messy black hair with a small cowlick, same light-tan skin), about 10 years old, now in home clothes: a plain orange T-shirt and navy-blue shorts, bare feet.';
const ANH = 'THE BIG BROTHER: a Vietnamese teenage boy of about 16, taller than the boy, warm tan skin, short black hair neatly swept to one side, thin round glasses, a plain green hoodie (no logo) and grey shorts. Generic face, no likeness of any real person.';
const XE = 'A shiny brand-new RED kids bicycle with a big red-and-white gift ribbon bow tied on the handlebar, black tires, a small basket in front, standing on its kickstand, side view facing right — same flat 2D style and thick dark-brown outline.';
const OBJ = `Create one image: a sticker sheet of household objects for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheet: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, chunky and instantly recognizable at a small size. The objects have NO faces. Each object drawn LARGE, complete and separate, about the same size as each other, arranged in 2 rows of 5 with wide clear gaps.
${CUT.replace('between poses', 'between objects')}
Avoid: text, letters, numbers or writing on any object (labels are plain blank), logos, brand marks, magenta or pink on the objects, 3D rendering, photorealism, shadows.`;
// id: [tên tiếng Việt, tham chiếu, [[file, mô tả]…], prompt]
const CAST = {
  C1: ['Bố (đọc danh sách · vỗ tay) + xe đạp đỏ', 'ref', [['bo_doc', 'bố đứng giơ tờ giấy đọc to'], ['bo_vui', 'bố cười vỗ tay'], ['xe_dap', 'xe đạp đỏ mới, nơ thắt trên tay lái']],
    `${HEAD}\n${STY}\nThe character, the same in both poses — ${BO}\nPose 1: standing, front three-quarter view facing RIGHT, holding up a sheet of white paper in one hand at chest height and reading it aloud, the other hand raised with one finger up like counting, eyebrows raised, mouth open — lively. The paper is plain: no writing visible. Pose 2: standing, front view, clapping his mitten hands happily, big proud smile, eyes curved with joy.\nObject 3: ${XE}\nDraw the 2 poses and the bicycle side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C2: ['Cậu bé ngồi (háo hức · chóng mặt · buồn)', 'ref33 C1', [['be_ngoi', 'ngồi, mắt sáng háo hức'], ['be_choang', 'ngồi, chóng mặt, mắt quay vòng'], ['be_buon', 'ngồi gục vai, buồn thiu']],
    `${HEAD}\n${STY}\nThe character, the same in all three poses — ${BE}\nAll three poses are SITTING as if on a sofa (do NOT draw the sofa): seen from the front, sitting with the knees bent and the feet hanging down. Pose 1: leaning forward eagerly, both mitten hands on the knees, eyes wide and sparkling, big excited open smile. Pose 2: dizzy and confused, head tilted, eyes drawn as two small spirals, wobbly wavy mouth, one hand on the head. Pose 3: sad and defeated, shoulders slumped, head down, eyebrows tilted sadly, small frown, hands limp on the lap.\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C3: ['Cậu bé (nhắm mắt nhớ · đạp xe) + anh trai búng tay', 'ref33 C1 C2', [['be_nham_mat', 'đứng nhắm mắt, ngón tay chạm thái dương, mỉm cười'], ['be_dap_xe', 'đạp xe đạp đỏ, một tay giơ cao reo'], ['anh_bung_tay', 'anh trai đứng búng tay, nháy mắt tự tin']],
    `${HEAD}\n${STY}\nPose 1 — ${BE} Standing, front view, eyes CLOSED (two calm curved lines), one mitten fingertip touching his temple, a small confident smile — remembering. Pose 2 — the SAME boy riding the red bicycle shown in attached reference sheet 2 (same red frame, same red-and-white bow on the handlebar), side view facing RIGHT, one hand on the handlebar and the other arm raised high in victory, mouth wide open cheering. Pose 3 — ${ANH} Standing, front three-quarter view facing LEFT, one hand raised snapping his fingers, winking one eye with a confident grin, the other hand in the hoodie pocket.\nDraw the 3 figures side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  O1: ['10 món lần một', 'C1', ['trung:quả trứng gà', 'nuoc_mam:chai nước mắm', 'chuoi:quả chuối', 'banh_mi:ổ bánh mì', 'xa_phong:bánh xà phòng', 'but:cây bút bi', 'keo:cái kéo', 'sua:hộp sữa', 'choi:cái chổi', 'den_pin:đèn pin'].map((s) => s.split(':')),
    `${OBJ}\nRow 1, left to right: a white chicken egg; a tall glass bottle of amber-brown fish sauce with a red cap and a plain blank cream label; a bright yellow banana; a golden Vietnamese baguette (banh mi); a pale-green bar of soap with a few bubbles.\nRow 2, left to right: a blue ballpoint pen; a pair of scissors with red handles; a small milk carton with a plain blank light-blue label; a Vietnamese soft grass broom with a bamboo handle; a yellow flashlight with a small light beam.`],
  O2: ['10 món mới của lần hai', 'O1', ['dep:dép tổ ong', 'o:cái ô', 'goi:cái gối', 'tao:quả táo', 'noi_com:nồi cơm điện', 'bong:quả bóng', 'mu:mũ bảo hiểm', 'coc:cái cốc', 'dong_ho:đồng hồ báo thức', 'ban_chai:bàn chải đánh răng'].map((s) => s.split(':')),
    `${OBJ}\nRow 1, left to right: a light-blue plastic sandal with a honeycomb pattern of holes; a closed red umbrella with a curved handle; a fluffy white pillow; a shiny red apple with a green leaf; a small white rice cooker with a lid.\nRow 2, left to right: an orange-and-white ball; a yellow motorbike half-helmet; a green mug; a round red twin-bell alarm clock whose face shows only simple tick marks and two hands (no numbers); a toothbrush with a turquoise handle.`],
};

// ───── đồ vật, vị trí ─────
const O1 = CAST.O1[2].map((p) => p[0]);
const O2 = CAST.O2[2].map((p) => p[0]);
const F = (n) => `assets/cast/${n}.png`;
// chiều cao lớp sao cho cạnh dài của đồ vật = base × chiều cao khung (đồ dẹt như bánh mì, đèn pin không to quá đồ đứng)
const HS = (n, base) => { try { const b = fs.readFileSync(D + F(n)); const a = b.readUInt32BE(16) / b.readUInt32BE(20); return +(base / Math.max(1, a)).toFixed(4); } catch { return base; } };
// MAP: 10 chỗ quen trên P02 theo thứ tự đường đi (tọa độ khung 0–1, đặt tạm — đo lại trên ảnh thật sau khi vẽ):
// 1 tay nắm cửa · 2 ti vi · 3 giường · 4 tủ quần áo · 5 bàn học · 6 giá sách · 7 bồn rửa mặt · 8 bếp · 9 tủ lạnh · 10 bàn ăn
const MAP = [[0.53, 0.63], [0.11, 0.49], [0.27, 0.27], [0.52, 0.2], [0.73, 0.22], [0.87, 0.21], [0.68, 0.35], [0.83, 0.46], [0.9, 0.56], [0.64, 0.5]]; // đo trên P02 thật (2026-12-18)
const CHO = ['tay nắm cửa', 'ti vi', 'giường', 'tủ quần áo', 'bàn học', 'giá sách', 'bồn rửa mặt', 'bếp', 'tủ lạnh', 'bàn ăn'];
const OH = 0.07; // chiều cao đồ vật trên sơ đồ
const ON_MAP = (k, file, o = {}) => ({file, at: [MAP[k][0], MAP[k][1] - 0.012], h: HS(file.slice(12, -4), OH), bob: 'none', shadow: false, z: 20 + k, ...o});
const TRAIL = (o = {}) => ({type: 'trail', pts: MAP, w: 0.011, z: 5, ...o});
const NOTE = {source_note: 'Chuyện minh họa', source_note_y: 0.075, source_note_size: 26};
const sx = (name, offset, gain) => ({name, offset_frames: offset, gain_db: gain});
// quỹ đạo của 10 món quanh đầu cậu bé (B02–B03): góc tính theo khung tuyệt đối nên hai cảnh nối nhau liền mạch, quay nhanh dần
const ANG = (t, i) => 0.08 * (t - 117) + 0.0005 * (t - 117) ** 2 + (2 * Math.PI * i) / 10;
const ORB = (t, i, c) => [c[0] + c[2] * Math.cos(ANG(t, i)), c[1] + c[3] * Math.sin(ANG(t, i))];
const ENTRY = O1.map((_, i) => W('B02', [4, 5, 7, 8, 10, 12, 13, 14, 15, 16][i])); // đúng lúc đọc tên món
const orbitLayer = (i, R, c, t0, t1, o = {}) => {
  const path = [];
  const e = ENTRY[i];
  if (e >= t0) path.push([R(e), -0.08, 0.42]); // bay vào từ mép trái (tờ giấy của bố ở ngoài khung)
  for (let t = Math.max(t0, e + 8); t <= t1; t += 2) path.push([R(t), ...ORB(t, i, c)]);
  return {file: F(O1[i]), h: HS(O1[i], 0.085), path, ease: 'linear', bob: 'none', shadow: false, z: 30 + i, ...(e >= t0 ? {enter: 'pop', enter_at: R(e)} : {}), ...o};
};
const KEEP = [0, 1, 8, 9]; // bốn món cậu nhớ được (đầu và cuối danh sách)

// Mỗi dòng: [khối, từ bắt đầu (0 = đầu khối), nền | null, máy quay, (R, S) => props, tiếng [tên, lệch, dB] | null, chữ chính | null, ghi chú]
// R(khung tuyệt đối) = khung tính từ đầu cảnh; S.dur = số khung của cảnh.
const T = [
  // ── B01 · thử thách
  ['B01', 0, 'P03_phong_khach_chu_nhat', 'static', (R) => ({
    ...NOTE,
    cam: [[0, 1.0, 0.5, 0.5], [R(W('B01', 3)), 1.0, 0.5, 0.5], [R(W('B01', 5)), 1.32, 0.68, 0.66]],
    layers: [
      {file: F('bo_doc'), at: [0.27, 0.83], h: 0.36, bob: 'idle'},
      {file: F('be_ngoi'), at: [0.6, 0.575], h: 0.22, bob: 'idle'},
      {file: F('xe_dap'), at: [0.76, 0.87], h: 0.24, bob: 'none', glow: '#FFD54A'},
    ],
    fx: [{kind: 'burst', from: R(W('B01', 3)), at: [0.8, 0.7], size: 0.08, color: '#FFE9A8'}],
  }), ['sparkle_pop', 'B01:3', -8], null, 'KHUNG 0: phòng khách — bố giơ tờ giấy đọc, cậu bé ngồi sofa, chiếc xe đạp đỏ thắt nơ sáng lấp lánh ngay tiền cảnh; đúng chữ "xe đạp" máy đẩy vào chiếc xe. Chữ nhỏ cố định "Chuyện minh họa" ở trên'],
  ['B01', 8, 'P03_phong_khach_chu_nhat', 'slow_zoom_in', (R) => ({
    ...NOTE,
    bg_blur: 8,
    layers: [{file: F('be_ngoi'), at: [0.5, 0.94], h: 0.5, bob: 'idle'}],
    math: {items: [{type: 'tiles', cells: Array.from({length: 10}, (_, i) => ({top: '?', bottom: String(i + 1), c: '#3FA7FF'})), cols: 5, cw: 0.155, ch: 0.12, gap: 0.018, size: 0.046, at: [0.5, 0.25], from: R(W('B01', 12)), stagger: 1}]},
  }), ['pop_soft', 'B01:12', -10], null, 'Cận cậu bé mắt sáng háo hức; đúng chữ "mười món" hiện 10 ô trống "?" đánh số 1–10 — mười món phải nhớ đúng thứ tự'],
  // ── B02 · lần một
  ['B02', 0, 'P03_phong_khach_chu_nhat', 'slow_zoom_in', () => ({
    ...NOTE,
    bg_blur: 6,
    layers: [{file: F('bo_doc'), at: [0.42, 0.97], h: 0.56, bob: 'idle'}],
  }), ['paper_flip', 2, -10], null, 'Cận bố giơ tờ giấy, bắt đầu đọc'],
  ['B02', 4, 'P03_phong_khach_chu_nhat', 'static', (R, S) => {
    const t0 = R.abs(0), t1 = R.abs(S.dur);
    const c = [0.5, 0.36, 0.37, 0.11];
    return {
      ...NOTE,
      bg_blur: 5,
      layers: [{file: F('be_ngoi'), at: [0.5, 0.9], h: 0.42, bob: 'idle', z: 25}, ...[0, 1, 2, 3, 4, 5, 6].map((i) => orbitLayer(i, R, c, t0, t1))],
      sfx_extra: [0, 1, 2, 3, 4, 5, 6].map((i) => sx('pop_soft', R(ENTRY[i]), -14)),
    };
  }, ['whoosh_soft', 0, -12], null, 'Mỗi món bay vào đúng lúc đọc tên (trứng, nước mắm, chuối, bánh mì, xà phòng, bút, kéo) rồi xoay vòng quanh đầu cậu bé, quay nhanh dần'],
  ['B02', 14, 'P03_phong_khach_chu_nhat', 'punch_in', (R, S) => {
    const t0 = R.abs(0), t1 = R.abs(S.dur);
    const c = [0.5, 0.36, 0.37, 0.11];
    return {
      ...NOTE,
      bg_blur: 5,
      layers: [{file: F('be_choang'), at: [0.5, 0.9], h: 0.42, bob: 'idle', z: 25}, ...O1.map((_, i) => orbitLayer(i, R, c, t0, t1))],
      fx: [{kind: 'speed_lines', from: 0, dur: S.dur}],
      sfx_extra: [7, 8, 9].map((i) => sx('pop_soft', R(ENTRY[i]), -14)),
    };
  }, ['whoosh_fast', 0, -12], null, 'Sữa, chổi, đèn pin bay vào; cả 10 món quay tít, cậu bé chóng mặt (mắt quay vòng)'],
  // ── B03 · thua
  ['B03', 0, 'P03_phong_khach_chu_nhat', 'slow_zoom_out', (R) => {
    const c = [0.5, 0.36, 0.37, 0.11];
    const t0 = R.abs(0), fall = W('B03', 1), keep = W('B03', 4);
    const items = O1.map((n, i) => {
      const p0 = ORB(t0, i, c);
      if (KEEP.includes(i)) {
        const j = KEEP.indexOf(i);
        return {file: F(n), h: HS(n, 0.095), path: [[0, ...p0], [R(fall), ...ORB(fall, i, c)], [R(keep), 0.2 + j * 0.2, 0.31]], bob: 'none', shadow: false, glow: '#FFE066', z: 30 + i};
      }
      return {file: F(n), h: HS(n, 0.085), path: [[0, ...p0], [R(fall), ...ORB(fall, i, c)], [R(fall) + 16, p0[0], 1.15]], rotate: [[R(fall), 0], [R(fall) + 16, i % 2 ? 160 : -160]], bob: 'none', shadow: false, z: 30 + i};
    });
    return {
      ...NOTE,
      bg_blur: 5,
      layers: [{file: F('be_buon'), at: [0.5, 0.9], h: 0.42, bob: 'idle', z: 25}, ...items],
      math: {items: [{type: 'eq', parts: [{t: '4', c: '#D8392C'}, {t: '/10'}], at: [0.5, 0.155], size: 0.06, style: 'card', from: R(keep)}]},
      sfx_extra: [sx('whoosh_soft', R(fall), -10)],
    };
  }, ['pop_soft', 'B03:4', -10], '4/10', '6 món rơi lả tả xuống đất; chỉ 4 món (trứng, nước mắm, chổi, đèn pin) còn sáng, xếp hàng trên đầu cậu bé; thẻ 4/10'],
  ['B03', 6, 'P03_phong_khach_chu_nhat', 'punch_in', () => ({
    ...NOTE,
    bg_blur: 8,
    layers: [{file: F('be_buon'), at: [0.5, 0.97], h: 0.56, bob: 'idle'}],
    math: {items: [{type: 'stamp', text: 'THUA', at: [0.5, 0.26], size: 0.075, rot: -12, from: 1}]},
  }), ['stamp_thud', 1, -6], 'THUA', 'Cận cậu bé buồn thiu; con dấu đỏ THUA đập xuống đúng chữ "Thua"'],
  // ── B04 · mẹo của anh
  ['B04', 0, 'P07_phong_ngu_toi', 'slow_zoom_in', (R) => ({
    ...NOTE,
    layers: [
      {file: F('be_buon'), at: [0.47, 0.6], h: 0.24, bob: 'idle'},
      {file: F('anh_bung_tay'), at: [0.73, 0.86], h: 0.38, bob: 'idle', enter: 'right', enter_at: R(W('B04', 2)) - 4},
    ],
    fx: [{kind: 'burst', from: R(W('B04', 5)), at: [0.62, 0.57], size: 0.06, color: '#FFE9A8'}],
  }), ['sparkle_pop', 'B04:5', -8], null, 'Phòng ngủ buổi tối: cậu bé ngồi buồn trên giường; anh trai bước vào từ bên phải, đúng chữ "mẹo" búng tay — chớp sáng'],
  ['B04', 6, 'P02_so_do_nha', 'static', (R) => ({
    ...NOTE,
    cam: [[0, 1.55, MAP[0][0], MAP[0][1]], [R(W('B04', 8)), 1.55, MAP[0][0], MAP[0][1]], [R(W('B04', 11)), 1.0, 0.5, 0.5]],
    layers: [ON_MAP(1, F('nuoc_mam'), {bob: 'idle'})],
    math: {items: [TRAIL({run: [[R(W('B04', 7)), 0], [R(W('B04', 9)), 1], [R(W('B04', 16)) + 4, 9]]})]},
    sfx_extra: [sx('door_close', R(W('B04', 7)), -12)],
  }), ['whoosh_soft', 0, -10], null, 'Sơ đồ căn nhà nhìn từ trên cao; chai nước mắm ló ra trước ti vi ngay từ khung đầu. Máy bắt đầu sát cửa, đúng chữ "cửa" chỗ số 1 sáng; nét vàng chạy qua 10 chỗ quen (1 tay nắm cửa → 2 ti vi → 3 giường → … → 10), máy lùi ra thấy cả nhà'],
  ['B04', 17, 'P02_so_do_nha', 'static', (R) => ({
    ...NOTE,
    cam: [[0, 1.0, 0.5, 0.5], [R(W('B04', 19)), 1.45, (MAP[0][0] + MAP[1][0] + MAP[2][0]) / 3, (MAP[0][1] + MAP[1][1] + MAP[2][1]) / 3]],
    layers: [0, 1, 2].map((k) => ON_MAP(k, F(O1[k]), {h: HS(O1[k], 0.09), enter: 'pop', enter_at: R(W('B04', [17, 19, 20][k])), rotate: [[0, 0], [R(W('B04', 20)), 0], [R(W('B04', 20)) + 4, -14], [R(W('B04', 20)) + 8, 12], [R(W('B04', 20)) + 12, 0]], pivot: [0.5, 1]})),
    math: {items: [TRAIL()]},
  }), ['comic_pluck', 'B04:20', -8], null, 'Trứng, nước mắm, chuối bật lên ba chỗ đầu (cửa, ti vi, giường) rồi lắc lư — đúng chữ "kỳ quặc"'],
  // ── B05 · ba hình kỳ quặc
  ['B05', 0, 'P04_trung_tay_nam_cua', 'punch_in', (R) => ({
    ...NOTE,
    sfx_extra: [sx('water_drip', R(W('B05', 3)), -12)],
  }), ['pop_soft', 'B05:1', -8], null, 'Cận tay nắm cửa: quả trứng (mặt ngạc nhiên) vỡ trên tay nắm, lòng đỏ chảy xuống'],
  ['B05', 6, 'P05_nuoc_mam_xem_tivi', 'slow_zoom_in', () => ({
    ...NOTE,
  }), ['comic_pluck', 'B05:9', -10], null, 'Chai nước mắm ngồi ườn trên sofa xem ti vi (màn hình chỉ có ánh sáng, không hình)'],
  ['B05', 13, 'P06_chuoi_dap_chan', 'slow_zoom_out', (R) => ({
    ...NOTE,
    sfx_extra: [sx('cloth_flop', R(W('B05', 15)), -10)],
  }), null, null, 'Quả chuối đắp chăn ngủ ngon trên giường, gối đầu lên gối'],
  // ── B06 · lần hai
  ['B06', 0, 'P03_phong_khach_chu_nhat', 'slow_zoom_in', (R) => {
    const t = R(W('B06', 4));
    const fan = O2.map((n, i) => {
      const a = Math.PI * (1.08 - (i * 1.16) / 9); // quạt hình vòm phía trên
      return {file: F(n), h: HS(n, 0.06), path: [[t + i * 2, 0.34, 0.55], [t + i * 2 + 8, 0.5 + 0.38 * Math.cos(a), 0.36 - 0.17 * Math.sin(a)]], bob: 'none', shadow: false, enter: 'pop', enter_at: t + i * 2, z: 40 + i};
    });
    return {
      ...NOTE,
      layers: [
        {file: F('bo_doc'), at: [0.27, 0.83], h: 0.36, bob: 'idle'},
        {file: F('be_ngoi'), at: [0.64, 0.575], h: 0.22, bob: 'idle'},
        ...fan,
      ],
      sfx_extra: [sx('whoosh_fast', t, -10)],
    };
  }, ['paper_flip', 2, -10], null, 'Lần hai: bố đọc tờ giấy mới; đúng chữ "mười món mới" 10 món khác hẳn (dép, ô, gối, táo, nồi cơm, bóng, mũ bảo hiểm, cốc, đồng hồ, bàn chải) bung ra thành hình vòm'],
  ['B06', 10, 'P02_so_do_nha', 'slow_zoom_in', (R) => {
    const t0 = W('B06', 10) + 4, t1 = W('B06', 24) + 2;
    const at = O2.map((_, k) => Math.round(t0 + ((t1 - t0) * k) / 9));
    return {
      ...NOTE,
      layers: O2.map((n, k) => ({...ON_MAP(k, F(n)), path: [[R(at[k]), MAP[k][0], -0.05], [R(at[k]) + 6, MAP[k][0], MAP[k][1] - 0.012]], enter: 'none', enter_at: R(at[k])})),
      math: {items: [TRAIL({run: at.map((t, k) => [R(t) + 6, k])})]},
      sfx_extra: at.map((t) => sx('pop_soft', R(t) + 6, -15)),
    };
  }, null, null, 'Nghe món nào, món đó rơi đúng vào chỗ kế tiếp trên đường đi (1 cửa → 2 ti vi → 3 giường → …); nét vàng nối dài theo từng món'],
  ['B06', 25, 'P07_phong_ngu_toi', 'punch_in', () => ({
    ...NOTE,
    bg_blur: 10,
    layers: [{file: F('be_nham_mat'), at: [0.5, 0.96], h: 0.55, bob: 'idle'}],
    fx: [{kind: 'rays', from: 0, dur: 60, at: [0.5, 0.5], color: '#FFE9A8'}],
  }), ['riser_soft', 0, -12], null, 'Cận cậu bé nhắm mắt, ngón tay chạm thái dương — cắt chớp 0,6 giây có chủ đích (nhắm mắt → vào trong đầu)'],
  ['B06', 28, 'P02_so_do_nha', 'slow_zoom_in', (R) => {
    const a = R(W('B06', 28)), b = R(W('B06', 33)) + 4;
    const pass = O2.map((_, k) => Math.round(a + ((b - a) * k) / 9));
    const c = R(W('B06', 35)), d = R(W('B06', 40)) + 2;
    const ck = O2.map((_, k) => Math.round(c + ((d - c) * k) / 9));
    return {
      ...NOTE,
      layers: O2.map((n, k) => ON_MAP(k, F(n), {scale: [[pass[k] - 3, 1], [pass[k], 1.45], [pass[k] + 6, 1]]})),
      math: {dim: 0.3, items: [
        TRAIL({run: [[a, 0], [b, 9]], color: '#FFF3A0'}),
        ...MAP.map((p, k) => ({type: 'check', at: [p[0] + 0.045, p[1] - 0.07], size: 0.06, from: ck[k], z: 60 + k})),
        {type: 'eq', parts: [{t: '10/10', c: '#2FB86B'}], at: [0.5, 0.45], size: 0.09, style: 'card', from: R(W('B06', 39)), z: 80},
      ]},
      sfx_extra: ck.map((f) => sx('pop_soft', f, -15)).concat([sx('ding_soft', R(W('B06', 39)), -8)]),
    };
  }, ['whoosh_soft', 'B06:28', -12], '10/10', '"Đi lại đường ấy trong đầu": sơ đồ tối đi, chấm sáng chạy lại từ cửa qua 10 chỗ, món nào được đi qua thì phóng to lên. "Cậu đọc đúng thứ tự": đọc tới đâu, món đó có dấu ✓ xanh tới đó; đúng chữ "cả mười" bật thẻ 10/10'],
  // ── B07 · thắng
  ['B07', 0, 'P03_phong_khach_chu_nhat', 'static', (R, S) => ({
    ...NOTE,
    math: {items: [{type: 'eq', parts: [{t: '10/10', c: '#2FB86B'}], at: [0.5, 0.22], size: 0.07, style: 'card', from: -20, until: 24}]},
    layers: [
      {file: F('bo_vui'), at: [0.16, 0.7], h: 0.3, bob: 'idle', z: 11},
      {file: F('be_dap_xe'), path: [[0, 0.3, 0.9], [S.dur, 0.78, 0.9]], h: 0.34, bob: 'run', z: 20},
    ],
    fx: [{kind: 'rays', from: 0, dur: S.dur, at: [0.55, 0.6], color: '#FFE9A8'}],
    sfx_extra: [sx('reo_mung', 0, -14)],
  }), ['tada', 'B07:1', -9], null, 'Cậu bé đạp chiếc xe đạp đỏ băng qua phòng khách, một tay giơ cao reo; bố vỗ tay phía sau; thẻ 10/10 còn ở trên 0,8 giây đầu'],
  // ── B08 · kết
  ['B08', 0, 'P02_so_do_nha', 'slow_zoom_out', (R) => ({
    math: {items: [TRAIL(), {type: 'label', text: 'CUNG ĐIỆN TRÍ NHỚ', at: [0.5, 0.1], size: 0.042, color: '#3A2414', bg: '#FFD54A', from: R(W('B08', 0))}]},
  }), ['memory_chime', 0, -13], 'CUNG ĐIỆN TRÍ NHỚ', 'Toàn cảnh sơ đồ nhà với đường đi 10 chỗ; chữ lớn CUNG ĐIỆN TRÍ NHỚ'],
  ['B08', 4, 'P02_so_do_nha', 'slow_zoom_in', (R) => {
    const a = R(W('B08', 6)), b = R(W('B08', 11)) + 4;
    const put = O1.map((_, k) => Math.round(a + ((b - a) * k) / 9));
    const c = R(W('B08', 13)), d = R(W('B08', 18)) + 4;
    const pass = O1.map((_, k) => Math.round(c + ((d - c) * k) / 9));
    return {
      layers: O1.map((n, k) => ON_MAP(k, F(n), {enter: 'pop', enter_at: put[k], scale: [[pass[k] - 3, 1], [pass[k], 1.4], [pass[k] + 6, 1]]})),
      math: {items: [
        TRAIL({run: [[c, 0], [d, 9]], ghost: true}),
        {type: 'label', text: 'CUNG ĐIỆN TRÍ NHỚ', at: [0.5, 0.1], size: 0.042, color: '#3A2414', bg: '#FFD54A'},
      ]},
      sfx_extra: put.map((f) => sx('pop_soft', f, -16)),
    };
  }, ['ding_soft', 'B08:13', -10], 'CUNG ĐIỆN TRÍ NHỚ', 'CÂU ĐÁNG KỂ LẠI: đúng "đặt từng món" 10 món lần một bật vào 10 chỗ theo thứ tự (trứng ở cửa, nước mắm ở ti vi, chuối ở giường…); đúng "đi lại đường ấy" nét vàng chạy lại từ cửa, món nào được đi qua thì phóng to; khung cuối đứng yên'],
];

const CHAP = {B01: 'Thử thách', B02: 'Lần một', B03: 'Lần một', B04: 'Mẹo của anh', B05: 'Mẹo của anh', B06: 'Lần hai', B07: 'Thắng', B08: 'Kết'};
const starts = T.map((r, i) => (i === 0 ? 0 : r[1] === 0 ? B[r[0]].start_frame : W(r[0], r[1]) - 1));
const scenes = T.map((r, i) => {
  const [bl, w0, img, cam, fn, sfx, text, note] = r;
  const b = B[bl];
  const next = T[i + 1];
  const same = next && next[0] === bl;
  const voice = b.words.slice(w0, same ? next[1] : b.words.length).map((w) => w.text).join(' ');
  const S0 = starts[i];
  const dur = (next ? starts[i + 1] : TOTAL) - S0;
  const R = (abs) => abs - S0;
  R.abs = (rel) => rel + S0;
  const tp = {subtitle_y: 0.76, ...fn(R, {dur})};
  const off = sfx ? (typeof sfx[1] === 'string' ? R(W(...sfx[1].split(':').map((x, k) => (k ? Number(x) : x)))) : sfx[1]) : 0;
  const has = fs.existsSync(`${D}assets/broll/${img}.png`);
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
    asset: {kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: has ? 'generated' : 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: img === 'P03_phong_khach_chu_nhat' ? LIC33 : LIC},
    camera_motion: cam,
    sfx_cue: sfx ? {name: sfx[0], offset_frames: off, gain_db: sfx[2]} : null,
    transition_in: 'cut',
    notes: `${img.slice(0, 3)} · ${note}`,
  };
});
// sơ đồ nhà: máy đẩy rất nhẹ (1,00 → 1,05) quanh giữa nhà để các chỗ sát mép phải (6, 9) không bị cắt — thay cho slow_zoom mặc định
for (const s of scenes) if (s.asset.file.includes('P02_') && !s.template_props.cam) { const z = s.camera_motion === 'slow_zoom_out' ? [1.05, 1] : [1, 1.05]; s.template_props.cam = [[0, z[0], 0.5, 0.42], [s.duration_frames, z[1], 0.5, 0.42]]; }
// chữ chính đã nằm trong hình (con dấu, thẻ, nhãn dựng bằng mã) → không thêm hộp chữ trùng
for (const s of scenes) if (s.on_screen_text) s.template_props.caption_hidden = true;

sb.scenes = scenes;
sb.dna_ref = 'templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json';
Object.assign(sb.audio, {voice_frames: TOTAL, total_frames: TOTAL, total_duration_sec: +(TOTAL / 30).toFixed(3)});
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, {music_file: 'assets/music/bed.wav', music_gain_db: 4});
const b1 = B.B01.words;
const nAi = new Set(T.map((r) => r[2]).filter((k) => k !== 'P03_phong_khach_chu_nhat')).size;
const OLD_GATE = sb.gate;
const NEW_GATE = {
  gate: 'G3',
  status: 'review',
  approved_by: null,
  approved_at: null,
  notes: `Claude 2026-12-18: ${scenes.length} cảnh · ${TOTAL} khung = ${(TOTAL / 30).toFixed(2).replace('.', ',')} giây · timing measured (giọng Tony Hoang eleven_v4, tts_speed 1.2 + audio_sync --tempo 1.25; B01, B03–B07 lượt seed 11, B02 và B08 lượt seed 7 — chọn theo Whisper large-v3, assets/voice/_takes/CHON.md). Mở đầu: câu thử thách "Bố hứa thưởng xe đạp nếu cậu bé nhắc đúng thứ tự mười món nghe một lần" từ khung ${b1[0].start_frame} đến khung ${B.B01.end_frame} (giây ${(B.B01.end_frame / 30).toFixed(2).replace('.', ',')}, đo bằng words[]); khung 0 = bố giơ tờ giấy + cậu bé + xe đạp đỏ thắt nơ sáng lấp lánh. Nhịp cắt theo DNA: cảnh 1–2 giây, nhanh dần ở lần hai (${scenes.length} cảnh ≈ ${Math.round((scenes.length * 1800) / TOTAL)} cắt/phút). Cần vẽ sau G3 (Codex): ${nAi} nền (P02 sơ đồ nhà, P04 trứng trên tay nắm cửa, P05 chai nước mắm xem ti vi, P07 phòng ngủ buổi tối, P06 chuối đắp chăn — vẽ theo đúng phòng ngủ P07) + 3 tờ nhân vật (bố + xe đạp; cậu bé ngồi 3 tư thế; cậu bé nhắm mắt/đạp xe + anh trai) + 2 tờ đồ vật (10 món lần một, 10 món mới lần hai); nền phòng khách P03 dùng lại của ep33. Đường đi trên sơ đồ (kiểu trail mới trong AnimMath.tsx), ô "?", con dấu THUA, thẻ 4/10, dấu ✓, 10/10, chữ CUNG ĐIỆN TRÍ NHỚ dựng bằng mã. Đổi nhỏ so với gợi ý G2: chai nước mắm ló ra ở cảnh sơ đồ đầu tiên (S009, giây ${(starts[8] / 30).toFixed(1).replace('.', ',')}) thay vì đầu khối B04 — cảnh đầu B04 dành cho anh trai bước vào búng tay. Chữ nhỏ "Chuyện minh họa" cố định ở trên suốt câu chuyện (S001–S018). Khai báo nội dung tổng hợp: Có (giọng AI + hình AI). Còn 4 cảnh báo validate giữ có lý do: S007 (0,7 giây — con dấu THUA) và S016 (0,6 giây — nhắm mắt) là cắt chớp có chủ đích; S009 báo máy đứng yên nhưng thật ra dùng máy quay theo điểm (cam) (đẩy sát cửa rồi lùi ra); cảnh cuối không phải outro (Short không có outro).`,
};
sb.gate = OLD_GATE?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLD_GATE : NEW_GATE;
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── tờ tư thế / tờ đồ vật ─────
const where = {};
for (const s of scenes) for (const l of s.template_props.layers ?? []) (where[l.file.slice(12, -4)] ??= new Set()).add(s.scene_id);
let c = `---
ep_id: ep42_meo_nho_cung_dien
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-18
---

# Ảnh tách lớp — ep42_meo_nho_cung_dien

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ \`characters/char_chibi_2d_trong_3d.md\`. Tham chiếu: \`ref\` = \`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png\` (tờ nhân vật chuẩn của kênh), \`ref33\` = \`episodes/ep33_con_so_142857/assets/cast/_goc/C1.png\` (cậu bé của ep33 — giữ cùng khuôn mặt, đổi sang quần áo ở nhà). Tách: \`uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>\`.
>
> - **Bố, cậu bé, anh trai** là nhân vật hư cấu (chuyện minh họa), không giống người thật.
> - **Đồ vật** không có mặt, nhãn để trống (không chữ, không thương hiệu).
> - **Máy tự dựng, không cần vẽ:** đường đi và số thứ tự trên sơ đồ nhà, 10 ô "?", thẻ 4/10, con dấu THUA, dấu ✓, thẻ 10/10, chữ CUNG ĐIỆN TRÍ NHỚ, chữ nhỏ "Chuyện minh họa".

`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · \`--parts ${ps.length}\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${[...(where[p[0]] ?? [])].join(', ')} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
const v = `# Bảng hình tiếng Việt — ep42_meo_nho_cung_dien

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật (31,9 giây). \`P..\` = nền vẽ bằng AI (vẽ sau G3; P03 dùng lại của ep33). Nhân vật và đồ vật vẽ riêng rồi tách nền (xem \`03_cast_prompts.md\`). Đường đi, số thứ tự, con dấu, dấu ✓, chữ do máy dựng.
>
> **Đường đi trong nhà (10 chỗ quen):** ${CHO.map((t, i) => `${i + 1} ${t}`).join(' → ')}.

| Cảnh | Lúc | Dài | Lời đọc | Nền | Thấy gì trên hình |
|---|---|---|---|---|---|
${scenes.map((s) => `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text} | ${s.notes.slice(0, 3)} ${IMG[s.asset.file.slice(13, -4)][0]} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`).join('\n')}
`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', v);

const du = scenes.map((s) => s.duration_frames);
const used = new Set(T.map((r) => r[2]));
for (const k of Object.keys(IMG)) if (!used.has(k)) console.log('⚠ nền không dùng', k);
for (const [id, [, , ps]] of Object.entries(CAST)) for (const p of ps) if (!where[p[0]]) console.log('⚠ hình không dùng', id, p[0]);
console.log('cảnh', scenes.length, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0), '· chốt', sb.gate.status);
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), s.asset.file.slice(13, 16), s.voice_text);
