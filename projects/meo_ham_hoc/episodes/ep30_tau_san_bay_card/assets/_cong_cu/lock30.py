import sys, json, hashlib
sys.path.insert(0, 'pipelines')
from pathlib import Path
import elevenlabs_tts as T
ep = Path(sys.argv[1]); fm = T.frontmatter((ep/'00_input_brief.md').read_text(encoding='utf-8'))
model = fm.get('tts_model'); settings = T.default_settings(model, fm); vid = fm['tts_voice_id']; man = {}
for bid, voice, role, act in T.parse_script((ep/'02_script_voice.md').read_text(encoding='utf-8')):
    sent = (f"[{act}] " if act else "") + T.to_speech_text(voice, model)
    man[bid] = hashlib.sha1(json.dumps([sent, vid, model, settings], ensure_ascii=False).encode()).hexdigest()
(ep/'assets/voice/_tts_manifest.json').write_text(json.dumps(man, indent=2), encoding='utf-8'); print('khóa', len(man), 'khối')
