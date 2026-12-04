import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import type {Storyboard} from './types';

// Be Vietnam Pro: đủ dấu tiếng Việt
const {fontFamily} = loadFont('normal', {weights: ['400', '600', '800'], subsets: ['vietnamese', 'latin']});

export const theme = {
  font: fontFamily,
  bg: '#0b0f14',
  bg2: '#16202b',
  panel: 'rgba(10,14,20,0.82)',
  fg: '#f5f7fa',
  muted: '#a7b0bd',
  accent: '#ffcc00',
  accent2: '#3ddc97',
  danger: '#ff5a5f',
  textShadow: '0 4px 18px rgba(0,0,0,0.65)',
  lineHeight: 1.28, // đủ chỗ cho dấu tiếng Việt
};

/** Đơn vị cỡ chữ: 1 = 1px ở cạnh ngắn 1080px */
export const unit = (sb: Pick<Storyboard, 'width' | 'height'>) => Math.min(sb.width, sb.height) / 1080;

/** Vùng an toàn (tỉ lệ khung): Shorts tránh giao diện YouTube ở dưới/phải/trên */
export const safeArea = (sb: Pick<Storyboard, 'format'>) =>
  sb.format === 'short' ? {top: 0.08, bottom: 0.2, left: 0.06, right: 0.12} : {top: 0.06, bottom: 0.06, left: 0.06, right: 0.06};

/** padding CSS theo vùng an toàn */
export const safePadding = (sb: Pick<Storyboard, 'format' | 'width' | 'height'>): string => {
  const s = safeArea(sb);
  return `${s.top * sb.height}px ${s.right * sb.width}px ${s.bottom * sb.height}px ${s.left * sb.width}px`;
};

/** Số khung cảnh trước được kéo dài nằm dưới cảnh sau khi có chuyển cảnh chồng hình */
export const TRANSITION_FRAMES = 8;
export const OVERLAP_TRANSITIONS = new Set(['crossfade', 'whip', 'zoom_through', 'slide_left', 'slide_up', 'glitch']);
