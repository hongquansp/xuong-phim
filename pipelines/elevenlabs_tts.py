# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///
"""
elevenlabs_tts.py — Giọng đọc AI (ElevenLabs) cho xưởng phim.

Key: biến môi trường ELEVENLABS_API_KEY (hoặc dòng ELEVENLABS_API_KEY=... trong .env ở gốc dự án — đã gitignore).
Script không bao giờ in key.

  uv run pipelines/elevenlabs_tts.py account                     gói, số ký tự đã dùng / còn lại
  uv run pipelines/elevenlabs_tts.py models                      model nào đọc được tiếng Việt
  uv run pipelines/elevenlabs_tts.py voices [--lang vi] [--gender female|male] [--limit 30] [--json f.json] [--mine]
  uv run pipelines/elevenlabs_tts.py audition --ep <ep_id> --voices <spec>,<spec> [--text "..."] [--model id]
        spec = voice_id (giọng đã có trong tài khoản) hoặc public_owner_id:voice_id (giọng thư viện — sẽ được thêm vào tài khoản)
  uv run pipelines/elevenlabs_tts.py synth --ep <ep_id> [--only B03,B05] [--force] [--speed 1.1] [--seed N] [--replace "a=b"]
        Đọc từng khối của 02_script_voice.md → assets/voice/B01.mp3 … (dùng tts_* trong frontmatter brief),
        chỉ tạo lại khối có lời thay đổi (tiết kiệm ký tự). Kèm B01.align.json (mốc từng ký tự, cùng giá —
        tắt bằng --no-timestamps) để audio_sync.py tính mốc từng từ cho phụ đề. Sau đó chạy pipelines/audio_sync.py.
  uv run pipelines/elevenlabs_tts.py sfx --ep <ep_id> --name <ten_snake> --text "<mô tả EN>" --duration <giây> [--influence 0.5] [--force]
  uv run pipelines/elevenlabs_tts.py music --ep <ep_id> --text "<mô tả>" --seconds <giây> [--out assets/music/bed.mp3] [--force]
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import re
import sys
import unicodedata
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from studio_paths import StudioPathError, resolve_episode  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8")
sys.stderr.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parents[1]
API = "https://api.elevenlabs.io"
MODEL_PREF = ["eleven_v3", "eleven_turbo_v2_5", "eleven_flash_v2_5", "eleven_multilingual_v2"]
DEFAULT_AUDITION = (
    "Mỗi lần trời mưa, có một mùi rất dễ chịu bốc lên từ mặt đất, đúng không? "
    "Nhưng sự thật là… mùi đó do vi khuẩn tạo ra. Ừ, mình không đùa đâu!"
)


def die(msg: str, code: int = 1) -> None:
    print(f"✗ {msg}", file=sys.stderr)
    sys.exit(code)


def load_key() -> str:
    key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not key:
        env = ROOT / ".env"
        if env.exists():
            for line in env.read_text(encoding="utf-8").splitlines():
                m = re.match(r"\s*ELEVENLABS_API_KEY\s*=\s*['\"]?([^'\"\s#]+)", line)
                if m:
                    key = m.group(1)
    if not key:
        die("Thiếu ELEVENLABS_API_KEY — đặt biến môi trường hoặc thêm dòng ELEVENLABS_API_KEY=... vào file .env ở gốc dự án.", 2)
    return key


KEY = ""


def api(method: str, path: str, *, params: dict | None = None, body: dict | None = None, audio: bool = False, timeout: int = 180):
    url = API + path + ("?" + urlencode(params) if params else "")
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = Request(url, data=data, method=method, headers={
        "xi-api-key": KEY,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg" if audio else "application/json",
        "User-Agent": "youtube-studio-pipeline/1.0",
    })
    try:
        with urlopen(req, timeout=timeout) as r:
            raw = r.read()
    except HTTPError as e:
        detail = e.read().decode("utf-8", "replace")
        raise RuntimeError(f"HTTP {e.code} {method} {path}: {detail}") from None
    except URLError as e:
        raise RuntimeError(f"Lỗi kết nối {method} {path}: {e.reason}") from None
    return raw if audio else json.loads(raw)


def slug(s: str) -> str:
    s = unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")[:40] or "voice"


def frontmatter(md: str) -> dict:
    m = re.match(r"^---\n(.*?)\n---", md.replace("\r\n", "\n"), re.S)
    out: dict = {}
    for line in (m.group(1).split("\n") if m else []):
        kv = re.match(r"^([A-Za-z_][\w-]*):\s*(.*)$", line)
        if not kv:
            continue
        v = kv.group(2).strip()
        if v[:1] in "\"'":
            end = v.find(v[0], 1)
            v = v[1:end] if end > 0 else v[1:]
        else:
            v = re.sub(r"\s+#.*$", "", v).strip()
            if v in ("", "null", "~"):
                v = None
            else:
                try:
                    v = float(v) if "." in v else int(v)
                except ValueError:
                    pass
        out[kv.group(1)] = v
    return out


def norm(s: str) -> str:
    return unicodedata.normalize("NFC", s).lower()


def parse_script(md: str) -> list[tuple[str, str]]:
    rows, cols = [], None
    for line in md.replace("\r\n", "\n").split("\n"):
        t = line.strip()
        if not t.startswith("|"):
            cols = None
            continue
        cells = [c.strip() for c in t.strip("|").split("|")]
        if any(norm(c).startswith("thoại đọc") for c in cells):
            cols = {"id": 0, "voice": None}
            for i, c in enumerate(cells):
                if norm(c) == "id":
                    cols["id"] = i
                elif norm(c).startswith("thoại"):
                    cols["voice"] = i
            continue
        if cols and cols["voice"] is not None and re.fullmatch(r"B\d{2,3}", cells[cols["id"]] if cols["id"] < len(cells) else ""):
            rows.append((cells[cols["id"]], cells[cols["voice"]]))
    return rows


# ------------------------------------------------------------------ lệnh ---
def tts_models() -> list[dict]:
    return [m for m in api("GET", "/v1/models") if m.get("can_do_text_to_speech")]


def vi_models() -> list[str]:
    ids = [m["model_id"] for m in tts_models() if any(l.get("language_id") == "vi" for l in m.get("languages", []))]
    return sorted(ids, key=lambda x: MODEL_PREF.index(x) if x in MODEL_PREF else 99)


def pick_model() -> str:
    """Model đọc tiếng Việt tốt nhất; key không có quyền models_read → mặc định eleven_v3."""
    try:
        return (vi_models() or [MODEL_PREF[0]])[0]
    except RuntimeError as e:
        if "missing_permissions" in str(e):
            return MODEL_PREF[0]
        raise


def cmd_account(_a) -> None:
    s = api("GET", "/v1/user/subscription")
    used, limit = s.get("character_count", 0), s.get("character_limit", 0)
    print(f"Gói: {s.get('tier')} · trạng thái: {s.get('status')}")
    print(f"Ký tự tháng này: {used:,} / {limit:,} (còn {max(0, limit - used):,})")
    if s.get("next_character_count_reset_unix"):
        from datetime import datetime, timezone
        print(f"Làm mới lúc: {datetime.fromtimestamp(s['next_character_count_reset_unix'], timezone.utc):%Y-%m-%d}")
    print(f"Giới hạn giọng tùy chỉnh: {s.get('voice_limit')} · đã dùng: {s.get('voice_slots_used', '?')}")
    if str(s.get("tier", "")).lower() == "free":
        print("⚠ Gói Free: KHÔNG có giấy phép thương mại và phải ghi công ElevenLabs — cần gói trả phí nếu video bật kiếm tiền.")


def cmd_models(_a) -> None:
    for m in tts_models():
        vi = any(l.get("language_id") == "vi" for l in m.get("languages", []))
        print(f"{'✓' if vi else '·'} {m['model_id']:<28} {m.get('name', '')}  ({len(m.get('languages', []))} ngôn ngữ)")
    print("✓ = đọc được tiếng Việt")


def cmd_voices(a) -> None:
    rows: list[dict] = []
    if a.mine:
        for v in api("GET", "/v1/voices").get("voices", []):
            labels = v.get("labels") or {}
            rows.append({"name": v.get("name"), "voice_id": v.get("voice_id"), "public_owner_id": None, "gender": labels.get("gender"),
                         "age": labels.get("age"), "accent": labels.get("accent"), "use_case": labels.get("use_case"),
                         "descriptive": labels.get("descriptive"), "language": labels.get("language"), "usage_1y": None,
                         "cloned_by": None, "category": v.get("category"), "preview_url": v.get("preview_url"), "description": v.get("description")})
    else:
        page = 0
        while len(rows) < 300:
            params = {"page_size": 100, "page": page, "language": a.lang}
            if a.gender:
                params["gender"] = a.gender
            r = api("GET", "/v1/shared-voices", params=params)
            for v in r.get("voices", []):
                rows.append({"name": v.get("name"), "voice_id": v.get("voice_id"), "public_owner_id": v.get("public_owner_id"),
                             "gender": v.get("gender"), "age": v.get("age"), "accent": v.get("accent"), "use_case": v.get("use_case"),
                             "descriptive": v.get("descriptive"), "language": v.get("language"), "usage_1y": v.get("usage_character_count_1y"),
                             "cloned_by": v.get("cloned_by_count"), "free_ok": v.get("free_users_allowed"), "category": v.get("category"),
                             "preview_url": v.get("preview_url"), "description": (v.get("description") or "")[:300]})
            if not r.get("has_more"):
                break
            page += 1
        rows.sort(key=lambda x: x.get("usage_1y") or 0, reverse=True)
    if a.json:
        Path(a.json).parent.mkdir(parents=True, exist_ok=True)
        Path(a.json).write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(rows)} giọng{'' if a.mine else f' (thư viện, ngôn ngữ {a.lang})'} — sắp theo mức dùng 1 năm:")
    for i, v in enumerate(rows[: a.limit], 1):
        print(f"{i:>2}. {v['name'][:34]:<34} {str(v.get('gender') or '-'):<7} {str(v.get('age') or '-'):<12} "
              f"{str(v.get('use_case') or '-')[:22]:<22} {str(v.get('descriptive') or '-')[:16]:<16} "
              f"dùng1n={v.get('usage_1y') or 0:>12,} · {(v['public_owner_id'] + ':') if v.get('public_owner_id') else ''}{v['voice_id']}")


def synthesize(voice_id: str, text: str, model: str, settings: dict, seed: int | None = None,
               timestamps: bool = False) -> bytes | tuple[bytes, dict | None]:
    """timestamps=True → gọi /with-timestamps (cùng giá): trả (audio, alignment) — alignment là mốc từng ký tự
    của chính chuỗi `text` đã gửi; dùng cho phụ đề từng từ (audio_sync.py ghi vào audio_timing.words)."""
    path, params = f"/v1/text-to-speech/{voice_id}", {"output_format": "mp3_44100_128"}
    if timestamps:
        path += "/with-timestamps"
    body: dict = {"text": text, "model_id": model, "voice_settings": settings, "language_code": "vi"}
    if seed is not None:
        body["seed"] = seed

    def call() -> bytes | tuple[bytes, dict | None]:
        if not timestamps:
            return api("POST", path, params=params, body=body, audio=True)
        r = api("POST", path, params=params, body=body)
        return base64.b64decode(r["audio_base64"]), r.get("alignment")

    for _ in range(4):
        try:
            return call()
        except RuntimeError as e:
            msg = str(e)
            if "language_code" in msg and "language_code" in body:
                body = {k: v for k, v in body.items() if k != "language_code"}
            elif any(k in msg for k in ("voice_settings", "stability", "similarity", "style", "speed")) and "voice_settings" in body:
                # model không nhận cài đặt này → dùng mặc định của giọng, nhưng phải báo to
                print(f"⚠ Model {model} từ chối voice_settings {settings} — dùng cài đặt mặc định của giọng (tốc độ KHÔNG được áp dụng). Lỗi: {msg[:200]}", file=sys.stderr)
                body = {k: v for k, v in body.items() if k != "voice_settings"}
            else:
                raise
    return call()


def default_settings(model: str, fm: dict | None = None) -> dict:
    fm = fm or {}
    if model.startswith("eleven_v3"):
        st = fm.get("tts_stability", 0.5)
        return {"stability": st if st in (0.0, 0.5, 1.0) else 0.5}
    s = {"stability": fm.get("tts_stability", 0.45), "similarity_boost": fm.get("tts_similarity", 0.8),
         "style": fm.get("tts_style", 0.3), "use_speaker_boost": True}
    if fm.get("tts_speed"):
        s["speed"] = fm["tts_speed"]
    return s


BREAK_TAG_MODELS = ("eleven_multilingual_v2", "eleven_turbo_v2", "eleven_flash_v2")  # model đã biết chắc hiểu thẻ <break>


def to_speech_text(text: str, model: str) -> str:
    # Thẻ <break> chỉ dùng cho model đã biết chắc hỗ trợ; model khác (v3, v4…) bỏ "…" (tránh sinh tiếng thở hắt), dùng dấu câu sẵn có (. ? !)
    pause = ' <break time="0.6s" /> ' if model.startswith(BREAK_TAG_MODELS) else " "
    return re.sub(r"\s+", " ", re.sub(r"\[ngừng\]", pause, text)).strip()


def parse_replacements(items: list[str] | None) -> list[tuple[str, str]]:
    pairs: list[tuple[str, str]] = []
    for raw in items or []:
        if "=" not in raw:
            die(f"--replace cần dạng 'từ_gốc=cách_đọc', nhận: {raw}", 2)
        src, dst = raw.split("=", 1)
        src = src.strip()
        if not src:
            die(f"--replace thiếu từ gốc: {raw}", 2)
        pairs.append((src, dst.strip()))
    return pairs


def apply_replacements(text: str, pairs: list[tuple[str, str]]) -> str:
    for src, dst in pairs:
        pat = rf"(?<!\w){re.escape(src)}(?!\w)" if re.match(r"^\w.*\w$|^\w$", src) else re.escape(src)
        text = re.sub(pat, lambda _m, d=dst: d, text, flags=re.IGNORECASE)
    return text


def cmd_audition(a) -> None:
    ep = Path(a.ep)
    out = ep / "assets" / "voice" / "_audition"
    out.mkdir(parents=True, exist_ok=True)
    model = a.model or pick_model()
    can_list = True
    try:
        mine = {v["voice_id"]: v.get("name") for v in api("GET", "/v1/voices").get("voices", [])}
    except RuntimeError as e:
        if "missing_permissions" not in str(e):
            raise
        mine, can_list = {}, False
        print("ⓘ Key không có quyền voices_read — dùng thẳng voice ID (giọng phải có sẵn trong tài khoản hoặc là giọng mặc định).")
    added, made = [], []
    for i, spec in enumerate([s.strip() for s in a.voices.split(",") if s.strip()], 1):
        owner, vid = spec.split(":", 1) if ":" in spec else (None, spec)
        name = mine.get(vid) or (None if can_list else vid)
        text = to_speech_text(a.text, model)
        audio = None
        if name is None:
            if not owner:
                print(f"⚠ {vid}: không có trong tài khoản và thiếu public_owner_id — bỏ qua")
                continue
            info = api("GET", "/v1/shared-voices", params={"page_size": 100, "search": vid}).get("voices", [])
            name = next((v.get("name") for v in info if v.get("voice_id") == vid), vid)
            # Thử đọc thẳng bằng giọng thư viện (không tốn slot); không được mới thêm vào tài khoản
            try:
                audio = synthesize(vid, text, model, default_settings(model))
            except RuntimeError as first:
                try:
                    r = api("POST", f"/v1/voices/add/{owner}/{vid}", body={"new_name": f"[thử] {name}"[:60]})
                except RuntimeError as e:
                    print(f"⚠ {name}: không đọc thẳng được ({first}) và không thêm được vào tài khoản — {e}")
                    continue
                vid = r.get("voice_id", vid)
                added.append(f"{name} ({vid})")
        if audio is None:
            try:
                audio = synthesize(vid, text, model, default_settings(model))
            except RuntimeError as e:
                print(f"⚠ {name}: tạo giọng lỗi — {e}")
                continue
        f = out / f"{i:02d}_{slug(name)}__{model.replace('eleven_', '')}.mp3"
        f.write_bytes(audio)
        made.append(f)
        print(f"✓ {f}  ← {name} · {vid}")
    print(f"Model: {model} · {len(made)} file thử · {len(a.text)} ký tự/file")
    if added:
        print("Đã thêm vào tài khoản ElevenLabs (xóa được trong My Voices nếu không dùng): " + "; ".join(added))


def cmd_synth(a) -> None:
    if a.seed is not None and not (0 <= a.seed <= 4294967295):
        die("--seed phải là số nguyên không âm (0..4294967295).", 2)
    repls = parse_replacements(a.replace)
    ep = Path(a.ep)
    fm = frontmatter((ep / "00_input_brief.md").read_text(encoding="utf-8"))
    vid = fm.get("tts_voice_id")
    if not vid:
        die("Brief chưa có tts_voice_id — chọn giọng trước (lệnh audition).")
    model = fm.get("tts_model") or pick_model()
    settings = default_settings(model, fm)
    if a.speed:
        settings["speed"] = a.speed  # ghi đè tốc độ cho lần tạo này (không phải sửa brief đã duyệt)
    blocks = parse_script((ep / "02_script_voice.md").read_text(encoding="utf-8"))
    if not blocks:
        die("Không thấy bảng kịch bản (cột 'Thoại đọc', dòng | B01 | …).")
    only = {x.strip() for x in a.only.split(",")} if a.only else None
    vdir = ep / "assets" / "voice"
    vdir.mkdir(parents=True, exist_ok=True)
    man_p = vdir / "_tts_manifest.json"
    man = json.loads(man_p.read_text(encoding="utf-8")) if man_p.exists() else {}
    chars, n = 0, 0
    for bid, voice in blocks:
        if only and bid not in only:
            continue
        text = apply_replacements(to_speech_text(voice, model), repls)
        sig = [text, vid, model, settings] + ([a.seed] if a.seed is not None else [])
        h = hashlib.sha1(json.dumps(sig, ensure_ascii=False).encode()).hexdigest()
        f = vdir / f"{bid}.mp3"
        if f.exists() and man.get(bid) == h and not a.force:
            continue
        for old in vdir.glob(f"{bid}.*"):
            if old.suffix.lower() in (".wav", ".flac", ".m4a", ".aac", ".ogg"):
                old.rename(old.with_name(old.name + ".bak"))
        align_p = vdir / f"{bid}.align.json"
        if a.no_timestamps:
            f.write_bytes(synthesize(vid, text, model, settings, seed=a.seed))
            align_p.unlink(missing_ok=True)
        else:
            audio, align = synthesize(vid, text, model, settings, seed=a.seed, timestamps=True)
            f.write_bytes(audio)
            if align and align.get("characters"):
                # Mốc ký tự của chuỗi đã gửi TTS; kèm lời gốc trong kịch bản để phụ đề hiện đúng chữ (không hiện chữ phiên âm của --replace)
                align_p.write_text(json.dumps({"block_id": bid, "sent_text": text, "script_text": voice, "audio_sha1": hashlib.sha1(audio).hexdigest(),
                                               **{k: align[k] for k in ("characters", "character_start_times_seconds", "character_end_times_seconds")}},
                                              ensure_ascii=False), encoding="utf-8")
            else:
                print(f"⚠ {bid}: API không trả mốc thời gian — khối này sẽ không có phụ đề từng từ", file=sys.stderr)
                align_p.unlink(missing_ok=True)
        man[bid] = h
        chars += len(text)
        n += 1
        print(f"✓ {bid} ({len(text)} ký tự)")
    man_p.write_text(json.dumps(man, indent=2), encoding="utf-8")
    print(f"Xong: {n} khối mới · {chars} ký tự · giọng {vid} · model {model}. Tiếp: uv run pipelines/audio_sync.py --ep {ep}")


def cmd_sfx(a) -> None:
    if not re.fullmatch(r"[a-z0-9_]+", a.name):
        die(f"--name chỉ gồm chữ thường, số, gạch dưới: {a.name}", 2)
    if a.duration <= 0:
        die("--duration phải > 0 giây.", 2)
    if not (0.0 <= a.influence <= 1.0):
        die("--influence phải nằm trong [0.0, 1.0].", 2)
    out = Path(a.ep) / "assets" / "sfx" / f"{a.name}.mp3"
    if out.exists() and not a.force:
        print(f"↷ Bỏ qua {out} (đã có — dùng --force để tạo lại)")
        return
    body = {
        "text": a.text,
        "duration_seconds": float(a.duration),
        "prompt_influence": float(a.influence),
    }
    raw = api("POST", "/v1/sound-generation", body=body, audio=True)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(raw)
    print(f"✓ {out} ({a.duration:g}s · {len(raw):,} bytes)")


def cmd_music(a) -> None:
    if a.seconds <= 0:
        die("--seconds phải > 0 giây.", 2)
    ep = Path(a.ep)
    out_arg = Path(a.out)
    out = out_arg if (out_arg.is_absolute() or out_arg.parts[:1] == ("projects",)) else (ep / out_arg)
    if out.exists() and not a.force:
        print(f"↷ Bỏ qua {out} (đã có — dùng --force để tạo lại)")
        return
    body = {
        "prompt": a.text,
        "music_length_ms": round(float(a.seconds) * 1000),
    }
    raw = api("POST", "/v1/music", body=body, audio=True, timeout=300)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(raw)
    print(f"✓ {out} ({a.seconds:g}s · {len(raw):,} bytes)")


def main() -> None:
    global KEY
    ap = argparse.ArgumentParser(description="Giọng đọc, SFX & nhạc nền AI ElevenLabs")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("account")
    sub.add_parser("models")
    v = sub.add_parser("voices")
    v.add_argument("--lang", default="vi")
    v.add_argument("--gender", choices=["female", "male", "neutral"])
    v.add_argument("--limit", type=int, default=30)
    v.add_argument("--json")
    v.add_argument("--mine", action="store_true", help="Giọng đã có trong tài khoản (gồm giọng mặc định)")
    au = sub.add_parser("audition")
    au.add_argument("--ep", required=True)
    au.add_argument("--voices", required=True)
    au.add_argument("--text", default=DEFAULT_AUDITION)
    au.add_argument("--model")
    sy = sub.add_parser("synth")
    sy.add_argument("--ep", required=True)
    sy.add_argument("--only")
    sy.add_argument("--force", action="store_true")
    sy.add_argument("--speed", type=float, help="Tốc độ đọc (0.7–1.2), ghi đè tts_speed trong brief")
    sy.add_argument("--seed", type=int, help="Seed cố định gửi API để giữ tông giọng đồng nhất")
    sy.add_argument("--replace", action="append", default=[], help="Thay từ khi gửi TTS (vd: geosmin=giê-ốt-min), không sửa kịch bản")
    sy.add_argument("--no-timestamps", action="store_true", help="Không lấy mốc thời gian từng ký tự (mặc định có — dùng cho phụ đề từng từ)")
    sf = sub.add_parser("sfx")
    sf.add_argument("--ep", required=True)
    sf.add_argument("--name", required=True)
    sf.add_argument("--text", required=True)
    sf.add_argument("--duration", type=float, required=True)
    sf.add_argument("--influence", type=float, default=0.5)
    sf.add_argument("--force", action="store_true")
    mu = sub.add_parser("music")
    mu.add_argument("--ep", required=True)
    mu.add_argument("--text", required=True)
    mu.add_argument("--seconds", type=float, required=True)
    mu.add_argument("--out", default="assets/music/bed.mp3")
    mu.add_argument("--force", action="store_true")
    a = ap.parse_args()
    if getattr(a, "ep", None):  # mã tập hoặc thư mục tập → thư mục tập thật (projects/<dự_án>/episodes/<ep_id>)
        try:
            a.ep = str(resolve_episode(a.ep))
        except StudioPathError as e:
            die(str(e), 2)
    KEY = load_key()
    try:
        {
            "account": cmd_account,
            "models": cmd_models,
            "voices": cmd_voices,
            "audition": cmd_audition,
            "synth": cmd_synth,
            "sfx": cmd_sfx,
            "music": cmd_music,
        }[a.cmd](a)
    except RuntimeError as e:
        die(str(e), 1)


if __name__ == "__main__":
    main()
