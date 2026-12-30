import json,re,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;rng=np.random.default_rng(7);V='af_heart'
src=open('../../src/film/script.ts').read()
S=[(float(a),float(b)) for a,b in re.findall(r'\{ d: ([\d.]+), m: ([\d.]+)',src)];D=[d for d,_ in S];st=np.concatenate([[0],np.cumsum(D)]);N=int(st[-1]*SR)
rows=json.load(open(V+'/rows.json'))
def bp(x,lo,hi,o=2):
    return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x) if lo else sosfilt(butter(o,hi,'low',fs=SR,output='sos'),x)
fx=np.zeros(N+SR*2)
def add(x,t,g=1.):
    i=int(max(0,t)*SR);fx[i:i+len(x)]+=(x*g)[:max(0,len(fx)-i)]
def env(n,a,b): e=np.ones(n);a=int(a*SR);b=int(b*SR);e[:a]*=np.linspace(0,1,a)**2;e[-b:]*=np.linspace(1,0,b)**2;return e
def norm(x): return x/(np.abs(x).max()+1e-9)
def T(i,tm): d,m=S[i];return st[i]+tm*d/m      # a moment in the scene's movement -> film time
def bed(i,x,g,j=None): # background under a scene, overlapping its neighbors a little
    a=st[i]-.25;n=int((st[(j or i)+1]-st[i]+.6)*SR);add(x[:n]*env(n,.7,.7),a,g)
long=lambda s:rng.standard_normal(int(s*SR))
wind=lambda:norm(bp(long(20),120,520))*(.6+.4*np.sin(np.arange(20*SR)/SR*.9))
def bird(t,g):
    f=rng.uniform(2600,4200);k=rng.integers(2,5)
    for q in range(k):
        n=int(rng.uniform(.05,.1)*SR);u=np.linspace(0,1,n);fr=f*(1+rng.uniform(-.12,.2)*u+.05*np.sin(u*np.pi*2));add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*u)**2,t+q*rng.uniform(.1,.15),g*rng.uniform(.6,1))
def birds(i,g=.028):
    t=st[i]+.2
    while t<st[i+1]-.3: bird(t,g);t+=rng.uniform(.6,1.5)
    bed(i,wind(),.012)
def crickets(i,g=.012):
    n=int(20*SR);t=np.arange(n)/SR;c=np.sin(2*np.pi*4300*t)*np.clip(np.sin(2*np.pi*31*t),0,1)*(np.sin(2*np.pi*1.7*t)>.1);bed(i,bp(c,3500,5200),g)
def step(t,g):
    n=int(.09*SR);x=bp(rng.standard_normal(n),90,850)*np.exp(-np.arange(n)/SR*55);add(norm(x),t,g*rng.uniform(.6,1))
def walk(a,b,g=.035,rate=3.1):
    t=a
    while t<b: step(t,g);t+=1/rate*rng.uniform(.88,1.12)
def bus(i,fade_in,away):
    d=D[i];n=int((d+.6)*SR);t=np.arange(n)/SR;hum=sum(np.sin(2*np.pi*f*t+.5*np.sin(2*np.pi*5.5*t))/k for k,f in enumerate([48,72,96,144],1));x=norm(hum)*.5+norm(bp(rng.standard_normal(n),30,260))*.6
    e=np.interp(t,[0,fade_in,away,d,d+.6],[.15,1,1,.6,0]);add(x*e,st[i],.055)
def whoosh(t,g=.022,lo=500,hi=2600,L=.8):
    n=int(L*SR);add(norm(bp(rng.standard_normal(n),lo,hi))*np.sin(np.linspace(0,np.pi,n))**2,t,g)
def pop(t,g=.05):
    n=int(.09*SR);u=np.arange(n)/SR;add(np.sin(2*np.pi*(260*u+1900*u*u))*np.exp(-u*48)*np.minimum(1,u*600),t,g)
def clink(t,g=.05):
    n=int(.16*SR);u=np.arange(n)/SR;f=rng.uniform(.9,1.12);add(norm(bp(rng.standard_normal(n),500,2300)*np.exp(-u*70)+.5*np.sin(2*np.pi*1350*f*u)*np.exp(-u*60)*.4+.9*np.sin(2*np.pi*150*f*u)*np.exp(-u*38)),t,g)
def thump(t,g=.06):
    n=int(.35*SR);u=np.arange(n)/SR;add(np.sin(2*np.pi*(95*u-60*u*u))*np.exp(-u*13)*np.minimum(1,u*300),t,g)
for i in range(1,14): whoosh(st[i]-.05)
birds(0);birds(1,.018);bus(1,.8,D[1]*.75);bus(2,.5,D[2]*.85)
walk(T(1,3.2),T(1,8.1));whoosh(T(1,3),.03,1500,6000,.45);whoosh(T(1,8.6),.03,1500,6000,.45)
bed(3,norm(bp(long(20),150,900)),.007)
for q in range(4): whoosh(T(3,6.2+q*2.1)-.1,.022,300,1500,.4)
crickets(4,.007);walk(T(4,.4),T(4,5.2),.03)
for q in range(3): whoosh(T(4,5.4+q*.5),.025,1800,7000,.35)
bed(5,wind(),.007);whoosh(T(5,4),.035,1200,6500,1.1);whoosh(T(5,9.5),.04,1500,7000,.9);whoosh(T(5,14),.04,1500,7000,.9)
bed(6,wind(),.013)
for q in (0,.9,1.3,1.8,2.2,2.7,3.1): pop(T(6,.8+q),.035)
bed(7,wind(),.008);whoosh(T(7,4.1),.035,300,1600,.7);thump(T(7,5.4),.07);walk(T(7,8.4),T(7,17),.026,4.2)
bed(8,wind(),.006);walk(T(8,.5),T(8,7),.016,3.4);crickets(8,0)
n=int(2*SR);t=np.arange(n)/SR;c=np.sin(2*np.pi*4300*t)*np.clip(np.sin(2*np.pi*31*t),0,1)*(np.sin(2*np.pi*1.7*t)>.1);add(c*env(n,.8,.6),st[9]-1.8,.008)
birds(9,.03);walk(T(9,.2),T(9,4.8),.024,3.6)
for q in range(3): pop(T(9,7+q*.5),.03)
bed(10,wind(),.006)
for q in range(4): thump(T(10,.9+q*.65),.035)
bed(11,wind(),.007)
for q in range(6): pop(T(11,1.9+q*1.1),.045)
birds(12,.02)
for q in range(12): clink(T(12,3+q*.42+.33),.05);clink(T(12,3+q*.42+.53),.035)
thump(T(12,10.8),.08);thump(T(12,12.1),.07);thump(T(12,13.8),.08)
crickets(13,.012);walk(T(13,.6),T(13,4.6),.024,4)
voice=np.zeros_like(fx)
for i,j,at,L,room,_,_ in rows:
    a,sr=sf.read(f'{V}/{i}_{j}.wav');a=resample_poly(a,2,1);a=sosfilt(butter(2,75,'high',fs=SR,output='sos'),a);a*=.1/np.sqrt((a[np.abs(a)>.02]**2).mean())
    s=st[i]+at+(.5 if j==0 else .2);k=int(s*SR);voice[k:k+len(a)]+=a
    print(f'{i}.{j} ends {s+len(a)/SR-st[i]:.2f} of {D[i]}','LATE' if s+len(a)/SR>st[i+1]-.2 or (j==0 and any(r[0]==i and r[1]==1 and s+len(a)/SR>st[i]+r[2]+.1 for r in rows)) else '')
fx=fx[:N];voice=voice[:N]
# background dips a little while the narrator speaks
pw=np.sqrt(np.convolve(voice[::480]**2,np.ones(40)/40,'same'));duck=np.interp(np.arange(N),np.arange(len(pw))*480,1-.35*np.clip(pw/.05,0,1))
bg=fx*duck*.9;print('film',N/SR,'s; voice over background: %.0f dB'%(20*np.log10(np.sqrt((voice[np.abs(voice)>.02]**2).mean())/np.sqrt((bg**2).mean()))))
y=voice+bg;y[:2400]*=np.linspace(0,1,2400);k=int(1.2*SR);y[-k:]*=np.linspace(1,0,k)
sf.write('mix.wav',y,SR);sf.write('bg.wav',bg,SR)
