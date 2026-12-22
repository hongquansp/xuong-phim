// Rút ngắn một khoảng LẶNG bên trong khối giọng (chỗ nghỉ dài quá), giữ khớp mốc từng ký tự. Bản gốc còn trong _takes/.
// node cat_lang.mjs <thư mục voice> B01=2.22-2.49 …   (giây bắt đầu – kết thúc của đoạn lặng bỏ đi)
import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const [dir, ...cuts] = process.argv.slice(2);
for (const c of cuts) {
  const [b, r] = c.split('='); const [t0, t1] = r.split('-').map(Number); const cut = t1 - t0;
  const mp3 = `${dir}/${b}.mp3`, tmp = `${dir}/${b}.cut.mp3`, alp = `${dir}/${b}.align.json`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-af', `aselect='not(between(t,${t0},${t1}))',asetpts=N/SR/TB`, '-c:a', 'libmp3lame', '-q:a', '2', tmp]);
  fs.renameSync(tmp, mp3);
  const al = JSON.parse(fs.readFileSync(alp, 'utf8'));
  const shift = (t) => +(t <= t0 ? t : t >= t1 ? t - cut : t0).toFixed(3);
  for (const k of ['character_start_times_seconds', 'character_end_times_seconds']) al[k] = al[k].map(shift);
  al.audio_sha1 = crypto.createHash('sha1').update(fs.readFileSync(mp3)).digest('hex');
  al.trimmed_pause = [t0, t1];
  fs.writeFileSync(alp, JSON.stringify(al, null, 2));
  console.log(b, 'bỏ', cut.toFixed(2), 's lặng ở', t0);
}
