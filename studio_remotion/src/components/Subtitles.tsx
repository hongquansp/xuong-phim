import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme, unit} from '../lib/theme';
import type {Storyboard, TimingWord} from '../lib/types';

/**
 * Phụ đề cứng từng cụm 1–2 âm tiết, khớp mốc `words[]` của audio_timing (elevenlabs_tts.py synth → audio_sync.py).
 * Tự bật khi audio_timing có `words` — tập không có mốc từng từ thì không hiện gì.
 * Chỉ hiện trên cảnh ảnh/video nền (broll_fullscreen, screen_demo, battle_map) để không đè chữ lớn của các template khác.
 * Mặc định ở 70% chiều cao (Shorts) / 80% (video dài); cảnh nào chủ thể nằm đúng dải đó thì đặt template_props.subtitle_y.
 */
type Chunk = {text: string; start: number; end: number};

// Tiếng Việt: mỗi token là 1 âm tiết — gộp tối đa 3 âm tiết. Từ ghép (join_next, do audio_sync.py đánh dấu theo
// subtitle_compounds.txt của tập) không bao giờ bị ngắt đôi; cho phép vượt tới HARD_* để giữ trọn một từ ghép.
const MAX_TOKENS = 3;
const MAX_CHARS = 15;
const HARD_TOKENS = 4;
const HARD_CHARS = 19;
const GAP_BREAK = 6; // khung — nghỉ dài hơn thì tách cụm
const HOLD_GAP = 10; // khung — nghỉ ngắn hơn thì giữ cụm cũ tới cụm sau (đỡ nhấp nháy)
const SHOW_ON = new Set(['broll_fullscreen', 'screen_demo', 'battle_map']);

// Độ dài hiển thị — không tính dấu câu (dấu cuối cụm bị bỏ khi hiện)
const textLen = (ws: TimingWord[]) => ws.map((w) => w.text.replace(/[.,;:!?…"“”]/gu, '')).join(' ').length;

/** Các âm tiết của "đơn vị" bắt đầu ở i: cả từ ghép (theo join_next) hoặc 1 âm tiết */
const unitAt = (words: TimingWord[], i: number): TimingWord[] => {
  const u = [words[i]];
  while (u[u.length - 1].join_next && i + u.length < words.length) u.push(words[i + u.length]);
  return u;
};

export const buildChunks = (words: TimingWord[]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: TimingWord[] = [];
  const flush = () => {
    if (!cur.length) return;
    const text = cur.map((w) => w.text).join(' ').replace(/[.,;:…"“”]+$/u, '');
    out.push({text, start: cur[0].start_frame, end: cur[cur.length - 1].end_frame});
    cur = [];
  };
  let i = 0;
  while (i < words.length) {
    const unit = unitAt(words, i);
    const merged = [...cur, ...unit];
    const prev = cur[cur.length - 1];
    const fits = merged.length <= MAX_TOKENS && textLen(merged) <= MAX_CHARS;
    const brokenBefore = prev && (/[.,;:!?…]$/u.test(prev.text) || unit[0].start_frame - prev.end_frame > GAP_BREAK);
    if (cur.length && (brokenBefore || !fits)) flush();
    cur.push(...unit);
    // Một từ ghép đứng riêng mà vẫn quá dài → chấp nhận (tối đa HARD_*), còn dài hơn nữa thì cắt theo âm tiết
    if (cur.length > HARD_TOKENS || textLen(cur) > HARD_CHARS) {
      const keep = cur;
      cur = [];
      for (const w of keep) {
        if (cur.length && (cur.length >= MAX_TOKENS || textLen([...cur, w]) > MAX_CHARS)) flush();
        cur.push(w);
      }
    }
    i += unit.length;
    const last = cur[cur.length - 1];
    if (/[.,;:!?…]$/u.test(last.text)) flush();
  }
  flush();
  // Giữ cụm trên màn tới cụm sau nếu khoảng nghỉ ngắn
  return out.map((c, i) => {
    const n = out[i + 1];
    return {...c, end: n && n.start - c.end <= HOLD_GAP ? n.start : c.end + 4};
  });
};

export const Subtitles: React.FC<{sb: Storyboard}> = ({sb}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chunks = React.useMemo(() => buildChunks((sb.render?.timing_blocks ?? []).flatMap((b) => b.words ?? [])), [sb.render?.timing_blocks]);
  if (!chunks.length) return null;
  const scene = sb.scenes.find((s) => f >= s.start_frame && f < s.start_frame + s.duration_frames);
  if (!scene || !SHOW_ON.has(scene.template_type)) return null;
  // template_props.subtitles === false: tắt phụ đề riêng cảnh đó (vd cảnh hiện nguyên câu thơ bằng chú thích lớn — tránh lặp chữ)
  if ((scene.template_props as Record<string, unknown>)?.subtitles === false) return null;
  const c = chunks.find((x) => f >= x.start && f < x.end);
  if (!c) return null;
  const u = unit(sb);
  const size = (sb.format === 'short' ? 74 : 64) * u;
  // template_props.subtitle_y (0–1): đặt riêng độ cao phụ đề cho cảnh có chủ thể nằm ở dải mặc định
  const yOverride = Number((scene.template_props as Record<string, unknown>)?.subtitle_y);
  const y = Number.isFinite(yOverride) && yOverride > 0 && yOverride < 1 ? yOverride : sb.format === 'short' ? 0.7 : 0.8;
  const s = spring({frame: f - c.start, fps, config: {damping: 12, stiffness: 220, mass: 0.5}});
  const o = Math.max(3, 5 * u); // độ dày viền
  const outline = [
    [o, 0], [-o, 0], [0, o], [0, -o], [o, o], [-o, -o], [o, -o], [-o, o],
  ].map(([x, y]) => `${x}px ${y}px 0 #000`).join(', ');
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: `${y * sb.height}px`,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(-50%) scale(${0.82 + 0.18 * s})`,
        }}
      >
        <span
          style={{
            fontFamily: theme.font,
            fontWeight: 800,
            fontSize: size,
            lineHeight: theme.lineHeight,
            color: '#fff',
            textShadow: `${outline}, 0 ${6 * u}px ${14 * u}px rgba(0,0,0,0.55)`,
            whiteSpace: 'nowrap',
          }}
        >
          {c.text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
