// Dựng 03_storyboard.json, 03_cast_prompts.md, 03_bang_hinh_tieng_viet.md của ep46 từ mốc từng từ của giọng đọc.
// Chạy từ gốc xưởng: node projects/meo_ham_hoc/episodes/ep46_on_thi_tu_hoi/assets/_cong_cu/sb46.mjs
// Khuôn: ep45 (sb45.mjs). Nền phòng khách P03 dùng lại (ep33/ep42); nhân vật/đồ vật 2D tách lớp vẽ bằng Codex SAU G3;
// thẻ NGÔ QUYỀN và CỌC cắt từ ảnh đã vẽ của ep21 (không vẽ mới); mọi chữ, số, bộ đếm, dấu ✓ ✗, con dấu, lịch bảy ô,
// thẻ "?", cột số liệu 61% / 40% và thước đo tự tin dựng bằng mã (template_props.math — studio_remotion/src/templates/AnimMath.tsx).
// Chạy lại khi G3 đã duyệt: giữ chốt (đặt LAI_REVIEW=1 nếu nội dung cảnh đổi). Tọa độ nhân vật trên nền đặt tạm —
// đo lại trên ảnh thật sau khi vẽ (skill 05), như ep42, ep45.
import fs from 'node:fs';
const D = 'projects/meo_ham_hoc/episodes/ep46_on_thi_tu_hoi/';
const sb = JSON.parse(fs.readFileSync(D + '03_storyboard.json', 'utf8'));
const tm = JSON.parse(fs.readFileSync(D + 'audio_timing.json', 'utf8'));
const B = Object.fromEntries(tm.blocks.map((b) => [b.block_id, b]));
const W = (bl, i) => B[bl].words[i].start_frame; // khung tuyệt đối của từ thứ i
const WE = (bl, i) => B[bl].words[i].end_frame;
const TOTAL = tm.total_frames;
// kiểm thứ tự từ: chỉ số từ trong bảng T dựa trên cách tách này — giọng đổi thì báo ngay
const EXPECT = {B01: 20, B02: 19, B03: 7, B04: 14, B05: 9, B06: 11, B07: 16, B08: 28, B09: 10};
for (const [k, n] of Object.entries(EXPECT)) if (B[k].words.length !== n) throw new Error(`${k}: ${B[k].words.length} từ, cần ${n} — sửa chỉ số từ trong bảng T`);
const STAMP = W('B03', 5) + 3; // con dấu THUA đập xuống tờ em đúng lúc đọc "anh thắng" — trước giây 10

// ───── nền ─────
const NEG = 'people, human characters, animals, text, letters, numbers, digits, labels with writing, screen content, logos, watermark, photorealistic, blood';
const IMG = {P03_phong_khach_chu_nhat: ['Phòng khách, ghế sofa vàng, bàn trà tròn (dùng lại nền ep33/ep42)', '—', '(Không vẽ — chép từ ep42_meo_nho_cung_dien/assets/broll/P03_phong_khach_chu_nhat.png)']};
const P03_GOC = (() => {
  const s33 = JSON.parse(fs.readFileSync('projects/meo_ham_hoc/episodes/ep33_con_so_142857/03_storyboard.json', 'utf8'));
  return s33.scenes.find((s) => s.asset.file?.includes('P03_')).visual_asset_prompt;
})();
const bgPrompt = () => `[Dùng lại ảnh đã vẽ của ep33 (bản chép ở ep42) — không vẽ lại] ${P03_GOC}`;
const LIC33 = 'Tự tạo bằng AI (ChatGPT image qua Codex) — kênh sở hữu (dùng lại nền ep33/ep42)';
const LIC_MA = 'Dựng bằng mã (Remotion) — kênh sở hữu';

// ───── nhân vật & đồ vật tách lớp (Codex, sau G3) — khối phong cách chép nguyên văn từ characters/char_chibi_2d_trong_3d.md (như sb42, sb45) ─────
const STY = `VERY SIMPLE flat 2D style for vertical Vietnamese history videos. Flat solid colors, thick uniform dark-brown outlines, no shading, very few details.
PROPORTIONS ARE THE KEY: chibi stick-figure proportions — the round HEAD is as big as the whole body below it (head about half of the total height); the body is a small simple costume shape of the character's era; the arms and legs are thin dark single-line noodle limbs like a stick figure (no muscles, no knees drawn), ending in small round mitten hands with a tiny thumb and tiny oval feet.
FACE: minimal and expressive — two round white eyes with small black dot pupils, short thick dark eyebrows that carry the emotion, a tiny curved nose line, a simple line mouth, and TWO SMALL SOFT VERMILION-RED BLUSH MARKS on the cheeks (the channel's signature). Each character has their OWN warm skin tone — never white.`;
const CUT = 'Isolated on a solid flat pure magenta (#FF00FF) background, no ground, no cast shadow, wide clear magenta gaps between poses, 16:9 horizontal.';
const NC = 'Avoid: realistic or normal human proportions, long detailed legs and arms, muscles, pure white faces, capsule or pill-shaped bodies, 3D rendering, realistic humans, likeness of a real person or of any portrait photo, exaggerated ethnic features, anime style, magenta or pink on the characters, text, letters, numbers, flags with symbols, watermark, logo, extra fingers, blood, wounds.';
const HEAD = 'Create one image: a pose sheet of original 2D cartoon characters for a vertical Vietnamese educational video. Match the drawing style of the attached reference sheets exactly (head size, outline, flat colors, noodle limbs, the small soft vermilion-red blush marks on the cheeks).';
const BO = 'THE FATHER: the SAME friendly Vietnamese dad as in attached reference sheet 2 (same face, same short neat black hair, same warm medium-tan skin, same plain light-blue short-sleeved polo shirt with no logo, grey trousers, dark slippers), about 40. Generic face, no likeness of any real person.';
const ANH = 'THE BIG BROTHER: the SAME Vietnamese teenage boy as pose 3 of attached reference sheet 2 (same face, same short black hair neatly swept to one side, same thin round glasses, same warm tan skin, same plain green hoodie with no logo and grey shorts), about 16, taller than his little brother. Generic face, no likeness of any real person.';
const BE = 'THE LITTLE BROTHER: the SAME cheerful boy as in attached reference sheet 2 (same face, same short messy black hair with a small cowlick, same light-tan skin, same plain orange T-shirt and navy-blue shorts, bare feet), about 10 years old.';
const ENV = 'a big plain red envelope (a Vietnamese lucky-money envelope) with a thin gold border and NO writing, NO characters, NO pattern';
const OBJ = `Create one image: a sticker sheet of objects for a vertical Vietnamese educational video, in the SAME flat 2D style as the attached reference sheet: flat solid colors, thick uniform dark-brown outlines, no shading, very few details, chunky and instantly recognizable at a small size. The objects have NO faces. Each object drawn LARGE, complete and separate, arranged in one row of 3 with wide clear gaps.
${CUT.replace('between poses', 'between objects')}
Avoid: text, letters, numbers or writing on any object (pages and covers are plain blank), logos, brand marks, magenta or pink on the objects, 3D rendering, photorealism, shadows.`;
// id: [tên tiếng Việt, tham chiếu, [[file, mô tả]…], prompt]
const CAST = {
  C1: ['Bố (giơ bao lì xì · giật lại · trao lì xì)', 'ref, ref42 C1', [['bo_gio_li_xi', 'đứng, giơ cao bao lì xì đỏ, cười trêu'], ['bo_giat', 'đứng, ôm chặt bao lì xì vào ngực, ngón trỏ lắc "chưa đâu"'], ['bo_trao', 'đứng, hai tay chìa bao lì xì ra phía trước, cười tự hào']],
    `${HEAD}\n${STY}\nThe character, the same in all three poses — ${BO}\nPose 1: STANDING, front view, one arm raised high holding ${ENV} above his head, the other hand on his hip, a playful teasing grin, one eyebrow raised. Pose 2: STANDING, front view, hugging the SAME red envelope tightly against his chest with one arm, the other hand raised with the index finger up wagging "not yet", a comic fake-stern face (eyebrows pulled down, lips pursed). Pose 3: STANDING, front three-quarter view facing RIGHT, holding the SAME red envelope out in front of him with both hands as if giving it to someone, a warm proud smile.\nDraw the 3 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C2: ['Anh trai (lật sách · với tay · vồ hụt · ôm đầu)', 'ref, ref42 C3', [['anh_lat_sach', 'đứng, hai tay giơ quyển sách mở sát mặt, đọc chăm chú, trang sách lật vù vù'], ['anh_voi', 'chồm tới, một tay vươn dài sang phải, cười hí hửng'], ['anh_hut', 'tay nắm vào khoảng không, mặt ngơ ngác'], ['anh_om_dau', 'hai tay ôm đầu, mắt nhắm tịt, miệng há kêu trời']],
    `${HEAD}\n${STY}\nThe character, the same in all four poses — ${ANH}\nPose 1: STANDING, front three-quarter view facing RIGHT, holding a WIDE-OPEN book with a plain blue cover up in both hands close to his face, eyes wide and focused on the pages, a few short motion lines at the page edges as if he is flipping pages very fast, a small sweat drop; the pages are blank (no writing). Pose 2: STANDING and leaning forward, front three-quarter view facing RIGHT, one arm stretched far out to the right with the mitten hand open (reaching for a prize), a smug greedy grin, the closed blue book tucked under his other arm. Pose 3: the same lean facing RIGHT, the outstretched hand now closed into a fist around NOTHING (he grabbed empty air), frozen, dazed face: small dot eyes, mouth a small round o, one sweat drop. Pose 4: STANDING, front view, both mitten hands clutching the sides of his head, eyes squeezed shut, mouth wide open wailing in comic despair.\nDraw the 4 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  C3: ['Cậu em (sách gập làm bảng kê · sách úp trên đầu · giơ lì xì · chìa giấy bút)', 'ref, ref42 C2', [['em_gap_sach', 'đứng, ôm quyển sách đã gập làm bảng kê, tờ giấy trắng trên bìa, tay kia cầm bút, cười tự tin'], ['em_sach_dau', 'quyển sách úp trên đầu như mái nhà, cau mày viết lên tờ giấy trắng'], ['em_gio_li_xi', 'giơ cao bao lì xì đỏ bằng hai tay, reo to'], ['em_chia_giay', 'nhìn thẳng người xem, chìa tờ giấy trắng và cây bút về phía máy']],
    `${HEAD}\n${STY}\nThe character, the same in all four poses — ${BE}\nPose 1: STANDING, front three-quarter view facing LEFT, holding a CLOSED book with a plain blue cover flat against his chest like a clipboard, with a blank white sheet of paper lying on top of the closed book, the other hand holding a blue ballpoint pen up like a pointer, a calm confident little smile; the paper is completely blank. Pose 2: STANDING, front view, the SAME blue book opened and placed FACE-DOWN on top of his head like a little tent roof (pages hidden), holding a blank white sheet of paper at chest height in one hand and writing on it with a blue pen in the other hand, frowning hard in concentration, the tip of his tongue out; the paper is completely blank. Pose 3: STANDING on tiptoe, front view, raising ${ENV} high above his head with both hands, mouth wide open cheering, eyes happy curves. Pose 4: STANDING, front view facing the viewer directly, both arms stretched toward the viewer, one mitten hand holding out a blank white sheet of paper and the other holding out a blue pen, a warm slightly smug little smile, eyebrows raised as if asking a question; the paper is completely blank.\nDraw the 4 poses side by side, evenly spaced, each complete and LARGE.\n${CUT}\n${NC}`],
  O1: ['Đồ vật (sách mở · sách gập có bút · ngón cái)', 'ref42 O1', [['sach_mo', 'quyển sách mở đứng, trang trắng'], ['sach_gap_but', 'quyển sách gập, cây bút nằm trên bìa'], ['ngon_cai', 'bàn tay tròn giơ ngón cái']],
    `${OBJ}\nLeft to right: a WIDE-OPEN book standing upright facing the viewer, plain blue cover, both pages completely blank; the SAME blue book CLOSED, lying flat seen from a slight high angle, with a blue ballpoint pen lying diagonally on top of its cover; a single round cartoon mitten hand (warm medium-tan skin, dark-brown outline) giving a thumbs-up, with a short light-blue sleeve cuff.`],
};

// ───── tiện ích ─────
const F = (n) => `assets/cast/${n}.png`;
const HS = (n, base) => { try { const b = fs.readFileSync(D + F(n)); const a = b.readUInt32BE(16) / b.readUInt32BE(20); return +(base / Math.max(1, a)).toFixed(4); } catch { return base; } };
const NOTE = {source_note: 'Chuyện minh họa', source_note_y: 0.075, source_note_size: 26};
const sx = (name, offset, gain) => ({name, offset_frames: offset, gain_db: gain});
const RED = '#D8392C';
const GOLD = '#FFD54A';
const INKC = '#1F3A93';
const GREEN = '#2FB86B';
const ORANGE = '#E8833A';
const LAV = '#A893DB';
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((t, i) => ({top: t, bottom: '', c: i === 6 ? RED : '#1B1F27'}));

// bố cục phòng khách P03 (đo trên ảnh thật ở ep45): mặt ghế sofa ~0,52 (x 0,12–0,85); bàn trà tròn y ~0,55–0,60, x 0,13–0,50.
// Ba người đứng trước sofa, chân trên dải 0,68–0,72 (trên dải phụ đề 0,76): anh trái, bố giữa (lùi sau), em phải.
const POS = {anh: [0.22, 0.72, 0.31], bo: [0.5, 0.69, 0.34], em: [0.8, 0.72, 0.26]}; // [x chân, y chân, chiều cao]
const L = (who, file, o = {}) => ({file: F(file), at: [POS[who][0], POS[who][1]], h: POS[who][2], bob: 'idle', z: who === 'bo' ? 2 : 4, ...o});
// dấu "?" bay trên bao lì xì bố đang giơ (đặt tạm cạnh tay giơ — đo lại sau khi vẽ)
const QLX = (x, y, size = 0.03, o = {}) => ({type: 'eq', parts: [{t: '?', c: RED}], at: [x, y], size, style: 'card', from: -20, z: 40, ...o});
// điểm (u, v) trên ảnh một lớp (0–1, v từ đỉnh ảnh) → tọa độ khung, theo điểm chân at và chiều cao h của lớp
const ASP = (n) => { try { const b = fs.readFileSync(D + F(n)); return b.readUInt32BE(16) / b.readUInt32BE(20); } catch { return 0.65; } };
const PT = (n, at, h, u, v) => [+(at[0] + ((u - 0.5) * h * ASP(n) * 1920) / 1080).toFixed(4), +(at[1] - (1 - v) * h).toFixed(4)];
// dấu "?" lơ lửng ngay trên bao lì xì bố đang giơ (bao ở u 0,6–0,98, v 0,02–0,3 của ảnh bo_gio_li_xi — đo 2026-12-21)
const QLXB = (at, h, size, o) => { const [x, y] = PT('bo_gio_li_xi', at, h, 0.8, -0.07); return QLX(x, y, size, o); };
const CAM0 = [[0, 1.1, 0.5, 0.47]]; // khung 0 và khung cuối cùng một góc máy → xem lại nối liền
// bộ đếm lần đọc của anh: chạy 1 → 14 từ khung a tới khung b (tính từ đầu cảnh)
const COUNTER = (a, b, x, y, keep = 999) => Array.from({length: 14}, (_, i) => {
  const from = i === 0 ? -20 : Math.round(a + ((b - a) * i) / 13); // khung 0 đã thấy "1 lần đọc"
  const last = i === 13;
  return {type: 'label', text: `${i + 1} lần đọc`, at: [x, y], size: last ? 0.03 : 0.026, color: '#FFFFFF', bg: last ? RED : INKC, from, until: last ? keep : Math.round(a + ((b - a) * (i + 1)) / 13), z: 60};
});
// ba thẻ ghi nhớ (B02, B06, B09 cùng vị trí): x tâm, y tâm, cạnh thẻ ảnh (phần H)
const CX = [0.19, 0.5, 0.81];
const CY = 0.37;
const CARD_H = 0.155;
const CARD = (k, o = {}) => ({file: F(k === 0 ? 'the_ngo_quyen' : 'the_coc'), at: [CX[k === 0 ? 0 : 2], CY + CARD_H / 2], h: CARD_H, card: true, bob: 'none', shadow: false, z: 20, ...o});
const C938 = (o = {}) => ({type: 'eq', parts: [{t: '938', c: RED}], at: [CX[1], CY], size: 0.07, style: 'card', z: 30, ...o});
const CLAB = (k, o = {}) => ({type: 'label', text: ['NGÔ QUYỀN', 'NĂM 938', 'CỌC'][k], at: [CX[k], CY + CARD_H / 2 + 0.035], size: 0.026, color: '#FFFFFF', bg: [INKC, RED, '#7A4A1E'][k], z: 35, ...o});
const QCARD = (k, o = {}) => ({type: 'eq', parts: [{t: '?', c: RED}], at: [CX[k], CY], size: 0.085, style: 'card', z: 30, ...o});
const QMINI = {type: 'eq', parts: [{t: '? ? ?', c: RED}], at: [0.86, 0.055], size: 0.02, style: 'card', from: -20, z: 90};
// bảng nghiên cứu (B07–B08): hai cột — trái tự viết lại (sách gập + bút), phải chỉ đọc lại (sách mở)
const RX = [0.3, 0.7];
const BASE = 0.64;
const BAR_H = 0.2;
const STUDY = (o = {}) => [
  {type: 'label', text: 'Nghiên cứu 2006 · 180 sinh viên Mỹ', at: [0.5, 0.12], size: 0.026, color: '#FFFFFF', bg: INKC, from: o.t ?? -20, z: 50},
  {type: 'label', text: 'học một đoạn văn khoa học', at: [0.5, 0.163], size: 0.02, color: '#FFFFFF', bg: '#55607A', from: o.t ?? -20, z: 50},
  {type: 'label', text: 'tự viết lại', at: [RX[0], 0.325], size: 0.025, color: '#FFFFFF', bg: GREEN, from: o.t ?? -20, z: 50},
  {type: 'label', text: 'chỉ đọc lại', at: [RX[1], 0.325], size: 0.025, color: '#FFFFFF', bg: ORANGE, from: o.t ?? -20, z: 50},
];
const ICONS = (t = 0, o = {}) => [
  {file: F('sach_gap_but'), at: [RX[0], 0.3], h: HS('sach_gap_but', 0.09), bob: 'none', shadow: false, z: 5, enter: 'pop', enter_at: t, ...o},
  {file: F('sach_mo'), at: [RX[1], 0.3], h: HS('sach_mo', 0.09), bob: 'none', shadow: false, z: 5, enter: 'pop', enter_at: t + 3, ...o},
];
const CONF = (at0, at1, o = {}) => ({type: 'bars', at: [0.5, BASE], w: 0.8, h: BAR_H, max: 7, unit: '', decimals: 1, size: 0.034, bar_w: 0.5, z: 40,
  bars: [{v: 4.0, c: LAV, at: at0, text: '4,0 / 7'}, {v: 4.8, c: LAV, at: at1, text: '4,8 / 7'}], ...o});
const CONF_TAG = (from, o = {}) => ({type: 'label', text: 'tự đoán: 1 tuần sau nhớ được', at: [0.5, 0.375], size: 0.022, color: '#FFFFFF', bg: '#6B5BA8', from, z: 50, ...o});
const MEM = (a0, a1, o = {}) => ({type: 'bars', at: [0.5, BASE], w: 0.8, h: BAR_H, max: 100, size: 0.05, bar_w: 0.5, z: 41,
  bars: [{v: 61, c: GREEN, at: a0}, {v: 40, c: ORANGE, at: a1}], ...o});
const MEM_TAG = (from) => ({type: 'label', text: '% số ý nhớ được · sau một tuần', at: [0.5, 0.375], size: 0.023, color: '#FFFFFF', bg: '#1B1F27', from, z: 50});

// Mỗi dòng: [khối, từ bắt đầu (0 = đầu khối), nền | null (dựng bằng mã), máy quay, (R, S) => props, tiếng [tên, lệch, dB] | null, chữ chính | null, ghi chú, khung bắt đầu (tùy chọn)]
// R(khung tuyệt đối) = khung tính từ đầu cảnh; S.dur = số khung của cảnh.
const T = [
  // ── B01 · cuộc thi
  ['B01', 0, 'P03_phong_khach_chu_nhat', 'static', (R, S) => ({
    ...NOTE,
    cam: CAM0,
    layers: [
      L('anh', 'anh_lat_sach'),
      L('bo', 'bo_gio_li_xi', {bob: 'float'}),
      L('em', 'em_gap_sach'),
    ],
    math: {items: [
      QLXB([POS.bo[0], POS.bo[1]], POS.bo[2], 0.03),
      ...COUNTER(0, R(W('B01', 7)), 0.25, POS.anh[1] - POS.anh[2] - 0.035),
      {type: 'label', text: 'gấp sách', at: [POS.em[0], POS.em[1] - POS.em[2] - 0.035], size: 0.026, color: '#FFFFFF', bg: GREEN, from: -20, z: 60},
    ]},
    sfx_extra: [0, 1, 2, 3].map((k) => sx('lat_trang', Math.round((R(W('B01', 7)) * k) / 4), -16)),
  }), ['papers_flutter', 0, -12], '14 lần · gấp sách', 'KHUNG 0 (đủ ba thứ): bố đứng giữa giơ bao lì xì đỏ, dấu "?" đỏ trên bao; anh trai bên trái lật sách vù vù, bộ đếm trên đầu chạy 1 → "14 lần đọc" (đỏ) đúng lúc đọc "mười bốn"; cậu em bên phải ôm quyển sách đã gập làm bảng kê, tờ giấy trắng và cây bút, nhãn xanh "gấp sách" (không hiện số lần đọc của em). Chữ nhỏ cố định "Chuyện minh họa" ở trên'],
  ['B01', 9, 'P03_phong_khach_chu_nhat', 'punch_in', (R) => ({
    ...NOTE,
    bg_zoom: 1.5, bg_focus: [0.7, 0.5], bg_blur: 7,
    layers: [{file: F('em_sach_dau'), at: [0.45, 0.97], h: 0.58, bob: 'idle', z: 3}],
    math: {items: [
      {type: 'eq', parts: [{t: '|', at: R(W('B01', 12))}, {t: '  |', at: R(W('B01', 13))}, {t: '  |', at: R(W('B01', 14))}], at: [0.72, 0.52], size: 0.045, style: 'card', from: R(W('B01', 12)), z: 40},
      {type: 'label', text: 'gấp sách', at: [0.45, 0.33], size: 0.03, color: '#FFFFFF', bg: GREEN, from: -20, z: 60},
    ]},
    sfx_extra: [12, 13, 14].map((i) => sx('pencil_scratch', R(W('B01', i)), -12)),
  }), ['book_close', 0, -10], null, 'HÌNH KỲ QUẶC GẦN GŨI: cận cậu em úp quyển sách lên đầu như cái mái nhà, nhăn trán, thè lưỡi viết ra tờ giấy trắng; cạnh đó ba vạch không số hiện lần lượt đúng "tự", "viết", "lại" (ba lượt viết), tiếng bút sột soạt'],
  ['B01', 15, 'P03_phong_khach_chu_nhat', 'static', (R, S) => ({
    ...NOTE,
    cam: [[0, 1.18, 0.5, 0.46], [S.dur, 1.1, 0.5, 0.47]],
    layers: [
      L('anh', 'anh_lat_sach'),
      L('bo', 'bo_gio_li_xi', {bob: 'float', rotate: [[0, -3], [8, 3], [16, -3], [24, 3], [S.dur, 0]], pivot: [0.5, 1]}),
      L('em', 'em_sach_dau'),
    ],
    math: {items: [
      QLXB([POS.bo[0], POS.bo[1]], POS.bo[2], 0.04, {from: R(W('B01', 15))}),
      {type: 'label', text: '14 lần đọc', at: [0.27, POS.anh[1] - POS.anh[2] - 0.035], size: 0.028, color: '#FFFFFF', bg: RED, from: -20, z: 60},
      {type: 'label', text: 'gấp sách', at: [0.74, POS.em[1] - POS.em[2] - 0.035], size: 0.028, color: '#FFFFFF', bg: GREEN, from: -20, z: 60},
    ]},
  }), ['whoosh_soft', 0, -12], null, 'Máy kéo ra cả ba người: anh "14 lần đọc" (đỏ) — em "gấp sách" (sách vẫn úp trên đầu); bố giữa lắc lư bao lì xì có dấu "?" to — "Đố bạn ai nhớ hơn?"'],
  // ── B02 · ba ý phải nhớ (trang sách sử, dựng bằng mã; thẻ ảnh cắt từ ep21)
  ['B02', 0, null, 'static', (R) => ({
    ...NOTE,
    cam: [[0, 1.0, 0.5, 0.4], [R(W('B02', 4)), 1.0, 0.5, 0.4], [R(W('B02', 4)) + 8, 1.25, CX[0] + 0.12, 0.4]],
    layers: [CARD(0, {enter: 'pop', enter_at: R(W('B02', 4))})],
    math: {bg: 'paper', items: [
      {type: 'stamp', text: 'NHỚ 3 Ý', at: [0.5, 0.16], size: 0.05, rot: -4, color: INKC, from: R(W('B02', 0))},
      CLAB(0, {from: R(W('B02', 4)) + 3}),
    ]},
    sfx_extra: [sx('card_flip', R(W('B02', 4)), -10)],
  }), ['lat_trang', 0, -12], null, 'Trang sách sử (vở ô ly dựng bằng mã): con dấu xanh "NHỚ 3 Ý"; đúng chữ "Ngô Quyền" thẻ ảnh thứ nhất bật ra — tướng Ngô Quyền chibi trên thuyền lúc mặt trời mọc (cắt từ ảnh ep21 đã vẽ, không giống người thật), nhãn NGÔ QUYỀN; máy đẩy vào thẻ'],
  ['B02', 6, null, 'static', (R, S) => ({
    ...NOTE,
    cam: [[0, 1.25, CX[1], 0.4], [R(W('B02', 12)), 1.25, CX[1], 0.4], [R(W('B02', 14)), 1.25, CX[2] - 0.12, 0.4], [R(W('B02', 16)), 1.25, CX[2] - 0.12, 0.4], [S.dur - 8, 1.0, 0.5, 0.4]],
    layers: [CARD(0), CARD(2, {enter: 'pop', enter_at: R(W('B02', 14))})],
    math: {bg: 'paper', items: [
      {type: 'stamp', text: 'NHỚ 3 Ý', at: [0.5, 0.16], size: 0.05, rot: -4, color: INKC, from: -20},
      CLAB(0, {from: -20}),
      C938({from: R(W('B02', 7))}), CLAB(1, {from: R(W('B02', 7)) + 3}),
      CLAB(2, {from: R(W('B02', 14)) + 3}),
      {type: 'label', text: 'sông Bạch Đằng', at: [CX[2], CY + CARD_H / 2 + 0.075], size: 0.021, color: '#FFFFFF', bg: '#2E7BA6', from: R(W('B02', 17)), z: 35},
    ]},
    sfx_extra: [sx('card_flip', R(W('B02', 7)), -10), sx('card_flip', R(W('B02', 14)), -10)],
  }), null, 'Ngô Quyền · 938 · cọc', 'Đúng chữ "chín trăm…" thẻ đỏ 938 bật ra (máy đứng ở thẻ giữa); đúng chữ "cọc" thẻ ảnh thứ ba bật ra — bãi cọc gỗ nhọn lộ đầu lúc nước rút (cắt từ ảnh ep21), nhãn CỌC và dòng nhỏ "sông Bạch Đằng"; máy lùi ra thấy đủ ba thẻ'],
  // ── B03 · thi thử: anh thắng, con dấu THUA trước giây 10
  ['B03', 0, 'P03_phong_khach_chu_nhat', 'static', (R) => {
    const a = R(W('B03', 3));
    const col = (x, marks) => marks.map((m, i) => ({type: 'check', at: [x - 0.12 + i * 0.12, 0.6], size: 0.095, wrong: m === 'x', from: a + i * 4, z: 40}));
    return {
      ...NOTE,
      bg_blur: 10,
      layers: [
        {file: F('giay_trang'), at: [0.26, 0.69], h: HS('giay_trang', 0.27), bob: 'none', shadow: false, drop: true, z: 2},
        {file: F('giay_trang'), at: [0.74, 0.69], h: HS('giay_trang', 0.27), bob: 'none', shadow: false, drop: true, z: 2},
      ],
      math: {items: [
        {type: 'label', text: '5 phút sau · thi thử', at: [0.5, 0.33], size: 0.03, color: '#FFFFFF', bg: INKC, from: R(W('B03', 0)), z: 50},
        {type: 'label', text: 'ANH', at: [0.26, 0.48], size: 0.034, color: '#FFFFFF', bg: INKC, from: -20, z: 50},
        {type: 'label', text: 'EM', at: [0.74, 0.48], size: 0.034, color: '#FFFFFF', bg: GREEN, from: -20, z: 50},
        ...col(0.26, ['v', 'v', 'v']), ...col(0.74, ['v', 'v', 'x']),
        {type: 'stamp', text: 'THUA', at: [0.74, 0.6], size: 0.07, rot: -12, from: R(STAMP), z: 80},
      ]},
      sfx_extra: [0, 4, 8].map((d) => sx('notify_ting', a + d, -14)).concat([sx('stamp_thud', R(STAMP), -8)]),
    };
  }, ['paper_slap', 0, -10], 'THUA', 'Hai tờ bài thi trên nền phòng khách mờ: tờ ANH ba dấu ✓ ("ting, ting, ting"), tờ EM hai ✓ một ✗ đỏ; con dấu đỏ THUA đập xuống tờ em đúng lúc đọc "anh thắng" (trước giây 10). Điểm số là chuyện minh họa'],
  // ── B04 · anh với lấy lì xì, bố giật lại
  ['B04', 0, 'P03_phong_khach_chu_nhat', 'static', (R) => {
    const g = R(W('B04', 7));
    return {
      ...NOTE,
      bg_zoom: 1.35, bg_focus: [0.5, 0.5], bg_blur: 3,
      layers: [
        {file: F('anh_voi'), at: [0.3, 0.8], h: 0.44, bob: 'idle', z: 3, exit: 'none', exit_at: g},
        {file: F('anh_hut'), at: [0.3, 0.8], h: 0.44, bob: 'none', z: 3, enter: 'none', enter_at: g},
        {file: F('bo_gio_li_xi'), at: [0.7, 0.78], h: 0.48, bob: 'float', z: 2, exit: 'none', exit_at: g},
        {file: F('bo_giat'), at: [0.72, 0.78], h: 0.48, bob: 'idle', z: 2, enter: 'none', enter_at: g},
      ],
      math: {items: [QLXB([0.7, 0.78], 0.48, 0.04, {until: g})]},
      fx: [{kind: 'speed_lines', from: g, dur: 10}, {kind: 'shake', from: g, dur: 5}],
      sfx_extra: [sx('whoosh_fast', g - 2, -8)],
    };
  }, ['comic_pluck', 'B04:2', -12], null, 'Anh hí hửng chồm tới với tay về bao lì xì → đúng chữ "giật" bố giật bao về ôm vào ngực, tiếng "vút", vệt tốc độ; tay anh vồ hụt vào khoảng không, mặt ngơ ngác'],
  ['B04', 9, 'P03_phong_khach_chu_nhat', 'punch_in', () => ({
    ...NOTE,
    bg_zoom: 1.4, bg_focus: [0.55, 0.45], bg_blur: 9,
    layers: [{file: F('bo_giat'), at: [0.5, 0.99], h: 0.62, bob: 'idle', z: 2}],
    fx: [{kind: 'shake', from: 0, dur: 4}],
  }), null, null, 'Cận bố ôm chặt bao lì xì, ngón trỏ lắc lắc, mặt nghiêm giả vờ: "Một tuần sau mới tính!"'],
  // ── B05 · một tuần sau: em thắng (khoảnh khắc nổi nhất)
  ['B05', 0, null, 'static', (R, S) => {
    const t0 = 2, t1 = S.dur - 4;
    return {
      ...NOTE,
      math: {bg: 'paper', items: [
        {type: 'tiles', cells: DAYS, cols: 7, cw: 0.115, ch: 0.11, gap: 0.012, size: 0.034, at: [0.5, 0.36], lit: DAYS.map((_, i) => [Math.round(t0 + ((t1 - t0) * i) / 6), i]), dim: 0.4, z: 40},
        {type: 'stamp', text: '1 TUẦN SAU', at: [0.5, 0.2], size: 0.05, rot: -4, color: INKC, from: 0},
      ]},
      sfx_extra: [sx('papers_flutter', 0, -10)],
    };
  }, ['time_whoosh', 0, -12], null, 'Tờ lịch bảy ô lật nhanh T2 → CN (soạt soạt), con dấu xanh "1 TUẦN SAU"'],
  ['B05', 3, 'P03_phong_khach_chu_nhat', 'static', (R) => {
    const q = R(W('B05', 3)) + 2; // thẻ bay từ chữ "anh", dấu ✓ ✗ ở chữ "quên" — cảnh chỉ ~0,9 giây
    const ideas = ['Ngô Quyền', '938', 'cọc'];
    const head = (x, lost) => ideas.map((t, i) => {
      const y = 0.17 + i * 0.06;
      const gone = lost.includes(i);
      return {type: 'eq', parts: [{t}], size: 0.026, style: 'card', z: 40, from: -20,
        ...(gone ? {path: [[q + i * 3, x, y], [q + i * 3 + 14, x + (i === 1 ? 0.35 : -0.35), y - 0.25]], fade: [q + i * 3 + 8, 6]} : {at: [x, y]})};
    });
    const marks = (x, m, from) => m.map((k, i) => ({type: 'check', at: [x - 0.09 + i * 0.09, 0.4], size: 0.075, wrong: k === 'x', from: from + i * 3, z: 45}));
    const s = R(W('B05', 4));
    return {
      ...NOTE,
      bg_blur: 9,
      layers: [
        {file: F('anh_hut'), at: [0.27, 0.99], h: 0.5, bob: 'idle', z: 2},
        {file: F('em_gap_sach'), at: [0.75, 0.99], h: 0.44, bob: 'idle', z: 3},
      ],
      math: {items: [
        {type: 'label', text: 'ANH', at: [0.27, 0.11], size: 0.028, color: '#FFFFFF', bg: INKC, from: -20, z: 50},
        {type: 'label', text: 'EM', at: [0.75, 0.11], size: 0.028, color: '#FFFFFF', bg: GREEN, from: -20, z: 50},
        ...head(0.27, [1, 2]), ...head(0.75, [1]),
        ...marks(0.27, ['v', 'x', 'x'], s), ...marks(0.75, ['v', 'x', 'v'], s),
      ]},
      sfx_extra: [sx('whoosh_soft', q, -10), sx('whoosh_soft', q + 3, -12), sx('pop_soft', s, -12)],
    };
  }, ['paper_swish', 0, -12], null, 'Thi lại: đúng chữ "quên", hai thẻ ý (938, cọc) bay vèo khỏi đầu anh, anh còn một thẻ, ngơ ngác; đầu em vẫn giữ hai thẻ (Ngô Quyền, cọc); dưới thẻ: anh một ✓ hai ✗, em hai ✓'],
  ['B05', 7, 'P03_phong_khach_chu_nhat', 'static', (R, S) => {
    const t = R(W('B05', 7)) + 2; // bố chìa lì xì ~0,3 giây trước chữ "Em", đổi tư thế ngay khi đọc "Em"
    return {
      ...NOTE,
      cam: [[0, 1.2, 0.56, 0.47], [S.dur, 1.12, 0.54, 0.47]],
      layers: [
        L('anh', 'anh_om_dau', {at: [0.28, POS.anh[1]], bob: 'idle'}),
        L('bo', 'bo_trao', {at: [0.56, POS.bo[1]], exit: 'none', exit_at: t}),
        L('bo', 'bo_vui', {at: [0.5, POS.bo[1]], enter: 'none', enter_at: t}),
        L('em', 'em_gap_sach', {exit: 'none', exit_at: t}),
        L('em', 'em_gio_li_xi', {h: +((POS.em[2] * 778) / 707).toFixed(3), enter: 'none', enter_at: t, glow: GOLD}),
      ],
      math: {items: [{type: 'stamp', text: 'EM THẮNG', at: [0.56, 0.25], size: 0.055, rot: -6, color: GREEN, from: t + 2, z: 90}]},
      fx: [{kind: 'burst', from: t, at: [POS.em[0], 0.4], size: 0.16, color: '#FFE9A8'}, {kind: 'rays', from: t, dur: 50, at: [POS.em[0], 0.42], color: '#FFE9A8'}],
      sfx_extra: [sx('tada', R(WE('B05', 8)) - 3, -9), sx('stamp_thud', t + 2, -14)], // kèn vui ngay sau chữ "thắng" để không át lời
    };
  }, null, 'EM THẮNG', 'KHOẢNH KHẮC NỔI NHẤT (giữ ~2 giây): đúng chữ "Em thắng" bố trao bao lì xì cho em → em giơ cao reo to, hào quang; bố vỗ tay; anh ôm đầu kêu trời; con dấu xanh EM THẮNG, tiếng kèn vui', WE('B05', 6) - 2],
  // ── B06 · tới bạn (ba thẻ "?" cùng chỗ ba thẻ ở B02)
  ['B06', 0, null, 'static', (R) => ({
    ...NOTE,
    math: {bg: 'paper', items: [
      {type: 'stamp', text: 'TỚI BẠN!', at: [0.5, 0.16], size: 0.06, rot: -5, color: RED, from: 0},
      QCARD(0, {from: R(W('B06', 2))}),
      {type: 'label', text: 'ai chỉ huy?', at: [CX[0], CY + 0.085], size: 0.023, color: '#FFFFFF', bg: INKC, from: R(W('B06', 2)) + 2, z: 35},
    ]},
    sfx_extra: [sx('pop_soft', R(W('B06', 2)), -10)],
  }), ['card_flip', 0, -12], null, 'Trang sách trống, con dấu đỏ "TỚI BẠN!"; thẻ thứ nhất chỉ có dấu "?" to nảy lên đúng lúc đọc "ai chỉ huy?" (không lộ đáp án)'],
  ['B06', 5, null, 'static', (R, S) => ({
    ...NOTE,
    cam: [[0, 1.0, 0.5, 0.4], [R(WE('B06', 10)), 1.0, 0.5, 0.4], [S.dur, 1.12, 0.5, 0.38]],
    math: {bg: 'paper', items: [
      {type: 'stamp', text: 'TỚI BẠN!', at: [0.5, 0.16], size: 0.06, rot: -5, color: RED, from: -20},
      QCARD(0, {from: -20}),
      {type: 'label', text: 'ai chỉ huy?', at: [CX[0], CY + 0.085], size: 0.023, color: '#FFFFFF', bg: INKC, from: -20, z: 35},
      QCARD(1, {from: R(W('B06', 5))}),
      {type: 'label', text: 'năm nào?', at: [CX[1], CY + 0.085], size: 0.023, color: '#FFFFFF', bg: RED, from: R(W('B06', 5)) + 2, z: 35},
      QCARD(2, {from: R(W('B06', 7))}),
      {type: 'label', text: 'đóng gì?', at: [CX[2], CY + 0.085], size: 0.023, color: '#FFFFFF', bg: '#7A4A1E', from: R(W('B06', 7)) + 2, z: 35},
    ]},
    sfx_extra: [sx('pop_soft', R(W('B06', 5)), -10), sx('pop_soft', R(W('B06', 7)), -10), sx('clock_tick', R(WE('B06', 10)), -12)],
  }), null, '? · ? · ?', 'Thẻ "?" thứ hai ("năm nào?") rồi thứ ba ("đóng gì?") nảy lên đúng lúc đọc; hết lời GIỮ YÊN ~1 giây, đồng hồ tích tắc, máy đẩy rất nhẹ — người xem tự trả lời'],
  // ── B07 · nghiên cứu thật (tắt "Chuyện minh họa")
  ['B07', 0, null, 'static', () => ({
    math: {bg: 'paper', items: [QMINI, ...STUDY({t: 0})]},
    layers: ICONS(2),
  }), ['reveal_hit', 0, -12], null, 'Tắt chữ "Chuyện minh họa". Nhãn "Nghiên cứu 2006 · 180 sinh viên Mỹ · học một đoạn văn khoa học"; hai cột biểu tượng: sách gập + bút (tự viết lại, xanh) và sách mở (chỉ đọc lại, cam); ba dấu "?" thu nhỏ ở góc trên phải (đáp án chưa mở)'],
  ['B07', 4, null, 'static', (R, S) => ({
    cam: [[0, 1.0, 0.5, 0.42], [R(W('B07', 14)), 1.0, 0.5, 0.42], [S.dur, 1.1, 0.6, 0.45]],
    layers: [...ICONS(-20, {enter: 'none'}), {file: F('ngon_cai'), at: [RX[1] + 0.17, BASE - (4.8 / 7) * BAR_H + 0.02], h: HS('ngon_cai', 0.08), bob: 'none', shadow: false, z: 45, enter: 'pop', enter_at: R(W('B07', 14))}],
    math: {bg: 'paper', items: [
      QMINI, ...STUDY(),
      CONF_TAG(R(W('B07', 8))),
      CONF(R(W('B07', 8)), R(W('B07', 12))),
    ]},
    sfx_extra: [sx('pop_soft', R(W('B07', 14)), -10)],
  }), null, null, '"Nhóm chỉ đọc lại tưởng…": thước đo tự tin (cùng một thang 7) mọc lên — cột tự viết lại 4,0 / 7, cột chỉ đọc lại 4,8 / 7 cao hơn; đúng chữ "nhớ nhất" bật ngón cái cạnh cột chỉ đọc lại. Hai mức đúng tỉ lệ, không vẽ đầy ắp'],
  // ── B08 · câu đáng kể lại: 61% / 40%
  ['B08', 0, null, 'static', (R) => ({
    layers: ICONS(-20, {enter: 'none'}),
    math: {bg: 'paper', items: [
      QMINI, ...STUDY(),
      CONF_TAG(-20, {fade: [R(W('B08', 1)), 8]}),
      CONF(-40, -40, {fade: [R(W('B08', 1)), 8]}),
      {type: 'stamp', text: 'SAU 1 TUẦN', at: [0.5, 0.52], size: 0.05, rot: -4, color: INKC, from: R(W('B08', 0)) + 2, fade: [R(W('B08', 6)), 6], z: 60},
    ]},
  }), ['time_whoosh', 0, -14], null, '"Sau một tuần": thước đo tự tin mờ đi, con dấu "SAU 1 TUẦN" — kiểm tra thật'],
  ['B08', 7, null, 'static', (R) => ({
    cam: [[0, 1.0, 0.5, 0.42], [R(W('B08', 11)), 1.1, 0.4, 0.45]],
    layers: ICONS(-20, {enter: 'none'}),
    math: {bg: 'paper', items: [QMINI, ...STUDY(), MEM(R(W('B08', 12)), 999), MEM_TAG(R(W('B08', 12)))]},
    sfx_extra: [sx('ding_soft', R(W('B08', 12)) + 14, -10)],
  }), null, null, 'Máy đẩy vào cột "tự viết lại": thanh xanh mọc lên đúng lúc đọc "sáu mươi mốt", số đếm tới 61%; nhãn "% số ý nhớ được · sau một tuần"'],
  ['B08', 19, null, 'static', (R, S) => ({
    cam: [[0, 1.1, 0.6, 0.45], [R(WE('B08', 27)), 1.1, 0.6, 0.45], [S.dur, 1.0, 0.5, 0.42]],
    layers: ICONS(-20, {enter: 'none'}),
    math: {bg: 'paper', items: [
      QMINI, ...STUDY(), MEM(-40, R(W('B08', 24))), MEM_TAG(-20),
      {type: 'label', text: 'tự tin nhất', at: [RX[1] + 0.16, BASE - 0.4 * BAR_H + 0.02], size: 0.02, color: '#FFFFFF', bg: '#6B5BA8', from: R(W('B08', 24)) + 16, z: 55},
    ]},
    sfx_extra: [sx('ding_soft', R(W('B08', 24)) + 14, -12)],
  }), null, '61% · 40%', 'Máy sang cột "chỉ đọc lại": thanh cam mọc lên đúng lúc đọc "bốn mươi", dừng ở 40% — thấp hơn hẳn; nhãn tím nhỏ "tự tin nhất" trên cột này; máy lùi ra thấy cả 61% và 40%'],
  // ── B09 · cú lật: bạn vừa tự kiểm tra (đáp án mở) → khung cuối nối về khung 0
  ['B09', 0, null, 'static', (R) => {
    const f0 = R(W('B09', 0)) - 3; // lật ngay từ chữ "Bạn" để đáp án đứng đủ lâu cho người xem tự chấm
    const fl = [f0, f0 + 5, f0 + 10];
    return {
      ...NOTE,
      layers: [CARD(0, {enter: 'pop', enter_at: fl[0]}), CARD(2, {enter: 'pop', enter_at: fl[2]})],
      math: {bg: 'paper', items: [
        {type: 'stamp', text: 'TỰ KIỂM TRA', at: [0.5, 0.16], size: 0.055, rot: -5, color: GREEN, from: R(W('B09', 2))},
        QCARD(0, {from: -20, until: fl[0]}), QCARD(1, {from: -20, until: fl[1]}), QCARD(2, {from: -20, until: fl[2]}),
        CLAB(0, {from: fl[0]}), C938({from: fl[1]}), CLAB(1, {from: fl[1]}), CLAB(2, {from: fl[2]}),
      ]},
      sfx_extra: fl.map((f) => sx('notify_ting', f, -10)),
    };
  }, ['card_flip', 0, -12], null, 'Bật lại chữ "Chuyện minh họa". Ba thẻ "?" của B06 (cùng chỗ) lật lần lượt thành NGÔ QUYỀN · 938 · CỌC, mỗi thẻ một tiếng "ting" để người xem tự chấm; con dấu xanh "TỰ KIỂM TRA"'],
  ['B09', 5, 'P03_phong_khach_chu_nhat', 'static', (R) => ({
    ...NOTE,
    cam: CAM0,
    layers: [
      L('anh', 'anh_lat_sach'),
      L('bo', 'bo_gio_li_xi', {bob: 'float'}),
      {file: F('em_chia_giay'), at: [0.72, 0.8], h: 0.36, bob: 'idle', z: 5},
    ],
    math: {items: [
      QLXB([POS.bo[0], POS.bo[1]], POS.bo[2], 0.03),
      {type: 'eq', parts: [{t: 'Ngô Quyền · '}, {t: '938', c: RED}, {t: ' · cọc'}], at: [0.5, 0.135], size: 0.024, style: 'card', from: -20, z: 80},
      {type: 'stamp', text: 'NHỚ ĐƯỢC MẤY Ý?', at: [0.5, 0.215], size: 0.036, rot: -5, color: RED, from: R(W('B09', 6)), z: 90},
    ]},
    sfx_extra: [sx('pop_soft', R(W('B09', 6)), -8)],
  }), ['whoosh_soft', 0, -12], 'NHỚ ĐƯỢC MẤY Ý?', 'Khung cuối gần như khung 0 (cùng góc máy, phòng khách, anh lật sách bên trái, bố giơ bao lì xì có dấu "?") nhưng cậu em quay nhìn thẳng người xem, chìa tờ giấy trắng và cây bút về phía máy; dải đáp án nhỏ "Ngô Quyền · 938 · cọc" vẫn ở trên để người xem tự chấm; đúng chữ "Nhớ được mấy ý?" bật chữ đỏ — xem lại thì nối thẳng vào khung 0'],
];

const CHAP = {B01: 'Cuộc thi', B02: 'Cuộc thi', B03: 'Thi thử', B04: 'Thi thử', B05: 'Một tuần sau', B06: 'Tới bạn', B07: 'Nghiên cứu thật', B08: 'Nghiên cứu thật', B09: 'Tới bạn'};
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
  const tp = {subtitle_y: 0.76, ...fn(R, {dur})};
  const off = sfx ? (typeof sfx[1] === 'string' ? R(W(...sfx[1].split(':').map((x, k) => (k ? Number(x) : x)))) : sfx[1]) : 0;
  const asset = img
    ? {kind: 'ai_image', generator: 'other', file: `assets/broll/${img}.png`, status: fs.existsSync(`${D}assets/broll/${img}.png`) ? 'generated' : 'todo', negative_prompt: NEG, aspect_ratio: '9:16', source_license: LIC33}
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
// bỏ khóa rỗng (rot: undefined…) để JSON sạch
const clean = (o) => JSON.parse(JSON.stringify(o));

sb.scenes = clean(scenes);
sb.dna_ref = 'templates_dna/dna_kechuyen_phanthuong_cuolat_nhanh_short.json';
sb.timing_source = tm.timing_source ?? 'measured';
Object.assign(sb.audio, {voice_file: 'assets/voice/voice_full.wav', voice_frames: TOTAL, total_frames: TOTAL, total_duration_sec: +(TOTAL / 30).toFixed(3)});
if (fs.existsSync(D + 'assets/music/bed.wav')) Object.assign(sb.audio, {music_file: 'assets/music/bed.wav', music_gain_db: 4});
const sec = (f) => (f / 30).toFixed(2).replace('.', ',');
const nMa = scenes.filter((s) => s.asset.kind === 'text_only').length;
const hookEnd = WE('B01', 11); // "…anh trai đọc bài mười bốn lần, em gấp sách"
const winAt = W('B05', 7);
const OLD_GATE = sb.gate;
const NEW_GATE = {
  gate: 'G3',
  status: 'review',
  approved_by: null,
  approved_at: null,
  notes: `Claude 2026-12-21: ${scenes.length} cảnh · ${TOTAL} khung = ${sec(TOTAL)} giây · timing measured (giọng Tony Hoang eleven_v4, tts_speed 1.2 + audio_sync --gap 0.12 --tempo 1.25 --pause B05=1.5,B06=1.0 --level -18 — giữ hình sau "Em thắng" và sau ba câu hỏi, đúng ý kịch bản G2; lượt chọn theo Whisper large-v3: assets/voice/_takes/CHON.md). Mở đầu: cụm gây tò mò "Ôn thi, anh trai đọc bài mười bốn lần, em gấp sách" hết ở khung ${hookEnd} (giây ${sec(hookEnd)}, đo bằng words[]); câu 1 hết lời ở khung ${WE('B01', 14)} (giây ${sec(WE('B01', 14))}); khung 0 = bố giơ bao lì xì có dấu "?" + anh lật sách với bộ đếm chạy tới "14 lần đọc" + em ôm sách đã gập, giấy trắng, bút, nhãn "gấp sách". Con dấu THUA ở khung ${STAMP} (giây ${sec(STAMP)}, trước giây 10). Khoảnh khắc nổi nhất "Em thắng" từ giây ${sec(winAt)}, giữ ${sec(B.B06.start_frame - winAt)} giây tới câu B06. Câu đáng kể lại B08 từ giây ${sec(B.B08.start_frame)} (10 giây cuối bắt đầu từ giây ${sec(TOTAL - 300)}); cú lật B09 từ giây ${sec(B.B09.start_frame)} (${Math.round((B.B09.start_frame / TOTAL) * 100)}% thời lượng). Nhịp cắt: ${scenes.length} cảnh ≈ ${Math.round((scenes.length * 1800) / TOTAL)} cắt/phút. Cần vẽ sau G3 (Codex): 0 nền mới + 3 tờ nhân vật (bố 3 tư thế; anh trai 4 tư thế; cậu em 4 tư thế — cùng khuôn mặt, quần áo bố, anh trai, cậu bé của ep42) + 1 tờ đồ vật (sách mở, sách gập có bút, ngón cái). Dùng lại không vẽ: nền phòng khách P03 (ep33/ep42), bố vỗ tay bo_vui (ep42), tờ giấy trắng giay_trang (ep45), hai thẻ ảnh NGÔ QUYỀN và CỌC cắt vuông từ ảnh đã vẽ của ep21 (P10_chien_thang, N01_long_song). ${nMa} cảnh dựng hoàn toàn bằng mã (trang sách, lịch, bảng nghiên cứu): mọi chữ, số, bộ đếm 1 → 14, dấu ✓ ✗, con dấu THUA / EM THẮNG / TỚI BẠN! / NHỚ ĐƯỢC MẤY Ý?, thẻ "?", lịch bảy ô, thước đo tự tin 4,0 / 7 và 4,8 / 7, hai cột 61% và 40% dựng bằng mã — không để AI vẽ chữ hay số (thêm loại hình "bars" và dấu ✗ vào AnimMath.tsx). Đổi nhỏ so với gợi ý G2: (1) ba vạch "ba lượt viết" hiện trong cảnh cận em (S002) thay vì ở khung 0, để khung 0 gọn đủ ba thứ; (2) bố trao lì xì rồi đổi sang tư thế vỗ tay (dùng lại ep42) để em giơ lì xì một mình; (3) nhãn nhỏ "tự tin nhất" trên cột 40% ở cảnh cuối B08 (chỉ trên hình, không thêm lời) cho thấy cột tự tin nhất lại thấp nhất. Chữ nhỏ "Chuyện minh họa" ở S001–${scenes.filter((s) => s.script_ref === 'B06').at(-1)?.scene_id ?? ''} và B09, tắt ở B07–B08 (phần nghiên cứu thật). Khai báo nội dung tổng hợp: Có (giọng AI + hình AI).`,
};
sb.gate = OLD_GATE?.status === 'approved' && process.env.LAI_REVIEW !== '1' ? OLD_GATE : NEW_GATE;
fs.writeFileSync(D + '03_storyboard.json', JSON.stringify(sb, null, 2) + '\n');

// ───── tờ tư thế / tờ đồ vật ─────
const where = {};
for (const s of scenes) for (const l of s.template_props.layers ?? []) (where[l.file.slice(12, -4)] ??= new Set()).add(s.scene_id);
const REUSE = {bo_vui: 'ep42_meo_nho_cung_dien/assets/cast/bo_vui.png', giay_trang: 'ep45_so_1089/assets/cast/giay_trang.png', the_ngo_quyen: 'cắt vuông từ ep21_viet_nam_1_sao/assets/broll/P10_chien_thang.png', the_coc: 'cắt vuông từ ep21_viet_nam_1_sao/assets/broll/N01_long_song.png'};
let c = `---
ep_id: ep46_on_thi_tu_hoi
file: 03_cast_prompts
gate: G3
note: "Prompt tờ tư thế và tờ đồ vật tách lớp cho cảnh anim_scene — nộp cùng 03_storyboard.json (skill 04 Bước 6)"
updated: 2026-12-21
---

# Ảnh tách lớp — ep46_on_thi_tu_hoi

> Vẽ **sau khi chủ kênh duyệt G3**, bằng Codex (ChatGPT). Khối phong cách chép nguyên văn từ \`characters/char_chibi_2d_trong_3d.md\`. Tham chiếu: \`ref\` = \`episodes/ep13_to_vinh_dien/assets/cast/_goc/C1.png\` (tờ nhân vật chuẩn của kênh), \`ref42 C1\` = \`episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C1.png\` (bố của ep42 — giữ cùng khuôn mặt, cùng áo), \`ref42 C2\` = \`episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C2.png\` (cậu bé của ep42), \`ref42 C3\` = \`episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/C3.png\` (hình 3: anh trai đeo kính, áo hoodie xanh lá), \`ref42 O1\` = \`episodes/ep42_meo_nho_cung_dien/assets/cast/_goc/O1.png\` (tờ đồ vật). Tách: \`uv run pipelines/cutout.py assets/cast/_goc/<mã>.png --out assets/cast/_tach --split --parts <số hình>\`.
>
> - **Bố, anh trai, cậu em** là nhân vật hư cấu (chuyện minh họa), không giống người thật — cùng gia đình với ep42, ep45.
> - **Bao lì xì** để trơn, không chữ; dấu "?" trên bao do máy dựng. Sách, giấy để trống.
> - **Dùng lại, không vẽ:** ${Object.entries(REUSE).map(([k, v]) => `\`${k}.png\` (${v})`).join(' · ')} · nền P03 (ep33/ep42).
> - **Máy tự dựng, không cần vẽ:** bộ đếm "1 … 14 lần đọc", nhãn "gấp sách", ba vạch, thẻ 938, nhãn NGÔ QUYỀN / NĂM 938 / CỌC / sông Bạch Đằng, dấu ✓ ✗, con dấu NHỚ 3 Ý / THUA / 1 TUẦN SAU / EM THẮNG / TỚI BẠN! / SAU 1 TUẦN / TỰ KIỂM TRA / NHỚ ĐƯỢC MẤY Ý?, thẻ "?", lịch bảy ô, thẻ ý trên đầu, bảng nghiên cứu, thước đo tự tin, hai cột 61% / 40%, chữ nhỏ "Chuyện minh họa".

`;
for (const [id, [ten, ref, ps, pr]] of Object.entries(CAST)) c += `## ${id} — ${ten} (${ps.length} hình) · \`assets/cast/_goc/${id}.png\` · \`--parts ${ps.length}\` · tham chiếu: ${ref}\n\n| # | File | Dùng ở |\n|---|---|---|\n${ps.map((p, i) => `| ${i + 1} | \`${p[0]}.png\` — ${p[1]} | ${[...(where[p[0]] ?? [])].join(', ')} |`).join('\n')}\n\n\`\`\`\n${pr}\n\`\`\`\n\n`;
c += `## Dùng lại (không vẽ)\n\n| File | Lấy từ | Dùng ở |\n|---|---|---|\n${Object.entries(REUSE).map(([k, v]) => `| \`${k}.png\` | ${v} | ${[...(where[k] ?? [])].join(', ')} |`).join('\n')}\n`;
fs.writeFileSync(D + '03_cast_prompts.md', c);

// ───── bảng hình tiếng Việt cho chủ kênh ─────
const mm = (f) => `${Math.floor(f / 1800)}:${String(Math.floor((f % 1800) / 30)).padStart(2, '0')},${Math.floor((f % 30) / 3)}`;
const bgName = (s) => {
  if (s.asset.file) return `P03 ${IMG.P03_phong_khach_chu_nhat[0]}`;
  return s.script_ref === 'B07' || s.script_ref === 'B08' ? 'Bảng nghiên cứu trên giấy (dựng bằng mã)' : 'Trang sách / tờ lịch (dựng bằng mã)';
};
const v = `# Bảng hình tiếng Việt — ep46_on_thi_tu_hoi

> Để chủ kênh xem nhanh trước khi duyệt G3. Thời gian đo trên giọng đọc thật (${sec(TOTAL)} giây). Nền phòng khách P03 dùng lại (không vẽ mới). Nhân vật và đồ vật vẽ riêng rồi tách nền (xem \`03_cast_prompts.md\`). Mọi chữ, số, con dấu, nhãn, dấu ✓ ✗, lịch, cột 61% / 40% do máy dựng — không để AI vẽ chữ hay số.
>
> **Mốc đo:** cụm gây tò mò nghe trọn ở giây ${sec(hookEnd)} · con dấu THUA giây ${sec(STAMP)} · "Em thắng" giây ${sec(winAt)} (giữ ${sec(B.B06.start_frame - winAt)} giây) · câu đáng kể lại B08 từ giây ${sec(B.B08.start_frame)} · cú lật B09 từ giây ${sec(B.B09.start_frame)} · khung cuối nối về khung 0.

| Cảnh | Lúc | Dài | Lời đọc | Nền | Thấy gì trên hình |
|---|---|---|---|---|---|
${scenes.map((s) => `| ${s.scene_id} | ${mm(s.start_frame)} | ${(s.duration_frames / 30).toFixed(1).replace('.', ',')} s | ${s.voice_text || '(giữ hình, không lời)'} | ${bgName(s)} | ${s.notes.slice(s.notes.indexOf('·') + 2)}${s.on_screen_text ? ` · **Chữ: ${s.on_screen_text}**` : ''} |`).join('\n')}
`;
fs.writeFileSync(D + '03_bang_hinh_tieng_viet.md', v);

const du = scenes.map((s) => s.duration_frames);
for (const [id, [, , ps]] of Object.entries(CAST)) for (const p of ps) if (!where[p[0]]) console.log('⚠ hình không dùng', id, p[0]);
for (const k of Object.keys(REUSE)) if (!where[k]) console.log('⚠ hình dùng lại không dùng', k);
console.log('cảnh', scenes.length, '· ngắn nhất', Math.min(...du), '· dài nhất', Math.max(...du), '· tổng', TOTAL, '· cộng', du.reduce((a, b) => a + b, 0), '· chốt', sb.gate.status);
console.log('mốc: tò mò', sec(hookEnd), '· THUA', sec(STAMP), '· Em thắng', sec(winAt), '· B08', sec(B.B08.start_frame), '/ 10s cuối từ', sec(TOTAL - 300), '· B09', sec(B.B09.start_frame), `(${Math.round((B.B09.start_frame / TOTAL) * 100)}%)`);
for (const s of scenes) console.log(s.scene_id, s.script_ref, String(s.start_frame).padStart(4), String(s.duration_frames).padStart(3), (s.asset.file ?? 'MÃ').slice(13, 16) || 'MÃ', s.voice_text);
