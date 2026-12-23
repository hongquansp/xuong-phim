# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///
"""Khóa _tts_manifest.json theo lượt đã chọn (assets/voice/_takes/CHON.md): ghi chữ ký mà lệnh
`elevenlabs_tts.py synth --ep <tập>` (không --seed, không --replace, không --speed) sẽ tính cho từng khối,
để lần chạy synth sau không --force sẽ BỎ QUA mọi khối đã có file — không đọc đè lượt đã chọn.
Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong/assets/_cong_cu/khoa_giong.py
"""
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path.cwd()
sys.path.insert(0, str(ROOT / "pipelines"))
import elevenlabs_tts as t  # noqa: E402

ep = ROOT / "projects/meo_ham_hoc/episodes/ep51_san_gach_binh_phuong"
fm = t.frontmatter((ep / "00_input_brief.md").read_text(encoding="utf-8"))
vid = fm.get("tts_voice_id")
lang = t.language_of(ep)
model = fm.get("tts_model") or t.pick_model(lang)
settings = t.default_settings(model, fm)
script_md = (ep / "02_script_voice.md").read_text(encoding="utf-8")
blocks = t.parse_script(script_md)
voices = {**t.parse_voices(t.frontmatter(script_md)), **t.parse_voices(fm)}
if any(act for *_, act in blocks) and not model.startswith(t.TAG_MODELS):
    blocks = [(b, v, r, None) for b, v, r, _ in blocks]
man_p = ep / "assets/voice/_tts_manifest.json"
man = json.loads(man_p.read_text(encoding="utf-8")) if man_p.exists() else {}
for bid, voice, role, act in blocks:
    narrator = voices.get(t.norm("Người dẫn")) or voices.get("narrator") or (vid, 1.0)
    b_vid, pitch = voices[t.norm(role)] if role and voices else narrator if voices else (vid, 1.0)
    sent = (f"[{act}] " if act else "") + t.apply_replacements(t.to_speech_text(voice, model), [])
    sig = [sent, b_vid, model, settings] + ([pitch] if pitch != 1.0 else []) + ([lang] if lang != "vi" else [])
    man[bid] = hashlib.sha1(json.dumps(sig, ensure_ascii=False).encode()).hexdigest()
    assert (ep / f"assets/voice/{bid}.mp3").exists(), bid
man_p.write_text(json.dumps(man, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"✓ Đã khóa {len(blocks)} khối: {', '.join(b for b, *_ in blocks)}")
