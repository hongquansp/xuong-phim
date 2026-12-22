# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# (ep44, chép từ tron32.py: chỉ in cảnh có tiếng động hoặc giọng hơn nền < 8 dB) Trộn thử giọng + nhạc + tiếng động theo đúng công thức Episode.tsx, đo mức từng cảnh (không cần dựng hình)
import json,subprocess,sys,numpy as np
E="projects/meo_ham_hoc/episodes/ep44_giai_rubik_2x2/"; import os; SF=lambda n: next(E+"assets/sfx/"+n+e for e in (".wav",".mp3") if os.path.exists(E+"assets/sfx/"+n+e)); R=16000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).astype(float)
s=json.load(open(E+"03_storyboard.json",encoding="utf8")); T=json.load(open(E+"audio_timing.json",encoding="utf8"))
tot=s["audio"]["total_frames"]; N=int(tot/30*R)
fit=lambda x:np.pad(x,(0,max(0,N-len(x))))[:N]
v=fit(load(E+s["audio"]["voice_file"])); b=fit(load(E+s["audio"]["music_file"]))
bl=[(x["start_frame"],x["end_frame"]) for x in T["blocks"]]; mu=[(c["start_frame"],c["start_frame"]+c["duration_frames"],0 if c["template_props"]["music"]=="off" else .3) for c in s["scenes"] if c["template_props"].get("music")]
def vol(f):
    t=10**(s["audio"].get("music_gain_db",0)/20)*np.interp(f,[tot-15,tot-1],[1,0])
    for a,c,l in mu: t*= np.interp(f,[a-6,a],[1,l]) if f<a else np.interp(f,[c,c+6],[l,1]) if f>c else l
    if any(a<=f<=c for a,c in bl): return .08*t
    return np.interp(min(min(abs(f-a),abs(f-c)) for a,c in bl),[0,8],[.08,.22])*t
m=b*np.interp(np.arange(N)/R*30,np.arange(tot),[vol(f) for f in range(tot)]); x=np.zeros(N); per={}
for c in s["scenes"]:
    for q in [c.get("sfx_cue")]+(c["template_props"].get("sfx_extra") or []):
        if not q: continue
        y=load(SF(q["name"]))[:6*R]*10**(q.get("gain_db",0)/20); i=int((c["start_frame"]+q.get("offset_frames",0))/30*R); n=min(len(y),N-i); x[i:i+n]+=y[:n]
        per.setdefault(c["scene_id"],[]).append(f'{q["name"]}@{q.get("offset_frames",0)} {q.get("gain_db",0)}')
d=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-7)
W=R//10; sp=np.array([d(v[i:i+W])>-27 for i in range(0,N-W,W)])
for c in s["scenes"]:
    a,e=c["start_frame"]//3,(c["start_frame"]+c["duration_frames"])//3; k=[i for i in range(a,min(e,len(sp))) if sp[i]]
    g=lambda z:np.mean([d(z[i*W:i*W+W]) for i in k]) if k else d(z[a*W:e*W])
    V,M,X,A=g(v),g(m),g(x),g(m+x); (print if (k and V-A<8) or per.get(c['scene_id']) else (lambda *a: None))(c["scene_id"],f'{c["start_frame"]/30:5.1f}s giọng {V:5.1f} nhạc {M:5.1f} động {X:5.1f} → hơn {V-A:5.1f}','<<' if k and V-A<8 else '',' ; '.join(per.get(c["scene_id"],[])))
