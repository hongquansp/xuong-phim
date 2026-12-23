import numpy as np,wave,sys
sr=48000; N=sr*9; rng=np.random.default_rng(3); out=np.zeros((N,2))
def band(x,lo,hi):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); F*=1/(1+(f/hi)**4)*(1-1/(1+(f/max(lo,1))**4)); return np.fft.irfft(F,len(x))
def add(f,x,g=1,pan=0):
    i=int((f-1)/30*sr); x=x[:max(0,N-i)]; out[i:i+len(x),0]+=x*g*(1-max(0,pan)); out[i:i+len(x),1]+=x*g*(1+min(0,pan))
def nm(x): return x/np.abs(x).max()
def boom(d=.6,f0=95,f1=34,crk=.4):
    t=np.arange(int(d*sr))/sr; ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*18))/sr
    return nm(np.sin(ph)*np.exp(-t*7/d*.6)+crk*nm(band(rng.normal(size=len(t)),200,2600))*np.exp(-t*26))
def voice(d,f,forms,rough,noise,drive=2.5):
    n=int(d*sr); t=np.arange(n)/sr; u=t/d; p=np.interp(u,*zip(*f)); wob=np.interp(np.arange(n),np.arange(0,n,700),rng.normal(size=len(range(0,n,700))))
    ph=np.cumsum(p*(1+.035*wob))/sr; s=2*(ph%1)-1; s=s*(1-rough+rough*np.sign(np.sin(2*np.pi*ph*.5)+.2*wob)); s=s+noise*rng.normal(size=n)
    y=sum(g*nm(band(s,c*.75,c*1.3)) for c,g in forms); return np.tanh(nm(y)*drive)*np.clip(u/.1,0,1)*np.clip((1-u)/.35,0,1)
def whoosh(d): 
    n=int(d*sr); return nm(band(rng.normal(size=n),250,1500))*np.sin(np.linspace(0,np.pi,n))**2
roar=lambda d,k=1:voice(d,[(0,70*k),(.2,115*k),(.6,95*k),(1,48*k)],[(140,1),(420,.8),(900,.5),(2100,.22)],.6,.5,3)
trum=lambda d:voice(d,[(0,260),(.15,430),(.5,520),(.8,470),(1,300)],[(520,.8),(1150,1),(2300,.6),(3600,.25)],.25,.18,2)
w=band(rng.normal(size=N),120,700); t=np.arange(N)/sr; out+= (nm(w)*(.10+.05*np.sin(t*1.7)))[:,None]
for f in range(3,50,9): add(f,boom(),.35+f/50*.35)
for f in range(53,95,6): add(f,boom(.45,110,42),.3+(f-50)/45*.35)
for f in range(98,126,6): add(f,boom(.45),.3+(f-98)/28*.3,-.3); add(f+3,boom(.4,110,42),.3+(f-98)/28*.3,.3)
add(20,roar(1.15),.62); add(62,trum(1.15),.36); add(108,roar(.65,1.2),.4,-.3); add(114,whoosh(.45),.35)
add(126,boom(1.6,120,28,.9),1.0); add(132,roar(.8,.9),.35,-.4)
for f in(159,187): add(f-4,whoosh(.3),.3); add(f,boom(.35,150,55,1),.6); add(f-9,roar(.7,1.1),.45)
add(172,trum(.7),.26,.3); add(196,trum(.4),.2,.3); add(213,whoosh(.5),.45); add(224,boom(1.0,140,36,.9),.95); add(227,roar(.8,1.35),.42,-.3); add(250,boom(1.7,100,26,1),1.0); add(236,trum(1.1),.36,.3)
d=np.zeros(N+sr); 
for q,g in((.031,.3),(.067,.22),(.13,.15),(.24,.09)):
    k=int(q*sr); out[k:]+=out[:-k][:,::-1]*g
fade=np.ones(N); fade[-int(.35*sr):]=np.linspace(1,0,int(.35*sr)); x=np.tanh(out*1.1)*fade[:,None]; x=x/np.abs(x).max()*.89
wv=wave.open(sys.argv[1],'wb'); wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(sr); wv.writeframes((x*32767).astype('<i2').tobytes()); wv.close()
