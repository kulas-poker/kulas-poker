import numpy as np, wave
SR=48000; D=6.6; n=int(SR*(D+.4)); out=np.zeros((n,2)); r=np.random.default_rng(5)
d=np.load('sim.npz')['d']; FPS=48
def add(t,s,g=1,pan=0):
    i=int(t*SR); e=min(n,i+len(s)); 
    if i<0 or e<=i: return
    out[i:e,0]+=s[:e-i]*g*np.sqrt((1-pan)/2); out[i:e,1]+=s[:e-i]*g*np.sqrt((1+pan)/2)
def click():   # clay chip: short, dry, a few high modes
    L=int(.055*SR); t=np.arange(L)/SR; f0=r.uniform(2300,3600); s=np.zeros(L)
    for k,a,dc in ((1,1,.007),(1.53,.6,.005),(2.31,.45,.0035),(3.1,.25,.0025)): s+=a*np.sin(2*np.pi*f0*k*t+r.uniform(0,6))*np.exp(-t/dc)
    return s*.6+r.normal(size=L)*np.exp(-t/.0016)*.5
C=[click() for _ in range(40)]
v=np.diff(d[:,:,:3],axis=0)*FPS; a=np.linalg.norm(np.diff(v,axis=0)+np.array([0,0,170/FPS]),axis=2)   # sudden change of speed = a hit
hits=0
for i in range(d.shape[1]):
    last=-9
    for f in range(a.shape[0]):
        x=a[f,i]
        if x==x and x>9 and f-last>2:
            t=(f+1.5+r.uniform(-.5,.5))/FPS
            if t<D and abs(d[f,i,0])<40: add(t,C[r.integers(40)],min(1,(x/70))**.8*.42,np.clip(d[f,i,0]/16,-.8,.8)); hits+=1
            last=f
def thud(f,dc,L=1.1):
    t=np.arange(int(L*SR))/SR; return np.sin(2*np.pi*(f*t+ f*1.6*.03*(1-np.exp(-t/.03))))*np.exp(-t/dc)
def ring(L=1.8):
    t=np.arange(int(L*SR))/SR; return sum(a*np.sin(2*np.pi*f*t+p)*np.exp(-t/dc) for f,a,dc,p in ((523,.5,.5,0),(1187,.4,.38,1),(1911,.3,.26,2),(2893,.22,.17,3),(4127,.14,.1,1)))
def lp(x,k): 
    y=np.convolve(x,np.hanning(k)/np.hanning(k).sum(),'same'); return y
def whoosh(L,peak,k):
    t=np.linspace(0,1,int(L*SR)); return lp(r.normal(size=len(t)),k)*(np.where(t<peak,(t/peak)**3,np.exp(-(t-peak)*14)))*np.sqrt(k)
for T,f,p in ((2.0,52,-.15),(2.5,47,.15)):
    add(T-.34,whoosh(.5,.68,26),.22,p); add(T,thud(f,.23),.95,p); add(T,thud(f*2.1,.09,.4),.5,p); add(T,ring(),.10,p); add(T,lp(r.normal(size=int(.25*SR)),8)*np.exp(-np.arange(int(.25*SR))/SR/.05),.5,p)
for i in range(13):   # cards sliding open
    q=1-(1-min(1,1))**1; t=3.35+.40*(i/12)**.9*1.9; L=int(.05*SR); s=lp(r.normal(size=L),4)*np.exp(-np.arange(L)/SR/.012); add(t,s,.20,-.6+i*.1)
add(2.85,whoosh(.75,.7,14),.13,-.3); add(3.3,whoosh(1.1,.35,12),.09,.1)
t=np.arange(int(2.0*SR))/SR   # warm low swell under the reveal
env=np.minimum(1,t/.9)*np.exp(-np.maximum(0,t-1.0)/.45)
add(4.6,sum(a*np.sin(2*np.pi*f*t) for f,a in ((110,.5),(164.8,.35),(220,.3),(277.2,.16),(440,.08)))*env,.12)
tail=int(.9*SR); ir=r.normal(size=(tail,2))*np.exp(-np.arange(tail)/SR/.17)[:,None]; ir[:int(.008*SR)]=0
N=2**int(np.ceil(np.log2(n+tail))); wet=np.stack([np.fft.irfft(np.fft.rfft(out[:,c],N)*np.fft.rfft(ir[:,c],N))[:n] for c in (0,1)],1); wet/=np.abs(wet).max()/np.abs(out).max()
m=out+.28*wet; m=np.tanh(m/np.percentile(np.abs(m),99.95)*1.1)*.82; m=m[:int(D*SR)]; fo=int(.45*SR); m[-fo:]*=np.linspace(1,0,fo)[:,None]
w=wave.open('snd.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); print('hits',hits)
