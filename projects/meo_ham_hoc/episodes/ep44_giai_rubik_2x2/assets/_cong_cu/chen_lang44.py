"""Chèn khoảng lặng vào giữa một khối giọng TTS — ep44 (mở rộng chen_lang.py của ep32: gộp nhiều kiểu chèn cho cùng một khối).

    uv run --no-project python chen_lang44.py <thư_mục_voice> B11:nuoc=1.5 B12:nuoc@1=1.5 B12:ngung=0.8 B48:sau="lành lại."=1.5

Kiểu chèn (một khối có thể có nhiều đối số, gộp lại rồi ghi một lần):
  Bxx:nuoc[@k]=GIÂY   sau mỗi dấu phẩy/chấm của danh sách nước đứng sau dấu hai chấm (mặc định dấu hai chấm CUỐI; @k = dấu thứ k,
                      đếm từ 1) tới hết câu. Dấu chấm cuối khối bỏ qua (khoảng lặng cuối khối do audio_sync --pause lo).
  Bxx:ngung=GIÂY[,GIÂY…]  tại các dấu [ngừng] của kịch bản (eleven_v4 không hiểu [ngừng]); 0 = bỏ qua dấu đó.
  Bxx:sau=CỤM=GIÂY    ngay sau cụm chữ (lần đầu xuất hiện) trong lời đã gửi TTS.

Ghi <bid>.wav (audio_sync ưu tiên .wav), dời mốc từng ký tự trong <bid>.align.json, cập nhật audio_sha1.
Luôn làm từ mp3 + align gốc (align gốc chép vào _goc_truoc_chen_lang/), nên chạy lại an toàn; lần chạy sau thay hẳn lần trước
cho những khối có trong đối số.
"""
import hashlib
import json
import re
import shutil
import subprocess
import sys
import wave
from collections import defaultdict
from pathlib import Path

SR = 44100
sys.stdout.reconfigure(encoding="utf-8")


def main() -> None:
    vdir = Path(sys.argv[1])
    goc = vdir / "_goc_truoc_chen_lang"
    goc.mkdir(exist_ok=True)
    specs = defaultdict(list)
    for arg in sys.argv[2:]:
        head, rest = arg.split(":", 1)
        specs[head].append(rest)
    for bid, items in specs.items():
        al_p = vdir / f"{bid}.align.json"
        al_goc = goc / f"{bid}.align.json"
        if not al_goc.exists():
            shutil.copy2(al_p, al_goc)
        al = json.loads(al_goc.read_text(encoding="utf-8"))
        text, chars = al["sent_text"], al["characters"]
        st, en = list(al["character_start_times_seconds"]), list(al["character_end_times_seconds"])
        assert "".join(chars) == text, bid
        last_char = len(text.rstrip()) - 1

        def gap_at(i: int) -> float:
            """Điểm giữa khoảng lặng sau ký tự i và chữ kế tiếp"""
            j = i + 1
            while j < len(text) and text[j].isspace():
                j += 1
            k = i - 1 if text[i] in ",.:;!?" else i
            while k > 0 and text[k].isspace():
                k -= 1
            return (en[k] + st[min(j, len(st) - 1)]) / 2

        cuts: list[tuple[float, float, str]] = []
        for it in items:
            if it.startswith("nuoc"):
                m = re.fullmatch(r"nuoc(?:@(\d+))?=([\d.]+)", it)
                assert m, f"{bid}: sai cú pháp {it}"
                sec = float(m.group(2))
                colons = [i for i, ch in enumerate(text) if ch == ":"]
                assert colons, f"{bid}: không thấy dấu hai chấm"
                colon = colons[int(m.group(1)) - 1] if m.group(1) else colons[-1]
                dot = text.find(".", colon)
                dot = len(text) - 1 if dot < 0 else dot
                for i in range(colon + 1, dot + 1):
                    if text[i] in ",." and i < last_char:
                        cuts.append((gap_at(i), sec, f"nuoc@{i}"))
            elif it.startswith("ngung="):
                secs = [float(x) for x in it[6:].split(",")]
                parts = re.split(r"\[(?:ngừng|pause)\]", al["script_text"])
                for n_mark in range(len(parts) - 1):
                    s_n = secs[n_mark] if len(secs) > 1 else secs[0]
                    prefix = re.sub(r"\s+", " ", " ".join(parts[: n_mark + 1])).strip()
                    if not prefix or s_n <= 0:
                        continue
                    assert text[: len(prefix)] == prefix, f"{bid}: lời gửi TTS khác kịch bản trước dấu ngừng {n_mark + 1}"
                    cuts.append((gap_at(len(prefix) - 1), s_n, f"ngung{n_mark + 1}"))
            elif it.startswith("sau="):
                phrase, sec = it[4:].rsplit("=", 1)
                i = text.find(phrase)
                assert i >= 0, f"{bid}: không thấy cụm '{phrase}'"
                cuts.append((gap_at(i + len(phrase) - 1), float(sec), f"sau '{phrase}'"))
            else:
                raise SystemExit(f"{bid}: không hiểu {it}")
        cuts.sort()
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(vdir / f"{bid}.mp3"), "-ac", "1", "-ar", str(SR),
                              "-f", "s16le", "-"], capture_output=True, check=True).stdout
        out, prev = bytearray(), 0
        for t, s_n, _ in cuts:
            pos = min(round(t * SR), len(raw) // 2) * 2
            out += raw[prev:pos] + b"\x00\x00" * round(s_n * SR)
            prev = pos
        out += raw[prev:]
        wav_p = vdir / f"{bid}.wav"
        with wave.open(str(wav_p), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(bytes(out))
        for n in range(len(st)):
            st[n] = round(st[n] + sum(s_n for t, s_n, _ in cuts if st[n] >= t), 3)
            en[n] = round(en[n] + sum(s_n for t, s_n, _ in cuts if en[n] > t), 3)
        al["character_start_times_seconds"], al["character_end_times_seconds"] = st, en
        al["audio_sha1"] = hashlib.sha1(wav_p.read_bytes()).hexdigest()
        al["chen_lang"] = {"cho": [c[2] for c in cuts], "giay": [c[1] for c in cuts], "nguon": f"{bid}.mp3"}
        al_p.write_text(json.dumps(al, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{bid}: chèn {len(cuts)} chỗ ({', '.join(f'{c[2]}={c[1]}' for c in cuts)}) → {wav_p.name} ({len(out) / 2 / SR:.2f}s)")


if __name__ == "__main__":
    main()
