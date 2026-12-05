import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {applyTheme, theme} from './lib/theme';

/**
 * Ảnh bìa YouTube 1280×720 — chữ tiếng Việt dựng bằng font thật (không để AI vẽ chữ, tránh sai dấu:
 * STUDIO_RULES.md mục 5). Props do scripts/render.mjs --thumbs tạo từ 04_youtube_seo.md (khối yt-thumb-text).
 */
export type ThumbnailProps = {
  /** Ảnh nền: đường dẫn trong thư mục tập, vd assets/broll/T05.png (public-dir = <tập>/assets) */
  bg: string | null;
  /** Chữ trên ảnh bìa (≤ 5 từ) */
  text: string;
  theme?: string | null;
  /** Phía đặt chữ */
  side?: 'left' | 'right';
};

// Chia chữ thành 1–3 dòng cân nhau
function lines(text: string): string[] {
  const words = text.trim().replace(/\s+/g, ' ').toUpperCase().split(' ').filter(Boolean);
  if (words.length <= 2) return words.length === 2 && words.join(' ').length > 12 ? words : [words.join(' ')];
  const total = words.join(' ').length;
  const rows = total > 22 ? 3 : 2;
  const out: string[] = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && next.length > total / rows + 3 && out.length < rows - 1) {
      out.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

export const Thumbnail: React.FC<ThumbnailProps> = ({bg, text, theme: themeName, side = 'left'}) => {
  applyTheme(themeName);
  const ls = lines(text || '');
  const longest = Math.max(1, ...ls.map((l) => l.length));
  const size = Math.max(74, Math.min(150, Math.floor(1060 / (longest * 0.62))));
  const left = side === 'left';
  return (
    <AbsoluteFill style={{backgroundColor: theme.bg, fontFamily: theme.font}}>
      {bg ? <Img src={staticFile(bg.replace(/^assets\//, ''))} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : null}
      <AbsoluteFill
        style={{
          background: `linear-gradient(${left ? '90deg' : '270deg'}, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 38%, rgba(0,0,0,0.12) 66%, rgba(0,0,0,0) 80%)`,
        }}
      />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: left ? 'flex-start' : 'flex-end', padding: '0 64px'}}>
        <div style={{maxWidth: '64%', textAlign: left ? 'left' : 'right'}}>
          {ls.map((l, i) => (
            <div
              key={i}
              style={{
                fontWeight: 800,
                fontSize: size,
                lineHeight: 1.08,
                letterSpacing: '-0.01em',
                color: i === ls.length - 1 ? theme.accent : theme.fg,
                WebkitTextStroke: `${Math.round(size / 18)}px rgba(0,0,0,0.9)`,
                paintOrder: 'stroke fill',
                textShadow: '0 8px 0 rgba(0,0,0,0.55), 0 0 36px rgba(0,0,0,0.65)',
                paddingTop: i === 0 ? size * 0.12 : 0,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
