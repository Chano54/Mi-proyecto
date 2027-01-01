/* Muñeco por huesos: todo se dibuja con código en un canvas */
const N='#0e0f12',BL='#ffffff',SO='#c9d3dd',NAR='#ff8a1f',AMA='#ffc400',ROJ='#ff4a3d',FON='#15384b';
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=t=>{t=cl(t);return t*t*(3-2*t)},back=t=>{t=cl(t)-1;return 1+2.2*t*t*t+1.2*t*t},pr=(t,a,b)=>cl((t-a)/(b-a));
/* valor animado: lista [tiempo,valor]; valor puede ser lista */
const K=(t,L,e=sm)=>{if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<L[i][0]){const u=e((t-L[i-1][0])/(L[i][0]-L[i-1][0])),a=L[i-1][1],b=L[i][1];return Array.isArray(a)?a.map((v,k)=>lerp(v,b[k],u)):lerp(a,b,u)}return L[L.length-1][1]};
const T2=Math.PI*2,sin=Math.sin,cos=Math.cos;
const con=(c,f)=>{c.save();f();c.restore()};
const pinta=(c,p,col,lw=7)=>{if(lw){c.lineWidth=lw*2;c.strokeStyle=N;c.lineJoin='round';c.stroke(p)}if(col){c.fillStyle=col;c.fill(p)}};
const P=d=>new Path2D(d);
const raya=(c,d,w=6,col=N)=>{c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke(typeof d=='string'?P(d):d)};
const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const circ=(x,y,r,ry=r)=>{const p=new Path2D();p.ellipse(x,y,r,ry,0,0,T2);return p};
/* hueso con músculo: anchos al inicio y final, y cuánto abulta por cada lado */
const hueso=(a,b,w0,w1,bi=0,bd=0,pk=.4)=>{const dx=b[0]-a[0],dy=b[1]-a[1],an=Math.atan2(dy,dx),nx=-sin(an),ny=cos(an),p=new Path2D(),n=14,g=u=>Math.exp(-((u-pk)**2)/.06);
  for(let i=0;i<=n;i++){const u=i/n,w=lerp(w0,w1,u)+bi*g(u);const x=a[0]+dx*u+nx*w,y=a[1]+dy*u+ny*w;i?p.lineTo(x,y):p.moveTo(x,y)}
  p.arc(b[0],b[1],w1,an+Math.PI/2,an-Math.PI/2,true);
  for(let i=n;i>=0;i--){const u=i/n,w=lerp(w0,w1,u)+bd*g(u);p.lineTo(a[0]+dx*u-nx*w,a[1]+dy*u-ny*w)}
  p.arc(a[0],a[1],w0,an-Math.PI/2,an+Math.PI/2,true);p.closePath();return p};
/* relleno con sombra dura de historieta */
const sombra=(c,p,base,som,dx=-9,dy=-7)=>{c.fillStyle=som;c.fill(p);con(c,()=>{c.clip(p);c.translate(dx,dy);c.fillStyle=base;c.fill(p)})};
const codo=(a,b,l1,l2,s)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const D=cl(d,Math.abs(l1-l2)+4,l1+l2-2);const k=D/d;dx*=k;dy*=k;const A=Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1)),q=Math.atan2(dy,dx)+s*A;return[[a[0]+cos(q)*l1,a[1]+sin(q)*l1],[a[0]+dx,a[1]+dy]]};
const mano=(c,p,ang,tipo,r,piel=BL,esp=1)=>con(c,()=>{c.translate(p[0],p[1]);c.rotate(ang);c.scale(1,esp);
  const cap=(x0,y0,x1,y1,w)=>{const h=hueso([x0,y0],[x1,y1],w,w*.9);return h};let L;
  if(tipo=='abierta')L=[cap(r*.5,-r*.55,r*1.55,-r*.85,r*.24),cap(r*.6,-r*.2,r*1.75,-r*.28,r*.25),cap(r*.6,r*.18,r*1.7,r*.25,r*.25),cap(r*.5,r*.5,r*1.45,r*.72,r*.22),cap(0,-r*.6,r*.55,-r*1.35,r*.25),circ(r*.25,0,r*.92)];
  else if(tipo=='dedo')L=[cap(r*.5,-r*.35,r*2.1,-r*.4,r*.28),circ(r*.3,0,r),cap(-r*.1,-r*.5,r*.5,-r*1.15,r*.26)];
  else if(tipo=='pulgar')L=[cap(0,-r*.5,r*.15,-r*1.65,r*.34),circ(r*.25,0,r)];
  else L=[circ(r*.25,0,r),cap(r*.1,-r*.55,r*.85,-r*.75,r*.27)];
  L.forEach(p=>pinta(c,p,null,6));L.forEach(p=>{c.fillStyle=piel;c.fill(p)});
  if(tipo!='abierta')raya(c,`M${r*.55} ${-r*.2}L${r*1.12} ${-r*.22}M${r*.55} ${r*.2}L${r*1.14} ${r*.18}M${r*.5} ${r*.55}L${r} ${r*.5}`,4)});
/* caras */
const cara=(c,r,f={})=>{const{ojos='n',ceja=0,boca='linea',mira=[0,0],rojo=0,sep=.36,alto=0}=f;con(c,()=>{c.translate(mira[0]*r*.18,mira[1]*r*.16);
  if(rojo)[-1,1].forEach(s=>{c.fillStyle=`rgba(255,70,60,${.45*rojo})`;c.fill(circ(s*r*.56,r*.26,r*.2,r*.13))});
  [-1,1].forEach(s=>{const x=s*r*sep,y=-r*.02;c.fillStyle=N;
    if(ojos=='n')c.fill(circ(x,y,r*.1,r*.15));else if(ojos=='g'){pinta(c,circ(x,y,r*.2,r*.25),BL,r*.035);c.fillStyle=N;c.fill(circ(x+mira[0]*r*.07,y+mira[1]*r*.08,r*.085))}
    else if(ojos=='c')raya(c,`M${x-r*.14} ${y}L${x+r*.14} ${y}`,r*.075);else if(ojos=='f')raya(c,`M${x-r*.16} ${y+r*.07}Q${x} ${y-r*.17} ${x+r*.16} ${y+r*.07}`,r*.075);
    else if(ojos=='x')raya(c,`M${x+s*r*.15} ${y-r*.13}L${x-s*r*.12} ${y}L${x+s*r*.15} ${y+r*.13}`,r*.07);else if(ojos=='m'){c.fill(circ(x,y+r*.03,r*.1,r*.11));c.fillStyle=f.piel||BL;c.fillRect(x-r*.15,y-r*.16,r*.3,r*.13);raya(c,`M${x-r*.15} ${y-r*.03}L${x+r*.15} ${y-r*.03}`,r*.06)}
    if(ceja!==null){const yy=y-r*(.33+alto);raya(c,`M${x-s*r*.17} ${yy+ceja*r*.13}L${x+s*r*.17} ${yy-ceja*r*.13}`,r*.085)}});
  const y=r*.42;
  if(boca=='linea')raya(c,`M${-r*.16} ${y}L${r*.16} ${y}`,r*.07);else if(boca=='sonrie')raya(c,`M${-r*.22} ${y-r*.05}Q0 ${y+r*.17} ${r*.24} ${y-r*.08}`,r*.07);else if(boca=='lado')raya(c,`M${-r*.16} ${y+r*.02}Q${r*.08} ${y+r*.08} ${r*.24} ${y-r*.1}`,r*.07);
  else if(boca=='triste')raya(c,`M${-r*.2} ${y+r*.09}Q0 ${y-r*.1} ${r*.2} ${y+r*.09}`,r*.07);else if(boca=='onda')raya(c,`M${-r*.24} ${y}q${r*.08} ${-r*.1} ${r*.16} 0t${r*.16} 0t${r*.16} 0`,r*.065);
  else if(boca=='o'){pinta(c,circ(0,y+r*.03,r*.12,r*.16),'#5b1420',r*.035)}
  else if(boca=='dientes'){const p=rr(-r*.3,y-r*.12,r*.6,r*.25,r*.09);pinta(c,p,BL,r*.035);raya(c,`M${-r*.3} ${y}H${r*.3}M${-r*.15} ${y-r*.12}V${y+r*.13}M0 ${y-r*.12}V${y+r*.13}M${r*.15} ${y-r*.12}V${y+r*.13}`,r*.03)}
  else if(boca=='risa'||boca=='grito'){const h=boca=='risa'?r*(.34+.07*sin((f.t||0)*26)):r*.46,p=P(`M${-r*.34} ${y-r*.14}Q0 ${y-r*(boca=='risa'?.05:.3)} ${r*.34} ${y-r*.14}Q${r*.3} ${y+h} 0 ${y+h}Q${-r*.3} ${y+h} ${-r*.34} ${y-r*.14}Z`);pinta(c,p,'#5b1420',r*.035);con(c,()=>{c.clip(p);c.fillStyle='#ff7d7d';c.fill(circ(0,y+h,r*.22,r*.16));c.fillStyle=BL;c.fillRect(-r*.4,y-r*.24,r*.8,r*.17)})}})};
const llama=(c,x,y,f,t)=>{if(f<.04)return;con(c,()=>{c.translate(x,y);const a=sin(t*11)*.06+sin(t*17)*.04;c.scale(f*(1+.04*sin(t*23)),f*(1+.07*sin(t*19)));c.transform(1,0,a,1,0,0);
  pinta(c,P('M-62 14C-84 -30 -60 -66 -44 -96C-38 -74 -28 -66 -20 -70C-26 -112 -2 -146 26 -172C20 -130 40 -112 50 -88C58 -96 60 -106 60 -116C84 -78 84 -24 62 14C30 30 -30 30 -62 14Z'),NAR,7);c.fillStyle=AMA;c.fill(P('M-36 16C-50 -14 -32 -40 -20 -52C-14 -40 -8 -38 -4 -42C-4 -66 8 -84 22 -98C22 -72 34 -62 38 -42C44 -20 42 0 34 16C14 24 -18 24 -36 16Z'));c.fillStyle='#fff3c4';c.fill(P('M-14 18C-22 0 -8 -14 2 -32C6 -16 20 -8 16 18C6 22 -6 22 -14 18Z'))})};
const cabeza=(c,o,t)=>{const r=112,f={piel:BL,t,...o.cara};con(c,()=>{const[dx,dy,ro]=o.cab||[0,0,0];c.translate(dx,dy);c.rotate(ro||0);
  const q=o.quien||'chispa';
  if(q=='chispa'&&!o.detras)llama(c,0,-84,o.fuego??1,t);
  if(q=='mama')pinta(c,P('M-120 -20C-150 90 -140 150 -110 190L110 190C140 150 150 90 120 -20Z'),'#6b3a25',7);
  if(q=='abuela')pinta(c,circ(0,-128,50,44),'#b9bfca',7);
  const p=circ(0,0,r);pinta(c,p,null,8);sombra(c,p,o.colorCab||BL,SO,-14,-12);
  if(!o.detras)cara(c,r,f);
  if(q=='abuela'){const h=P('M-113 -6C-118 -84 -60 -122 0 -122C60 -122 118 -84 113 -6C96 -58 60 -74 0 -76C-60 -74 -96 -58 -113 -6Z');pinta(c,h,'#cdd3dc',6);raya(c,'M-60 -98C-40 -84 -20 -80 0 -80M60 -98C40 -84 20 -80 0 -80',4);const m=f.mira||[0,0];con(c,()=>{c.translate(m[0]*20,m[1]*18);raya(c,circ(-41,0,31),6,'#7a4dd0');raya(c,circ(41,0,31),6,'#7a4dd0');raya(c,'M-10 -2Q0 -9 10 -2',6,'#7a4dd0')})}
  if(q=='primo'){pinta(c,P('M-114 -34C-108 -104 -56 -126 0 -126C56 -126 108 -104 114 -34C60 -54 -60 -54 -114 -34Z'),'#2fae6b',7);pinta(c,P('M-126 -30C-150 -40 -176 -34 -186 -20C-170 -8 -140 -10 -112 -18Z'),'#208650',6);raya(c,'M0 -126V-48',4)}
  if(q=='mama')pinta(c,P('M-114 6C-124 -84 -60 -128 4 -124C76 -120 122 -72 113 10C96 -24 70 -52 30 -70C-10 -44 -76 -36 -114 6Z'),'#7d452c',7);
  if(q=='papa'){pinta(c,P('M-112 -18C-114 -70 -84 -104 -62 -100C-76 -74 -92 -56 -94 -14ZM112 -18C114 -70 84 -104 62 -100C76 -74 92 -56 94 -14Z'),'#2c2624',6);const m=f.mira||[0,0];con(c,()=>{c.translate(m[0]*20,m[1]*18);pinta(c,P('M0 22C-22 14 -50 24 -58 42C-36 46 -14 44 0 36C14 44 36 46 58 42C50 24 22 14 0 22Z'),'#2c2624',4)})}
  if(o.sudor)[[-96,-30,0],[104,-10,.4],[-70,-90,.7],[84,-76,.2]].slice(0,o.sudor).forEach(([x,y,d])=>{const u=(t*1.1+d)%1;con(c,()=>{c.globalAlpha=1-u*u;c.translate(x*(1+u*.35),y+u*80);pinta(c,P('M0 -22C14 0 16 8 0 18C-16 8 -14 0 0 -22Z'),'#7fd4ff',4)})});
  if(o.mayo){const M=[[-50,-60,46],[30,-88,38],[70,10,34],[-80,30,28],[10,70,26]];M.forEach(([x,y,k],i)=>{pinta(c,P(`M${x-k} ${y}C${x-k} ${y-k*.9} ${x+k} ${y-k*.9} ${x+k} ${y}C${x+k} ${y+k*.5} ${x+k*.6} ${y+k*.4} ${x+k*.5} ${y+k*(1+.3*o.mayo)}C${x+k*.3} ${y+k*(1.3+.4*o.mayo)} ${x+k*.1} ${y+k*.9} ${x-k*.1} ${y+k*.5}C${x-k*.5} ${y+k*.9} ${x-k} ${y+k*.5} ${x-k} ${y}Z`),'#fff2c9',5)})}})};
/* persona de frente. origen: cadera */
const persona=(c,o,t)=>con(c,()=>{const m=o.m??0,sw=lerp(70,146,m),cw=lerp(62,118,m),ww=lerp(50,76,m),sy=-218;c.translate(o.x,o.y);c.scale((o.s||1)*(o.flip?-1:1),o.s||1);
  const respira=sin(t*3+(o.x||0))*3,pi=o.pies||[[-62,318],[62,318]],ropa=o.ropa,som=o.somRopa||'#15161a';
  if(!o.sinPiernas){[-1,1].forEach((s,i)=>{const h=[s*lerp(30,42,m),0],[k,f]=codo(h,pi[i],162,160,s*-1*(o.rodilla??1));const A=hueso(h,k,lerp(34,60,m),lerp(25,40,m),lerp(2,14,m),lerp(2,14,m)),B=hueso(k,f,lerp(24,38,m),lerp(17,24,m),lerp(3,13,m),lerp(3,13,m),.3),z=P(`M${f[0]-24} ${f[1]-14}C${f[0]-34+s*10} ${f[1]+20} ${f[0]-44+s*18} ${f[1]+34} ${f[0]-34+s*18} ${f[1]+36}H${f[0]+36+s*18}C${f[0]+46+s*18} ${f[1]+30} ${f[0]+26} ${f[1]+6} ${f[0]+22} ${f[1]-14}Z`);
    [A,B,z].forEach(p=>pinta(c,p,null));sombra(c,A,BL,SO);sombra(c,B,BL,SO);c.fillStyle=o.zapa||'#23262d';c.fill(z);c.fillStyle=BL;c.fillRect(f[0]-36+s*18,f[1]+28,72,7);
    if(m>.5)raya(c,`M${k[0]-14} ${k[1]-8}Q${k[0]} ${k[1]+8} ${k[0]+14} ${k[1]-8}M${f[0]-4} ${f[1]-100}q${s*14} 26 ${s*4} 54`,4)})
    const sh=P(`M${-ww-6} -34H${ww+6}L${lerp(74,112,m)} ${lerp(92,104,m)}L${lerp(12,16,m)} ${lerp(98,112,m)}L0 44L${-lerp(12,16,m)} ${lerp(98,112,m)}L${-lerp(74,112,m)} ${lerp(92,104,m)}Z`);if(o.falda){const f=P(`M${-ww-8} -40H${ww+8}C${ww+40} 60 ${ww+62} 130 ${ww+70} 190H${-ww-70}C${-ww-62} 130 ${-ww-40} 60 ${-ww-8} -40Z`);pinta(c,f,null);sombra(c,f,ropa,som)}else{pinta(c,sh,null);sombra(c,sh,'#2a2d35','#15161a')}}
  c.rotate(o.inc||0);c.translate(0,respira*.5);
  const torso=P(`M${-sw*.5} ${sy-22}C${-sw*.8} ${sy-16} ${-sw} ${sy} ${-sw*.98} ${sy+30}C${-cw*1.06} -130 ${-cw} -110 ${-ww*1.02} -50L${-ww} 0H${ww}L${ww*1.02} -50C${cw} -110 ${cw*1.06} -130 ${sw*.98} ${sy+30}C${sw} ${sy} ${sw*.8} ${sy-16} ${sw*.5} ${sy-22}Z`);
  const cuello=hueso([0,sy+6],[0,sy-50],lerp(22,46,m),lerp(20,36,m));[cuello,torso].forEach(p=>pinta(c,p,null));sombra(c,cuello,SO,SO);sombra(c,torso,ropa||BL,ropa?som:SO,-16,-8);
  if(!ropa){const g=o.tinte||{};if(o.detras){const L=s=>P(`M${s*12} -110C${s*40} -60 ${s*ww} -70 ${s*cw*.98} -130C${s*sw*.86} ${sy+66} ${s*60} ${sy+50} ${s*12} ${sy+70}Z`),Tr=P(`M0 ${sy-26}L${sw*.62} ${sy+8}C50 ${sy+30} 22 ${sy+70} 0 ${sy+120}C-22 ${sy+70} -50 ${sy+30} ${-sw*.62} ${sy+8}Z`);
      [-1,1].forEach(s=>pinta(c,L(s),g.espalda||'#eef2f6',3));pinta(c,Tr,g.trapecio||'#eef2f6',3);raya(c,`M0 ${sy+118}V-8`,5);raya(c,`M-26 -96Q-34 -50 -22 -10M26 -96Q34 -50 22 -10`,3)}
    else{const q=lerp(.55,1,m),pe=s=>P(`M${s*5} ${sy+22}C${s*40} ${sy+6} ${s*sw*.66} ${sy+8} ${s*sw*.84} ${sy+26}C${s*sw*.8} ${sy+74*q+14} ${s*50*q} ${sy+100*q} ${s*5} ${sy+84*q}Z`);
      if(m>.25||g.pecho)[-1,1].forEach(s=>{const p=pe(s);c.lineWidth=5;c.strokeStyle=N;c.stroke(p);c.fillStyle=g.pecho||'#f4f7fa';c.fill(p);con(c,()=>{c.clip(p);c.fillStyle='rgba(20,40,70,.16)';c.fill(circ(s*sw*.3,sy+96*q,sw*.5,18))})});
      if(m>.35){for(let i=0;i<3;i++)[-1,1].forEach(s=>{const p=rr(s>0?4:-4-ww*.48,-112+i*34,ww*.48,30,9);c.lineWidth=4;c.strokeStyle=N;c.stroke(p);c.fillStyle=g.abdomen||'#f4f7fa';c.fill(p)});raya(c,`M${-ww*.86} -100l16 12M${-ww*.9} -72l16 12M${ww*.86} -100l-16 12M${ww*.9} -72l-16 12`,4)}
      else if(!g.pecho)raya(c,`M-34 -150q14 10 26 6M34 -150q-14 10 -26 6M-36 -126q14 10 24 6M36 -126q-14 10 -24 6M0 -48v6`,4)}}
  else{if(m>.5)raya(c,`M${-sw*.62} ${sy+78}Q${-sw*.3} ${sy+104} -6 ${sy+82}M${sw*.62} ${sy+78}Q${sw*.3} ${sy+104} 6 ${sy+82}M0 ${sy+40}V${sy+84}`,5,'#00000088');if(o.logo)con(c,()=>{c.translate(0,sy+ (m>.5?112:66));c.scale(.24,.24);llama(c,0,0,1,0)});
    if(o.quien=='abuela'){raya(c,`M0 ${sy-10}V0`,5);[40,80,120].forEach(y=>{c.fillStyle=AMA;c.fill(circ(12,sy+y,7))});raya(c,`M-44 ${sy-12}Q0 ${sy+46} 44 ${sy-12}`,8,BL)}
    if(o.quien=='primo')raya(c,`M-20 ${sy-4}v60M20 ${sy-4}v60`,6,BL);
    raya(c,`M-34 ${sy-20}Q0 ${sy+12} 34 ${sy-20}`,7)}
  const brazo=(s,g,tipo,ang,frente)=>{const a=[s*(sw-lerp(4,16,m)),sy+lerp(20,32,m)],[e,h]=codo(a,g,136,134,(o.codos?o.codos[s>0?1:0]:(g[1]<a[1]+10||(s*(g[0]-a[0])>70&&g[1]<a[1]+130))?-1:1)*-s),ma=o.brazo??m,A=hueso(a,e,lerp(25,54,ma),lerp(19,34,ma),lerp(1,17,ma)*(s>0?1:1),lerp(1,14,ma),.5),B=hueso(e,h,lerp(21,40,ma),lerp(16,23,ma),lerp(2,14,ma),lerp(1,10,ma),.28),an=ang??Math.atan2(h[1]-e[1],h[0]-e[0]);
    [A,B].forEach(p=>pinta(c,p,null));sombra(c,B,o.manga||BL,o.manga?som:SO);sombra(c,A,(o.tinte||{}).brazos||BL,SO);
    if(ma>.45&&!o.manga){const d=[(e[0]-a[0])/136,(e[1]-a[1])/136],n=[-d[1],d[0]];const q=(u,v)=>`${a[0]+d[0]*u+n[0]*v} ${a[1]+d[1]*u+n[1]*v}`;raya(c,`M${q(52,-38)}Q${q(66,-4)} ${q(52,30)}M${q(112,-8)}Q${q(92,-24)} ${q(66,-16)}`,4);const d2=[(h[0]-e[0])/134,(h[1]-e[1])/134],n2=[-d2[1],d2[0]],z=(u,v)=>`${e[0]+d2[0]*u+n2[0]*v} ${e[1]+d2[1]*u+n2[1]*v}`;raya(c,`M${z(26,8)}Q${z(60,20)} ${z(100,6)}M${z(34,-14)}Q${z(64,-10)} ${z(92,-10)}`,3.5)}
    if(ropa||o.manga){const k=o.manga?1:.6,E=[lerp(a[0],e[0],k),lerp(a[1],e[1],k)],M=hueso(a,E,lerp(31,58,ma),lerp(31,46,ma),0,0),co=o.manga||ropa;pinta(c,M,null);sombra(c,M,co,som);if(o.manga){c.fillStyle=co;c.fill(hueso(E,[lerp(e[0],h[0],.3),lerp(e[1],h[1],.3)],26,20))}}
    mano(c,h,an,tipo||'puno',lerp(24,31,ma),BL,s>0?1:-1)};
  const bi=o.mi||[-sw-34,20],bd=o.md||[sw+34,20],cabz=()=>con(c,()=>{c.translate(0,sy-lerp(118,134,m)+respira*.4);if(o.cabS)c.scale(o.cabS,o.cabS);cabeza(c,o,t)});
  if(o.brazosDetras){brazo(-1,bi,o.ti,o.ai);brazo(1,bd,o.td,o.ad);cabz()}else{cabz();if(o.entre)o.entre(c);brazo(-1,bi,o.ti,o.ai);brazo(1,bd,o.td,o.ad)}
  if(o.encima)o.encima(c)});
/* flexión de lado. baja: 0 arriba, 1 abajo. origen: piso bajo las manos */
const flexion=(c,o,t)=>con(c,()=>{c.translate(o.x,o.y);c.scale((o.s||1)*(o.flip?-1:1),o.s||1);const m=o.m||0,b=o.baja||0,al=lerp(-212,-62,b),H=[0,al],pie=[-520,-26],cad=[lerp(H[0],pie[0],.47),lerp(H[1],pie[1],.47)+(o.pandeo||0)],M=[14,-16];
  const br=(dx,som)=>{const a=[H[0]+dx,H[1]+14],[e,h]=codo(a,[M[0]+dx,M[1]],118,116,1),A=hueso(a,e,lerp(24,50,m),lerp(18,31,m),lerp(1,15,m),lerp(1,12,m),.5),B=hueso(e,h,lerp(20,36,m),lerp(15,21,m),lerp(2,11,m),lerp(1,9,m),.3);[A,B].forEach(p=>pinta(c,p,null));sombra(c,B,som?SO:BL,som?'#a9b6c3':SO);sombra(c,A,som?SO:BL,som?'#a9b6c3':SO);if(m>.45&&!som)raya(c,`M${a[0]-30} ${a[1]+34}q26 22 56 4`,4);const p=rr(h[0]-18,h[1]-4,62,24,12);pinta(c,p,som?SO:BL,6)};
  const pier=(d,som)=>{const k=[lerp(cad[0],pie[0],.5)+d,lerp(cad[1],pie[1],.5)+(o.pandeo||0)*.4],A=hueso([cad[0]+d,cad[1]],k,lerp(32,54,m),lerp(24,36,m),lerp(1,10,m),lerp(1,10,m)),B=hueso(k,[pie[0]+d,pie[1]-12],lerp(23,35,m),16,lerp(2,8,m),lerp(3,13,m),.3),z=P(`M${pie[0]+d-20} -46C${pie[0]+d-34} -30 ${pie[0]+d-24} 0 ${pie[0]+d+4} 0H${pie[0]+d+34}C${pie[0]+d+40} -14 ${pie[0]+d+18} -22 ${pie[0]+d+16} -46Z`);[A,B,z].forEach(p=>pinta(c,p,null));sombra(c,B,som?SO:BL,som?'#a9b6c3':SO);sombra(c,A,som?SO:BL,som?'#a9b6c3':SO);c.fillStyle='#23262d';c.fill(z)};
  br(34,1);pier(22,1);pier(0);const tor=hueso([H[0]-6,H[1]+4],cad,lerp(46,76,m),lerp(38,50,m),0,lerp(0,10,m),.3);
  const hp=[H[0]+118,H[1]-34+(o.cabY||0)],cu=hueso([H[0]+20,H[1]-8],hp,lerp(26,46,m),26);pinta(c,cu,null);pinta(c,tor,null);sombra(c,cu,SO,SO);sombra(c,tor,BL,SO,-6,-16);
  if((o.tinte||{}).pecho)con(c,()=>{c.clip(tor);pinta(c,circ(H[0]-26,H[1]+lerp(40,56,m),70,34),o.tinte.pecho,4)});
  const sh=hueso(lerpV(H,cad,.78),lerpV(cad,pie,.3),lerp(45,62,m),lerp(38,58,m));pinta(c,sh,null);sombra(c,sh,'#2a2d35','#15161a',-4,-14);if(m>.4)raya(c,`M${H[0]-70} ${H[1]+56}l-6 -28M${H[0]-106} ${H[1]+62}l-6 -28M${H[0]-142} ${H[1]+68}l-6 -28`,4);
  con(c,()=>{c.translate(hp[0]+20,hp[1]-10);c.scale(.86,.86);cabeza(c,{...o,cab:[0,0,o.cabR||0]},t)});br(0)});
const lerpV=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const gema=(c,x,y,r,cs,t=0)=>con(c,()=>{c.translate(x,y+sin(t*2.4)*r*.04);const h=r*.87,[a,b]=cs;const hex=P(`M0 ${-r}L${h} ${-r/2}V${r/2}L0 ${r}L${-h} ${r/2}V${-r/2}Z`);pinta(c,hex,a,r*.06);c.fillStyle=b;c.fill(P(`M0 0L${h} ${-r/2}V${r/2}L0 ${r}Z`));c.fillStyle='rgba(0,0,0,.16)';c.fill(P(`M0 0L${-h} ${-r/2}V${r/2}L0 ${r}Z`));c.fillStyle='rgba(255,255,255,.34)';c.fill(P(`M0 ${-r}L${h*.35} ${-r*.82}L${-h*.55} ${-r*.3}L${-h} ${-r/2}Z`));raya(c,`M0 0V${r}M0 0L${h} ${-r/2}M0 0L${-h} ${-r/2}`,r*.035,'rgba(0,0,0,.35)')});
const RG={Bronce:['#c98250','#7d4526'],Plata:['#bcc5cc','#6d767e'],Oro:['#efb92f','#96660c'],Esmeralda:['#25b880','#0c6648'],Rubí:['#e6385a','#861630'],Diamante:['#76d4f0','#2a7796'],Leyenda:['#b193ff','#5c3bb0']};
const frasco=(c,x,y,s,o={})=>con(c,()=>{c.translate(x,y);c.rotate(o.rot||0);c.scale(s,s);const v=rr(-62,-92,124,160,24);pinta(c,v,null,7);sombra(c,v,'#fff2c9','#e6cf93',-12,-6);c.fillStyle='rgba(255,255,255,.8)';c.fill(rr(-50,-76,12,92,6));const e=rr(-62,-48,124,70,2);c.fillStyle='#2b62d9';c.fill(e);c.font='900 34px M';c.textAlign='center';c.fillStyle=BL;c.fillText('MAYO',0,0);raya(c,'M-62 -48H62M-62 22H62',4);
  if(!o.abierto)con(c,()=>{c.translate(0,-106);c.rotate(o.tapa||0);const p=rr(-68,-22,136,38,9);pinta(c,p,null,7);sombra(c,p,'#ff4a3d','#b92a20',0,-10);raya(c,'M-44 -14V8M-22 -14V8M0 -14V8M22 -14V8M44 -14V8',4,'#7d1a13')});
  else if(!o.sinBoca){pinta(c,circ(0,-96,52,13),'#fffbe8',6)}});
const celu=(c,x,y,s,img,o={})=>con(c,()=>{c.translate(x,y);c.rotate(o.rot||0);c.scale(s,s);const p=rr(-210,-440,420,880,56);pinta(c,p,'#0b0c0f',9);con(c,()=>{c.clip(rr(-192,-420,384,840,40));c.fillStyle='#1b1b1e';c.fillRect(-192,-420,384,840);if(img){const w=384,h=w*img.height/img.width;c.drawImage(img,-192,-420-(o.sc||0),w,h)}if(o.dib)o.dib(c)});c.fillStyle='#0b0c0f';c.fill(rr(-52,-408,104,26,13))});
