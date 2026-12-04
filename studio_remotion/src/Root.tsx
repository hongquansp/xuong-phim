import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './Episode';
import {GALLERY} from './fixtures';
import type {Storyboard} from './lib/types';

const meta = ({props}: {props: Storyboard}) => ({
  durationInFrames: props.audio.total_frames,
  fps: props.fps,
  width: props.width,
  height: props.height,
});

export const RemotionRoot: React.FC = () => (
  <>
    {/* Video của một tập — props = episodes/<ep_id>/03_storyboard.json (+ phần "render" do scripts/render.mjs thêm) */}
    <Composition id="Episode" component={Episode} fps={30} width={1920} height={1080} durationInFrames={GALLERY.audio.total_frames} defaultProps={GALLERY} calculateMetadata={meta} />
    {/* Mỗi template một cảnh, dữ liệu mẫu — để soát giao diện */}
    <Composition id="Gallery" component={Episode} fps={30} width={1920} height={1080} durationInFrames={GALLERY.audio.total_frames} defaultProps={GALLERY} calculateMetadata={meta} />
  </>
);
