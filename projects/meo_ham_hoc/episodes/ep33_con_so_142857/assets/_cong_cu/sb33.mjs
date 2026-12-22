// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep33 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep33_con_so_142857/assets/_cong_cu/sb33.mjs
// Hình toán học (máy tính, dãy số, đèn kéo quân, vòng số dư, chat, vở, bảng) vẽ bằng mã: template_props.math (studio_remotion/src/templates/AnimMath.tsx).
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep33_con_so_142857/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const TOTAL = sb.audio.total_frames;

// ───── nền vẽ bằng AI (Codex, sau G3) ─────
const A = 'Create one image, vertical 9:16 portrait: a stylized 3D animated-film environment rendered like a modern colorful 3D video game (clean smooth simplified surfaces, vivid saturated colors, soft global illumination), matching the rendering style of the attached reference images.';
const Z = 'Keep the important content inside the central 80% of the width; keep the lowest 20% of the frame calm and simple. No people, no characters, no animals, no text, no letters, no numbers, no hieroglyphs, no symbols, no flags with symbols, no watermark, no logo, no blood.';
const NEG = 'people, characters, animals, text, letters, numbers, digits, hieroglyphs, carved symbols, inscriptions, flags with symbols, logos, watermark, photorealistic, blood';
// mã: [tên tiếng Việt, góc máy, nội dung]
const IMG = {
  P01_vach_kim_tu_thap: ['Vách đá trong lòng kim tự tháp, hai ngọn đuốc', 'frontal medium shot at eye level, slightly low', 'Inside an ancient Egyptian pyramid corridor: a wall of huge smooth sandy limestone blocks seen straight on, filling the frame. Across the wall at 21% to 33% of the frame height runs one wide band of especially smooth polished stone, completely EMPTY and evenly lit (a row of glowing numbers will be added there later). Two burning torches in simple bronze wall holders at 9% and 91% of the width, at 30% of the height, throw warm orange light and soft flickering shadows; fine dust floats in the air. The stone floor at the bottom is plain. Plain stone only: no carvings, no hieroglyphs, no symbols. Mysterious but inviting: warm amber light against deep brown shadows.'],
  P02_long_kim_tu_thap: ['Toàn cảnh gian phòng tối trong kim tự tháp', 'wide establishing shot, LOW camera angle, deep perspective', 'A vast dark chamber deep inside an ancient Egyptian pyramid: towering sloped limestone walls that step inward as they rise into darkness, a narrow shaft of dusty pale light falling from high above, three torches on the side walls, a smooth empty stone floor running toward the camera with an empty open area in the lower center (ready for an object to be added later). Plain stone only: no carvings, no hieroglyphs, no symbols. Dark, huge and silent, deep brown and cool teal shadows with warm torch highlights.'],
  P03_phong_khach_chu_nhat: ['Phòng khách sáng Chủ nhật, ghế sofa trống', 'medium shot, slightly high angle', 'A cozy modern Vietnamese apartment living room on a sunny lazy Sunday morning: a big soft mustard-yellow sofa in the center with two plump cushions, completely empty and ready for a character to lie on it later; a small round wooden coffee table with a glass of iced tea, a potted monstera plant, warm golden sunlight streaming through a window with light curtains, a few soft toys. Cheerful and relaxed. No calendar, no screens with content, no posters, no writing anywhere.'],
  P05_san_dem_trung_thu: ['Sân nhà đêm Trung thu, khoảng giữa trống cho đèn kéo quân', 'medium shot at eye level, shallow depth of field', 'A quiet Vietnamese courtyard at night during the Mid-Autumn Festival: softly blurred warm round paper lanterns hang far in the background as glowing bokeh, a big full moon high on the upper left, dark curved roof-tile silhouettes on the edges, a few potted plants. The whole center of the frame is an EMPTY dark open space (a large rotating paper lantern will be added there later). Deep indigo-blue night with warm orange and red highlights, magical and calm.'],
};
const bgPrompt = (k) => `${A} Camera: ${IMG[k][1]}. ${IMG[k][2]} ${Z}`;
const LIC = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu';

// ───── nhân vật tách lớp (Codex, sau G3) ─────
const STY = `VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.`;
const CUT = 'Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.';
const NC = 'Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.';
const HEAD1 = 'Create one image: a pose sheet of an original 2D cartoon character for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks) but draw this NEW character.';
const BE = 'THE STUDENT: a cheerful Vietnamese middle-school boy of about 12 today, warm light-tan skin, short messy black hair with a small cowlick, a plain white short-sleeved school shirt with a plain red neck scarf tied in front, navy-blue shorts, white sneakers. Generic face, no likeness of any real person.';
const CAST = {
  C1: ['Bạn học sinh (nằm sofa · nháy mắt)', 'ref', [['be_nam', 'nằm ườn nửa người, chống khuỷu tay, mắt tròn xoe ngạc nhiên'], ['be_nhay_mat', 'đứng, nháy một mắt, giơ ngón cái, tay kia chống hông']],
    `${HEAD1}\n${STY}\nThe character, the same in both poses — ${BE}\nPose 1: half-lying lazily as if on a sofa (do NOT draw the sofa), leaning back on one elbow with the legs stretched out to the RIGHT, the other hand resting on his belly, head turned toward the viewer, eyes wide and round with surprise, eyebrows high, mouth a small round "o" — surprised and secretly delighted. Pose 2: standing, front view, winking one eye with a cheeky confident grin, one mitten hand giving a thumbs-up at shoulder height, the other hand on his hip.\nDraw the 2 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
};

// ───── chữ số & hình dựng bằng mã ─────
const RES = '0,142857142857'; // máy tính hiện số hữu hạn (luật kịch bản G2)
const HL = (at) => ({start: 2, len: 6, at, color: 'rgba(255,214,74,0.35)'});
const WALL = (o = {}) => ({type: 'digits', text: '142857', at: [0.5, 0.35], size: 0.085, style: 'stone', flicker: true, z: 5, ...o}); // z 5: chữ khắc trên vách nằm SAU nhân vật (lớp nhân vật z 10+)
const STAMP = (o = {}) => ({type: 'stamp', text: 'LỜI ĐỒN', at: [0.77, 0.255], size: 0.024, rot: -12, ...o});
const PHONE = (o = {}) => ({type: 'phone', keys: '1÷7=', press: [-40, -36, -32, -28], result: RES, ...o});
const EQ = (parts, o = {}) => ({type: 'eq', parts, at: [0.5, 0.63], size: 0.045, style: 'card', ...o});
const C = (t, o = {}) => ({t, colorize: true, ...o});
const sx = (name, offset, gain) => ({name, offset_frames: offset, gain_db: gain});
const LANTERN = (o = {}) => ({type: 'ring', lantern: true, digits: '142857', at: [0.5, 0.35], r: 0.22, card: 0.12, front_glow: true, ...o});
const RINGF = (o = {}) => ({type: 'ring', digits: '142857', at: [0.5, 0.37], r: 0.19, card: 0.13, ...o});
const NODES = ['1', '3', '2', '6', '4', '5'];
const CHATB = [
  {text: '142857 là mật mã kim tự tháp!!!', b: 'B06', w: 0, side: 'l'},
  {text: 'Tìm thấy trong kim tự tháp đó', b: 'B06', w: 7, side: 'l'},
  {text: 'Nó chứng minh 1 tuần có 7 ngày!', b: 'B06', w: 14, side: 'l'},
  {text: 'Phòng nào? Vách nào?', b: 'B07', w: 0, side: 'r', d: 2},
];
const chatAt = (R, n) => CHATB.slice(0, n).map((c) => ({text: c.text, side: c.side, at: R(W(c.b, c.w)) + (c.d ?? 1)}));

// Mỗi dòng: [khối, từ bắt đầu (0 = đầu khối), nền AI | null, máy quay, (R, S) => props, tiếng [tên, lệch, dB] | null, chữ chính | null, ghi chú]
// R(khung tuyệt đối) = khung tính từ đầu cảnh.
const T = [
  // ── B01 · mở đầu
  ['B01', 0, 'P01_vach_kim_tu_thap', 'slow_zoom_in', (R) => ({
    math: {items: [WALL({lit: [0, 1, 2, 3, 4, 5].map((i) => [R(W('B01', 5)) + i, i])}), STAMP({from: -20}), PHONE({at: [0.5, 0.585], h: 0.3, hand: true, glow: true, press: [R(W('B01', 0)) - 1, R(W('B01', 1)), R(W('B01', 2)), R(W('B01', 2)) + 6], result_at: R(W('B01', 2)) + 8, hl: HL(R(W('B01', 5)))})]},
    sfx_extra: [sx('mouse_click', R(W('B01', 0)) - 1, -8), sx('mouse_click', R(W('B01', 1)), -8), sx('mouse_click', R(W('B01', 2)), -8), sx('mouse_click', R(W('B01', 2)) + 6, -6)],
  }), ['sparkle_pop', 37, -6], null, 'KHUNG 0: vách đá kim tự tháp có dòng 142857 phát sáng + con dấu LỜI ĐỒN; bàn tay chibi cầm điện thoại, ngón cái bấm 1 ÷ 7 = đúng nhịp lời đọc. Đúng chữ "mật mã": khối 142857 trên màn hình và dòng số trên vách cùng sáng [F1][F9]'],
  ['B01', 7, 'P02_long_kim_tu_thap', 'slow_zoom_out', () => ({
    math: {items: [PHONE({at: [0.5, 0.6], h: 0.22, glow: true, hl: HL(-20), scale: [[0, 2.1], [12, 1]]})]},
  }), ['whoosh_soft', 0, -8], null, 'G-TOÀN, máy lùi nhanh: gian phòng tối mênh mông, chiếc điện thoại sáng rực ở tiền cảnh [F9]'],
  // ── B02 · bấm thử
  ['B02', 0, null, 'static', (R) => ({
    math: {bg: 'dark', items: [PHONE({at: [0.5, 0.44], h: 0.56, hand: true, press: [R(W('B02', 1)), R(W('B02', 2)), R(W('B02', 2)) + 5, R(W('B02', 2)) + 11], result_at: R(W('B02', 2)) + 13})]},
    sfx_extra: [0, 1, 2, 3].map((i) => sx('mouse_click', [R(W('B02', 1)), R(W('B02', 2)), R(W('B02', 2)) + 5, R(W('B02', 2)) + 11][i], -7)),
  }), null, null, 'Lời rủ "Bấm thử đi": điện thoại quay về phía người xem, ngón cái bấm lại 1 ÷ 7 = thật nhanh [F1]'],
  ['B02', 3, null, 'slow_zoom_in', (R) => ({
    math: {bg: 'dark', items: [PHONE({at: [0.5, 0.64], h: 0.95, dim_keys: 0.3, colorize: true, lit: [[R(W('B02', 5)), 1], ...[7, 8, 9, 10, 11, 12].map((w, i) => [R(W('B02', w)), i + 2])]})]},
    sfx_extra: [7, 8, 9, 10, 11, 12].map((w) => sx('pop_soft', R(W('B02', w)), -12)),
  }), null, null, 'Cận màn hình kết quả: đọc tới đâu, chữ số sáng tới đó (dấu phẩy, rồi 1-4-2-8-5-7). Màn hình hiện số hữu hạn như máy thật, chữ số cuối mờ ở mép [F1]'],
  ['B02', 13, null, 'static', (R) => ({
    math: {bg: 'dark', items: [
      {type: 'stream', text: '142857', prefix: '0,', at: [0.06, 0.3], size: 0.06, n: 7, every: 5, from: R(W('B02', 13)), drift: 0.2},
      PHONE({at: [0.5, 0.55], h: 0.3, hl: HL(-20)}),
    ]},
  }), ['whoosh_fast', 2, -10], null, '"Cứ thế lặp lại mãi": các khối 142857 nối nhau chạy ra ngoài mép khung — phần lặp vẽ NGOÀI màn hình, màn hình vẫn là số hữu hạn [F1]'],
  ['B02', 18, 'P01_vach_kim_tu_thap', 'slow_zoom_in', (R) => ({
    bg_zoom: 1.12, bg_focus: [0.5, 0.35],
    math: {items: [WALL(), STAMP(), {type: 'digits', text: '142857', at: [0.5, 0.48], size: 0.085, style: 'glow', colorize: true, from: 0}, {type: 'check', at: [0.86, 0.415], size: 0.13, from: R(W('B02', 21))}]},
  }), ['ding_soft', 'B02:21', -6], null, 'Dãy trên màn hình đặt ngay dưới dòng số trên vách: khớp từng chữ, dấu ✓ đúng chữ "trong lời đồn" [F1][F9]'],
  // ── B03 · nhân hai
  ['B03', 0, null, 'slow_zoom_in', (R) => ({
    math: {bg: 'night', items: [{type: 'digits', text: '142857', at: [0.5, 0.3], size: 0.075, style: 'tile', colorize: true, stagger: 3, from: R(W('B03', 1))}, EQ([{t: '× 2', at: R(W('B03', 4))}], {at: [0.5, 0.46], size: 0.06})]},
  }), ['pop_soft', 'B03:4', -9], null, 'Sáu chữ số 142857 tách riêng thành sáu thẻ (mỗi chữ số một màu cố định); thẻ "× 2" bật ra đúng chữ "nhân hai" [F2]'],
  ['B03', 6, null, 'static', (R) => ({
    math: {bg: 'night', items: [RINGF({rot: [[0, 0], [R(W('B03', 6)), 0], [R(W('B03', 8)) + 4, 2]], front_glow: true}), EQ([C('142857'), {t: ' × 2 = '}, C('285714', {at: R(W('B03', 6))})])]},
  }), ['whoosh_soft', 0, -10], '142857 × 2 = 285714', 'Sáu thẻ xếp thành vòng tròn, vòng quay cho số 2 lên đầu: đọc theo chiều kim đồng hồ ra 285714; phép tính hiện bên dưới [F2]'],
  ['B03', 12, null, 'slow_zoom_out', (R) => ({
    math: {bg: 'night', items: [
      {type: 'digits', text: '142857', at: [0.5, 0.2], size: 0.06, style: 'tile', colorize: true},
      {type: 'digits', text: '285714', at: [0.5, 0.31], size: 0.06, style: 'tile', colorize: true},
      RINGF({at: [0.5, 0.54], r: 0.12, card: 0.09, rot: [[0, 2], [R(W('B03', 17)), 2], [R(W('B03', 19)) + 12, 8]]}),
    ]},
  }), null, null, 'Hai hàng thẻ cùng sáu màu, chỉ đổi chỗ; đúng chữ "xoay vòng" vòng thẻ nhỏ quay trọn một vòng [F2]'],
  // ── B04 · đèn kéo quân
  ['B04', 0, 'P05_san_dem_trung_thu', 'slow_zoom_in', (R) => {
    const m = [[1, 3, '428571', 7], [2, 4, '571428', 10], [3, 5, '714285', 11], [4, 6, '857142', 15]];
    const rot = [[0, 2]];
    for (const [w, , , k] of m) rot.push([R(W('B04', w)) - 2, rot.at(-1)[1]], [R(W('B04', w)) + 8, k]);
    return {
      math: {items: [LANTERN({rot}), ...m.map(([w, x, res], i) => ({...EQ([C('142857'), {t: ` × ${x} = `}, C(res)], {max_w: 0.76}), from: R(W('B04', w)), until: i < 3 ? R(W('B04', m[i + 1][0])) : 1e9, fade_in: false}))]},
      sfx_extra: m.map(([w]) => sx('clock_tick', R(W('B04', w)) + 8, -6)),
    };
  }, null, '× 3 · × 4 · × 5 · × 6', 'Vòng thẻ hóa thành chiếc đèn kéo quân giấy đỏ vàng, sáu hình nhân giữ đúng thứ tự 1-4-2-8-5-7. Mỗi phép nhân, đèn quay (mỗi lần số nấc khác nhau) tới hình nhân cầm chữ số đầu của kết quả; tiếng "tách" khi dừng [F2][F10]'],
  ['B04', 5, null, 'slow_zoom_in', (R) => ({
    math: {bg: 'night', items: [['1', '142857'], ['2', '285714'], ['3', '428571'], ['4', '571428'], ['5', '714285'], ['6', '857142']].map(([x, r], i) => EQ([{t: `× ${x}   `, c: '#FFD54A'}, C(r)], {style: 'plain', at: [0.5, 0.15 + i * 0.09], size: 0.05, from: R(W('B04', 5)) - 12 + i * 4}))},
  }), ['card_flip', 0, -10], null, '"Lần nào cũng thế": sáu kết quả xếp chồng, cùng sáu màu chỉ đổi chỗ — nhìn là thấy [F2]'],
  ['B04', 9, 'P05_san_dem_trung_thu', 'slow_zoom_in', (S) => ({math: {items: [LANTERN({rot: [[0, 15], [S.dur, 18]]})]}}), null, null, 'Đèn kéo quân quay chậm, sáu hình nhân giấy nối nhau đi vòng [F10]'],
  ['B04', 18, 'P05_san_dem_trung_thu', 'static', (R) => ({
    bg_zoom: 1.15, bg_focus: [0.5, 0.4],
    math: {items: [LANTERN({rot: [[0, 18], [R(W('B04', 19)) - 2, 18], [R(W('B04', 19)) + 5, 19], [R(W('B04', 21)) - 2, 19], [R(W('B04', 21)) + 5, 20]]})]},
    sfx_extra: [sx('clock_tick', R(W('B04', 19)) + 5, -6), sx('clock_tick', R(W('B04', 21)) + 5, -6)],
  }), null, null, '"Chỉ đổi người đứng trước": đèn nhích từng nấc, hình nhân đứng trước sáng lên [F10]'],
  // ── B05 · nhân bảy — khoảnh khắc mạnh nhất
  ['B05', 0, 'P05_san_dem_trung_thu', 'punch_in', (R, S) => ({
    math: {items: [LANTERN({rot: [[0, 20]], spin: [R(W('B05', 0)), S.dur, 2]}), EQ([C('142857'), {t: ' × 7 = '}, {t: '?', at: R(W('B05', 2)), c: '#D8392C'}], {max_w: 0.74})]},
  }), ['riser_soft', 0, -8], '142857 × 7 = ?', 'Đèn quay nhanh dần, nhòe đi; thẻ "× 7 = ?" [F3]'],
  ['B05', 3, 'P05_san_dem_trung_thu', 'slow_zoom_in', (R) => {
    const f = (w, d = 0) => R(W('B05', w)) + d;
    return {
      music: 'low',
      math: {items: [LANTERN({rot: [[0, 32]], flip9: [f(7), f(5), f(3), f(4), f(6), f(8)]}), EQ([C('142857'), {t: ' × 7 = '}, {t: '999999', at: f(8, 6), c: '#E0A800'}], {size: 0.05, max_w: 0.74})]},
      fx: [{kind: 'flash', from: f(8, 6), dur: 6, color: '#FFF3C8'}, {kind: 'rays', from: f(8, 6), dur: 60, at: [0.5, 0.35], color: '#FFE9A8'}],
      sfx_extra: [3, 4, 5, 6, 7, 8].map((w) => sx('card_flip', f(w), -15)).concat([sx('tada', f(8, 6), -9)]), // lật thẻ trùng tiếng "chín" → nhỏ để giọng hơn nền ≥ 8 dB (tron33.py)
    };
  }, null, '999999', 'KHOẢNH KHẮC MẠNH NHẤT: sáu thẻ lật thành 9 theo từng tiếng "chín" (ba tiếng, ngắt, ba tiếng), ánh sáng bùng; giữ khung 999999 trong khoảng lặng [F3]'],
  // ── B06 · lời đồn
  ['B06', 0, null, 'slow_zoom_in', (R) => ({
    math: {bg: 'dark', items: [{type: 'chat', at: [0.5, 0.41], h: 0.6, title: 'Nhóm lớp 7A', bubbles: chatAt(R, 2)}, STAMP({at: [0.79, 0.14], from: R(W('B06', 2))})]},
    sfx_extra: [sx('bubble_pop', R(W('B06', 0)) + 1, -9), sx('bubble_pop', R(W('B06', 7)) + 1, -9), sx('stamp_thud', R(W('B06', 2)), -6)],
  }), null, null, 'Khung chat chuyền tay (dựng bằng mã, nhóm lớp hư cấu, không tên thật, không logo): tin "mật mã kim tự tháp", "tìm thấy trong kim tự tháp"; con dấu LỜI ĐỒN đóng đúng chữ "đồn" [F9]'],
  ['B06', 13, null, 'static', (R) => ({
    math: {bg: 'dark', items: [{type: 'chat', at: [0.5, 0.41], h: 0.6, title: 'Nhóm lớp 7A', bubbles: chatAt(R, 3)}, STAMP({at: [0.79, 0.14]})]},
    sfx_extra: [sx('bubble_pop', R(W('B06', 14)) + 1, -9)],
  }), null, null, 'Tin thứ ba: "chứng minh 1 tuần có 7 ngày" [F9]'],
  ['B06', 23, 'P03_phong_khach_chu_nhat', 'slow_zoom_in', () => ({
    layers: [{file: 'assets/cast/be_nam.png', at: [0.55, 0.555], h: 0.25, bob: 'idle', shadow: false}],
    math: {items: [STAMP({at: [0.79, 0.14]})]},
  }), ['comic_pluck', 4, -8], null, 'Bạn học sinh nằm ườn trên sofa ngày Chủ nhật, ngẩng lên tròn mắt — câu buồn cười. Con dấu LỜI ĐỒN vẫn ở góc [F9]'],
  // ── B07 · lật tẩy
  ['B07', 0, null, 'static', (R) => ({
    math: {bg: 'dark', items: [{type: 'chat', at: [0.5, 0.41], h: 0.6, title: 'Nhóm lớp 7A', bubbles: chatAt(R, 4), typing: [R(W('B07', 2)), R(W('B07', 8)) - 4]}, STAMP({at: [0.79, 0.14]})]},
    sfx_extra: [sx('notify_ting', R(W('B07', 0)) + 2, -8)],
  }), null, null, 'Ai đó hỏi "Phòng nào? Vách nào?" → ba chấm nhấp nháy rồi tắt, không ai trả lời [F11]'],
  ['B07', 8, 'P01_vach_kim_tu_thap', 'slow_zoom_out', (R) => ({
    music: 'low',
    math: {items: [WALL({fade: [R(W('B07', 9)), 36]}), STAMP()]},
  }), ['whoosh_soft', 'B07:9', -10], null, 'Quay lại vách đá: dòng số chập chờn rồi tắt hẳn, vách trơn; chỉ còn con dấu LỜI ĐỒN (đổi so với gợi ý G2 — dấu phai → số phai — vì "chưa tài liệu nào ghi" dễ hiểu hơn khi số biến mất) [F11]'],
  // ── B08 · vì sao
  ['B08', 0, null, 'slow_zoom_in', (R) => ({
    caption_position: 'top', caption_instant: true,
    math: {bg: 'paper', items: [RINGF({at: [0.5, 0.42], r: 0.17, card: 0.11, rot: [[0, 0], [60, 3]]}), {type: 'label', text: '?', at: [0.5, 0.42], size: 0.08, color: '#D8392C', bg: 'rgba(255,253,246,0.95)', from: R(W('B08', 4))}]},
  }), ['paper_flip', 0, -10], 'TOÁN LỚP 7', 'Trang vở ô ly, vòng sáu thẻ quay chậm, dấu "?" giữa vòng; nhãn TOÁN LỚP 7 [F20]'],
  ['B08', 5, null, 'static', (R) => {
    const st = R(W('B08', 5));
    const at = [0, 6, 11, 16, 21, 26].map((d) => st + d);
    const L = ['10 : 7 = 1', '30 : 7 = 4', '20 : 7 = 2', '60 : 7 = 8', '40 : 7 = 5', '50 : 7 = 7'];
    const R2 = ['dư 3', 'dư 2', 'dư 6', 'dư 4', 'dư 5', 'dư 1'];
    return {
      caption_position: 'top', caption_instant: true,
      math: {bg: 'paper', items: [
        {type: 'lines', at: [0.16, 0.17], size: 0.038, gap: 1.42, style: 'ink', lines: L.map((t, i) => ({t, at: at[i]}))},
        {type: 'lines', at: [0.63, 0.17], size: 0.038, gap: 1.42, style: 'ink', lines: R2.map((t, i) => ({t, at: at[i], c: '#C62828'}))},
        EQ([{t: '1 : 7 = 0,'}, ...'142857'.split('').map((d, i) => C(d, {at: at[i]}))], {style: 'ink', at: [0.5, 0.62], size: 0.05}),
      ]},
    };
  }, ['pencil_scratch', 0, -8], 'TOÁN LỚP 7', 'Phép chia 1 : 7 viết dần NGAY theo lời: dòng đầu "10 : 7 = 1, dư 3" hiện tức thì, mỗi bước một số dư (đỏ) cho ra một chữ số của thương [F4]'],
  ['B08', 9, null, 'slow_zoom_in', (R) => {
    const a = R(W('B08', 11));
    const b = R(W('B08', 19)) + 4;
    return {
      math: {bg: 'paper', items: [{type: 'cycle', nodes: NODES, at: [0.5, 0.4], r: 0.25, from: 0, stagger: 4, run: [[a, 0], [b, 6]], outs: {style: 'ink', at: [0.5, 0.66], size: 0.045, prefix: '1 : 7 = 0,', digits: '142857', frames: [0, 1, 2, 3, 4, 5].map((i) => Math.round(a + ((i + 0.5) * (b - a)) / 6))}}]},
      sfx_extra: [sx('sparkle_pop', b, -8)],
    };
  }, null, null, 'Sáu số dư 1-3-2-6-4-5 xếp thành vòng tròn; chấm sáng chạy hết vòng rồi về lại số 1 đúng chữ "quay về một"; mỗi số dư đi qua cho ra một chữ số của 0,142857 [F4]'],
  ['B08', 21, null, 'static', (R) => ({
    math: {bg: 'paper', items: [{type: 'cycle', nodes: NODES, at: [0.5, 0.4], r: 0.25, from: -40, stagger: 0, run: [[R(W('B08', 28)), 2], [R(W('B08', 31)), 2]], start: {idx: 2, at: R(W('B08', 21)), label: '2 : 7', dir: [0, 0.17]}, outs: {style: 'ink', at: [0.5, 0.66], size: 0.045, prefix: '2 : 7 = 0,', digits: '', frames: []}}]},
  }), ['pop_soft', 0, -9], null, 'Phép chia 2 : 7 có mũi tên đỏ đi vào ĐÚNG vòng ấy ở số dư 2 [F4]'],
  ['B08', 31, null, 'static', (R) => {
    const ws = [33, 34, 35, 36, 37, 38].map((w) => R(W('B08', w)));
    return {
      math: {bg: 'paper', items: [
        {type: 'cycle', nodes: NODES, at: [0.5, 0.4], r: 0.25, from: -40, stagger: 0, run: [[0, 2], ...ws.map((f, i) => [f - 2, 3 + i])], start: {idx: 2, at: -40, label: '2 : 7', dir: [0, 0.17]}, outs: {style: 'ink', at: [0.5, 0.66], size: 0.045, prefix: '2 : 7 = 0,', digits: '285714', frames: ws, hl_at: ws[5] + 5}},
        EQ([C('142857'), {t: ' × 2 = '}, C('285714')], {at: [0.5, 0.13], size: 0.034, from: ws[0]}),
      ]},
      sfx_extra: [sx('ding_soft', ws[5] + 5, -7)],
    };
  }, null, null, 'Chấm sáng chạy vòng từ số dư 2, đọc tới đâu chữ số hiện tới đó: 0,285714 — khối lặp được đóng khung; phép tính 142857 × 2 = 285714 của đoạn trước hiện ở trên để thấy khớp [F4][F2]'],
  // ── B09 · vì sao ra 999999
  ['B09', 0, null, 'slow_zoom_in', (R) => ({
    math: {bg: 'chalk', items: [EQ([{t: '142857 × 7 = '}, {t: '999999', c: '#FFE066'}], {style: 'chalk', at: [0.5, 0.3], size: 0.055, max_w: 0.8}), {type: 'label', text: 'Vì sao?', at: [0.5, 0.46], size: 0.05, color: '#FFE066', bg: 'rgba(0,0,0,0)', from: R(W('B09', 4))}]},
  }), ['chalk_write', 0, -9], null, 'Bảng phấn: 142857 × 7 = 999999, chữ "Vì sao?" [F3]'],
  ['B09', 7, null, 'static', (R) => {
    const d = [8, 9, 10, 11, 12, 13].map((w) => R(W('B09', w)));
    const n = [16, 17, 18, 19, 20, 21].map((w) => R(W('B09', w)));
    return {
      math: {bg: 'chalk', items: [
        EQ('142857'.split('').map((x, i) => C(x, {at: d[i]})), {style: 'chalk', at: [0.5, 0.29], size: 0.068}),
        EQ([{t: '= ', at: R(W('B09', 14))}, ...n.map((f) => ({t: '9', at: f, c: '#FFE066'}))], {style: 'chalk', at: [0.5, 0.43], size: 0.068}),
      ]},
      sfx_extra: [sx('chalk_write', d[0], -9), sx('chalk_write', n[0], -9)],
    };
  }, null, null, 'Phấn viết theo đúng thứ tự lời đọc: 142857 (từng chữ số), "= 999999" (từng số 9); vế ": 7" hiện ở cảnh sau, đúng chữ "chia bảy" [F5]'],
  ['B09', 22, 'P05_san_dem_trung_thu', 'slow_zoom_out', (R) => ({
    math: {items: [LANTERN({rot: [[0, 32]], flip9: [-30, -30, -30, -30, -30, -30], unflip_at: R(W('B09', 22)) + 4}), EQ([C('142857'), {t: ' = 999999 : 7'}], {at: [0.5, 0.63], size: 0.042})]},
    sfx_extra: [sx('card_flip', R(W('B09', 22)) + 4, -8)],
  }), null, '142857 = 999999 : 7', 'Đúng chữ "chia bảy": sáu thẻ 9 trên đèn kéo quân lật về 1-4-2-8-5-7 [F5]'],
  // ── B10 · kết
  ['B10', 0, 'P01_vach_kim_tu_thap', 'slow_zoom_in', (R) => ({
    bg_blur: 4,
    layers: [{file: 'assets/cast/be_nhay_mat.png', at: [0.3, 0.71], h: 0.42, bob: 'idle', shadow: true}],
    math: {items: [WALL({fade: [R(W('B10', 5)), 20]}), PHONE({at: [0.73, 0.56], h: 0.27, glow: true, hl: HL(R(W('B10', 9)))})]},
  }), ['memory_chime', 0, -10], null, 'CÂU ĐÁNG KỂ LẠI. Bạn học sinh nháy mắt giơ ngón cái trước vách đá; đúng chữ "chỉ là" dòng số trên vách tắt, còn khối 142857 trên điện thoại sáng lên ở chữ "lặp" [F1][F9]'],
  ['B10', 11, 'P01_vach_kim_tu_thap', 'static', (R) => ({
    math: {items: [WALL(), PHONE({at: [0.5, 0.585], h: 0.3, hand: true, glow: true, hl: HL(-20)}), EQ([{t: '1 ÷ 7 = 0,('}, C('142857'), {t: ')'}], {at: [0.5, 0.13], size: 0.04, from: 0})]},
  }), ['ding_soft', 2, -8], '1 ÷ 7 = 0,(142857)', 'Khung cuối giống khung 0 (vách + điện thoại trong tay) để vòng lại khi Short phát lặp; dòng 1 ÷ 7 = 0,(142857) — cách ghi số thập phân vô hạn tuần hoàn của Toán 7 [F1][F20]'],
];

const CHAP = {B01: 'Bấm máy', B02: 'Bấm máy', B03: 'Đèn kéo quân', B04: 'Đèn kéo quân', B05: 'Đèn kéo quân', B06: 'Lời đồn', B07: 'Lời đồn', B08: 'Vì sao', B09: 'Vì sao', B10: 'Kết'};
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
  R.dur = dur;
  const tp = {subtitle_y: 0.76, ...fn(R, {dur})};
  const off = sfx ? (typeof sfx[1] === 'string' ? R(W(...sfx[1].split(':').map((x, k) => (k ? Number(x) : x)))) : sfx[1]) : 0;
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
    asset: img
      ? {kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: fs.existsSync(`${D}assets/broll/${img}.png`) ? 'generated' : 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: LIC}
      : {kind: 'text_only', generator: 'none', file: null, status: 'approved', negative_prompt: null, aspect_ratio: '9:16', source_license: 'Dựng bằng mã (Remotion) — kênh sở hữu'},
    camera_motion: cam,
    sfx_cue: sfx ? {name: sfx[0], offset_frames: off, gain_db: sfx[2]} : null,
    transition_in: 'cut',
    notes: `${img ? img.slice(0, 3) : 'MÃ'} · ${note}`,
  };
});
// on_screen_text đã nằm trong hình (phép tính dựng bằng mã) → không thêm hộp chữ trùng; chỉ giữ hộp chữ cho cảnh có caption_position
for (const s of scenes) if (s.on_screen_text && !s.template_props.caption_position) s.template_props.caption_hidden = true;

sb.scenes = scenes;
// nhạc nền ghép đúng mốc hình bằng am33.py (sau G3); mức như ep30/ep31
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, {music_file: 'assets/music/bed.wav', music_gain_db: 4});
// chạy lại file này = storyboard đổi → chốt G3 trở về review (luật 4 mục 4 STUDIO_RULES)
const nAi = new Set(T.map((r) => r[2]).filter(Boolean)).size;
const nCode = scenes.filter((s) => !s.asset.file).length;
sb.gate = {
  gate: 'G3',
  status: 'review',
  approved_by: null,
  approved_at: null,
  notes: `Claude 2026-12-16: ${scenes.length} cảnh · ${TOTAL} khung = ${(TOTAL / 30).toFixed(2).replace('.', ',')} giây · timing measured (giọng Tony Hoang eleven_v4 đo thật, B02 lượt seed 11, các khối khác seed 104). Mở đầu: cụm gây tò mò "Một chia bảy mà ra mật mã kim tự tháp ư?" nói từ khung 3 đến khung ~75 (xong ở giây 2,50, đo bằng words[]); khung 0 = vách đá có dòng 142857 + con dấu LỜI ĐỒN + điện thoại trong tay. Cần vẽ sau G3 (Codex): ${nAi} nền (P01 vách kim tự tháp, P02 lòng kim tự tháp, P03 phòng khách Chủ nhật, P05 sân đêm Trung thu) + 1 tờ nhân vật 2 tư thế (be_nam, be_nhay_mat). ${nCode} cảnh dựng hoàn toàn bằng mã (khuôn mới studio_remotion/src/templates/AnimMath.tsx: máy tính, dãy số, đèn kéo quân, vòng số dư, khung chat, vở, bảng phấn — chữ số do máy vẽ nên luôn đúng). Đổi so với gợi ý hình ở G2: S020 cho dòng số trên vách tắt dần (thay vì con dấu phai). 18 tiếng động dùng lại từ ep24/25/26/30/32; nhạc nền làm sau G3. Khai báo nội dung tổng hợp: Có (giọng AI + hình AI). Ảnh kiểm: renders/stills/. Còn 2 cảnh báo validate giữ có lý do: anim_scene lặp (cả kênh dùng anim_scene, đổi hình bằng nội dung), cảnh cuối không phải outro (Short không có outro).`,
};
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── tờ tư thế ─────
const where = {};
for (const s of scenes) for (const l of s.template_props.layers ?? []) (where[l.file.slice(12, -4)] ??= new Set()).add(s.scene_id);
let c = `---
ep_id: ep33_con_so_142857
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-16
---

# Ảnh tách lớp — ep33_con_so_142857

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ \`characters/char_chibi_2d_trong_3d.md\`. Tham chiếu \`ref\` = \`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png\`. Tách: \`uv run pipelines/cutout.py assets/cast/_goc/C1.png --out assets/cast/_tach --split --parts 2\`.
>
> - **Bạn học sinh** là nhân vật hư cấu (cậu bé lớp 7 ngày nay), áo sơ mi trắng, khăn quàng đỏ, quần soóc xanh. Không giống người thật.
> - **Máy tự dựng, không cần vẽ:** điện thoại máy tính (giao diện tự vẽ, không logo hãng), bàn tay cầm máy, dãy số, đèn kéo quân và sáu hình nhân giấy, vòng số dư, khung chat, vở ô ly, bảng phấn (\`studio_remotion/src/templates/AnimMath.tsx\`).

`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · \`--parts ${ps.length}\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${[...(where[p[0]] ?? [])].join(', ')} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
const v = `# Bảng hình tiếng Việt — ep33_con_so_142857

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật. \`P..\` = nền vẽ bằng AI (vẽ sau G3), \`MÃ\` = máy dựng bằng mã, không tốn lượt vẽ.

| Cảnh | Lúc | Dài | Lời đọc | Nền | Thấy gì trên hình |
|---|---|---|---|---|---|
${scenes.map((s) => `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '*(không lời)*'} | ${s.asset.file ? `${s.notes.slice(0, 3)} ${IMG[s.asset.file.slice(13, -4)][0]}` : 'MÃ'} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`).join('\n')}
`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', v);

const du = scenes.map((s) => s.duration_frames);
const used = new Set(T.map((r) => r[2]).filter(Boolean));
for (const k of Object.keys(IMG)) if (!used.has(k)) console.log('⚠ nền không dùng', k);
console.log('cảnh', scenes.length, '· nền AI', used.size, '· cảnh dựng bằng mã', scenes.filter((s) => !s.asset.file).length, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0));
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), (s.asset.file ? s.asset.file.slice(13, 16) : 'MÃ').padEnd(4), s.voice_text);
