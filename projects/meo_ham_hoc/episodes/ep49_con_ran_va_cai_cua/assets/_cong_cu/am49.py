# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
# Cân tiếng động (→ assets/sfx/*.wav) và ghép nhạc nền đúng mốc hình (→ assets/music/bed.wav) cho ep49 — khuôn am35.py, am46.py.
# Tiếng dùng lại lấy từ tập cũ; tiếng tạo mới do am49.sh. Nhạc dùng lại, không tạo mới: ep35 m1_loi_dan, ep37 m1_dem, ep31 m3_gio, ep34 m5_su, ep37 m5_hom_nay.
# Chạy từ gốc xưởng: uv run projects/meo_ham_hoc/episodes/ep49_con_ran_va_cai_cua/assets/_cong_cu/am49.py [sfx|nhac]
import subprocess, wave, json, os, sys, numpy as np
P = "projects/meo_ham_hoc/episodes/"; E = P + "ep49_con_ran_va_cai_cua/"; A = E + "assets/"; R = 48000
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(R),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def save(f,x):
    os.makedirs(os.path.dirname(f),exist_ok=True)
    with wave.open(f,"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes())
db=lambda v:10**(v/20)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def limit(x,c=0.84): return np.where(np.abs(x)>c*0.7, np.sign(x)*(c*0.7+(c*0.3)*np.tanh((np.abs(x)-c*0.7)/(c*0.3))), x)
viec = sys.argv[1] if len(sys.argv)>1 else "ca"

# ───── tiếng động: tên → (tập nguồn, tên file nguồn, cắt từ giây, tới giây, mức: số dương = đỉnh dBFS âm đổi dấu "đỉnh", số âm = độ to trung bình dB) ─────
# đỉnh -3 dBFS cho tiếng ngắn; tiếng kéo dài cân theo độ to trung bình
D3=("đỉnh",-3)
SFX={
  "saw_shing":("ep49","saw_shing",0.22,1.0,D3),            # đầu file êm 0,2 giây → cắt cho tiếng "xoẹt" vào đúng khung
  "snake_slither":("ep49","snake_slither",0,1.5,("nền",-22)),
  "snake_hiss":("ep49","snake_hiss",0,1.0,("nền",-20)),
  "squeeze_steel":("ep49","squeeze_steel",0,2.0,("nền",-19)),
  "scales_fall":("ep49","scales_fall",0.1,1.4,D3),
  "bat_wings":("ep49","bat_wings",0.06,0.62,D3),
  "horse_snort":("ep49","horse_snort",0,0.6,D3),
  "horse_down":("ep49","horse_down",0,1.0,D3),
  "bike_cut":("ep49","engine_loop",0.35,1.9,D3),           # xe vọt sát: chỗ to nhất rơi vào khoảng 0,35 giây = khung 10
  "engine_away":("ep49","engine_away",0,1.0,("nền",-20)),
  "rope_strain":("ep31_yet","rope_strain",0,2.0,("nền",-20)),
  "rope_strain2":("ep30_tau","rope_strain",0,1.1,("nền",-19)),
  "strain_rise":("ep31_yet","rope_strain",0,1.0,("nền",-19)), # siết dồn đúng 1,0 giây rồi đứt
  "rope_snap":("ep31_yet","rope_snap",0,1.3,D3),
  "low_boom":("ep37_b52","low_boom",0,1.5,D3),
  "tape_rewind":("ep31_yet","tape_rewind",0,0.7,D3),
  "night_crickets":("ep27_dia","night_crickets",0,3.0,("nền",-24)),
  "metal_ting":("ep35_da","metal_ting",0,2.0,D3),
  "tension_hold":("ep35_da","tension_hold",0,1.5,("nền",-21)),
  "whoosh_fast":("ep46_on","whoosh_fast",0,0.9,D3),
  "whoosh_soft":("ep46_on","whoosh_soft",0,1.0,D3),
  "heartbeat":("ep35_da","heartbeat",0,1.6,D3),
  "wood_creak":("ep02_coc","wood_creak",0.7,1.75,D3),       # lấy khúc kẽo kẹt to nhất
  "dawn_birds":("ep37_b52","dawn_birds",0,2.3,("nền",-24)),
  "birds_soft":("ep25_meo","birds_soft",0,3.0,("nền",-24)),
  "soft_chime":("ep37_b52","soft_chime",0,2.5,D3),
  "wind_soft":("ep28_pham","wind_soft",0,3.0,("nền",-23)),
  "pop_soft":("ep46_on","pop_soft",0,0.6,D3),
  "horse_gallop":("ep34_nguyen","horse_gallop",0,1.47,("nền",-18)),   # hết đúng lúc con ngựa khuỵu xuống
  "gallop_far":("ep34_nguyen","horse_gallop",0,1.85,("nền",-18)),
  "notify_ting":("ep46_on","notify_ting",0,1.0,D3),
  "car_brake":("ep18_the","car_brake",0.1,0.75,("nền",-18)),
  "iron_drop":("ep35_da","iron_drop",0,1.0,D3),
  "clock_tick":("ep46_on","clock_tick",0,1.2,D3),
  "morning_street":("ep30_tau","morning_street",0,2.0,("nền",-24)),
}
if viec in ("ca","sfx"):
    eps=os.listdir(P)
    for n,(ep,src,a,b,(kieu,muc)) in SFX.items():
        d=next(x for x in eps if x.startswith(ep)); f=next(P+d+"/assets/sfx/"+src+e for e in ((".mp3",".wav") if ep=="ep49" else (".wav",".mp3")) if os.path.exists(P+d+"/assets/sfx/"+src+e))
        x=load(f)[int(a*R):int(b*R)]; dinh=np.abs(x).max()
        g=db(muc)/dinh if kieu=="đỉnh" else db(muc-rms(x)); x=limit(x*g) if kieu=="nền" else x*g
        k=int(0.004*R); x[:k]*=np.linspace(0,1,k)[:,None]; k=int(min(0.08,len(x)/R/5)*R); x[-k:]*=np.linspace(1,0,k)[:,None]
        save(A+"sfx/"+n+".wav",x); print(f"{n:15s} {ep[:4]} {len(x)/R:4.2f}s {rms(x):6.1f} dB · đỉnh {20*np.log10(np.abs(x).max()+1e-9):6.1f}")
    # tiếng đứt dây bớt dải giữa (chỗ giọng đọc nằm) để chữ "đứt" ở cao trào nghe rõ
    subprocess.run(["ffmpeg","-v","error","-y","-i",A+"sfx/rope_snap.wav","-af","highpass=f=60,equalizer=f=1300:t=o:w=2.6:g=-13",A+"sfx/rope_snap_em.wav"],check=True); print("rope_snap_em    ← rope_snap, bớt 13 dB quanh 1300 Hz")
if viec=="sfx": sys.exit()

# ───── nhạc nền theo mốc giọng ─────
T=json.load(open(E+"audio_timing.json",encoding="utf8")); SB=json.load(open(E+"03_storyboard.json",encoding="utf8")); TOT=SB["audio"]["total_frames"]/30; N=int(TOT*R); bed=np.zeros((N,2))
B={b["block_id"]:b for b in T["blocks"]}; s=lambda bid:B[bid]["start_frame"]/30
DUT=B["B07"]["words"][3]["start_frame"]/30        # chữ "đứt" — nhạc tắt phụt tại đây
HOI=B["B081"]["words"][-1]["end_frame"]/30        # hết câu hỏi "Vậy cái gì giết con rắn?" — lặng nửa giây rồi đàn tranh vang lên
print(f"mốc: B05 {s('B05'):.2f} · đứt {DUT:.2f} · hết câu hỏi {HOI:.2f} · B09 {s('B09'):.2f} · B11 {s('B11'):.2f} · B12 {s('B12'):.2f} · hết {TOT:.2f}")
def env(x,w=R//10): return np.array([rms(x[i:i+w]) for i in range(0,len(x)-w,w)])
def song(ep,f):  # (phần có tiếng, phần có tiếng + đuôi ngân)
    d=next(x for x in os.listdir(P) if x.startswith(ep)); x=load(P+d+"/assets/music/"+f+".mp3"); e=env(x); on=np.where(e>-32)[0]; tail=np.where(e>-55)[0]
    return x[on[0]*R//10:(on[-1]+2)*R//10], x[on[0]*R//10:(tail[-1]+1)*R//10]
XF=int(0.4*R)
def loop(a,need):
    y=a.copy()
    while len(y)<need:
        c=np.cos(np.linspace(0,np.pi/2,XF))[:,None]; s_=np.sin(np.linspace(0,np.pi/2,XF))[:,None]
        y=np.concatenate([y[:-XF],y[-XF:]*c+a[:XF]*s_,a[XF:]])
    return y[:need]
def put(x,a,fi,fo,g=0):
    x=x.copy()*db(g); k=int(fi*R)
    if k: x[:k]*=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    k=int(fo*R)
    if k: x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))[:,None]
    i=int(a*R); n=min(len(x),N-i); bed[i:i+n]+=x[:n]
# B01–B04: đêm trong xưởng, vết xước, hiểu lầm — "căng thẳng kín đáo bên ngọn đèn": đàn bầu buồn, trống như nhịp tim
on,_=song("ep35_da","m1_loi_dan"); a,b=0,s("B05")+0.1; print(f"m1_loi_dan {a:.2f}→{b:.2f} có tiếng {len(on)/R:.2f}s"); put(loop(on,int((b-a)*R)),a,0,0.35)
# B05–B07 "đứt": nổi điên, quấn (m1_dem, khúc 7,2–10,9 giây: nhịp căng lớn dần) → siết (m3_gio, 4,9 giây đầu: trống dồn hết cỡ, chưa vào đoạn tắt dần) — cắt phụt đúng chữ "đứt"
def cut(ep,f,a,b): d=next(x for x in os.listdir(P) if x.startswith(ep)); return load(P+d+"/assets/music/"+f+".mp3")[int(a*R):int(b*R)]
k=cut("ep31_yet","m3_gio",0,4.9); g0=DUT-4.9; put(cut("ep37_b52","m1_dem",7.2,7.2+g0+0.15-(s("B05")-0.05)),s("B05")-0.05,0.12,0.2); put(k,g0,0.05,0.015,1); print(f"m1_dem {s('B05')-0.05:.2f}→{g0+0.15:.2f} · m3_gio {g0:.2f}→{DUT:.2f}")
# "đứt" → hết câu hỏi B081: KHÔNG nhạc (chỉ tiếng vảy rơi, đèn tắt, chim sáng, bóng rắn trườn)
# hết câu hỏi → B10: chuyện con ngựa — giọng kể chuyện xưa: đàn tranh trên nền dây trầm
_,full=song("ep34_nguyen","m5_su"); a=HOI+0.55; print(f"m5_su {a:.2f}→{a+len(full)/R:.2f} (trọn bản, tự ngân hết)"); put(full,a,0.15,0.05,4)   # +4 dB: bản gốc nhỏ hơn nhạc nửa đầu
# B11–B14: ngoài đời, bài học, lời dặn cuối — piano êm + đàn tranh; hợp âm kết dâng lên đúng lúc giọng dứt (giây 12,5–13,5 của bản gốc → TOT−0,9)
def them_cau(x,p,L,xf=0.06):  # nghe tới giây p+L rồi quay về p: câu nhạc lặp mỗi L giây nên mối nối không lộ
    a=int(p*R); b=int((p+L)*R); k=int(xf*R); c=np.cos(np.linspace(0,np.pi/2,k))[:,None]; s_=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    return np.concatenate([x[:b-k],x[b-k:b]*c+x[a-k:a]*s_,x[a:]])
_,full=song("ep37_b52","m5_hom_nay"); full=them_cau(full,1.39,4.496); a=TOT-len(full)/R+0.83; print(f"m5_hom_nay {a:.2f}→{TOT:.2f} (bản nối dài {len(full)/R:.2f}s, hợp âm kết quanh giây {a+4.496+13.1:.2f})"); put(full,a,0.12,0.05,4)
bed=limit(bed); i=int(DUT*R); j=int((HOI+0.55)*R); bed[i:j]=0
save(A+"music/bed.wav",bed); print("nhạc từng giây:"," ".join(f"{rms(bed[i:i+R]):.0f}" for i in range(0,N,R)))
