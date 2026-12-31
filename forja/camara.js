/* Cámara con IA: cuenta repeticiones y mira la forma del cuerpo.
   Todo pasa dentro del celular: el video no se graba, no se guarda y no se manda a ningún lado. */
const LADO={hombro:[11,12],codo:[13,14],muneca:[15,16],cadera:[23,24],rodilla:[25,26],tobillo:[27,28]};
const NOMBRE={hombro:'tus hombros',codo:'tus codos',muneca:'tus manos',cadera:'tu cadera',rodilla:'tus rodillas',tobillo:'tus pies'};
const BRAZO=['hombro','codo','muneca'],PIERNA=['cadera','rodilla','tobillo'],TRONCO=['hombro','cadera','rodilla'];
/* j: articulación que se mide. de/a: ángulo al empezar y al completar el recorrido. acostado: el tronco va horizontal */
/* Solo están los ejercicios que contaron exacto en las pruebas. Antes de agregar otro, probarlo. */
const CAM={
flexiones:{j:BRAZO,de:145,a:105,acostado:1,echado:1,extra:['cadera'],corta:'Baja más el pecho'},
fondosb:{j:BRAZO,de:145,a:108,corta:'Baja un poco más'},
fondos:{j:BRAZO,de:145,a:105,corta:'Baja un poco más'},
dominadas:{j:BRAZO,de:140,a:85,vista:'de frente o de espaldas',corta:'Sube más'},
curldb:{j:BRAZO,de:140,a:75,corta:'Sube más'},
sentlibre:{j:PIERNA,de:155,a:110,corta:'Baja más'},sentadilla:{j:PIERNA,de:155,a:110,corta:'Baja más'},
puente:{j:TRONCO,de:135,a:160,echado:1,corta:'Sube más la cadera'},
plancha:{j:TRONCO,quieto:150,acostado:1,echado:1},
/* ve: puntos que tienen que verse, si no son los de j. */
/* mueve: aquí el ángulo no se ve bien, así que se mide cuánto sube o baja el cuerpo desde donde empezó.
   p: puntos que se miran. ref: tramo del cuerpo con el que se compara. s: 1 sube, -1 baja. de/a: parte de ese tramo */
remoinv:{j:BRAZO,mueve:{p:['hombro'],ref:['hombro','cadera'],s:1},de:.12,a:.42,acostado:1,echado:1,ve:['hombro','cadera'],corta:'Sube más el pecho'},
pike:{j:BRAZO,mueve:{p:['hombro'],ref:['hombro','cadera'],s:-1},de:.05,a:.16,uve:1,echado:1,ve:['hombro','cadera'],corta:'Baja más la cabeza'},
talones:{j:PIERNA,mueve:{p:['hombro','cadera'],ref:['hombro','tobillo'],s:1},de:.01,a:.036,parado:1,extra:['hombro'],corta:'Sube más los talones'}
};
const angulo=(a,b,c)=>{const x=Math.atan2(c.y-b.y,c.x-b.x)-Math.atan2(a.y-b.y,a.x-b.x),g=Math.abs(x*180/Math.PI);return g>180?360-g:g};
/* Cuenta una repetición solo si se hace el recorrido completo: ida y vuelta */
class Contador{
  constructor(c){this.c=c;this.n=0;this.fuera=false;this.max=0;this.reps=[];this.t0=null;this.seg=0}
  push(ang,t){this.s=this.s==null?ang:this.s*.45+ang*.55;const p=this.p=(this.s-this.c.de)/(this.c.a-this.c.de);let ev=null;
    if(p<=.02){if(this.fuera){const d=t-this.t0;if(d>=450){this.n++;this.reps.push({t,d});ev='rep'}}else if(this.max>.5&&this.max<1)ev='corta';this.fuera=false;this.max=0;this.t0=t}
    else{if(this.t0==null)this.t0=t;this.max=Math.max(this.max,p);if(p>=1)this.fuera=true}
    return ev}
}
/* En qué repetición empezó a costar: se vuelve más lenta o la persona se queja (sonido más fuerte que al inicio) */
const esfuerzo=reps=>{if(reps.length<5)return 0;const med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1],i0=reps.slice(0,3),d=med(i0.map(r=>r.d)),v=med(i0.map(r=>r.v||0));
  const dura=r=>r.d>d*1.45||(r.v&&v&&20*Math.log10(r.v/v)>9);for(let i=3;i<reps.length;i++){const q=reps.slice(i);if(dura(reps[i])&&q.filter(dura).length>=q.length*.6)return i+1}return 0};
/* Tipo de cuerpo aproximado: ancho de cintura contra hombros, junto con peso y talla */
const tipoCuerpo=(forma,kg,h)=>{const m=kg/(h/100)**2;return m<20.5||(m<22&&forma<1)?'ecto':m>=26&&forma>=1?'endo':'meso'};
const Cam=(()=>{
  let modelo,stream,vivo=0,mic,buf,candado;
  const el=(h)=>{const d=document.createElement('div');d.id='cam';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=h;document.body.append(d);return d};
  const $c=s=>document.querySelector('#cam '+s);
  const carga=async masc=>{if(!modelo)modelo=(async()=>{const{PoseLandmarker}=await import('./ia/vision_bundle.mjs');const u=f=>new URL('ia/'+f,location.href).href;
      return PoseLandmarker.createFromOptions({wasmLoaderPath:u('vision_wasm_internal.js'),wasmBinaryPath:u('vision_wasm_internal.wasm')},{baseOptions:{modelAssetPath:u('pose.task'),delegate:'CPU'},runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.25,minPosePresenceConfidence:.35,outputSegmentationMasks:false})})();
    try{const m=await modelo;await m.setOptions({outputSegmentationMasks:!!masc});return m}catch(e){modelo=null;throw e}};
  const apaga=()=>{vivo++;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;if(mic){try{mic.disconnect()}catch(e){}mic=null}buf=null;if(candado){candado.release().catch(()=>{});candado=null}
    try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}const d=document.querySelector('#cam');if(d)d.remove()};
  const prende=async(cara,audio)=>{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('no');
    if(stream)stream.getTracks().forEach(t=>t.kind=='video'&&t.stop());const video={facingMode:cara,width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}};
    if(audio){try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}
      try{return await navigator.mediaDevices.getUserMedia({video,audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){}}
    return navigator.mediaDevices.getUserMedia({video})};
  const oye=s=>{if(!s.getAudioTracks().length)return;const c=Son.abrir();if(!c)return;try{mic=c.createMediaStreamSource(s);const f=c.createBiquadFilter(),a=c.createAnalyser();f.type='bandpass';f.frequency.value=700;f.Q.value=.5;a.fftSize=1024;mic.connect(f);f.connect(a);buf={a,d:new Float32Array(1024)}}catch(e){mic=null;buf=null}};
  const nivel=()=>{if(!buf)return 0;buf.a.getFloatTimeDomainData(buf.d);let s=0;for(const x of buf.d)s+=x*x;return Math.sqrt(s/buf.d.length)};
  const GIROS=[105,-60,90,-90,60,-105,120,-75,75,-120,0],PARADO=[null,0,12,-12];/* null: imagen tal cual; 0: con margen alrededor */
  const HUESOS=[[11,12],[11,23],[12,24],[23,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28]];
  const pinta=(cv,l,marca,ok)=>{const x=cv.getContext('2d'),W=cv.width,H=cv.height;x.clearRect(0,0,W,H);if(!l)return;const g=Math.max(3,W/130);x.lineCap='round';
    const li=(a,b,c,w)=>{if((l[a].visibility||0)<.35||(l[b].visibility||0)<.35)return;x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(l[a].x*W,l[a].y*H);x.lineTo(l[b].x*W,l[b].y*H);x.stroke()};
    HUESOS.forEach(([a,b])=>li(a,b,'#ffffffb0',g));if(marca){const c=ok?'#25b880':'#efb92f';li(marca[0],marca[1],c,g*2.2);li(marca[1],marca[2],c,g*2.2)}};
  const ATRAS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  /* Pantalla de explicación y permiso. Devuelve la función que arranca con la cámara elegida */
  const abre=({titulo,pasos,nota,boton,audio,masc,fig,corre,sale,echado,junto})=>{
    apaga();Son.musica(null);el(`<div class="ch"><button class="back" id="cx" aria-label="Retroceder">${ATRAS}</button><b>${titulo}</b></div><div class="cg">${fig||''}<ol class="st">${pasos.map(p=>`<li>${p}</li>`).join('')}</ol><p class="priv">${nota}</p></div><div class="cp"><button class="pri big" id="cs">${boton}</button></div>`);
    const cerrar=()=>{apaga();sale&&sale()};$c('#cx').onclick=cerrar;let cara='user';
    const falla=m=>{if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;vivo++;const d=document.querySelector('#cam');if(!d)return;d.innerHTML=`<div class="ch"><button class="back" id="cx" aria-label="Retroceder">${ATRAS}</button><b>${titulo}</b></div><div class="cg"><h2>${m[0]}</h2><p>${m[1]}</p></div><div class="cp"><button class="pri big" id="cy">Entendido</button></div>`;$c('#cx').onclick=$c('#cy').onclick=cerrar};
    $c('#cs').onclick=async()=>{const yo=++vivo;Son.abrir();$c('#cs').disabled=true;$c('#cs').textContent='Preparando la IA';
      let s;try{s=await prende(cara,audio)}catch(e){if(yo!=vivo)return;return falla(e.name=='NotAllowedError'?['No tengo permiso para la cámara','Actívala en los ajustes de tu celular para Forja o Safari y vuelve a intentar. También puedes anotarlo a mano.']:['Aquí no se puede usar la cámara','Ábrela desde la app instalada o desde el navegador de tu celular. Mientras tanto, anótalo a mano.'])}
      if(yo!=vivo)return s.getTracks().forEach(t=>t.stop());stream=s;oye(s);
      document.querySelector('#cam').innerHTML=`<div class="vista"><video playsinline muted autoplay></video><canvas></canvas></div><div class="ch"><button class="back" id="cx" aria-label="Retroceder">${ATRAS}</button><b></b><button id="cf">Girar cámara</button></div><div class="cn num" id="cn" aria-live="polite"></div><div class="cp"><p id="cm" role="status">Preparando la IA. La primera vez demora un poco.</p><button class="pri big" id="ct" hidden>Parar</button></div>`;
      $c('#cx').onclick=cerrar;const v=$c('video'),cv=$c('canvas'),espejo=()=>$c('.vista').classList.toggle('esp',cara=='user');espejo();v.srcObject=s;v.play().catch(()=>{});
      try{candado=await navigator.wakeLock.request('screen')}catch(e){}
      $c('#cf').onclick=async()=>{const b=$c('#cf');b.disabled=true;const antes=cara;cara=cara=='user'?'environment':'user';try{const n=await prende(cara,false);if(yo!=vivo)return n.getTracks().forEach(t=>t.stop());stream.getAudioTracks().forEach(t=>n.addTrack(t));stream=n;v.srcObject=n;v.play().catch(()=>{});espejo()}catch(e){cara=antes;try{const n=await prende(cara,false);stream=n;v.srcObject=n;v.play().catch(()=>{})}catch(z){}}if(yo==vivo)b.disabled=false};
      let m;try{m=await carga(masc)}catch(e){if(yo==vivo)falla(['No pude cargar la IA','Revisa tu internet: la primera vez descarga unos 20 MB. Después funciona sin conexión.']);return}
      if(yo!=vivo)return;let ult=0,ts=0,kg=0,vista=false,sinVer=0;const gc=document.createElement('canvas'),nec=echado||junto,G=echado?GIROS:PARADO;const paso=corre({msg:t=>{const c=$c('#cm');if(c&&c.textContent!=t)c.textContent=t},num:t=>{const c=$c('#cn');if(c&&c.textContent!=String(t))c.textContent=t},boton:$c('#ct'),cv,v,cerrar:apaga,falla});
      const ciclo=()=>{if(yo!=vivo)return;const t=performance.now();if(t-ult>=45&&v.readyState>=2&&v.videoWidth){ult=t;if(cv.width!=v.videoWidth||cv.height!=v.videoHeight){cv.width=v.videoWidth;cv.height=v.videoHeight}
          ts=Math.max(ts+1,Math.round(t));let r,lado,esc;const giro=!nec||G[kg]==null?null:G[kg]*Math.PI/180;try{
            /* A la IA le cuesta ver a alguien echado: le paso la imagen girada, casi como si estuviera parado, y prueba varios ángulos */
            if(giro!=null){const W=v.videoWidth,H=v.videoHeight,L=lado=gc.width=gc.height=640,e=esc=L/Math.max(W,H)/1.12,x=gc.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,L,L);x.translate(L/2,L/2);x.rotate(giro);x.drawImage(v,-W*e/2,-H*e/2,W*e,H*e);r=m.detectForVideo(gc,ts)}else r=m.detectForVideo(v,ts)}catch(e){return falla(['La cámara se detuvo','Cierra otras apps que la estén usando y vuelve a intentar.'])}
          let l=r.landmarks&&r.landmarks[0];if(l&&giro!=null)l=l.map(p=>{const x=(p.x-.5)*lado,y=(p.y-.5)*lado,c=Math.cos(giro),n=Math.sin(giro);return{...p,x:(x*c+y*n)/esc/v.videoWidth+.5,y:(y*c-x*n)/esc/v.videoHeight+.5}});if(nec){if(l&&bien(l,nec)){sinVer=0;vista=true}else if(++sinVer>(vista?14:2)){sinVer=0;vista=false;kg=(kg+1)%G.length}}try{paso(l,t,r)}finally{r.close&&r.close()}}
        requestAnimationFrame(ciclo)};ciclo()}};
  /* ¿Se ven bien los puntos necesarios de al menos un lado? */
  const bien=(l,nec)=>[0,1].some(s=>nec.every(p=>(l[LADO[p][s]].visibility||0)>.4));
  /* Puntos corregidos por la forma de la imagen, para que los ángulos salgan bien */
  const pt=(l,i,cv)=>({x:l[i].x*cv.width,y:l[i].y*cv.height});
  const contar=({id,nombre,alFin,sale,fig})=>{const c=CAM[id],q=c.quieto,vista=c.vista||'de costado';
    abre({titulo:nombre,fig,audio:!q,[c.echado?'echado':'junto']:c.ve||[...c.j,...(c.extra||[])],boton:'Prender la cámara',sale,nota:`El video y el sonido no se graban ni salen de tu celular.${q?'':' El micrófono solo sirve para notar cuándo te empieza a costar.'}`,
      pasos:['Apoya el celular parado contra algo firme, a unos 2 o 3 metros.',`Ponte ${vista}, para que la cámara te vea completo.`,q?'Ponte en posición. El tiempo corre solo mientras tengas el cuerpo recto.':'Ponte en posición y empieza cuando escuches el sonido. Cuento solo las completas.','Toca Parar al acabar. Si te detienes 8 segundos, termino yo.'],
      corre:({msg,num,boton,cv,cerrar})=>{const k=new Contador(c);let lado=0,listo=0,va=false,ultRep=0,ultMal=0,voz=0,sordo=0,prev=0,aviso=0,visto=0,B=[],cero=null,largo=1;
        const fin=()=>{const n=q?Math.floor(k.seg):k.n,duro=q?0:esfuerzo(k.reps);cerrar();n?Son.fx('gana'):0;alFin(n,duro)};boton.onclick=fin;boton.hidden=false;num(q?'0 s':'0');
        return(l,t)=>{const dt=prev?Math.min(200,t-prev):0;prev=t;if(va){const x=nivel();if(t>sordo&&x>voz)voz=x}
          if(va&&!q&&k.n&&t-ultRep>8000)return fin();if(va&&q&&k.seg>=1&&t-ultRep>4000)return fin();
          if(l)visto=t;if(!l){pinta(cv,null);listo=0;return t-visto>1500?msg('No te veo bien. Prueba con más luz o cambia un poco el ángulo'):0}
          const nec=c.ve||[...c.j,...(c.extra||[])],vis=s=>nec.reduce((a,p)=>a+(l[LADO[p][s]].visibility||0),0)/nec.length;if(vis(1-lado)>vis(lado)+.12)lado=1-lado;
          const ix=c.j.map(p=>LADO[p][lado]),falta=nec.find(p=>{const o=l[LADO[p][lado]];return(o.visibility||0)<.4||o.x<-.02||o.x>1.02||o.y<-.02||o.y>1.02});
          if(falta){pinta(cv,l);listo=0;if(t-aviso>900)msg('Aléjate un poco: no veo '+NOMBRE[falta]);return}
          const P=p=>pt(l,LADO[p][lado],cv),mv=c.mueve,alto=mv&&mv.p.reduce((x,p)=>x+P(p).y,0)/mv.p.length,a=mv?(cero==null?0:(cero-alto)*mv.s/largo):angulo(...ix.map(i=>pt(l,i,cv)));
          if(c.uve&&!va&&P('cadera').y>P('hombro').y){pinta(cv,l);listo=0;return msg('Sube la cadera, como una V al revés')}
          if(c.parado&&Math.abs(P('hombro').x-P('cadera').x)>Math.abs(P('hombro').y-P('cadera').y)*.5){pinta(cv,l);listo=0;return msg('Párate derecho')}
          if(c.acostado){const h=pt(l,LADO.hombro[lado],cv),d=pt(l,LADO.cadera[lado],cv);if(Math.abs(h.y-d.y)>Math.abs(h.x-d.x)*1.1){pinta(cv,l);listo=0;return msg(va?'Vuelve a la posición':'Ponte en posición, de costado a la cámara')}}
          if(q){const ok=a>=q;pinta(cv,l,ix,ok);if(ok){if(!va){va=true;Son.fx('tic')}k.seg+=dt/1000;ultRep=t;msg('Muy bien, cuerpo recto')}else msg(va?'Endereza la cadera':'Pon el cuerpo recto');return num(Math.floor(k.seg)+' s')}
          if(!va&&mv){/* 1 segundo quieto para saber desde qué altura empieza */
            const g=mv.ref.map(P),L=Math.hypot(g[0].x-g[1].x,g[0].y-g[1].y);pinta(cv,l,ix,true);B=B.filter(b=>t-b.t<1000);B.push({t,y:alto,L});
            if(t-B[0].t<800)return msg('Quieto ahí un momento');const Y=B.map(b=>b.y).sort((x,y)=>x-y);if(Y[Y.length-1]-Y[0]>L*Math.max(.012,c.de*.6))return msg('Quieto ahí un momento');
            cero=Y[Y.length>>1];largo=B.map(b=>b.L).sort((x,y)=>x-y)[B.length>>1];va=true;ultRep=t;sordo=t+500;Son.fx('aviso');return msg('¡Empieza!')}
          if(!va){const p=(a-c.de)/(c.a-c.de);pinta(cv,l,ix,p<=.1);if(p>.1){listo=0;return msg('Ponte en la posición inicial')}listo=listo||t;if(t-listo<900)return msg('Quieto ahí un momento');va=true;ultRep=t;sordo=t+500;Son.fx('aviso');return msg('¡Empieza!')}
          if(mv&&Math.abs(a)<c.de)cero+=(alto-cero)*.03;const ev=k.push(a,t);pinta(cv,l,ix,k.fuera);
          if(ev=='rep'){k.reps[k.reps.length-1].v=voz;voz=0;ultRep=t;sordo=t+450;num(k.n);Son.fx('paso',(k.n-1)%7);aviso=t;msg(k.n%5?'¡Bien!':'¡'+k.n+'! Sigue así');$c('#cn').animate&&$c('#cn').animate([{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:220})}
          else if(ev=='corta'){ultMal=t;aviso=t;msg(c.corta+': esa no contó')}}}})};
  const cuerpo=({kg,h,alFin,sale})=>abre({titulo:'Tu tipo de cuerpo',masc:true,boton:'Prender la cámara',sale,
    nota:'Quédate vestido: con ropa pegada al cuerpo basta. No tomo ninguna foto y la imagen no sale de tu celular.',
    pasos:['Apoya el celular parado, a la altura de tu cintura, a unos 2 metros.','Párate de frente, con los brazos separados del cuerpo, como una A.','Quédate quieto 3 segundos. Mido el ancho de tus hombros y tu cintura.'],
    corre:({msg,num,cv,cerrar})=>{const M=[];return(l,t,r)=>{if(!l){pinta(cv,null);return msg('No te veo. Ponte frente a la cámara')}pinta(cv,l);
      const f=[11,12,23,24,25,26].find(i=>(l[i].visibility||0)<.5||l[i].y>1||l[i].y<0||l[i].x<0||l[i].x>1);if(f!=null)return msg('Aléjate un poco: tengo que verte de la cabeza a las rodillas');
      const a=pt(l,11,cv),b=pt(l,12,cv),c=pt(l,23,cv),d=pt(l,24,cv),an=Math.hypot(a.x-b.x,a.y-b.y),alto=(c.y+d.y-a.y-b.y)/2;if(alto<an*.8||an<alto*.45)return msg('Párate derecho y de frente');
      const k=r.segmentationMasks&&r.segmentationMasks[0];if(!k)return;const F=k.getAsFloat32Array(),W=k.width,H=k.height;let mejor=1e9,brazos=0;const brazo=(q,y)=>{const P=[11,13,15].map(i=>pt(l,i+q,cv));for(let z=0;z<2;z++){const u=P[z],w=P[z+1];if((u.y-y)*(w.y-y)<=0&&u.y!=w.y)return u.x+(w.x-u.x)*(y-u.y)/(w.y-u.y)}return null};
      for(let p=.45;p<=.85;p+=.05){const y=Math.round(((a.y+b.y)/2+alto*p)/cv.height*H),x0=Math.round(((a.x+b.x)*(1-p)+(c.x+d.x)*p)/2/cv.width*W);if(y<0||y>=H)continue;let i=x0,j=x0;while(i>0&&F[y*W+i]>.5)i--;while(j<W-1&&F[y*W+j]>.5)j++;const yy=y/H*cv.height,e1=i/W*cv.width-an*.06,e2=j/W*cv.width+an*.06;if([0,1].some(q=>{const z=brazo(q,yy);return z!=null&&z>e1&&z<e2})){brazos++;continue}if(j-i>2)mejor=Math.min(mejor,(j-i)/W*cv.width)}
      if(brazos>2||mejor>1e8){return msg('Separa los brazos del cuerpo, como una A')}const forma=mejor/an;if(forma>1.55||forma<.4)return msg('No logro medirte bien. Usa ropa pegada y buena luz');M.push(forma);msg('Quieto, estoy midiendo');num(Math.min(100,Math.round(M.length/30*100))+'%');
      if(M.length>=30){const z=M.sort((x,y)=>x-y)[15];cerrar();Son.fx('gana');alFin(tipoCuerpo(z,kg,h),z)}}}});
  return{contar,cuerpo,cerrar:apaga,abierta:()=>!!document.querySelector('#cam')}
})();
