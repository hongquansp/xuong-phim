# /// script
# requires-python = ">=3.12"
# ///
# Gọi synth của xưởng với stability khác (không sửa brief) hoặc bỏ chỉ đạo diễn: tts_x.py <stability|-> <bo_dien 0/1> <các tham số synth…>
import sys
sys.path.insert(0,'pipelines')
import elevenlabs_tts as T
st,bo=sys.argv[1],sys.argv[2]=='1'
if st!='-': T.default_settings=lambda model,fm=None:{"stability":float(st)}
if bo:
    g=T.parse_script; T.parse_script=lambda md:[(a,b,c,None) for a,b,c,_ in g(md)]
sys.argv=['elevenlabs_tts.py','synth']+sys.argv[3:]
T.main()
