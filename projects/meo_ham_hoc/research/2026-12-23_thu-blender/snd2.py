# Phối âm bản 2 từ tiếng thật trong assets/snd, khớp mốc assets/moc.json. Chạy: uv run --no-project --with numpy python snd2.py
import numpy as np,wave,json,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'assets'); m=json.load(open(D+'/moc.json')); sr=48000; N=int(m['end']/30*sr); rng=np.random.default_rng(4)
def ld(n):
    w=wave.open(f'{D}/snd/{n}.wav'); return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
def pit(x,k):   # k<1: trầm và dài hơn
    i=np.arange(0,len(x)-1,k); j=i.astype(int); f=(i-j)[:,None]; return x[j]*(1-f)+x[j+1]*f
def flt(x,lo=0,hi=24000):
    F=np.fft.rfft(x,axis=0); f=np.fft.rfftfreq(len(x),1/sr)[:,None]; g=1/(1+(f/hi)**4)
    if lo: g=g*(1-1/(1+(f/lo)**4))
    return np.fft.irfft(F*g,len(x),axis=0)
def cut(x,a,b,fi=.02,fo=.15):
    y=x[int(a*sr):int(b*sr)].copy(); a=int(fi*sr); b=min(int(fo*sr),len(y)); y[:a]*=np.linspace(0,1,a)[:,None]; y[-b:]*=np.linspace(1,0,b)[:,None]; return y
nrm=lambda x:x/np.sqrt((x[np.abs(x).max(1)>.02*np.abs(x).max()]**2).mean())*.12   # đưa về cùng độ to
def add(bus,f,x,db=0,pan=0):
    if bus is fx and db<=1.5: db-=6   # chừa chỗ cho các cú va nổi bật
    i=max(0,int((f-1)/30*sr)); x=x[:max(0,N-i)]*10**(db/20); bus[i:i+len(x),0]+=x[:,0]*(1-max(0,pan)); bus[i:i+len(x),1]+=x[:,1]*(1+min(0,pan))
fx=np.zeros((N,2)); mu=np.zeros((N,2)); am=np.zeros((N,2))
T=ld('trex'); el=ld('elephant_roar'); es=nrm(ld('elephant_step')); hs=nrm(ld('heavy_step')); th=nrm(ld('thud_heavy')); lb=nrm(ld('low_boom')); dr=nrm(ld('debris_whoosh')); wf=nrm(ld('whoosh_fast')); ist=nrm(ld('impact_stake')); wd=nrm(ld('war_drum'))
r1=nrm(pit(cut(T,.25,1.95),.80)); r2=nrm(pit(cut(T,2.5,3.45),.85)); r3=nrm(pit(cut(T,4.1,7.8,.05,.5),.86)); r4=nrm(pit(cut(T,10.6,12.6,.05,.4),1.0))
e1=nrm(pit(cut(el,0,2.1,.01,.4),.86)); e2=nrm(pit(cut(el,.2,1.3,.02,.3),.95))
def sub(d,f0,f1):
    t=np.arange(int(d*sr))/sr; x=np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*14))/sr)*np.exp(-t*4.5/d); return np.stack([x,x],1)*.15
def crunch(d=.28):    # tuyết lạo xạo dưới chân
    n=int(d*sr); g=(rng.random(n)<.012)*rng.normal(size=n)*3+rng.normal(size=n)*.25; x=np.stack([g,np.roll(g,90)],1); t=np.arange(n)[:,None]/sr; return nrm(flt(x,900,6500)*np.exp(-t*13)*np.minimum(1,t*120))
# gió nền ghép vòng có chồng mép
w=nrm(ld('wind_cold')); L=len(w); xf=sr//2; i=0
while i<N:
    y=w.copy(); y[:xf]*=np.linspace(0,1,xf)[:,None]; y[-xf:]*=np.linspace(1,0,xf)[:,None]; add(am,i/sr*30+1,y,-14); i+=L-xf
add(am,372,nrm(ld('wind_howl')),-15)
C1,C2,C3,C4,C5=m['cuts']; H,Q,A,A2,Z=m['hit'],m['toss'],m['land'],m['land2'],m['slam']
for f,an,k,x,y in m['steps']:
    rx=an=='Armature'; near=f<=C2; g=(-3 if near else -8)+(f/C1*4-3 if f<=C1 else 0); p=(-.25 if rx else .25) if f>C2 else 0
    add(fx,f,pit(hs if rx else es,rng.uniform(.72,.84) if rx else rng.uniform(.9,1.05)),g,p); add(fx,f,sub(.35,75 if rx else 85,36),g-1,p); add(fx,f,crunch(),g-9,p)
add(fx,22,r3,1); add(fx,C1+16,e1,0); add(fx,H-26,r2,-4,-.3); add(fx,H-14,pit(wf,.7),-5)
for x,g in((pit(th,.62),5),(pit(ist,.7),1),(sub(1.5,95,27),7),(pit(dr,.75),-4),(pit(lb,.8),2)): add(fx,H,x,g)
add(fx,H+6,pit(r1,.72),-3,-.25); add(fx,H+12,pit(e2,.75),-6,.3)
for i,b in enumerate(m['bites']): add(fx,b-9,pit(r2,1.05-.1*i),-1,-.2); add(fx,b-3,wf,-8); add(fx,b,pit(th,.95),0); add(fx,b,crunch(.4),-7); add(fx,b+3,pit(e2,1.0+.06*i),-5,.25)
add(fx,C4+2,r2,-4,-.2); add(fx,Q-7,pit(wf,.6),-1)
for x,g in((pit(th,.7),5),(pit(ist,.6),2),(sub(1.0,120,34),6)): add(fx,Q,x,g)
add(fx,Q+4,pit(r1,1.12),-3,-.2); add(fx,Q+10,pit(dr,.6),-11)
for x,g in((pit(th,.5),7),(pit(lb,.6),5),(sub(1.9,85,23),9),(pit(dr,.6),-1),(crunch(.9),-3)): add(fx,A,x,g)
add(fx,A2,pit(th,.7),-3); add(fx,A2,sub(.6,70,32),-1); add(fx,A2+4,flt(pit(dr,.5),200,2500),-9); add(fx,A2+14,pit(r4,.8),-13,-.3)
for x,g in((pit(es,.7),3),(pit(th,.7),2),(sub(1.3,85,28),6),(crunch(.5),-4)): add(fx,Z,x,g)
add(fx,Z+6,pit(e1,.95),2)
# nhạc: trống trận; lặng đi lúc bay chậm, dứt ở cú rơi, một nhịp trống khi voi dậm chân
b=nrm(ld('m4_tran')); b=b[int(.2*sr):]; q=np.zeros((N,2)); n=min(N,len(b)); q[:n]=b[:n]; f=np.arange(N)/sr*30
env=np.interp(f,[0,20,C2,H-1,H+2,H+22,H+34,Q-1,Q+2,A-3,A],[.25,.55,.8,.95,.3,.3,.9,1,.18,.12,0]); mu+=q*env[:,None]*10**(1/20)
for k,g in((Z,-1),(Z+20,-4),(Z+30,-3)): add(mu,k,pit(wd,.85),g)
# hạ nhạc và gió khi tiếng lớn; vang ngoài trời
e=np.abs(fx).max(1); k=int(.12*sr); c=np.cumsum(np.concatenate([[0],e])); e=np.concatenate([(c[k:]-c[:-k])/k,np.zeros(k)])[:N]; du=1/(1+.9*e/.12); mu*=np.maximum(du,.45)[:,None]
wet=flt(fx,180,3200); rv=np.zeros_like(fx)
for d,g in((.11,.20),(.19,.16),(.31,.12),(.47,.09),(.68,.06),(.95,.04)): s=int(d*sr); rv[s:]+=wet[:-s][:,::-1]*g
x=fx+rv+mu+am; x=np.tanh(x*1.15)/1.15; o=int(.45*sr); x[-o:]*=np.linspace(1,0,o)[:,None]; x*=.8/np.abs(x).max()
w=wave.open(D+'/snd_v2.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
st=lambda b:20*np.log10(np.sqrt((b**2).mean())+1e-9); print('RMS hieu ung/nhac/gio',[round(st(b),1) for b in(fx,mu,am)])
