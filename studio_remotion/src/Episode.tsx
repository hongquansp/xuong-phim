import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {DraftBadge, assetSrc} from './components';
import {Subtitles} from './components/Subtitles';
import {transitionStyle} from './lib/motion';
import {OVERLAP_TRANSITIONS, TRANSITION_FRAMES, applyTheme, theme} from './lib/theme';
import type {Storyboard, TemplateProps, TemplateType, TimingBlock} from './lib/types';
import {BrollFullscreen} from './templates/BrollFullscreen';
import {ChapterCard} from './templates/ChapterCard';
import {HookTitle} from './templates/HookTitle';
import {ListReveal} from './templates/ListReveal';
import {BattleMap} from './templates/BattleMap';
import {OutroCta} from './templates/OutroCta';
import {QuoteCard} from './templates/QuoteCard';
import {ScreenDemo} from './templates/ScreenDemo';
import {SplitCompare} from './templates/SplitCompare';
import {StatCallout} from './templates/StatCallout';
import {TalkingPoint} from './templates/TalkingPoint';
import {Timeline} from './templates/Timeline';

/** Bảng ánh xạ template_type → component (skill 05, Bước 2) */
export const TEMPLATES: Record<TemplateType, React.FC<TemplateProps>> = {
  hook_title: HookTitle,
  broll_fullscreen: BrollFullscreen,
  talking_point: TalkingPoint,
  stat_callout: StatCallout,
  quote_card: QuoteCard,
  split_compare: SplitCompare,
  list_reveal: ListReveal,
  battle_map: BattleMap,
  timeline: Timeline,
  screen_demo: ScreenDemo,
  chapter_card: ChapterCard,
  outro_cta: OutroCta,
};

const SceneShell: React.FC<TemplateProps> = ({scene, sb}) => {
  const f = useCurrentFrame();
  const Comp = TEMPLATES[scene.template_type] ?? BrollFullscreen;
  return (
    <AbsoluteFill style={transitionStyle(scene.transition_in, f, TRANSITION_FRAMES)}>
      <Comp scene={scene} sb={sb} />
    </AbsoluteFill>
  );
};

/** Nhạc nền: nhỏ khi đang có lời (≈ -22 dB), lớn hơn ở khoảng lặng; chuyển mức trong 8 khung;
 *  tắt dần 15 khung (0,5 s) cuối video để không bị cắt ngang */
const MUSIC_TAIL_FADE = 15;
const musicVolume = (blocks: TimingBlock[], total: number) => (f: number) => {
  const tail = interpolate(f, [total - MUSIC_TAIL_FADE, total - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (!blocks.length) return 0.12 * tail;
  let d = Infinity;
  for (const b of blocks) {
    if (f >= b.start_frame && f <= b.end_frame) return 0.08 * tail;
    d = Math.min(d, Math.abs(f - b.start_frame), Math.abs(f - b.end_frame));
  }
  return interpolate(d, [0, 8], [0.08, 0.22], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * tail;
};

export const Episode: React.FC<Storyboard> = (sb) => {
  applyTheme(sb.theme); // theme của dự án/tập — đặt trước khi các cảnh đọc màu
  const avail = new Set(sb.render?.available_files ?? []);
  const blocks = sb.render?.timing_blocks ?? [];
  const has = (p: string | null): p is string => !!p && avail.has(p);
  const sfxFile = (name: string) => ['wav', 'mp3', 'm4a', 'ogg'].map((e) => `assets/sfx/${name}.${e}`).find((p) => avail.has(p)) ?? null;
  return (
    <AbsoluteFill style={{backgroundColor: theme.bg}}>
      {sb.scenes.map((s, i) => {
        const next = sb.scenes[i + 1];
        // Chuyển cảnh chồng hình: kéo dài cảnh TRƯỚC nằm dưới cảnh sau — không dời mốc nào (skill 05, Bước 4)
        const extra = next && OVERLAP_TRANSITIONS.has(next.transition_in) ? TRANSITION_FRAMES : 0;
        return (
          <Sequence key={s.scene_id} name={`${s.scene_id} · ${s.template_type}`} from={s.start_frame} durationInFrames={s.duration_frames + extra} premountFor={30}>
            <SceneShell scene={s} sb={sb} />
          </Sequence>
        );
      })}
      {has(sb.audio.voice_file) && <Audio src={assetSrc(sb.audio.voice_file)} />}
      {has(sb.audio.music_file) && <Audio src={assetSrc(sb.audio.music_file)} volume={musicVolume(blocks, sb.audio.total_frames)} loop />}
      {sb.scenes.map((s) => {
        const file = s.sfx_cue ? sfxFile(s.sfx_cue.name) : null;
        if (!s.sfx_cue || !file) return null;
        return (
          <Sequence key={`sfx-${s.scene_id}`} name={`SFX ${s.sfx_cue.name}`} from={s.start_frame + s.sfx_cue.offset_frames} durationInFrames={180}>
            <Audio src={assetSrc(file)} volume={10 ** (s.sfx_cue.gain_db / 20)} />
          </Sequence>
        );
      })}
      <Subtitles sb={sb} />
      {(sb.render?.draft ?? true) && <DraftBadge sb={sb} />}
    </AbsoluteFill>
  );
};
