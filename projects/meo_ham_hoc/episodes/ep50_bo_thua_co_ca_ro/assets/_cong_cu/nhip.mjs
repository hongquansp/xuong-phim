// Đổi nhịp RIÊNG một số khối giọng trước khi ghép (vd đoạn tình cảm đọc chậm lại), giữ khớp mốc từng ký tự. Bản gốc còn trong _takes/.
// node nhip.mjs <thư mục voice> B09=0.88 B10=0.88   (< 1 = chậm lại; nhân thêm với --tempo chung của audio_sync.py)
import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const [dir, ...items] = process.argv.slice(2);
for (const c of items) {
  const [b, s] = c.split('='); const k = Number(s);
  const mp3 = `${dir}/${b}.mp3`, tmp = `${dir}/${b}.nhip.mp3`, alp = `${dir}/${b}.align.json`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-af', `atempo=${k}`, '-c:a', 'libmp3lame', '-q:a', '2', tmp]);
  fs.renameSync(tmp, mp3);
  const al = JSON.parse(fs.readFileSync(alp, 'utf8'));
  for (const key of ['character_start_times_seconds', 'character_end_times_seconds']) al[key] = al[key].map((t) => +(t / k).toFixed(3));
  al.audio_sha1 = crypto.createHash('sha1').update(fs.readFileSync(mp3)).digest('hex');
  al.block_tempo = k;
  fs.writeFileSync(alp, JSON.stringify(al, null, 2));
  console.log(b, 'nhịp riêng', k);
}
