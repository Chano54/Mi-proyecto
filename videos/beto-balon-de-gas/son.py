import numpy as np,re
from scipy.io import wavfile as w
src=open('/home/user/Mi-proyecto/videos/chispa-frasco/audio.py').read()
exec(src[:src.index('# 1. comedia')].replace('D=77.4','D=18.8').replace('V=1.1','V=1'))
rd=lambda f:w.read(f)[1].astype(float)/32768
voz=np.zeros(n);x=rd('voz.wav')[:n];voz[:len(x)]=x
B=60/108;mel=[57,None,64,None,62,60,None,64,57,None,65,64,None,60,59,None];t=0;k=0
while t<6.5:                         # comedia
    m=mel[k%16]
    if m:put(mus,pluck(m+12),t,.20)
    if k%4==0:put(mus,pluck([45,41][(k//16)%2]+(7 if k%8==4 else 0),.4,3),t,.34)
    t+=B/2;k+=1
t=6.75;k=0
while t<9.9:                         # llega Carmen: pasos graves
    put(mus,bass([33,33,36,38][k%4],B*.8),t,.34);put(mus,hat(),t+B/2,.25);t+=B;k+=1
put(fx,kick(),10.0,.9);[put(mus,pluck(m,1.2,2),10.02,.16) for m in(57,61,64,69,73)];put(fx,clap(),10.02,.35)
put(mus,pad([45,52,57,60],2.5),11.75,.18);[put(mus,pluck(m,.9,2),11.9+i*.55,.13) for i,m in enumerate([69,72,76,74])]
t=14.2;k=0                           # cierre con ritmo
while t<17.9:
    q=k%16
    if q in(0,6,10):put(mus,kick(),t,.5);put(mus,bass([33,29][(k//16)%2],B*.6),t,.28)
    if q in(4,12):put(mus,clap(),t,.28)
    if k%2==0:put(mus,hat(),t,.26)
    t+=B/4;k+=1
put(mus,pad([57,61,64,69],1.0),17.75,.3);put(mus,kick(),17.75,.6)
for c in(5.12,6.62,11.72,14.2):
    z=tt(.3);put(fx,bp(rng.normal(size=len(z)),500,3500)*np.sin(np.pi*z/.3)**2,c-.15,.16)
g=rd('aa.wav');g=g[:int(5.05*R)];g*=np.minimum(1,np.arange(len(g))[::-1]/4000);put(fx,g,0,.55)
e=np.sqrt(np.convolve(voz**2,np.ones(4000)/4000,'same'));duck=1-.5*np.clip(e/.06,0,1)
mix=voz/np.abs(voz).max()*.9+(mus*.55+fx*.8)*duck
mix[-int(.4*R):]*=np.linspace(1,0,int(.4*R));mix=np.tanh(mix*1.05)*.93
print('voz rms',e.max().round(3),'pico',np.abs(mix).max().round(3));w.write('mix.wav',R,(mix*32767).astype('int16'))
