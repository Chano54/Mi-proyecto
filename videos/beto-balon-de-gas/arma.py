import sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
W,H,F,D=1080,1920,24,18.8
P=int(sys.argv[1]);solo=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None
f9=lambda s:ImageFont.truetype('montserrat-latin-900-normal.ttf',s)
f8=lambda s:ImageFont.truetype('montserrat-latin-800-normal.ttf',s)
ease=lambda x:(lambda x:x*x*(3-2*x))(min(1,max(0,x)))
# encuadre: centro y zoom sobre una imagen 9:16
def cam(im,z,cx=.5,cy=.5):
    w,h=im.size;th=w*16/9
    if h>th:im=im.crop((0,int((h-th)/2),w,int((h+th)/2)));w,h=im.size
    cw,ch=w/z,h/z;x=min(max(cx*w-cw/2,0),w-cw);y=min(max(cy*h-ch/2,0),h-ch)
    return im.resize((W,H),Image.LANCZOS,box=(x,y,x+cw,y+ch))
A=Image.open('a.png').convert('RGB');B=Image.open('fb/0001.jpg').convert('RGB');C=Image.open('c.png').convert('RGB').point(lambda v:min(255,int(255*(v/255)**.84)))
app=Image.open('app-beto.png').convert('RGB')
def fr(k,t):return Image.open(f'f{k}/{min(121,max(1,int(t*24)+1)):04d}.jpg').convert('RGB')
CAP=[(0,1.0,'BETO QUISO','CARGAR'),(1.0,2.25,'EL BALÓN','DE GAS'),(2.32,3.5,'','JALÓ...'),(3.56,4.5,'','PUJÓ...'),(4.6,5.25,'Y EL','BALÓN'),(5.25,6.4,'NI SE','ENTERÓ'),(6.8,7.6,'ENTONCES','LLEGÓ'),(7.6,8.66,'DOÑA','CARMEN'),(8.72,9.98,'','70 AÑOS'),(10.08,11.5,'¡UNA SOLA','MANO!'),(11.9,12.52,'','ESE DÍA'),(12.56,13.25,'BETO','ENTENDIÓ'),(13.25,14.1,'EL','MENSAJE')]
def txt(d,s,y,f,col,esc=1,bor=12):
    f=f.font_variant(size=int(f.size*esc));w=d.textlength(s,font=f);d.text((W/2-w/2,y),s,font=f,fill=col,stroke_width=bor,stroke_fill=(20,16,18))
ESC=[(0,5.12),(5.12,6.62),(6.62,11.72),(11.72,14.2),(14.2,D)]
def cuadro(t):
    i=next(k for k,(a,b) in enumerate(ESC) if t<b or k==4);a,b=ESC[i];u=t-a
    if i==0:im=cam(fr('a',u),1)
    elif i==1:im=cam(A,1.55+.10*u,.60,.80)
    elif i==2:
        s=2.1;q=ease((u-.2)/(s-.2))
        im=cam(B,1.95-.95*q,.36+.14*q,.40+.10*q) if u<s else cam(fr('b',u-s+.05),1)
    elif i==3:im=cam(C,1.02+.05*u,.55,.5)
    else:
        im=Image.new('RGB',(W,H),(23,22,24));g=np.linspace(0,1,H)[:,None,None]
        im=Image.fromarray((np.array([58,34,20])*(1-g)**1.6+np.array([23,22,24])*(1-(1-g)**1.6)).repeat(W,1).astype('uint8'))
        d=ImageDraw.Draw(im);e=ease(u/.5);pw=640;ph=int(pw*1688/780);ap=app.resize((pw,ph),Image.LANCZOS)
        y=int(560+(1-e)*500-10*u);m=Image.new('L',(pw,ph),0);ImageDraw.Draw(m).rounded_rectangle((0,0,pw,ph),58,fill=255)
        x=(W-pw)//2;d.rounded_rectangle((x-16,y-16,x+pw+16,y+ph+16),74,fill=(8,8,9),outline=(92,88,90),width=3);im.paste(ap,(x,y),m)
        g2=np.array(im).astype(float);r=np.clip((np.arange(H)-1400)/230,0,1)[:,None,None];g2=g2*(1-r)+np.array([23,22,24])*r;im=Image.fromarray(g2.astype('uint8'));d=ImageDraw.Draw(im)
        if u>.2:txt(d,'ENTRENA',190,f9(128),(255,255,255),1,0);txt(d,'DONDE SEA',325,f9(128),(255,181,46),1,0)
        if t>15.84:
            k=.85+.15*ease((t-15.84)/.14);f=f9(int(74*k));s='EMPIEZA GRATIS';w=d.textlength(s,font=f);d.rounded_rectangle((W/2-w/2-56,1560-10,W/2+w/2+56,1560+112),61,fill=(255,181,46));d.text((W/2-w/2,1562),s,font=f,fill=(28,20,14))
        if t>16.64:txt(d,'CON FORJA',1700,f9(104),(255,255,255),1,0)
    d=ImageDraw.Draw(im)
    for a0,b0,l1,l2 in CAP:
        if a0<=t<b0:
            p=(t-a0)/.13;k=.8+.2*ease(p)+(.06*np.sin(min(1,p/2)*np.pi) if p<2 else 0)
            if l1:txt(d,l1,1330,f9(84),(255,255,255),k)
            txt(d,l2,1425,f9(124),(255,193,48),k,14)
    # entre escenas: se apaga a negro y vuelve a prender
    n=1
    for j,(a1,b1) in enumerate(ESC):
        q=.13
        if j<4:n=min(n,abs(t-b1)/q)
    n=min(n,(D-t)/.3)
    if n<1:im=Image.fromarray((np.array(im)*max(0,n)).astype('uint8'))
    return im
if solo:
    o=Image.new('RGB',(270*len(solo),480))
    for i,t in enumerate(solo):o.paste(cuadro(t).resize((270,480)),(270*i,0))
    o.save('ver.jpg',quality=85)
else:
    for n in range(P,int(D*F),4):cuadro(n/F).save(f'fo/{n:04d}.jpg',quality=95)
