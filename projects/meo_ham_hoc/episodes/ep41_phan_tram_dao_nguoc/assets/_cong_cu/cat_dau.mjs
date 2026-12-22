// Cắt tiếng thở/tiếng động ở đầu một khối giọng (không phải lời — Whisper chỉ nghe ra câu bịa), giữ khớp mốc từng ký tự.
// node cat_dau.mjs <thư mục voice> B03=0.45 B04=0.42   (giây cắt bỏ ở đầu; bản gốc còn trong _takes/s11)
import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const [dir, ...cuts] = process.argv.slice(2);
for (const c of cuts) {
  const [b, s] = c.split('='); const cut = Number(s);
  const mp3 = `${dir}/${b}.mp3`, tmp = `${dir}/${b}.cut.mp3`, alp = `${dir}/${b}.align.json`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(cut), '-i', mp3, '-c:a', 'libmp3lame', '-q:a', '2', tmp]);
  fs.renameSync(tmp, mp3);
  const al = JSON.parse(fs.readFileSync(alp, 'utf8'));
  for (const k of ['character_start_times_seconds', 'character_end_times_seconds']) al[k] = al[k].map((t) => Math.max(0, +(t - cut).toFixed(3)));
  al.audio_sha1 = crypto.createHash('sha1').update(fs.readFileSync(mp3)).digest('hex');
  al.trimmed_head_sec = cut;
  fs.writeFileSync(alp, JSON.stringify(al, null, 2));
  console.log(b, 'cắt', cut, 's · ký tự đầu lúc', al.character_start_times_seconds[0]);
}
