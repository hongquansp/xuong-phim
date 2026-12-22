"""Chèn khoảng lặng giữa các nước đọc liền trong một khối giọng TTS, để người xem kịp xoay theo.

    uv run --no-project python chen_lang.py <thư_mục_voice> B13=1.0 B16=1.5 ...      (giữa các nước)
    uv run --no-project python chen_lang.py <thư_mục_voice> B26:ngung=0.5 B89:ngung=0,1.0   (tại [ngừng])

Chế độ ngung: model eleven_v4 không hiểu [ngừng] (elevenlabs_tts.py thay bằng dấu cách), nên chèn lặng đúng
chỗ [ngừng] của kịch bản; danh sách giây theo thứ tự dấu ngừng trong khối, 0 = bỏ qua (vd dấu ở đầu khối → dùng
audio_sync --pause cho khối trước), một số = dùng cho mọi dấu.

Với mỗi khối: lấy đoạn sau dấu hai chấm CUỐI CÙNG của lời đã gửi TTS (danh sách nước), chèn GIÂY lặng
sau mỗi dấu phẩy và sau dấu chấm kết thúc danh sách — trừ khi dấu chấm đó là cuối khối (khoảng lặng
cuối khối do `audio_sync.py --pause Bxx=GIÂY` lo, vì audio_sync cắt lặng đầu/cuối file).

Ghi <bid>.wav (audio_sync ưu tiên .wav hơn .mp3), dời mốc từng ký tự trong <bid>.align.json và cập nhật
audio_sha1 cho khớp file mới. Bản gốc align.json chép vào _goc_truoc_chen_lang/ (mp3 gốc giữ nguyên).
Chạy lại an toàn: luôn làm từ mp3 + align gốc trong _goc_truoc_chen_lang/.
"""
import hashlib
import json
import shutil
import subprocess
import sys
import wave
from pathlib import Path

SR = 44100


def main() -> None:
    vdir = Path(sys.argv[1])
    goc = vdir / "_goc_truoc_chen_lang"
    goc.mkdir(exist_ok=True)
    for arg in sys.argv[2:]:
        bid, sec = arg.split("=")
        mode = "nuoc"
        if bid.endswith(":ngung"):
            bid, mode = bid[:-6], "ngung"
        secs = [float(x) for x in sec.split(",")]
        sec = secs[0]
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
            """Điểm giữa khoảng lặng sau ký tự i (dấu câu) và chữ kế tiếp"""
            j = i + 1
            while j < len(text) and text[j].isspace():
                j += 1
            k = i - 1 if text[i] in ",.:;!?" else i
            while k > 0 and text[k].isspace():
                k -= 1
            return (en[k] + st[j]) / 2

        cuts, lens = [], []
        if mode == "nuoc":
            colon = text.rfind(":")
            assert colon > 0, f"{bid}: không thấy dấu hai chấm"
            dot = text.find(".", colon)
            dot = len(text) - 1 if dot < 0 else dot
            for i in range(colon + 1, dot + 1):
                if text[i] in ",." and i < last_char:  # dấu chấm cuối khối → để audio_sync --pause lo
                    cuts.append(gap_at(i))
                    lens.append(sec)
        else:
            import re
            parts = re.split(r"\[(?:ngừng|pause)\]", al["script_text"])
            for n_mark in range(len(parts) - 1):
                s_n = secs[n_mark] if len(secs) > 1 else sec
                prefix = re.sub(r"\s+", " ", " ".join(parts[: n_mark + 1])).strip()
                if not prefix or s_n <= 0:
                    continue
                assert text[: len(prefix)] == prefix, f"{bid}: lời gửi TTS khác kịch bản trước dấu ngừng {n_mark + 1}"
                cuts.append(gap_at(len(prefix) - 1))
                lens.append(s_n)
        # giải mã mp3 → PCM 16 bit mono
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(vdir / f"{bid}.mp3"), "-ac", "1", "-ar", str(SR),
                              "-f", "s16le", "-"], capture_output=True, check=True).stdout
        out, prev = bytearray(), 0
        for t, s_n in zip(cuts, lens):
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
        # dời mốc từng ký tự
        for n in range(len(st)):
            st[n] = round(st[n] + sum(s_n for t, s_n in zip(cuts, lens) if st[n] >= t), 3)
            en[n] = round(en[n] + sum(s_n for t, s_n in zip(cuts, lens) if en[n] > t), 3)
        al["character_start_times_seconds"], al["character_end_times_seconds"] = st, en
        al["audio_sha1"] = hashlib.sha1(wav_p.read_bytes()).hexdigest()
        al["chen_lang"] = {"che_do": mode, "giay": lens, "nguon": f"{bid}.mp3"}
        al_p.write_text(json.dumps(al, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{bid}: chèn {len(cuts)} chỗ ({', '.join(str(x) for x in lens)} s) → {wav_p.name} ({len(out) / 2 / SR:.2f}s)")


if __name__ == "__main__":
    main()
