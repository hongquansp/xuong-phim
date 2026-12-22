/**
 * Đoạn THỬ chuyển động "phim rối nước" (ep21, 2026-12-10) — đứng riêng, không nằm trong Root.tsx, không ảnh hưởng tập nào.
 *   cd studio_remotion && npx remotion render src/dev/roi_nuoc_test.tsx RoiNuocTest <ra.mp4> --public-dir=<assets của tập>
 * Chủ kênh duyệt kiểu này thì mới đưa hiệu ứng nước vào khuôn anim_scene.
 */
import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, Img, Sequence, interpolate, random, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {displayFont, theme} from '../lib/theme';

const W = 1080;
const H = 1920;
const WATER = 1076; // mặt nước của ảnh nền mt_nen.png (937/1672 × 1920)
const DIR = 'style_test/';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Nhịp (khung, 30 fps)
const RISE = 4;
const CARD = 22;
const TYPE = [28, 74] as const;
const TAPS = [34, 44, 54, 80];
const STAR = 82;
const SHOCK = 94;
const SINK = 102;
const GONE = 134;

/** Bộ lọc làm mặt nước gợn: hai lớp nhiễu trôi ngược chiều → điểm ảnh xê dịch theo phương ngang là chính */
const WaterFilter: React.FC<{id: string; frame: number; scale: number; top: number; height: number; blur?: number}> = ({id, frame, scale, top, height, blur = 0}) => (
  <filter id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x={0} y={top - 420} width={W} height={height + 840} colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.006 0.045" numOctaves={2} seed={7} result="n1" />
    <feOffset in="n1" dx={0} dy={(frame * 1.7) % 400} result="m1" />
    <feTurbulence type="fractalNoise" baseFrequency="0.011 0.075" numOctaves={1} seed={23} result="n2" />
    <feOffset in="n2" dx={0} dy={-((frame * 1.1) % 400)} result="m2" />
    <feComposite in="m1" in2="m2" operator="arithmetic" k1={0} k2={0.5} k3={0.5} k4={0} result="m" />
    <feDisplacementMap in="SourceGraphic" in2="m" scale={scale} xChannelSelector="R" yChannelSelector="G" result="d" />
    {blur ? <feGaussianBlur in="d" stdDeviation={`${blur * 0.5} ${blur}`} /> : null}
  </filter>
);

/** Vị trí con rối: 0 = chìm hẳn, 1 = trồi hết cỡ */
const useLift = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const up = spring({frame: frame - RISE, fps, config: {damping: 13.5, stiffness: 130, mass: 0.9}});
  const a = Math.min(1.11, interpolate(up, [0, 1], [0.16, 1])); // khung đầu đã thấy chùm lông mũ
  // Chìm theo nấc: "ọc… ọc… ọc"
  const steps = [0, 0.2, 0.46, 0.74, 1.12];
  let down = 0;
  for (let i = 1; i < steps.length; i++) {
    const s = SINK + (i - 1) * 8;
    down += (steps[i] - steps[i - 1]) * interpolate(frame, [s, s + 5], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  }
  return a - down;
};

const Puppet: React.FC<{mirror?: boolean}> = ({mirror}) => {
  const frame = useCurrentFrame();
  const lift = useLift();
  const shocked = frame >= SHOCK;
  const ph = 900; // cao của hình trên khung; phần dưới 110 px luôn ngập
  const y = WATER + 110 + (1 - lift) * (ph - 110) + Math.sin(frame / 8) * 5;
  // Rối gỗ: lắc cứng, giật từng nhịp
  const tap = TAPS.reduce((s, t) => s + interpolate(frame, [t, t + 2, t + 7], [0, 1, 0], clamp), 0);
  const tremble = shocked && frame < SINK + 4 ? Math.sin(frame * 2.6) * 1.2 : 0;
  const rot = Math.sin(frame / 10) * 1.8 + tap * 2.6 + tremble;
  const pop = interpolate(frame, [SHOCK, SHOCK + 2, SHOCK + 7], [1, 1.05, 1], clamp);
  const ratio = shocked ? 573 / 936 : 679 / 934;
  const w = ph * ratio;
  // Tâm thân người ở hai ảnh lệch nhau → canh theo thân
  const bodyX = shocked ? 0.51 : 0.5 - 0.05;
  const left = 540 - w * bodyX;
  return (
    <div style={{position: 'absolute', left, top: y - ph, width: w, height: ph, transformOrigin: '50% 88%', transform: `rotate(${mirror ? rot * 0.9 : rot}deg) scale(${1 / pop}, ${pop})`}}>
      <Img src={staticFile(`${DIR}mt_cut/mt_tuong_${shocked ? 2 : 1}.png`)} style={{width: '100%', height: '100%'}} />
    </div>
  );
};

/** Giọt nước bắn lên rồi rơi xuống */
const Splash: React.FC<{at: number; n: number; power: number; spread: number; seed: string}> = ({at, n, power, spread, seed}) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > 34) return null;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}, (_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const side = r('s') < 0.5 ? -1 : 1;
        const x0 = 540 + side * (110 + r('x') * spread * 0.6);
        const vx = side * (1 + r('vx') * 8);
        const vy = -power * (0.35 + r('vy') * 0.65);
        const x = x0 + vx * t;
        const y = WATER + vy * t + 0.5 * 1.5 * t * t;
        if (y > WATER + 6) return null;
        const ang = (Math.atan2(vy + 1.5 * t, vx) * 180) / Math.PI;
        const size = 1.6 + r('r') ** 3 * 8;
        const speed = Math.hypot(vx, vy + 1.5 * t);
        const stretch = 1 + Math.min(1.6, speed / 16);
        const fade = interpolate(t, [0, 3, 34], [0, 1, 0.5], clamp);
        return (
          <g key={i} opacity={fade} transform={`translate(${x} ${y}) rotate(${ang})`}>
            <ellipse rx={size * stretch} ry={size} fill="rgba(150,235,200,0.45)" />
            <ellipse cx={size * 0.35 * stretch} cy={-size * 0.25} rx={size * 0.5 * stretch} ry={size * 0.38} fill="rgba(255,255,255,0.95)" />
          </g>
        );
      })}
    </svg>
  );
};

/** Màn nước tung lên lúc rối bật khỏi mặt nước: các lưỡi nước mờ, cao dần rồi sập */
const Crown: React.FC<{at: number; height: number; half: number; seed: string}> = ({at, height, half, seed}) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > 20) return null;
  const up = Math.sin(Math.min(1, t / 20) * Math.PI);
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, filter: 'blur(1.3px)', mixBlendMode: 'screen', WebkitMaskImage: `linear-gradient(180deg, #000 ${WATER - 60}px, transparent ${WATER + 8}px)`, opacity: interpolate(t, [0, 3, 12, 20], [0, 0.8, 0.5, 0], clamp)}}>
      {Array.from({length: 46}, (_, i) => {
        const r = (k: string) => random(`${seed}${i}${k}`);
        const side = i % 2 ? 1 : -1;
        const x = 540 + side * (half * (0.55 + r('x') * 0.5) + t * (1.5 + r('v') * 4));
        const h = height * (0.35 + r('h') * 0.65) * up;
        const w = 3 + r('w') * 9;
        const lean = side * (14 + r('l') * 95);
        return <path key={i} d={`M ${x - w} ${WATER + 12} Q ${x - w * 0.2 + lean * 0.3} ${WATER - h * 0.5} ${x + lean} ${WATER - h} Q ${x + w * 0.9 + lean * 0.4} ${WATER - h * 0.4} ${x + w} ${WATER + 12} Z`} fill={i % 3 ? 'rgba(190,255,226,0.5)' : 'rgba(255,255,255,0.75)'} />;
      })}
    </svg>
  );
};

/** Vòng sóng lan trên mặt nước */
const Rings: React.FC = () => {
  const frame = useCurrentFrame();
  const starts = [RISE, RISE + 5, RISE + 12, ...TAPS.slice(0, 3), STAR, SINK, SINK + 8, SINK + 16, SINK + 24, SINK + 30];
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}>
      {starts.map((s, i) => {
        const t = frame - s;
        if (t < 0 || t > 46) return null;
        const p = t / 46;
        const rx = 190 + Easing.out(Easing.quad)(p) * 560;
        return (
          <g key={i} opacity={(1 - p) * 0.5}>
            <ellipse cx={540} cy={WATER + 16 + p * 24} rx={rx} ry={rx * 0.13} fill="none" stroke="#c9ffe4" strokeWidth={5 * (1 - p) + 1} />
            <ellipse cx={540} cy={WATER + 22 + p * 26} rx={rx * 0.97} ry={rx * 0.125} fill="none" stroke="#003a26" strokeWidth={4} opacity={0.5} />
          </g>
        );
      })}
    </svg>
  );
};

/** Bong bóng lúc chìm: "ọc ọc" */
const Bubbles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 26}, (_, i) => {
        const s = SINK + 6 + random(`b${i}`) * 36;
        const t = frame - s;
        if (t < 0 || t > 11) return null;
        const r = (6 + random(`br${i}`) * 20) * interpolate(t, [0, 7], [0.3, 1], clamp);
        const x = 540 + (random(`bx${i}`) - 0.5) * 330;
        const y = WATER + 12 + random(`by${i}`) * 34;
        const popO = interpolate(t, [8, 11], [1, 0], clamp);
        return (
          <g key={i} opacity={popO}>
            <circle cx={x} cy={y - r * 0.4} r={r} fill="rgba(160,255,214,0.22)" stroke="rgba(220,255,240,0.85)" strokeWidth={2.4} />
            <circle cx={x - r * 0.35} cy={y - r * 0.75} r={r * 0.2} fill="#fff" />
          </g>
        );
      })}
    </svg>
  );
};

const Star: React.FC<{size: number; lit: boolean}> = ({size, lit}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'block'}}>
    <path d="M50 6 L62.5 36 L95 38.8 L70.3 60 L77.8 92 L50 74.8 L22.2 92 L29.7 60 L5 38.8 L37.5 36 Z" fill={lit ? '#ffc21a' : 'rgba(60,30,10,0.16)'} stroke={lit ? '#a85a00' : 'rgba(60,30,10,0.35)'} strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

const TEXT = 'Nước rút không báo trước.\nDưới đáy toàn cọc.';

const ReviewCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inn = spring({frame: frame - CARD, fps, config: {damping: 13, stiffness: 130}});
  if (frame < CARD) return null;
  const n = Math.round(interpolate(frame, [...TYPE], [0, TEXT.length], clamp));
  const star = spring({frame: frame - STAR, fps, config: {damping: 8, stiffness: 190, mass: 0.7}});
  const slam = interpolate(frame, [STAR, STAR + 2, STAR + 8], [0, 9, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 90, width: 840, top: 1210 + (1 - inn) * 760 + slam + Math.sin(frame / 14) * 4, transform: `rotate(${-1.4 + Math.sin(frame / 17) * 0.5}deg)`, background: 'linear-gradient(180deg,#fff3d6,#f6dfae)', border: '9px solid #8f1d16', outline: '4px solid #e0a52e', borderRadius: 30, padding: '26px 38px 30px', boxShadow: '0 24px 46px rgba(0,20,12,0.6)', fontFamily: theme.font, color: '#3a1a0a'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontSize: 36, fontWeight: 800}}>Một vị khách</div>
        <div style={{fontSize: 30, fontWeight: 600, opacity: 0.7}}>năm 938</div>
      </div>
      <div style={{display: 'flex', gap: 10, margin: '10px 0 8px'}}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{position: 'relative', width: 84, height: 84}}>
            <Star size={84} lit={false} />
            {i === 0 && frame >= STAR ? (
              <div style={{position: 'absolute', inset: 0, transform: `scale(${interpolate(star, [0, 1], [2.6, 1])}) rotate(${interpolate(star, [0, 1], [-50, 0])}deg)`, filter: 'drop-shadow(0 0 18px rgba(255,190,30,0.9))'}}>
                <Star size={84} lit />
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div style={{fontSize: 48, fontWeight: 800, lineHeight: 1.3, whiteSpace: 'pre-wrap', height: 126}}>
        {TEXT.slice(0, n)}
        {frame < STAR && Math.floor(frame / 6) % 2 === 0 ? <span style={{color: '#8f1d16'}}>|</span> : null}
      </div>
    </div>
  );
};

const Test: React.FC = () => {
  const frame = useCurrentFrame();
  const lift = useLift();
  const zoom = interpolate(frame, [0, STAR, 150], [1.03, 1.0, 1.05], {easing: Easing.inOut(Easing.quad)});
  const glow = interpolate(frame, [STAR, STAR + 3, STAR + 16], [0, 0.32, 0], clamp);
  const wet = Math.max(0, Math.min(1, lift));
  // Mép nước quanh thân rối: gợn lên xuống
  const wl = WATER + Math.sin(frame / 8) * 2;
  const half = interpolate(lift, [0.05, 0.3, 0.55, 0.8, 1], [60, 235, 285, 270, 225], clamp);
  return (
    <AbsoluteFill style={{background: '#02130d', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: `50% ${WATER}px`}}>
        <svg width={0} height={0} style={{position: 'absolute'}}>
          <defs>
            <WaterFilter id="wt" frame={frame} scale={26} top={WATER} height={H - WATER} />
            <WaterFilter id="wr" frame={frame} scale={58} top={WATER} height={H - WATER} blur={3} />
          </defs>
        </svg>
        {/* Nền tĩnh: mành tre, thuyền, cọc */}
        <Img src={staticFile(`${DIR}mt_nen.png`)} style={{position: 'absolute', inset: 0, width: W, height: H}} />
        {/* Nửa dưới của nền gợn sóng */}
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(${WATER + 14}px 0 0 0)`}}>
          <div style={{position: 'absolute', inset: 0, filter: 'url(#wt)'}}>
            <Img src={staticFile(`${DIR}mt_nen.png`)} style={{position: 'absolute', left: -30, top: 0, width: W + 60, height: H}} />
          </div>
        </div>
        {/* Bóng con rối soi dưới nước */}
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(${WATER}px 0 0 0)`, opacity: 0.62, WebkitMaskImage: `linear-gradient(180deg, transparent ${WATER}px, #000 ${WATER + 12}px, rgba(0,0,0,0.55) ${WATER + 420}px, transparent ${WATER + 800}px)`}}>
          <div style={{position: 'absolute', inset: 0, filter: 'url(#wr) brightness(0.62) saturate(1.1)'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scaleY(-1)`, transformOrigin: `50% ${WATER}px`}}>
              <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${H - WATER}px 0)`}}>
                <Puppet mirror />
              </div>
            </div>
          </div>
        </div>
        <Rings />
        {/* Con rối: chỉ phần trên mặt nước */}
        <div style={{position: 'absolute', inset: 0, clipPath: `path('M 0 0 H ${W} V ${wl + 6} H ${540 + half} Q 540 ${wl + 10 + half * 0.17} ${540 - half} ${wl + 6} H 0 Z')`}}>
          <Puppet />
        </div>
        {/* Viền nước sáng ôm chân rối */}
        <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: interpolate(wet, [0.02, 0.12, 1], [0, 0.9, 0.9], clamp)}}>
          {[0, 1].map((k) => {
            const hw = half * (k ? 0.94 : 1);
            const pts = Array.from({length: 33}, (_, i) => {
              const a = (i / 32) * Math.PI; // nửa vòng cung phía trước thân rối
              return `${540 - Math.cos(a) * hw} ${wl + 6 + k * 8 + Math.sin(a) * hw * 0.085 + Math.sin(i * 1.1 + frame / (3 + k)) * 2.6}`;
            });
            return <path key={k} d={`M ${pts.join(' L ')}`} fill="none" stroke={k ? 'rgba(0,40,26,0.55)' : 'rgba(214,255,236,0.8)'} strokeWidth={k ? 9 : 4.5} strokeLinecap="round" strokeLinejoin="round" />;
          })}
        </svg>
        <Crown at={RISE - 1} height={250} half={290} seed="c1" />
        <Crown at={GONE - 4} height={120} half={110} seed="c2" />
        <Splash at={RISE} n={150} power={36} spread={330} seed="a" />
        <Splash at={RISE + 4} n={90} power={24} spread={420} seed="b" />
        {[0, 1, 2, 3].map((i) => (
          <Splash key={i} at={SINK + i * 8} n={34 + i * 6} power={14 + i * 2} spread={260} seed={`s${i}`} />
        ))}
        <Splash at={GONE - 2} n={70} power={27} spread={60} seed="end" />
        <Bubbles />
      </AbsoluteFill>
      {/* Ánh đèn sân khấu lúc sao rơi xuống */}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 25% 68%, #ffd870, transparent 62%)', opacity: glow, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(0,10,6,0.62))'}} />
      <div style={{position: 'absolute', top: 118, left: 0, width: W, textAlign: 'center', opacity: frame < 14 ? 0 : 1, fontFamily: displayFont, fontSize: 78, color: '#ffe7a8', WebkitTextStroke: '12px #5d0f0b', paintOrder: 'stroke fill', transform: `scale(${spring({frame: frame - 13, fps: 30, config: {damping: 11}})})`}}>Sông Bạch Đằng</div>
      <ReviewCard />
      <div style={{position: 'absolute', top: 1600, left: 90, width: 840, textAlign: 'center', fontFamily: theme.font, fontWeight: 600, fontSize: 27, color: 'rgba(235,255,244,0.85)', textShadow: '0 2px 8px #000'}}>Đánh giá hư cấu · sự kiện có thật</div>
      <Sequence from={RISE}><Audio src={staticFile(`${DIR}mt_am/splash.wav`)} volume={0.8} /></Sequence>
      {TAPS.slice(0, 3).map((t) => <Sequence key={t} from={t}><Audio src={staticFile(`${DIR}mt_am/tap.wav`)} volume={0.7} /></Sequence>)}
      <Sequence from={STAR}><Audio src={staticFile(`${DIR}mt_am/ting.wav`)} volume={0.9} /></Sequence>
      {[0, 1, 2, 3].map((i) => <Sequence key={i} from={SINK + i * 8}><Audio src={staticFile(`${DIR}mt_am/oc${i}.wav`)} volume={0.9} /></Sequence>)}
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="RoiNuocTest" component={Test} width={W} height={H} fps={30} durationInFrames={150} />);
