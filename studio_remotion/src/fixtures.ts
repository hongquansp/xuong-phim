// Dữ liệu mẫu cho composition "Gallery": mỗi template một cảnh 75 khung — để soát giao diện từng template.
import type {Scene, Storyboard, TemplateType} from './lib/types';

const D = 75;

const mk = (i: number, template_type: TemplateType, template_props: Record<string, unknown>, extra: Partial<Scene> = {}): Scene => ({
  scene_id: `S${String(i + 1).padStart(3, '0')}`,
  chapter: 'Gallery',
  script_ref: 'B01',
  start_frame: i * D,
  duration_frames: D,
  start_sec: (i * D) / 30,
  duration_sec: D / 30,
  template_type,
  template_props,
  voice_text: '',
  on_screen_text: null,
  visual_asset_prompt: 'Ảnh minh họa (chưa có asset trong Gallery)',
  asset: {kind: 'text_only', generator: 'none', file: null, status: 'todo', negative_prompt: null, aspect_ratio: '16:9', source_license: null},
  camera_motion: 'slow_zoom_in',
  sfx_cue: null,
  transition_in: 'cut',
  ...extra,
});

const scenes: Scene[] = [
  mk(0, 'hook_title', {headline: 'Chỉ một con AI trả lời đúng', highlight_words: ['một', 'đúng'], sub: 'Phép thử 2 phút làm mình bất ngờ'}),
  mk(1, 'broll_fullscreen', {caption: 'Bài toán lớp chín, giải trong hai phút'}, {asset: {kind: 'ai_image', generator: 'nano_banana_2', file: 'assets/broll/thieu.png', status: 'todo', negative_prompt: null, aspect_ratio: '16:9', source_license: null}}),
  mk(2, 'talking_point', {text: 'Tự tin không có nghĩa là đúng', emphasis: ['tự tin', 'đúng'], background: 'solid'}),
  mk(3, 'stat_callout', {value: 73.5, decimals: 1, suffix: '%', label: 'người dùng tin câu trả lời đầu tiên của AI', source: 'Khảo sát minh họa, 2026', fact_id: 'F1'}),
  mk(4, 'quote_card', {quote: 'Một mô hình nói sai một cách tự tin còn nguy hiểm hơn một mô hình nói không biết.', author: 'Nguyễn Văn A', role: 'nhà nghiên cứu AI', source: 'Phỏng vấn minh họa'}),
  mk(5, 'split_compare', {left: {title: 'AI miễn phí', items: ['Nhanh', 'Hay bịa số liệu']}, right: {title: 'AI trả phí', items: ['Chậm hơn', 'Dẫn nguồn rõ']}, verdict: 'Đáng tiền: bản trả phí'}),
  mk(6, 'list_reveal', {title: '3 cách kiểm tra AI', items: ['Hỏi lại theo cách khác', 'Yêu cầu dẫn nguồn', 'Thử bằng bài có đáp án'], numbered: true}),
  mk(7, 'timeline', {title: 'Chặng đường của chatbot', events: [{date: '2022', label: 'Ra mắt đại trà'}, {date: '2024', label: 'Đa phương thức'}, {date: '2026', label: 'Tác tử tự làm việc'}], highlight_index: 2}),
  mk(8, 'screen_demo', {focus: [{at_frame: 15, x: 0.55, y: 0.1, w: 0.4, h: 0.4}]}, {asset: {kind: 'screen_capture', generator: 'none', file: 'assets/broll/demo.mp4', status: 'todo', negative_prompt: null, aspect_ratio: '16:9', source_license: null}, camera_motion: 'static'}),
  mk(9, 'chapter_card', {number: 2, title: 'Phép thử thứ hai'}),
  mk(10, 'outro_cta', {cta_text: 'Xem tiếp: mình chấm điểm thế nào?', next_video_hint: 'Video bên trái 👈', end_screen_layout: 'video_left_subscribe_right'}),
];

export const GALLERY: Storyboard = {
  episode_id: 'gallery',
  format: 'long',
  fps: 30,
  width: 1920,
  height: 1080,
  timing_source: 'measured',
  audio: {voice_file: null, voice_frames: 0, total_frames: scenes.length * D, total_duration_sec: (scenes.length * D) / 30, music_file: null, lufs_target: -14},
  scenes,
  render: {draft: true, available_files: [], timing_blocks: [], missing_assets: 0},
};
