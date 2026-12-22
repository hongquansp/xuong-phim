// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep45 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep45_so_1089/assets/_cong_cu/sb45.mjs
// Khuôn: ep42 (sb42.mjs). Nền 3D + nhân vật/đồ vật 2D tách lớp vẽ bằng Codex SAU G3; mọi con số, phép tính, lịch bảy ô,
// con dấu, nhãn, vở ô ly, bảng phấn dựng bằng mã (template_props.math — studio_remotion/src/templates/AnimMath.tsx).
// Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi). Tọa độ nhân vật/đồ vật trên nền đặt tạm —
// đo lại trên ảnh thật sau khi vẽ (skill 05), như ep42.
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep45_so_1089/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const WE = (bl, i) => B[bl].words[i].end_frame;
const TOTAL = tm.total_frames;
const STAMP = W('B03', 16) + 3; // con dấu BỐ THUA đập xuống giữa chữ "chín" — đọc xong con số, trước giây 10

// ───── nền vẽ bằng AI (Codex, sau G3) ─────
const A = 'Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination), matching the rendering style of the attached reference images.';
const Z = 'Keep the important content inside the central 80% of the width; keep the lowest 20% of the frame calm and simple. No people, no human characters, no animals, no text, no letters, no numbers, no symbols, no screen content, no watermark, no logo, no blood.';
const NEG = 'people, human characters, animals, text, letters, numbers, digits, labels with writing, screen content, logos, watermark, photorealistic, blood';
// mã: [tên tiếng Việt, góc máy, nội dung]
const IMG = {
  P03_phong_khach_chu_nhat: ['Phòng khách, ghế sofa vàng, bàn trà tròn (dùng lại nền ep33)', '—', '(Không vẽ — chép từ ep33_con_so_142857/assets/broll/P03_phong_khach_chu_nhat.png)'],
  P08_bon_rua_bat: ['Góc bếp có bồn rửa bát buổi tối (trống, chờ ghép bố đeo tạp dề và chồng bát)', 'medium shot at eye level', 'A cozy Vietnamese apartment kitchen in the evening, the SAME warm cozy home as the attached living-room reference: a wide stainless-steel double sink set into a light wooden counter along the back wall, the counter top at about 55% of the frame height; a curved faucet with a thin gentle stream of water, soap foam in one basin, a green sponge and an empty dish rack on the left; soft mint-green tiled backsplash, a window above the sink showing a deep-blue evening sky with a few warm city lights, a warm ceiling lamp. The counter to the RIGHT of the sink is clear and empty (a tall stack of dishes will be placed there later). The floor in front of the counter is open and empty, ready for a character to stand there later. Warm cozy light, clean and cheerful.'],
};
const P03_GOC = (() => {
  const s33 = JSON.parse(fs.readFileSync('projects/meo_ham_hoc/episodes/ep33_con_so_142857/03_storyboard.json', 'utf8'));
  return s33.scenes.find((s) => s.asset.file?.includes('P03_')).visual_asset_prompt;
})();
const bgPrompt = (k) => (k === 'P03_phong_khach_chu_nhat' ? `[Dùng lại ảnh đã vẽ của ep33 — không vẽ lại] ${P03_GOC}` : `${A} Camera: ${IMG[k][1]}. ${IMG[k][2]} ${Z}`);
const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';
const LIC33 = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (dùng lại nền ep33)';
const LIC_MA = 'Dựng bằng mã (Remotion) — kênh sở hữu';

// ───── nhân vật & đồ vật tách lớp (Codex, sau G3) — khối phong cách chép nguyên văn từ characters/char_chibi_2d_trong_3d.md (như sb42) ─────
const STY = `VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.`;
const CUT = 'Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.';
const NC = 'Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.';
const HEAD = 'Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).';
const BO = 'THE FATHER: the SAME friendly Vietnamese dad as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, dark slippers), about 40. Generic face, no likeness of any real person.';
const BE = 'THE BOY: the SAME cheerful boy as in attached reference sheet 3 (same face, same short messy black hair with a small cowlick, same light-tan skin, same plain orange T-shirt and navy-blue shorts, bare feet), about 10 years old.';
const OBJ = `Create one image: a sticker sheet of household objects for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheet: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, chunky and instantly recognizable at a small size. The objects have NO faces. Each object drawn LARGE, complete and separate, arranged in 2 rows of 3 with wide clear gaps.
${CUT.replace('between poses', 'between objects')}
Avoid: text, letters, numbers or writing on any object (papers and labels are plain blank), logos, brand marks, magenta or pink on the objects, 3D rendering, photorealism, shadows.`;
// id: [tên tiếng Việt, tham chiếu, [[file, mô tả]…], prompt]
const CAST = {
  C1: ['Bố (cầm bút nghi ngờ · há hốc · cắm cúi viết · đeo tạp dề rửa bát)', 'ref, ref42 C1', [['bo_ngoi_but', 'ngồi, giơ cây bút, nhướn mày nghi ngờ'], ['bo_ha_hoc', 'ngồi, hai tay giơ cạnh má, miệng há chữ O'], ['bo_viet', 'ngồi chồm tới, cau mày cắm cúi viết'], ['bo_tap_de', 'đứng, tạp dề hồng chấm bi, găng vàng, cầm đĩa và miếng rửa, mặt chán đời']],
    `${HEAD}\n${STY}\nThe character, the same in all four poses — ${BO}\nPose 1: SITTING as if on a sofa (do NOT draw the sofa), front three-quarter view facing LEFT, knees bent, feet hanging down; one hand raised holding a blue ballpoint pen like a pointer, the other hand on his knee; one eyebrow raised, a small doubtful smile — "we will see". Pose 2: SITTING the same way, front view, completely shocked: both empty mitten hands raised beside his cheeks, eyes very wide, mouth a big round open O, eyebrows high. Pose 3: SITTING, leaning forward, front three-quarter view facing LEFT, determined frown, writing fast with a blue ballpoint pen held down in front of him at knee height as if on a low table (do NOT draw the table or any paper). Pose 4: STANDING, front view, now wearing a pink apron with small white polka dots over the same polo shirt and yellow rubber gloves, holding a wet white plate in one hand and a green sponge in the other, a few soap bubbles, deadpan bored face (half-closed eyes, flat line mouth).\nDraw the 4 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C2: ['Cậu bé (đập tờ giấy · giơ tờ giấy · cười khúc khích)', 'ref, ref42 C2', [['be_dap_giay', 'đứng chồm tới, đập lòng bàn tay xuống bàn, nháy mắt cười tự tin'], ['be_gio_giay', 'đứng, hai tay giơ tờ giấy trắng cạnh mặt, cười toe'], ['be_cuoi', 'đứng, tay che miệng cười khúc khích']],
    `${HEAD}\n${STY}\nThe character, the same in all three poses — ${BE}\nPose 1: STANDING, front three-quarter view facing RIGHT, leaning forward, one mitten hand slapping down flat (palm down) at hip height on an invisible table (do NOT draw the table or any paper), the other hand on his hip, a big confident cheeky grin, one eye winking. Pose 2: STANDING, front view, holding up a large sheet of white paper with both hands beside his face so the viewer sees its front; the paper is COMPLETELY BLANK (no writing, no marks); a huge proud grin. Pose 3: STANDING, front three-quarter view facing LEFT, giggling: one mitten hand over his mouth, eyes squeezed into happy curves, shoulders raised.\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  O1: ['Đồ vật (tờ giấy úp · tờ giấy trắng · bút · bát · chồng bát · bong bóng nghĩ)', 'ref42 O1', [['giay_up', 'tờ giấy vàng nhạt úp mặt, nhìn chéo từ trên'], ['giay_trang', 'tờ giấy trắng nằm phẳng, nhìn chéo từ trên'], ['but', 'cây bút bi xanh'], ['bat', 'cái bát sứ trắng viền xanh, có dải trắng trơn để máy ghi số'], ['chong_bat', 'chồng bát đĩa bẩn cao nghiêng ngả'], ['bong_bong', 'bong bóng suy nghĩ trắng, trống']],
    `${OBJ}\nRow 1, left to right: a sheet of pale-yellow paper lying FACE DOWN flat, seen from a high three-quarter angle (a slightly squashed rectangle), one corner slightly lifted, completely blank; a sheet of white paper lying flat, seen from the same high angle, completely blank; a blue ballpoint pen lying diagonally.\nRow 2, left to right: an empty white ceramic rice bowl with a thin blue rim, side view, with a wide plain white band around its side (no writing, no pattern); a tall wobbly leaning stack of dirty plates and bowls with a few soap bubbles and small food smears; a big empty white thought-bubble cloud about 1.3 times as wide as it is tall, with two small trailing circles at its bottom-left, completely empty inside.`],
};

// ───── tiện ích ─────
const F = (n) => `assets/cast/${n}.png`;
// chiều cao lớp sao cho cạnh dài của đồ vật = base × chiều cao khung (giấy nằm, bút chéo không to quá)
const HS = (n, base) => { try { const b = fs.readFileSync(D + F(n)); const a = b.readUInt32BE(16) / b.readUInt32BE(20); return +(base / Math.max(1, a)).toFixed(4); } catch { return base; } };
const NOTE = {source_note: 'Chuyện minh họa', source_note_y: 0.075, source_note_size: 26};
const sx = (name, offset, gain) => ({name, offset_frames: offset, gain_db: gain});
const RED = '#D8392C';
const GOLD = '#FFD54A';
const INKC = '#1F3A93';
const BROWN = '#3A2414';
const RULE = '3 chữ số · đầu, cuối cách ≥ 2';
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((t, i) => ({top: t, bottom: '', c: i === 6 ? RED : '#1B1F27'}));

// bố cục phòng khách P03 — đo trên ảnh thật (2026-12-20): mặt ghế sofa ~0,52 (x 0,12–0,85); mặt bàn trà tròn y ~0,55–0,60, x 0,13–0,50.
// Cậu bé đứng bên phải bàn, quay trái (lật ảnh), bàn tay đập đúng lên tờ giấy úp; bố ngồi đầu sofa bên phải, quay trái nhìn sang bàn.
// Tay đập của be_dap_giay ở mép ảnh, cao 0,32 chiều cao hình tính từ chân; ảnh rộng 0,95 × h (phần W).
const TABLE = (o = {}) => [
  {file: F('bo_ngoi_but'), at: [0.8, 0.6], h: 0.26, bob: 'idle', z: 2, ...(o.bo ?? {})},
  {file: F('be_dap_giay'), at: [0.56, 0.69], h: 0.3, flip: true, bob: 'idle', z: 4, ...(o.be ?? {})},
  {file: F('giay_up'), at: [0.41, 0.6], h: HS('giay_up', 0.07), bob: 'none', shadow: false, drop: true, z: 3, ...(o.up ?? {})},
  {file: F('giay_trang'), at: [0.22, 0.6], h: HS('giay_trang', 0.07), bob: 'none', shadow: false, drop: true, z: 3},
  ...(o.penFloat ? [{file: F('but'), at: [0.25, 0.585], h: HS('but', 0.05), bob: 'float', shadow: false, z: 5}] : []),
];
const CAM0 = [[0, 1.12, 0.5, 0.45]]; // khung 0 và khung cuối cùng một góc máy → xem lại nối liền
const EQ_Q = (from = -20) => ({type: 'eq', parts: [{t: '= '}, {t: '?', c: RED}], at: [0.315, 0.55], size: 0.026, style: 'card', from, z: 40});

// tờ giấy của bố (vở ô ly, dựng bằng mã) — các dòng cố định vị trí qua mọi cảnh
const Y = {l1: 0.15, l2: 0.245, l3: 0.34, l4: 0.435, l5: 0.53};
const DW = (size) => (0.6 * size * 1920) / 1080; // bề ngang một chữ số (phần W) — chữ số đều nhau (tabular)
const L1 = (o = {}) => ({type: 'digits', text: '742', at: [0.5, Y.l1], size: 0.085, style: 'ink', ...o});
const L2 = (o = {}) => ({type: 'digits', text: '247', at: [0.5, Y.l2], size: 0.065, style: 'ink', ...o});
const L3 = (o = {}) => ({type: 'eq', parts: [{t: '742 − 247 = '}, {t: '495', c: RED}], at: [0.5, Y.l3], size: 0.045, style: 'ink', ...o});
const L4 = (o = {}) => ({type: 'digits', text: '594', at: [0.5, Y.l4], size: 0.065, style: 'ink', ...o});
const L5 = (o = {}) => ({type: 'eq', parts: [{t: '495 + 594 = '}, {t: '1089', c: RED}], at: [0.5, Y.l5], size: 0.045, style: 'ink', ...o});
// ba chữ số tách rời bay tới dòng y rồi đổi chỗ chữ đầu và chữ cuối (đảo ngược) — t0 khung bắt đầu (từ đầu cảnh)
const SWAP = (txt, y0, y1, size, t0, dropFrom = null) => {
  const d = DW(size);
  const xs = [0.5 - d, 0.5, 0.5 + d];
  const yStart = dropFrom ?? y1;
  return [...txt].map((c, i) => {
    const path = [[t0, xs[i], yStart], [t0 + 6, xs[i], y1]];
    if (i === 0) path.push([t0 + 10, 0.5, y1 - 0.03], [t0 + 15, xs[2], y1]);
    if (i === 2) path.push([t0 + 10, 0.5, y1 + 0.03], [t0 + 15, xs[0], y1]);
    return {type: 'digits', text: c, size, style: 'ink', path, from: t0, fade_in: false};
  });
};
const TAG = (text, y, from) => ({type: 'label', text, at: [0.2, y - 0.045], size: 0.022, color: '#FFFFFF', bg: RED, from});

// Mỗi dòng: [khối, từ bắt đầu (0 = đầu khối), nền | null (dựng bằng mã), máy quay, (R, S) => props, tiếng [tên, lệch, dB] | null, chữ chính | null, ghi chú, khung bắt đầu (tùy chọn)]
// R(khung tuyệt đối) = khung tính từ đầu cảnh; S.dur = số khung của cảnh.
const T = [
  // ── B01 · ván cá
  ['B01', 0, 'P03_phong_khach_chu_nhat', 'static', () => ({
    ...NOTE,
    cam: CAM0,
    layers: [
      ...TABLE({up: {scale: [[0, 1.18], [4, 1]]}}),
      {file: F('bong_bong'), at: [0.6, 0.34], h: 0.26, flip: true, bob: 'float', shadow: false, z: 20},
      {file: F('chong_bat'), at: [0.6, 0.215], h: 0.085, bob: 'none', shadow: false, z: 21},
    ],
    math: {items: [
      EQ_Q(),
      {type: 'tiles', cells: DAYS, cols: 7, cw: 0.055, ch: 0.05, gap: 0.006, size: 0.016, at: [0.6, 0.248], z: 95},
    ]},
    fx: [{kind: 'shake', from: 0, dur: 6}],
  }), ['paper_slap', 0, -4], null, 'KHUNG 0 (đủ ba thứ): cậu bé đập tờ giấy úp xuống bàn trà, nháy mắt cười; bên cạnh là tờ giấy trắng và cây bút của bố đang nhướn mày nghi ngờ; giữa hai tờ là dấu "= ?" (hai số phải trùng nhau); bong bóng trên đầu bố đã có chồng bát và dải lịch bảy ô (cả tuần). Chữ nhỏ cố định "Chuyện minh họa" ở trên'],
  ['B01', 5, 'P03_phong_khach_chu_nhat', 'static', (R, S) => ({
    ...NOTE,
    cam: [[0, 1.55, 0.37, 0.56], [S.dur, 1.68, 0.37, 0.565]],
    layers: TABLE({penFloat: true}),
    math: {items: [EQ_Q()]},
  }), ['whoosh_soft', 0, -12], null, 'Máy đẩy sát vào hai tờ giấy trên bàn: tờ úp của cậu bé (không lộ số), tờ trắng của bố với cây bút lơ lửng, dấu "= ?" ở giữa'],
  ['B01', 11, 'P03_phong_khach_chu_nhat', 'static', (R, S) => {
    const t0 = R(W('B01', 13)), t1 = R(WE('B01', 16));
    const at = DAYS.map((_, i) => Math.round(t0 + ((t1 - t0) * i) / 6));
    return {
      ...NOTE,
      bg_blur: 10,
      layers: [
        {file: F('bong_bong'), at: [0.5, 0.62], h: 0.4, bob: 'float', shadow: false, z: 2, enter: 'pop', enter_at: 0},
        {file: F('bo_tap_de'), at: [0.39, 0.565], h: 0.17, bob: 'idle', shadow: false, z: 3},
        {file: F('chong_bat'), at: [0.63, 0.565], h: 0.12, bob: 'none', shadow: false, z: 4, scale: [[0, 0.8], [S.dur, 1.55]], rotate: [[0, 0], [12, -4], [20, 4], [28, -3], [S.dur, 0]]},
      ],
      math: {items: [{type: 'tiles', cells: DAYS, cols: 7, cw: 0.08, ch: 0.075, gap: 0.01, size: 0.022, at: [0.5, 0.32], lit: at.map((f, i) => [f, i]), dim: 0.45, z: 60}]},
      sfx_extra: [sx('bat_dia_lach_cach', R(W('B01', 13)), -14)],
    };
  }, ['bubble_pop', 0, -10], null, 'Bong bóng phóng to giữa khung: bố đeo tạp dề cạnh chồng bát; dải lịch bảy ô (T2 → CN) sáng dần từng ngày đúng lúc đọc "rửa bát cả tuần", chồng bát cao dần, lắc lư'],
  // ── B02 · bố chọn số
  ['B02', 0, null, 'static', (R) => ({
    ...NOTE,
    layers: [{file: F('but'), h: HS('but', 0.14), rotate: -25, bob: 'none', shadow: false, z: 30, path: [[R(W('B02', 2)) - 4, 0.34, 0.37], [R(W('B02', 2)) + 4, 0.38, 0.37], [R(W('B02', 4)) + 4, 0.53, 0.37], [R(W('B02', 6)) + 4, 0.68, 0.37], [R(W('B02', 6)) + 12, 0.86, 0.46]]}],
    math: {bg: 'paper', items: [
      {type: 'digits', text: '742', at: [0.5, 0.28], size: 0.14, style: 'ink', from: R(W('B02', 2)), stagger: Math.round((W('B02', 6) - W('B02', 2)) / 2)},
      {type: 'label', text: '3 chữ số', at: [0.5, 0.42], size: 0.03, color: '#FFFFFF', bg: INKC, from: R(W('B02', 6)) + 4},
    ]},
    sfx_extra: [sx('pencil_scratch', R(W('B02', 2)), -12)],
  }), ['paper_swish', 0, -12], null, 'Tờ giấy của bố (vở ô ly dựng bằng mã): bố cầm bút viết 742 — mỗi chữ số hiện đúng lúc đọc "bảy", "bốn", "hai"; nhãn "3 chữ số"'],
  ['B02', 7, null, 'static', (R) => {
    const d = DW(0.14);
    return {
      ...NOTE,
      cam: [[0, 1.0, 0.5, 0.4], [R(W('B02', 13)), 1.08, 0.5, 0.36]],
      math: {bg: 'paper', items: [
        {type: 'digits', text: '742', at: [0.5, 0.28], size: 0.14, style: 'ink', lit: [[R(W('B02', 7)), 0], [R(W('B02', 8)), 2]]},
        {type: 'label', text: '3 chữ số', at: [0.5, 0.42], size: 0.03, color: '#FFFFFF', bg: INKC},
        {type: 'label', text: 'đầu', at: [0.5 - d, 0.175], size: 0.026, color: '#FFFFFF', bg: RED, from: R(W('B02', 7))},
        {type: 'label', text: 'cuối', at: [0.5 + d, 0.175], size: 0.026, color: '#FFFFFF', bg: RED, from: R(W('B02', 8))},
        {type: 'eq', parts: [{t: '7 − 2 = '}, {t: '5', c: RED}], at: [0.44, 0.52], size: 0.05, style: 'ink', from: R(W('B02', 9))},
        {type: 'check', at: [0.67, 0.52], size: 0.05, from: R(W('B02', 12))},
        {type: 'label', text: 'đầu, cuối cách ≥ 2', at: [0.5, 0.61], size: 0.034, color: '#FFFFFF', bg: RED, from: R(W('B02', 11))},
      ]},
      sfx_extra: [sx('pop_soft', R(W('B02', 7)), -12), sx('pop_soft', R(W('B02', 8)), -12)],
      caption_hidden: true,
    };
  }, ['ding_soft', 'B02:11', -12], '742 · 3 chữ số · đầu, cuối cách ≥ 2', 'Chữ số 7 và 2 đỏ lên đúng lúc đọc "đầu", "cuối" (nhãn nhỏ "đầu", "cuối"); hiện "7 − 2 = 5" và dấu ✓; nhãn đỏ "đầu, cuối cách ≥ 2" — luật chọn số nói ngay, trước khi người xem nhẩm theo'],
  // ── B03 · bố tính (số dồn trên một tờ, không biến mất)
  ['B03', 0, null, 'static', (R) => ({
    ...NOTE,
    math: {bg: 'paper', items: [
      L1(),
      ...SWAP('742', Y.l1, Y.l2, 0.065, R(W('B03', 0)), Y.l1),
      L3({parts: [{t: '742', at: R(W('B03', 2))}, {t: ' − ', at: R(W('B03', 3))}, {t: '247', at: R(W('B03', 3))}, {t: ' = ', at: R(W('B03', 4))}, {t: '495', c: RED, at: R(W('B03', 4)) + 4}]}),
    ]},
    sfx_extra: [sx('pencil_scratch', R(W('B03', 2)), -12)],
  }), ['whoosh_soft', 'B03:1', -12], null, 'Cùng tờ giấy: một bản 742 rơi xuống dòng dưới, chữ 7 và 2 nhảy đổi chỗ thành 247 đúng lúc đọc "đảo ngược"; "lớn trừ bé" hiện 742 − 247 = 495 (495 đỏ)'],
  ['B03', 5, null, 'static', (R) => ({
    ...NOTE,
    cam: [[0, 1.04, 0.5, 0.42], [R(W('B03', 9)), 1.08, 0.5, 0.45]],
    math: {bg: 'paper', items: [
      L1(), L2(), L3(),
      ...SWAP('495', Y.l4, Y.l4, 0.065, R(W('B03', 5))),
      L5({parts: [{t: '495', at: R(W('B03', 8))}, {t: ' + ', at: R(W('B03', 9))}, {t: '594', at: R(W('B03', 9))}, {t: ' = ', at: R(W('B03', 9)) + 4}, {t: '1089', c: RED, at: 999}]}),
    ]},
    sfx_extra: [sx('pencil_scratch', R(W('B03', 8)), -12)],
  }), ['card_flip', 'B03:6', -10], null, '"Đảo kết quả": 495 hiện dòng dưới rồi chữ 4 và 5 đổi chỗ thành 594; "rồi cộng": 495 + 594 = … (chưa ra kết quả). Các dòng cũ vẫn ở trên tờ'],
  ['B03', 10, 'P03_phong_khach_chu_nhat', 'static', () => ({
    ...NOTE,
    bg_blur: 9,
    layers: [{file: F('be_gio_giay'), at: [0.5, 0.83], h: 0.62, bob: 'none', z: 2}],
    math: {items: [{type: 'eq', parts: [{t: '1089', c: RED, at: 1}], at: [0.5, 0.602], size: 0.07, style: 'ink', z: 40}]},
    fx: [{kind: 'flash', from: 0, dur: 5, color: '#FFFFFF'}],
  }), ['paper_flip', 0, -12], null, 'CÚ LẬT GIẤY, trùng tiếng "một nghìn…": cận cậu bé giơ tờ giấy lật ra — 1089 viết sẵn (số đỏ dựng bằng mã, đặt đúng lên mặt giấy sau khi vẽ)'],
  ['B03', 14, 'P03_phong_khach_chu_nhat', 'static', (R) => ({
    ...NOTE,
    bg_blur: 12,
    math: {items: [
      {type: 'eq', parts: [{t: '1089', c: INKC}], at: [0.25, 0.34], size: 0.06, style: 'card', from: -20},
      {type: 'eq', parts: [{t: '='}], at: [0.5, 0.34], size: 0.07, style: 'plain', from: -20},
      {type: 'eq', parts: [{t: '1089', c: RED}], at: [0.75, 0.34], size: 0.06, style: 'card', from: -20},
      {type: 'label', text: 'bố tính ra', at: [0.25, 0.41], size: 0.026, color: '#FFFFFF', bg: INKC, from: -20},
      {type: 'label', text: 'con viết sẵn', at: [0.75, 0.41], size: 0.026, color: '#FFFFFF', bg: RED, from: -20},
      {type: 'stamp', text: 'BỐ THUA', at: [0.5, 0.57], size: 0.075, rot: -10, from: R(STAMP), z: 80},
    ]},
    sfx_extra: [sx('stamp_thud', R(STAMP), -8)],
    caption_hidden: true,
  }), ['notify_ting', 1, -14], 'BỐ THUA', 'Hai số 1089 đặt cạnh nhau (bố tính ra · con viết sẵn), "ting"; con dấu đỏ BỐ THUA đập xuống khi đọc xong con số (trước giây 10)'],
  // ── B04 · lật giấy — hình mẹo kỳ quặc
  ['B04', 0, 'P03_phong_khach_chu_nhat', 'static', (R, S) => {
    const hit = 14;
    const bowl = (side) => {
      const x0 = side < 0 ? -0.15 : 1.15, x1 = side < 0 ? 0.3 : 0.7, x2 = side < 0 ? 0.43 : 0.57;
      return {
        layer: {file: F('bat'), h: HS('bat', 0.17), bob: 'none', shadow: false, z: 10, path: [[0, x0, 0.47], [9, x1, 0.47], [hit, x2, 0.47]], rotate: [[0, side * -30], [3, side * 25], [6, side * -20], [9, side * 15], [hit, 0]], pivot: [0.5, 0.6], exit: 'none', exit_at: hit + 1},
        label: {type: 'digits', text: side < 0 ? '495' : '594', size: 0.04, style: 'ink', path: [[0, x0, 0.425], [9, x1, 0.425], [hit, x2, 0.425]], from: 0, fade_in: false, until: hit + 1, z: 50},
      };
    };
    const [l, r] = [bowl(-1), bowl(1)];
    return {
      ...NOTE,
      bg_zoom: 1.5, bg_focus: [0.31, 0.55], bg_blur: 5,
      layers: [l.layer, r.layer],
      math: {items: [
        l.label, r.label,
        {type: 'eq', parts: [{t: '+'}], at: [0.5, 0.43], size: 0.08, style: 'plain', from: 0, until: hit + 1},
        {type: 'eq', parts: [{t: '1089', c: RED, at: hit + 1}], at: [0.5, 0.43], size: 0.11, style: 'card', from: hit, z: 60},
      ]},
      fx: [{kind: 'burst', from: hit, at: [0.5, 0.43], size: 0.14, color: '#FFE9A8'}, {kind: 'shake', from: hit, dur: 6}],
      sfx_extra: [sx('but_roi', hit, -8), sx('ding', hit + 1, -8)],
    };
  }, ['whoosh_fast', 0, -10], null, 'HÌNH MẸO KỲ QUẶC (cắt thẳng từ con dấu): hai cái bát in số 495 và 594 xoay lắc từ hai bên trượt vào hai bên dấu cộng, đập vào nhau — bật ra 1089 to giữa khung, tiếng bút rơi', STAMP + 14],
  ['B04', 5, 'P03_phong_khach_chu_nhat', 'punch_in', (R) => ({
    ...NOTE,
    bg_blur: 9,
    layers: [
      {file: F('bo_ha_hoc'), at: [0.36, 0.99], h: 0.56, bob: 'idle', z: 2},
      {file: F('be_gio_giay'), at: [0.75, 0.95], h: 0.46, bob: 'none', z: 3},
    ],
    math: {items: [{type: 'eq', parts: [{t: '1089', c: RED}], at: [0.75, 0.78], size: 0.036, style: 'ink', z: 40}]},
    fx: [{kind: 'shake', from: 1, dur: 5}],
    sfx_extra: [sx('comic_pluck', R(W('B04', 6)), -10)],
  }), ['ha_ngac_nhien', 1, -9], null, 'Cận mặt bố há hốc, hai tay giơ cạnh má ("hả?"); cậu bé giơ tờ giấy 1089 cạnh mặt, cười toe — "Bố thua."', WE('B04', 4) + 1],
  // ── B05 · thử lại (nhịp cắt nhanh nhất)
  ['B05', 0, 'P03_phong_khach_chu_nhat', 'punch_in', () => ({
    ...NOTE,
    bg_zoom: 1.3, bg_focus: [0.45, 0.55], bg_blur: 4,
    layers: [
      {file: F('bo_viet'), at: [0.58, 0.8], h: 0.44, bob: 'idle', z: 2},
      {file: F('giay_trang'), at: [0.4, 0.83], h: HS('giay_trang', 0.2), bob: 'none', shadow: false, drop: true, z: 3},
    ],
    fx: [{kind: 'speed_lines', from: 0, dur: 10}],
  }), ['paper_swish', 0, -10], null, 'Bố không tin: giành bút, chồm tới cau mày cắm cúi viết trên tờ giấy mới'],
  ['B05', 4, null, 'static', (R) => ({
    ...NOTE,
    math: {bg: 'paper', items: [
      {type: 'digits', text: '913', at: [0.5, 0.17], size: 0.085, style: 'ink', from: R(W('B05', 4)), stagger: 4},
      {type: 'eq', parts: [{t: '913 − 319 = ', at: R(W('B05', 6))}, {t: '594', c: RED, at: R(W('B05', 6)) + 3}], at: [0.5, 0.29], size: 0.05, style: 'ink'},
      {type: 'eq', parts: [{t: '594 + 495 = ', at: R(W('B05', 7))}, {t: '1089', c: RED, at: R(W('B05', 7)) + 4}], at: [0.5, 0.41], size: 0.05, style: 'ink'},
      {type: 'check', at: [0.9, 0.41], size: 0.045, from: R(W('B05', 7)) + 6},
    ]},
    sfx_extra: [sx('ding_soft', R(W('B05', 7)) + 4, -10)],
  }), ['pencil_scratch', 'B05:4', -12], null, 'Tờ 913: 913 − 319 = 594 (số giữa đỏ), 594 + 495 = 1089 ✓, "ting" — các bước giữa chạy bằng hoạt ảnh, dừng hình vẫn đọc đủ số'],
  ['B05', 8, null, 'static', (R) => ({
    ...NOTE,
    math: {bg: 'paper', items: [
      {type: 'digits', text: '581', at: [0.5, 0.17], size: 0.085, style: 'ink', from: R(W('B05', 9)), stagger: 4},
      {type: 'eq', parts: [{t: '581 − 185 = ', at: R(W('B05', 11))}, {t: '396', c: RED, at: R(W('B05', 11)) + 3}], at: [0.5, 0.29], size: 0.05, style: 'ink'},
      {type: 'eq', parts: [{t: '396 + 693 = ', at: R(W('B05', 13))}, {t: '1089', c: RED, at: R(W('B05', 13)) + 4}], at: [0.5, 0.41], size: 0.05, style: 'ink'},
      {type: 'check', at: [0.9, 0.41], size: 0.045, from: R(W('B05', 13)) + 6},
    ]},
    sfx_extra: [sx('ding_soft', R(W('B05', 13)) + 4, -10)],
  }), ['pencil_scratch', 'B05:9', -12], null, 'Tờ 581: 581 − 185 = 396 (số giữa khác: 396), 396 + 693 = 1089 ✓, "ting"'],
  ['B05', 14, null, 'static', (R) => ({
    ...NOTE,
    math: {bg: 'paper', items: [
      ...[['742', '495'], ['913', '594'], ['581', '396']].map(([a, m], k) => ({type: 'eq', parts: [{t: `${a} → `}, {t: m, c: INKC}, {t: ' → '}, {t: '1089', c: RED, at: R(W('B05', 15))}], at: [0.5, 0.22 + k * 0.11], size: 0.05, style: 'card', from: k * 3})),
    ]},
    sfx_extra: [0, 3, 6].map((f) => sx('pop_soft', f, -17)).concat([sx('ding', R(W('B05', 15)), -13)]),
    caption_hidden: true,
  }), null, '913 → 1089 · 581 → 1089', 'Ba tờ xếp chồng thành ba thẻ: 742 → 495 → 1089 · 913 → 594 → 1089 · 581 → 396 → 1089 — số giữa khác nhau, đích như nhau; ba số 1089 cùng bật ra đúng chữ "ra"'],
  // ── B06 · bố trả cược — KHOẢNH KHẮC NỔI NHẤT (bồn rửa bát, 3,4 giây liền)
  ['B06', 0, 'P08_bon_rua_bat', 'slow_zoom_in', (R, S) => {
    const t0 = R(W('B06', 6)), t1 = S.dur - 3;
    return {
      ...NOTE,
      layers: [
        {file: F('bo_tap_de'), at: [0.4, 0.74], h: 0.42, bob: 'idle', z: 2},
        {file: F('chong_bat'), at: [0.79, 0.578], h: 0.26, bob: 'none', shadow: false, drop: true, z: 3, rotate: [[0, 0], [10, -3], [20, 3], [30, -3], [40, 3], [S.dur, 0]]},
      ],
      math: {items: [{type: 'tiles', cells: DAYS, cols: 7, cw: 0.1, ch: 0.085, gap: 0.01, size: 0.026, at: [0.5, 0.165], lit: DAYS.map((_, i) => [Math.round(t0 + ((t1 - t0) * i) / 6), i]), dim: 0.45, z: 60}]},
      sfx_extra: [sx('water_splash', 20, -18)],
    };
  }, ['bat_dia_lach_cach', 2, -8], null, 'Nền mới: bồn rửa bát buổi tối. Bố đeo tạp dề hồng chấm bi, găng vàng, mặt chán đời, cầm đĩa và miếng rửa; chồng bát cao ngất lắc lư bên cạnh, tiếng bát đĩa lách cách; dải lịch bảy ô ở trên sáng dần cả tuần (gọi lại khung đầu)'],
  ['B06', 8, 'P08_bon_rua_bat', 'static', (R) => {
    const a = R(W('B06', 9)), b = R(W('B06', 12));
    const inB = (parts, y, from, until) => ({type: 'eq', parts, at: [0.64, y], size: 0.03, style: 'ink', max_w: 0.48, from, until, z: 70});
    return {
      ...NOTE,
      bg_zoom: 1.2, bg_focus: [0.45, 0.55], bg_blur: 6,
      layers: [
        {file: F('bo_tap_de'), at: [0.34, 1.0], h: 0.62, bob: 'idle', z: 2},
        {file: F('be_cuoi'), at: [0.87, 1.0], h: 0.48, bob: 'idle', z: 3, enter: 'right', enter_at: 8},
        {file: F('bong_bong'), at: [0.64, 0.44], h: 0.27, bob: 'float', shadow: false, z: 20, enter: 'pop', enter_at: a - 4},
      ],
      math: {items: [
        inB([{t: '853 − 358 = 495'}], 0.255, a, b), inB([{t: '495 + 594 = '}, {t: '1089', c: RED}], 0.315, a + 5, b),
        {type: 'check', at: [0.87, 0.315], size: 0.03, from: a + 9, until: b, z: 71},
        inB([{t: '461 − 164 = 297'}], 0.255, b), inB([{t: '297 + 792 = '}, {t: '1089', c: RED}], 0.315, b + 5),
        {type: 'check', at: [0.87, 0.315], size: 0.03, from: b + 9, z: 71},
      ]},
      sfx_extra: [sx('be_cuoi_khuc_khich', 10, -15), sx('bat_dia_lach_cach', 0, -14)],
    };
  }, null, null, 'Cận bố vừa cọ đĩa vừa lẩm nhẩm: bong bóng nghĩ hiện 853 − 358 = 495, 495 + 594 = 1089 ✓ rồi 461 − 164 = 297, 297 + 792 = 1089 ✓ (số nào cũng đủ luật); cậu bé ló vào từ bên phải che miệng cười khúc khích'],
  // ── B07 · vì sao (bảng phấn, cho thấy không giảng)
  ['B07', 0, null, 'static', (R) => ({
    math: {bg: 'chalk', items: [
      {type: 'label', text: RULE, at: [0.5, 0.12], size: 0.03, color: BROWN, bg: GOLD},
      {type: 'digits', text: '742 − 247', at: [0.5, 0.27], size: 0.075, style: 'chalk', from: 0, hl: [{start: 1, len: 1, at: R(W('B07', 3)), color: 'rgba(255,255,255,0.22)'}, {start: 7, len: 1, at: R(W('B07', 3)), color: 'rgba(255,255,255,0.22)'}], lit: [[R(W('B07', 3)) + 3, 0], [R(W('B07', 3)) + 3, 2], [R(W('B07', 3)) + 3, 6], [R(W('B07', 3)) + 3, 8]]},
      {type: 'eq', parts: [{t: '(7 − 2)', at: R(W('B07', 4))}, {t: ' × 99', at: R(W('B07', 5))}, {t: ' = ', at: R(W('B07', 6))}, {t: '495', c: GOLD, at: R(W('B07', 6)) + 3}], at: [0.5, 0.4], size: 0.06, style: 'chalk'},
      {type: 'label', text: 'Hiệu = 99 × độ lệch hai đầu', at: [0.5, 0.52], size: 0.03, color: BROWN, bg: GOLD, from: R(W('B07', 6)) + 6},
    ]},
  }), ['chalk_write', 2, -12], null, 'Bảng phấn, dòng đầu ghi luật. 742 − 247: hai chữ số 4 ở giữa mờ đi (triệt nhau), hai đầu 7 và 2 sáng lên; hiện (7 − 2) × 99 = 495; chốt dòng "Hiệu = 99 × độ lệch hai đầu"'],
  ['B07', 7, null, 'static', (R) => ({
    math: {bg: 'chalk', items: [
      {type: 'label', text: RULE, at: [0.5, 0.12], size: 0.03, color: BROWN, bg: GOLD},
      {type: 'lines', at: [0.2, 0.19], size: 0.038, gap: 1.45, style: 'chalk', lines: [2, 3, 4, 5, 6, 7, 8, 9].map((k, i) => ({t: `lệch ${k}  →  ${99 * k}`, at: R(W('B07', 7)) + Math.round(i * 2.6)}))},
      {type: 'label', text: '8 hiệu', at: [0.85, 0.39], size: 0.04, color: '#FFFFFF', bg: RED, from: R(W('B07', 11))},
    ]},
    sfx_extra: [sx('pop_soft', R(W('B07', 11)), -10)],
    caption_hidden: true,
  }), ['chalk_write', 1, -12], 'lệch 2…9 → 8 hiệu', 'Cột tám dòng viết phấn nhanh: lệch 2 → 198, lệch 3 → 297, … lệch 9 → 891 — độ lệch chỉ từ 2 tới 9 nên chỉ có tám hiệu; đúng chữ "tám" bật nhãn đỏ "8 hiệu"'],
  ['B07', 14, null, 'static', () => ({
    math: {bg: 'chalk', items: [
      {type: 'label', text: RULE, at: [0.5, 0.12], size: 0.03, color: BROWN, bg: GOLD},
      ...[2, 3, 4, 5, 6, 7, 8, 9].map((k, i) => {
        const d = String(99 * k), r = [...d].reverse().join('');
        return {type: 'eq', parts: [{t: `${d} + ${r} = `}, {t: '1089', c: GOLD}], at: [0.5, 0.2 + i * 0.056], size: 0.038, style: 'chalk', from: k === 5 ? 0 : 9};
      }),
    ]},
    fx: [{kind: 'burst', from: 9, at: [0.72, 0.4], size: 0.1, color: '#FFE9A8'}],
    sfx_extra: [sx('shimmer', 9, -10)],
  }), ['pop_soft', 0, -12], null, 'Giữ hình ~1 giây sau lời: dòng 495 + 594 = 1089 sáng trước, rồi bảy dòng còn lại cùng bật số đảo một lúc: 198 + 891, 297 + 792, … 891 + 198 — cả tám dòng đều = 1089 (vàng)', 645],
  // ── B08 · câu đáng kể lại — quay lại tờ giấy 742 đủ các dòng tính
  ['B08', 0, null, 'static', (R) => ({
    math: {bg: 'paper', items: [
      L1({lit: [[R(W('B08', 0)), 0], [R(W('B08', 1)), 1], [R(W('B08', 2)), 2]]}), L2(), L3(), L4(), L5(),
      {type: 'label', text: '3 chữ số', at: [0.78, Y.l1], size: 0.026, color: '#FFFFFF', bg: INKC, from: R(W('B08', 2))},
    ]},
  }), ['pop_soft', 'B08:0', -12], null, 'Quay lại tờ giấy 742 đã đủ các dòng tính; "số ba chữ số": ba chữ số 7, 4, 2 sáng lần lượt'],
  ['B08', 4, null, 'static', (R) => {
    const d = DW(0.085);
    return {
      cam: [[0, 1.0, 0.5, 0.42], [R(W('B08', 10)) + 6, 1.18, 0.5, 0.3]],
      math: {bg: 'paper', items: [
        L1({hl: [{start: 0, len: 1, at: R(W('B08', 4))}, {start: 2, len: 1, at: R(W('B08', 5))}], lit: [[R(W('B08', 4)), 0], [R(W('B08', 5)), 2]]}), L2(), L3(), L4(), L5(),
        {type: 'label', text: 'đầu', at: [0.5 - d, Y.l1 - 0.06], size: 0.024, color: '#FFFFFF', bg: RED, from: R(W('B08', 4))},
        {type: 'label', text: 'cuối', at: [0.5 + d, Y.l1 - 0.06], size: 0.024, color: '#FFFFFF', bg: RED, from: R(W('B08', 5))},
        {type: 'label', text: 'cách ≥ 2', at: [0.8, Y.l1], size: 0.028, color: '#FFFFFF', bg: RED, from: R(W('B08', 8))},
      ]},
    };
  }, ['pop_soft', 'B08:4', -12], null, '"Đầu cuối cách nhau ít nhất hai": máy đẩy nhẹ vào 742, chữ 7 và 2 tô vàng, nhãn "đầu", "cuối", "cách ≥ 2"'],
  ['B08', 11, null, 'static', (R) => ({
    cam: [[0, 1.08, 0.5, 0.36], [R(W('B08', 19)), 1.08, 0.5, 0.4]],
    math: {bg: 'paper', items: [
      L1(), L2(), L3(), L4(),
      {type: 'digits', text: '495 + 594 = 1089', at: [0.5, Y.l5], size: 0.045, style: 'ink', hl: [{start: 0, len: 16, at: R(W('B08', 15))}], lit: [[R(W('B08', 18)), 12], [R(W('B08', 18)), 13], [R(W('B08', 18)), 14], [R(W('B08', 18)), 15]]},
      TAG('đảo', Y.l2, R(W('B08', 11))), TAG('lớn trừ bé', Y.l3, R(W('B08', 12))), TAG('đảo', Y.l4, R(W('B08', 15))), TAG('cộng', Y.l5, R(W('B08', 18))),
    ]},
    sfx_extra: [11, 12, 15, 18].map((i) => sx('pop_soft', R(W('B08', i)), -14)),
  }), null, null, 'Nhãn đỏ viết tay hiện cạnh từng dòng đúng lúc đọc: "đảo" (247), "lớn trừ bé" (742 − 247 = 495), "đảo" (594), "cộng"; khi đọc "đảo kết quả cộng vào" dòng 495 + 594 tô vàng, 1089 sáng đỏ'],
  ['B08', 20, null, 'static', (R) => ({
    math: {bg: 'paper', items: [
      {type: 'label', text: RULE, at: [0.5, 0.14], size: 0.03, color: '#FFFFFF', bg: INKC},
      {type: 'label', text: 'đảo → lớn trừ bé → đảo → cộng', at: [0.5, 0.21], size: 0.028, color: '#FFFFFF', bg: RED},
      {type: 'digits', text: '1089', at: [0.5, 0.36], size: 0.17, style: 'ink', from: R(W('B08', 22)), stagger: 3, lit: [0, 1, 2, 3].map((i) => [R(W('B08', 22)) + 12, i])},
    ]},
    fx: [{kind: 'rays', from: R(W('B08', 22)), dur: 60, at: [0.5, 0.36], color: '#FFE9A8'}],
    caption_hidden: true,
  }), ['ding', 'B08:22', -8], '1089', '"Luôn ra một nghìn không trăm tám mươi chín": luật và bốn bước gói lại thành hai dòng; 1089 rất to giữa khung, sáng lên'],
  // ── B09 · câu mời — khung cuối nối về khung 0
  ['B09', 0, 'P03_phong_khach_chu_nhat', 'static', (R) => ({
    cam: CAM0,
    layers: TABLE(),
    math: {items: [
      EQ_Q(),
      {type: 'stamp', text: 'RA SỐ MẤY?', at: [0.5, 0.2], size: 0.055, rot: -6, from: R(W('B09', 7)), color: RED, z: 90},
    ]},
    sfx_extra: [sx('pop_soft', R(W('B09', 7)), -8)],
    caption_hidden: true,
  }), ['paper_slap', 2, -10], 'RA SỐ MẤY?', 'Khung cuối giống khung 0 (cùng góc máy, cậu bé, bố, hai tờ giấy, dấu "= ?", cây bút chĩa ra ngoài) — xem lại thì nối thẳng vào khung 0; đúng chữ "ra số mấy" bật chữ đỏ RA SỐ MẤY?'],
];

const CHAP = {B01: 'Ván cá', B02: 'Bố tính', B03: 'Bố tính', B04: 'Lật giấy', B05: 'Thử lại', B06: 'Bố thua', B07: 'Vì sao', B08: 'Mẹo 1089', B09: 'Mẹo 1089'};
const starts = T.map((r, i) => (i === 0 ? 0 : r[8] ?? (r[1] === 0 ? B[r[0]].start_frame : W(r[0], r[1]) - 1)));
for (let i = 1; i < starts.length; i++) if (starts[i] <= starts[i - 1]) throw new Error(`cảnh ${i + 1} bắt đầu trước cảnh ${i}`);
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
  const asset = img
    ? {kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: fs.existsSync(`${D}assets/broll/${img}.png`) ? 'generated' : 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: img === 'P03_phong_khach_chu_nhat' ? LIC33 : LIC}
    : {kind: 'text_only', generator: 'none', file: null, status: 'approved', negative_prompt: null, aspect_ratio: '9:16', source_license: LIC_MA};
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
    visual_asset_prompt: img ? bgPrompt(img) : null,
    asset,
    camera_motion: cam,
    sfx_cue: sfx ? {name: sfx[0], offset_frames: off, gain_db: sfx[2]} : null,
    transition_in: 'cut',
    notes: `${img ? img.slice(0, 3) : 'MÃ'} · ${note}`,
  };
});
// chữ chính đã nằm trong hình (con dấu, thẻ, nhãn dựng bằng mã) → không thêm hộp chữ trùng
for (const s of scenes) if (s.on_screen_text) s.template_props.caption_hidden = true;

sb.scenes = scenes;
sb.dna_ref = 'templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json';
Object.assign(sb.audio, {voice_frames: TOTAL, total_frames: TOTAL, total_duration_sec: +(TOTAL / 30).toFixed(3)});
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, {music_file: 'assets/music/bed.wav', music_gain_db: 4});
const b1 = B.B01.words;
const sec = (f) => (f / 30).toFixed(2).replace('.', ',');
const nAi = new Set(T.map((r) => r[2]).filter((k) => k && k !== 'P03_phong_khach_chu_nhat')).size;
const nMa = scenes.filter((s) => s.asset.kind === 'text_only').length;
const OLD_GATE = sb.gate;
const NEW_GATE = {
  gate: 'G3',
  status: 'review',
  approved_by: null,
  approved_at: null,
  notes: `Claude 2026-12-20: ${scenes.length} cảnh · ${TOTAL} khung = ${sec(TOTAL)} giây · timing measured (giọng Tony Hoang eleven_v4, tts_speed 1.2 + audio_sync --tempo 1.25 --pause B07=1.0; B01–B07, B09 lượt seed 11, B08 lượt seed 104 — chọn theo Whisper large-v3, assets/voice/_takes/CHON.md). Mở đầu: cụm gây tò mò "Cậu bé cá với bố: đoán trúng số bố sắp tính" từ khung ${b1[0].start_frame} đến khung ${WE('B01', 10)} (giây ${sec(WE('B01', 10))}, đo bằng words[]); cả câu 1 hết lời ở khung ${B.B01.end_frame} (giây ${sec(B.B01.end_frame)}); khung 0 = cậu bé đập tờ giấy úp + tờ giấy trắng và bút của bố + dấu "= ?" + bong bóng chồng bát, lịch bảy ô. Con dấu BỐ THUA ở khung ${STAMP} (giây ${sec(STAMP)}, trước giây 10); câu đáng kể lại B08 từ giây ${sec(B.B08.start_frame)} (trong 10 giây cuối, từ giây ${sec(TOTAL - 300)}); vòng lớn nhất (vì sao) đóng ở cuối giữ hình B07, giây ${sec(B.B08.start_frame)} (${Math.round((B.B08.start_frame / TOTAL) * 100)}%). Khoảnh khắc nổi nhất B06 (bồn rửa bát) ${sec(B.B07.start_frame - B.B06.start_frame)} giây liền. Nhịp cắt: ${scenes.length} cảnh ≈ ${Math.round((scenes.length * 1800) / TOTAL)} cắt/phút. Cần vẽ sau G3 (Codex): ${nAi} nền mới (P08 bồn rửa bát) + 2 tờ nhân vật (bố 4 tư thế; cậu bé 3 tư thế — cùng khuôn mặt, quần áo bố và cậu bé của ep42) + 1 tờ đồ vật (tờ giấy úp, tờ giấy trắng, bút, bát, chồng bát, bong bóng nghĩ); nền phòng khách P03 dùng lại của ep33. ${nMa} cảnh dựng hoàn toàn bằng mã (vở ô ly, bảng phấn): mọi chữ số, phép tính, lịch bảy ô, dấu "= ?", con dấu BỐ THUA, nhãn, dấu ✓, chữ RA SỐ MẤY? dựng bằng mã — không để AI vẽ số. Tiếng động mới làm sau G3 (ElevenLabs): bat_dia_lach_cach, but_roi, ha_ngac_nhien ("hả?" của bố), be_cuoi_khuc_khich; còn lại chép từ các tập trước. Đổi nhỏ so với gợi ý G2: (1) B07 bỏ phép cộng cột có nhớ (9 + 9 = 18) — 1,2 giây giữ hình chỉ đủ cho tám dòng cùng ra 1089, vẫn đủ ý "vì sao"; (2) B05 cảnh thứ tư là ba thẻ ghi cả số giữa (742 → 495 → 1089…) để thấy số giữa khác mà đích như nhau; (3) "khoanh tròn" chữ số 7 và 2 làm bằng tô màu + nhãn "đầu", "cuối"; (4) tiếng "hả?" của bố đặt ở khoảng lặng ngắn trước "Bố thua." (cảnh ${scenes.find((s) => s.script_ref === 'B04' && s.voice_text.startsWith('Bố')).scene_id}) thay vì giữa hình hai cái bát. Chữ nhỏ "Chuyện minh họa" cố định ở trên suốt câu chuyện (S001–${scenes.filter((s) => s.template_props.source_note).at(-1).scene_id}). Khai báo nội dung tổng hợp: Có (giọng AI + hình AI).`,
};
sb.gate = OLD_GATE?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLD_GATE : NEW_GATE;
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── tờ tư thế / tờ đồ vật ─────
const where = {};
for (const s of scenes) for (const l of s.template_props.layers ?? []) (where[l.file.slice(12, -4)] ??= new Set()).add(s.scene_id);
let c = `---
ep_id: ep45_so_1089
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-20
---

# Ảnh tách lớp — ep45_so_1089

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ \`characters/char_chibi_2d_trong_3d.md\`. Tham chiếu: \`ref\` = \`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png\` (tờ nhân vật chuẩn của kênh), \`ref42 C1\` = \`episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C1.png\` (bố của ep42 — giữ cùng khuôn mặt, cùng áo), \`ref42 C2\` = \`episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C2.png\` (cậu bé của ep42), \`ref42 O1\` = \`episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/O1.png\` (tờ đồ vật). Tách: \`uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>\`.
>
> - **Bố, cậu bé** là nhân vật hư cấu (chuyện minh họa), không giống người thật — cùng gia đình với ep42.
> - **Đồ vật** không có mặt; giấy và bát để trống (không chữ, không số).
> - **Máy tự dựng, không cần vẽ:** mọi chữ số và phép tính (742, 247, 495, 594, 1089, 913, 581…), dấu "= ?", lịch bảy ô, con dấu BỐ THUA, nhãn "đầu", "cuối", "cách ≥ 2", "đảo", "lớn trừ bé", "cộng", dấu ✓, vở ô ly, bảng phấn, chữ RA SỐ MẤY?, chữ nhỏ "Chuyện minh họa".

`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · \`--parts ${ps.length}\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${[...(where[p[0]] ?? [])].join(', ')} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
const bgName = (s) => {
  if (s.asset.file) return `${s.notes.slice(0, 3)} ${IMG[s.asset.file.slice(13, -4)][0]}`;
  return s.template_props.math?.bg === 'chalk' ? 'Bảng phấn (dựng bằng mã)' : 'Vở ô ly — tờ giấy của bố (dựng bằng mã)';
};
const v = `# Bảng hình tiếng Việt — ep45_so_1089

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật (${sec(TOTAL)} giây). \`P..\` = nền vẽ bằng AI (vẽ sau G3; P03 dùng lại của ep33). Nhân vật và đồ vật vẽ riêng rồi tách nền (xem \`03_cast_prompts.md\`). Mọi chữ số, phép tính, con dấu, nhãn, lịch bảy ô do máy dựng — không để AI vẽ số.
>
> **Mốc đo:** cụm gây tò mò nghe trọn ở giây ${sec(WE('B01', 10))} · con dấu BỐ THUA giây ${sec(STAMP)} · câu đáng kể lại B08 từ giây ${sec(B.B08.start_frame)} · khung cuối nối về khung 0.

| Cảnh | Lúc | Dài | Lời đọc | Nền | Thấy gì trên hình |
|---|---|---|---|---|---|
${scenes.map((s) => `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '(giữ hình, không lời)'} | ${bgName(s)} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`).join('\n')}
`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', v);

const du = scenes.map((s) => s.duration_frames);
const used = new Set(T.map((r) => r[2]).filter(Boolean));
for (const k of Object.keys(IMG)) if (!used.has(k)) console.log('⚠ nền không dùng', k);
for (const [id, [, , ps]] of Object.entries(CAST)) for (const p of ps) if (!where[p[0]]) console.log('⚠ hình không dùng', id, p[0]);
console.log('cảnh', scenes.length, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0), '· chốt', sb.gate.status);
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), (s.asset.file ?? 'MÃ').slice(13, 16) || 'MÃ', s.voice_text);
