import numpy as np,subprocess,json
from scipy.signal import butter,sosfilt
R=44100;V=1.1;D=77.4;n=int(D*R);rng=np.random.default_rng(3)
mus=np.zeros(n);fx=np.zeros(n)
tt=lambda d:np.arange(int(d*R))/R
def put(b,x,t,g=1):
    i=int(t*R)
    if i<0 or i>=n:return
    x=x[:n-i];b[i:i+len(x)]+=x*g
def lp(x,f):return sosfilt(butter(2,f,fs=R,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=R,output='sos'),x)
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=R,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
def kick():
    t=tt(.32);return np.sin(2*np.pi*(48*t+26*(1-np.exp(-t*28))/4*1.2))*np.exp(-t*11)+.25*np.exp(-t*300)
def clap():
    t=tt(.22);x=bp(rng.normal(size=len(t)),900,5000);e=np.exp(-t*24)+.6*np.exp(-abs(t-.014)*400);return x*e*.8
def hat(d=.05):
    t=tt(.1);return hp(rng.normal(size=len(t)),7500)*np.exp(-t/d*1.7)*.35
def pluck(m,d=.35,b=5):
    t=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+k*b))/k for k in(1,2,3,4))*np.minimum(1,t*400)
def bass(m,d):
    t=tt(d);f=hz(m);x=np.tanh(1.8*np.sin(2*np.pi*f*t))+.25*np.sin(4*np.pi*f*t);return x*np.minimum(1,t*200)*np.minimum(1,(d-t)*40)*np.exp(-t*1.6)
def pad(ms,d):
    t=tt(d);x=sum(np.sin(2*np.pi*hz(m)*t+k)+.3*np.sin(2*np.pi*hz(m)*2.003*t) for k,m in enumerate(ms));e=np.minimum(1,t/.8)*np.minimum(1,(d-t)/.8);return x*e/len(ms)
v=lambda t:t/V   # tiempo de voz a tiempo de video
B=60/104
# 1. comedia: pizzicato
t=0;k=0;mel=[57,None,64,None,62,60,None,64,57,None,65,64,None,60,59,None]
while t<v(15.6):
    m=mel[k%16]
    if m:put(mus,pluck(m+12),t,.20)
    if k%4==0:put(mus,pluck([45,41,43,40][(k//16)%4]+ (7 if k%8==4 else 0),.4,3),t,.34)
    if k%8==4:put(mus,clap(),t,.10)
    t+=B/2;k+=1
# 2. noche
put(mus,pad([45,52,57,60],3.6),v(18.9),.16);put(mus,pad([41,48,57,60],3.4),v(22.6),.16)
for i,m in enumerate([69,72,76,74,72,67]):put(mus,pluck(m,.9,2),v(18.9)+i*1.05,.13)
# 3. entreno
def ritmo(a,b,hard=1):
    t=a;k=0;rs=[33,33,29,31]
    while t<b-.05:
        q=k%16;r=rs[(k//16)%4]
        if q in(0,6,10):put(mus,kick(),t,.62*hard);put(mus,bass(r,B*.62),t,.30*hard)
        if q in(4,12):put(mus,clap(),t,.34*hard)
        if k%2==0:put(mus,hat(),t,.30*hard)
        elif q in(7,15):put(mus,hat(.03),t,.22*hard)
        g=[0,None,3,None,7,None,None,5,3,None,0,None,None,3,-2,None][q]
        if g is not None:put(mus,np.tanh(2*pluck(r+36+g,.3,2)),t,.11*hard)
        t+=B/4;k+=1
ritmo(v(26.38),v(51.8));put(mus,pad([45,52,60],1.7),v(51.9),.16);ritmo(v(53.4),v(56.6),.8)
# 4. tension: latido y grave
t0,t1=v(58.1),v(68.4);x=tt(t1-t0);gr=np.sin(2*np.pi*55*x+.6*np.sin(2*np.pi*.5*x))*np.linspace(.1,.34,len(x));put(mus,gr,t0,.55)
t=t0;g=.9
while t<t1:
    put(mus,kick(),t,.5);put(mus,kick(),t+.2,.3);t+=g;g=max(.34,g*.915)
d=v(68.4)-v(66.3);x=tt(d);put(mus,np.sin(2*np.pi*np.cumsum(180*(5**(x/d)))/R)*np.linspace(0,.15,len(x)),v(66.3))
# 5. fiesta y cierre
ritmo(v(75.6),v(77.8),.7);ritmo(v(79),D-1.1,1);put(mus,pad([57,61,64,69],1.1),D-1.15,.25);put(mus,kick(),D-1.15,.7)
# ---- efectos
def whoosh(d=.24):
    x=tt(d);w=rng.normal(size=len(x));e=np.sin(np.pi*x/d)**2;return (lp(w,900)*(1-x/d)+bp(w,900,4200)*(x/d)*.9)*e
def pop(f=520):
    x=tt(.1);return np.sin(2*np.pi*(f*x+900*x*x*4))*np.exp(-x*38)
def ding(m=84):
    x=tt(1.1);f=hz(m);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(3+k*2))/(i+1) for i,k in enumerate((1,2.01,3.02,5.4)))
def boom():
    x=tt(1.3);return np.sin(2*np.pi*(38*x+22*(1-np.exp(-x*9))))*np.exp(-x*3.4)+lp(rng.normal(size=len(x)),1400)*np.exp(-x*7)*1.1
def plof():
    x=tt(.28);return bp(rng.normal(size=len(x)),250,1700)*np.exp(-x*20)+.5*np.sin(2*np.pi*(170*x-190*x*x))*np.exp(-x*16)
def mal():
    x=tt(.42);return np.sign(np.sin(2*np.pi*(150-60*x)*x))*np.exp(-x*5)*.5
import re
src=open('escenas.js').read();a=src.index('const E=[');cut=[float(q) for q in re.findall(r'^\[([\d.]+),t=>',src[a:src.index('/* ---- subtitulos')],re.M)]
for q in cut[1:]:put(fx,whoosh(),v(q)-.1,.30)
for q in(1.8,3,3.5,4.68+.32,5.15,5.3,5.45,11.75,14.2,22.3,23.05,25.5,26.42,31.1,36.62,39.6,44,46.55,49.75,50.03,50.31,50.59,72.55,79.1,79.55,80.45,81.55,82.3):put(fx,pop(),v(q),.42)
put(fx,ding(72),v(3.5),.1);put(fx,mal(),v(9.38),.25)
put(fx,pop(260),v(15.72),1.0);put(fx,ding(88),v(15.76),.20)
for q in(16.36,16.54,16.72):put(fx,pop(700),v(q),.3)
put(fx,boom(),v(29.96),.45);put(fx,mal(),v(35.2),.2)
for q in(33.95,45.72,48.5):put(fx,ding({33.95:76,45.72:81,48.5:86}[q]),v(q),.26)
for i in range(1,6):put(fx,ding(79),v(39.5+.78*(i-.5)) if 39.5+.78*(i-.5)<41.9 else -1,.13)
put(fx,mal(),v(43.05),.42)
for i in range(5):put(fx,ding(76+i*2),v(53.5+.52*(i+.5)),.15)
put(fx,boom(),v(56.75),.55);put(fx,plof(),v(62.15),.5)
put(fx,boom(),v(68.47),1.15);put(fx,boom(),v(68.5),.5)
for i in range(9):put(fx,plof(),v(68.75)+i*.13,.55-.03*i)
for i,m in enumerate((76,81,85,88)):put(fx,ding(m),v(77.84)+i*.07,.2)
put(fx,ding(81),v(82.3),.18)
p=subprocess.run(['ffmpeg','-v','error','-i','voz.mp3','-af',f'atempo={V},highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout
z=np.frombuffer(p,np.float32).astype(float);z=np.pad(z,(0,max(0,n-len(z))))[:n];z/=abs(z).max()
e=np.sqrt(np.convolve(z**2,np.ones(4410)/4410,'same'));duck=1-.55*np.clip(e/.09,0,1)
mus=np.tanh(mus);m=z*.9+mus*.30*duck+np.tanh(fx)*.42*(1-.2*np.clip(e/.09,0,1))
m=np.tanh(m*1.05);f=int(.35*R);m[-f:]*=np.linspace(1,0,f);m/=abs(m).max()/.97
import scipy.io.wavfile as W;W.write('mezcla.wav',R,(m*32767).astype(np.int16))
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);a,b=int(5*R),int(40*R);print('voz',rms(z[a:b]*.9),'musica',rms((mus*.30*duck)[a:b]),len(cut),'cortes')
