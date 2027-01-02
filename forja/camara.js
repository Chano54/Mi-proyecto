/* Cámara con IA: cuenta repeticiones y mira la forma del cuerpo.
   Todo pasa dentro del celular: el video no se graba, no se guarda y no se manda a ningún lado. */
const LADO={hombro:[11,12],codo:[13,14],muneca:[15,16],cadera:[23,24],rodilla:[25,26],tobillo:[27,28]};
const NOMBRE={hombro:'tus hombros',codo:'tus codos',muneca:'tus manos',cadera:'tu cadera',rodilla:'tus rodillas',tobillo:'tus pies'};
const BRAZO=['hombro','codo','muneca'],PIERNA=['cadera','rodilla','tobillo'],TRONCO=['hombro','cadera','rodilla'];
/* Una repetición solo vale si TODO el cuerpo hace el ejercicio, no solo el brazo o la pierna:
   j: articulación que se mide. de/a: ángulo al empezar y al completar el recorrido.
   viaja: [punto, sentido, cuánto]: además del ángulo, ese punto tiene que subir (1) o bajar (-1) esa parte del tronco.
   mueve: donde el ángulo no se ve bien, se mide solo cuánto sube o baja el cuerpo. de/a: parte del tramo ref.
   fijo: puntos que no se pueden mover durante la repetición. ve: puntos que tienen que verse siempre.
   mal(P,u,va): revisa la postura; devuelve qué corregir, o nada si está bien. u: largo del tronco.
   Antes de agregar otro ejercicio, probar que cuente exacto y que no cuente los movimientos sueltos. */
const angulo=(a,b,c)=>{const x=Math.atan2(c.y-b.y,c.x-b.x)-Math.atan2(a.y-b.y,a.x-b.x),g=Math.abs(x*180/Math.PI);return g>180?360-g:g};
const TODO=['hombro','cadera','rodilla','tobillo'],CONMANO=[...TODO,'codo','muneca'];
const tumbado=P=>Math.abs(P('hombro').y-P('cadera').y)<=Math.abs(P('hombro').x-P('cadera').x)*.7;
const erguido=(P,k)=>P('cadera').y>P('hombro').y&&Math.abs(P('hombro').x-P('cadera').x)<=(P('cadera').y-P('hombro').y)*k;
const rodillaA=P=>angulo(P('cadera'),P('rodilla'),P('tobillo')),caderaA=P=>angulo(P('hombro'),P('cadera'),P('rodilla'));
const sentadilla=(P,u,va)=>{if(P('hombro').y>P('cadera').y-u*.3)return'Párate de costado, con el pecho arriba';if(P('tobillo').y<P('cadera').y+u*.1)return'Apoya bien los pies en el piso'};
const CAM={
flexiones:{j:BRAZO,de:145,a:105,echado:1,viaja:['hombro',-1,.43],fijo:['muneca','tobillo'],ve:CONMANO,corta:'Baja más el pecho',
 ini:'Ponte boca abajo, con las manos en el piso y las piernas estiradas',
 mal:(P,u)=>{if(!tumbado(P))return 1;if(P('muneca').y<P('hombro').y+u*.12)return'Apoya las manos en el piso, debajo de los hombros';if(Math.abs(P('tobillo').y-P('muneca').y)>u*.8)return 1;if(rodillaA(P)<135)return'Estira las piernas: con las rodillas apoyadas no cuenta';if(caderaA(P)<138)return'Pon el cuerpo recto, sin levantar ni hundir la cadera'}},
fondosb:{j:BRAZO,mueve:{p:['hombro'],ref:['hombro','cadera'],s:-1},de:.06,a:.36,fijo:['muneca','tobillo'],ve:CONMANO,corta:'Baja un poco más',
 ini:'Apoya las manos en el borde de una silla, con los pies adelante y la cadera en el aire',
 mal:(P,u)=>{if(!erguido(P,.9))return 1;if(P('muneca').y<P('hombro').y+u*.15)return'Apoya las manos en el borde de la silla';if(P('tobillo').y<P('cadera').y)return 1}},
fondos:{j:BRAZO,de:145,a:105,viaja:['hombro',-1,.24],fijo:['muneca'],ve:['hombro','codo','muneca','cadera','rodilla'],corta:'Baja un poco más',
 ini:'Súbete a las barras con los brazos estirados',mal:(P,u)=>{if(!erguido(P,1.1)||P('muneca').y<P('hombro').y+u*.15)return 1}},
dominadas:{j:BRAZO,de:140,a:85,viaja:['hombro',1,.35],fijo:['muneca'],ve:['hombro','codo','muneca','cadera','rodilla'],vista:'de frente o de espaldas',corta:'Sube más',
 ini:'Cuélgate de la barra con los brazos estirados',mal:(P,u,va)=>{if(!erguido(P,.6)||P('muneca').y>P('hombro').y-(va?-u*.1:u*.45))return 1}},
curldb:{j:BRAZO,de:140,a:75,viaja:['muneca',1,.55],fijo:['hombro','codo'],ve:['hombro','codo','muneca','cadera','rodilla'],corta:'Sube más',mueven:'No balancees el cuerpo ni muevas el codo',
 ini:'Párate con los brazos estirados hacia abajo',mal:P=>{if(!erguido(P,.4))return'Párate derecho, de costado'}},
sentlibre:{j:PIERNA,de:155,a:110,viaja:['cadera',-1,.38],fijo:['tobillo'],ve:TODO,corta:'Baja más',ini:'Párate derecho, con los pies al ancho de los hombros',mal:sentadilla},
sentadilla:{j:PIERNA,de:155,a:110,viaja:['cadera',-1,.38],fijo:['tobillo'],ve:TODO,corta:'Baja más',ini:'Párate derecho con la barra en la espalda',mal:sentadilla},
puente:{j:TRONCO,de:135,a:160,echado:1,viaja:['cadera',1,.2],fijo:['hombro','tobillo'],ve:TODO,corta:'Sube más la cadera',
 ini:'Échate boca arriba, con las rodillas dobladas y los pies en el piso',
 mal:(P,u)=>{if(Math.abs(P('hombro').y-P('tobillo').y)>u*.8||P('hombro').y<P('rodilla').y)return 1;if(rodillaA(P)>140)return'Dobla las rodillas y apoya los pies'}},
plancha:{j:TRONCO,quieto:150,echado:1,ve:[...TODO,'codo'],ini:'Ponte boca abajo, apoyado en los antebrazos y las puntas de los pies',
 mal:(P,u)=>{if(!tumbado(P))return 1;if(P('codo').y<P('hombro').y+u*.22)return'Levanta el cuerpo, apoyado en los antebrazos';if(Math.abs(P('tobillo').y-P('codo').y)>u*.8)return 1;if(rodillaA(P)<135)return'Estira las piernas'}},
superman:{j:TRONCO,mueve:{p:['hombro'],ref:['hombro','cadera'],s:1},de:.06,a:.2,echado:1,fijo:['cadera'],ve:[...TODO,'muneca'],corta:'Sube más el pecho',
 ini:'Échate boca abajo, con los brazos estirados hacia adelante',
 mal:P=>{if(!tumbado(P)||Math.abs(P('rodilla').y-P('cadera').y)>Math.abs(P('rodilla').x-P('cadera').x))return 1;if((P('muneca').x-P('hombro').x)*(P('hombro').x-P('cadera').x)<=0)return'Estira los brazos hacia adelante, por encima de la cabeza'}},
remoinv:{j:BRAZO,mueve:{p:['hombro'],ref:['hombro','cadera'],s:1},de:.12,a:.42,echado:1,fijo:['tobillo'],ve:TODO,corta:'Sube más el pecho',
 ini:'Échate boca arriba debajo de la mesa y agárrate del borde, con los brazos y las piernas estirados',
 mal:(P,u,va)=>{if(Math.abs(P('hombro').y-P('cadera').y)>Math.abs(P('hombro').x-P('cadera').x)*1.1)return 1;if(rodillaA(P)<130)return'Estira las piernas'}},
pike:{j:BRAZO,mueve:{p:['hombro'],ref:['hombro','cadera'],s:-1},de:.05,a:.16,echado:1,fijo:['tobillo'],ve:[...TODO,'muneca'],corta:'Baja más la cabeza',
 ini:'Pon las manos y los pies en el piso, y sube la cadera como una V al revés',
 mal:(P,u)=>{if(P('cadera').y>P('hombro').y)return 1;if(P('muneca').y<P('hombro').y)return'Apoya las manos en el piso';if(rodillaA(P)<130)return'Estira las piernas'}},
talones:{j:PIERNA,mueve:{p:['hombro','cadera'],ref:['hombro','tobillo'],s:1},de:.01,a:.036,ve:TODO,corta:'Sube más los talones',
 ini:'Párate derecho, con las piernas estiradas',mal:P=>{if(!erguido(P,.5))return 1;if(rodillaA(P)<150)return'Estira las piernas: solo se mueven los talones'}}
};
/* Cuenta una repetición solo si se hace el recorrido completo: ida y vuelta */
class Contador{
  constructor(c){this.c=c;this.n=0;this.fuera=false;this.max=0;this.reps=[];this.t0=null;this.seg=0}
  push(ang,t){this.s=this.s==null?ang:this.s*.45+ang*.55;const p=this.p=(this.s-this.c.de)/(this.c.a-this.c.de);let ev=null;
    if(p<=.02){if(this.fuera){const d=t-this.t0;if(d>=450){this.n++;this.reps.push({t,d});ev='rep'}}else if(this.max>.5&&this.max<1)ev='corta';this.fuera=false;this.max=0;this.t0=t}
    else{if(this.t0==null)this.t0=t;this.max=Math.max(this.max,p);if(p>=1)this.fuera=true}
    return ev}
  /* se rompió la postura: esa repetición no vale */
  borra(t){this.fuera=false;this.max=0;this.s=null;this.t0=t}
}
/* En qué repetición empezó a costar: se vuelve más lenta o la persona se queja (sonido más fuerte que al inicio) */
const esfuerzo=reps=>{if(reps.length<5)return 0;const med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1],i0=reps.slice(0,3),d=med(i0.map(r=>r.d)),v=med(i0.map(r=>r.v||0));
  const dura=r=>r.d>d*1.45||(r.v&&v&&20*Math.log10(r.v/v)>9);for(let i=3;i<reps.length;i++){const q=reps.slice(i);if(dura(reps[i])&&q.filter(dura).length>=q.length*.6)return i+1}return 0};
/* Tipo de cuerpo aproximado: ancho de cintura contra hombros, junto con peso y talla */
const tipoCuerpo=(forma,kg,h)=>{const m=kg/(h/100)**2;return m<20.5||(m<22&&forma<1)?'ecto':m>=26&&forma>=1?'endo':'meso'};
const Cam=(()=>{
  let modelo,stream,vivo=0,mic,buf,candado,guardia;
  /* En el iPhone, usar el micrófono mientras la app habla puede dejar la cámara en negro: ahí va solo el video */
  const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
  const el=(h)=>{const d=document.createElement('div');d.id='cam';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=h;document.body.append(d);return d};
  const $c=s=>document.querySelector('#cam '+s);
  const carga=async masc=>{if(!modelo)modelo=(async()=>{const{PoseLandmarker}=await import('./ia/vision_bundle.mjs');const u=f=>new URL('ia/'+f,location.href).href;
      return PoseLandmarker.createFromOptions({wasmLoaderPath:u('vision_wasm_internal.js'),wasmBinaryPath:u('vision_wasm_internal.wasm')},{baseOptions:{modelAssetPath:u('pose.task'),delegate:'CPU'},runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.25,minPosePresenceConfidence:.35,outputSegmentationMasks:false})})();
    try{const m=await modelo;await m.setOptions({outputSegmentationMasks:!!masc});return m}catch(e){modelo=null;throw e}};
  const apaga=()=>{vivo++;clearInterval(guardia);try{speechSynthesis.cancel();screen.orientation.unlock()}catch(e){}if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;if(mic){try{mic.disconnect()}catch(e){}mic=null}buf=null;if(candado){candado.release().catch(()=>{});candado=null}
    try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}const d=document.querySelector('#cam');if(d)d.remove()};
  const prende=async(cara,audio)=>{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('no');
    if(stream)stream.getTracks().forEach(t=>t.kind=='video'&&t.stop());const video={facingMode:cara,width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}};
    if(IOS){audio=false;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}}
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
    $c('#cs').onclick=async()=>{const yo=++vivo;Son.abrir();if(echado||junto)di('Preparando la cámara');if(echado)try{screen.orientation.lock('any').catch(()=>{})}catch(e){}$c('#cs').disabled=true;$c('#cs').textContent='Preparando la IA';
      let s;try{s=await prende(cara,audio)}catch(e){if(yo!=vivo)return;return falla(e.name=='NotAllowedError'?['No tengo permiso para la cámara','Actívala en los ajustes de tu celular para Forja o Safari y vuelve a intentar. También puedes anotarlo a mano.']:['Aquí no se puede usar la cámara','Ábrela desde la app instalada o desde el navegador de tu celular. Mientras tanto, anótalo a mano.'])}
      if(yo!=vivo)return s.getTracks().forEach(t=>t.stop());stream=s;oye(s);
      document.querySelector('#cam').innerHTML=`<div class="vista"><video playsinline muted autoplay></video><canvas></canvas></div><div class="ch"><button class="back" id="cx" aria-label="Retroceder">${ATRAS}</button><b></b><button id="cf">Girar cámara</button></div><div class="cn num" id="cn" aria-live="polite"></div><div class="cp"><p id="cm" role="status">Preparando la IA. La primera vez demora un poco.</p><button class="big" id="cg2" hidden></button><button class="pri big" id="ct" hidden>Parar</button></div>`;
      $c('#cx').onclick=cerrar;const v=$c('video'),cv=$c('canvas'),espejo=()=>$c('.vista').classList.toggle('esp',cara=='user');espejo();v.srcObject=s;v.play().catch(()=>{});
      try{candado=await navigator.wakeLock.request('screen')}catch(e){}
      /* Vigila la imagen: si llega negra, congelada o el celular la corta, vuelve a prender la cámara */
      let malas=-4,intentos=0,ocupada=false,negra=false;const mini=document.createElement('canvas');mini.width=16;mini.height=12;const mx=mini.getContext('2d',{willReadFrequently:true});
      const aviso=x=>{const c=$c('#cm');if(c){c.dicho=x;c.textContent=x}},otra=$c('#cg2');
      const revive=async()=>{if(ocupada||yo!=vivo)return;ocupada=true;intentos++;otra.hidden=true;aviso('Se cortó la imagen. Estoy prendiendo la cámara otra vez');
        try{stream.getTracks().forEach(t=>t.stop());if(mic){try{mic.disconnect()}catch(e){}mic=null;buf=null}const n=await prende(cara,false);if(yo!=vivo)return n.getTracks().forEach(t=>t.stop());stream=n;v.srcObject=null;v.srcObject=n;v.play().catch(()=>{})}catch(e){}
        malas=-4;ocupada=false};
      const sirve=()=>{const t=stream&&stream.getVideoTracks()[0];if(!t||t.readyState=='ended'||t.muted)return false;if(v.paused)v.play().catch(()=>{});if(v.readyState<2||!v.videoWidth)return false;
        try{mx.drawImage(v,0,0,16,12);const d=mx.getImageData(0,0,16,12).data;for(let i=0;i<d.length;i+=4)if(d[i]>3||d[i+1]>3||d[i+2]>3)return true;return false}catch(e){return true}};
      guardia=setInterval(()=>{if(yo!=vivo)return clearInterval(guardia);if(document.hidden||ocupada){malas=Math.min(malas,0);return}
        if(sirve()){malas=Math.min(malas,0);if(negra){negra=false;intentos=0;otra.hidden=true;aviso('Listo, ya te veo otra vez')}return}
        if(++malas<3)return;negra=true;if(intentos<2)return revive();
        aviso('No llega imagen de la cámara. Revisa que nada la tape y cierra otras apps que la usen');otra.hidden=false;otra.textContent='Prender la cámara otra vez';otra.onclick=()=>{intentos=1;revive()}},500);
      $c('#cf').onclick=async()=>{const b=$c('#cf');if(ocupada)return;ocupada=true;b.disabled=true;const antes=cara;cara=cara=='user'?'environment':'user';try{const n=await prende(cara,false);if(yo!=vivo)return n.getTracks().forEach(t=>t.stop());stream.getAudioTracks().forEach(t=>n.addTrack(t));stream=n;v.srcObject=n;v.play().catch(()=>{});espejo();malas=-4;intentos=0}catch(e){cara=antes;try{const n=await prende(cara,false);stream=n;v.srcObject=n;v.play().catch(()=>{})}catch(z){}}if(yo==vivo){b.disabled=false;ocupada=false}};
      let m;try{m=await carga(masc)}catch(e){if(yo==vivo)falla(['No pude cargar la IA','Revisa tu internet: la primera vez descarga unos 20 MB. Después funciona sin conexión.']);return}
      if(yo!=vivo)return;malas=Math.min(malas,0);let ult=0,ts=0,kg=0,vista=false,sinVer=0;const gc=document.createElement('canvas'),nec=echado||junto,G=echado?GIROS:PARADO;const paso=corre({msg:t=>{const c=$c('#cm');if(c&&c.dicho!=t){c.dicho=t;c.textContent=t}},num:t=>{const c=$c('#cn');if(c&&c.textContent!=String(t))c.textContent=t},boton:$c('#ct'),otro:$c('#cg2'),cv,v,cerrar:apaga,falla});
      const ciclo=()=>{if(yo!=vivo)return;const t=performance.now();if(!negra&&!ocupada&&t-ult>=45&&v.readyState>=2&&v.videoWidth){ult=t;if(cv.width!=v.videoWidth||cv.height!=v.videoHeight){cv.width=v.videoWidth;cv.height=v.videoHeight}
          ts=Math.max(ts+1,Math.round(t));let r,lado,esc;const giro=!nec||G[kg]==null?null:G[kg]*Math.PI/180;try{
            /* A la IA le cuesta ver a alguien echado: le paso la imagen girada, casi como si estuviera parado, y prueba varios ángulos */
            if(giro!=null){const W=v.videoWidth,H=v.videoHeight,L=lado=gc.width=gc.height=640,e=esc=L/Math.max(W,H)/1.12,x=gc.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,L,L);x.translate(L/2,L/2);x.rotate(giro);x.drawImage(v,-W*e/2,-H*e/2,W*e,H*e);r=m.detectForVideo(gc,ts)}else r=m.detectForVideo(v,ts)}catch(e){return falla(['La cámara se detuvo','Cierra otras apps que la estén usando y vuelve a intentar.'])}
          let l=r.landmarks&&r.landmarks[0];if(l&&giro!=null)l=l.map(p=>{const x=(p.x-.5)*lado,y=(p.y-.5)*lado,c=Math.cos(giro),n=Math.sin(giro);return{...p,x:(x*c+y*n)/esc/v.videoWidth+.5,y:(y*c-x*n)/esc/v.videoHeight+.5}});if(nec){if(l&&bien(l,nec)){sinVer=0;vista=true}else if(++sinVer>(vista?14:2)){sinVer=0;vista=false;kg=(kg+1)%G.length}}try{paso(l,t,r)}finally{r.close&&r.close()}}
        requestAnimationFrame(ciclo)};ciclo()}};
  /* ¿Se ven bien los puntos necesarios de al menos un lado? */
  const bien=(l,nec)=>[0,1].some(s=>nec.every(p=>(l[LADO[p][s]].visibility||0)>.4));
  /* Puntos corregidos por la forma de la imagen, para que los ángulos salgan bien */
  const pt=(l,i,cv)=>({x:l[i].x*cv.width,y:l[i].y*cv.height});
  const contar=({id,nombre,alFin,sale,fig})=>{const c=CAM[id],q=c.quieto,vista=c.vista||'de costado',nec=[...new Set([...c.ve,...(c.mueve?[]:c.j)])],ini=c.ini+', '+vista+' a la cámara';
    abre({titulo:nombre,fig,audio:!q&&!IOS,[c.echado?'echado':'junto']:nec,boton:'Prender la cámara',sale,nota:`El video y el sonido no se graban ni salen de tu celular.${q||IOS?'':' El micrófono solo sirve para notar cuándo te empieza a costar.'}`,
      pasos:[c.echado?'Pon el celular <b>echado</b> (horizontal), apoyado contra algo firme en el piso, a unos 2 o 3 metros.':'Apoya el celular parado contra algo firme, a unos 2 o 3 metros.',`${c.ini}, <b>${vista}</b> a la cámara.`,`Tiene que verse tu <b>cuerpo completo</b>${nec.includes('tobillo')?', de la cabeza a los pies':''}. Sube el volumen: te voy hablando.`,q?'El tiempo corre solo mientras tengas el cuerpo recto. Si paras 5 segundos, se cierra la cuenta y la próxima empieza de cero.':'Empieza cuando escuches el sonido. Solo cuento las completas. Si paras 5 segundos, se cierra la cuenta y la próxima empieza de cero.'],
      corre:({msg,num,boton,otro,cv,cerrar})=>{const k=new Contador(c);let lado=0,listo=0,va=false,ultRep=0,voz=0,sordo=0,prev=0,aviso=0,visto=0,mal=0,B=[],cero=null,largo=1,base=null,quieto={},tam='',girar=!!c.echado,dicho='',hablo=0,desde=0,ulTxt='';
        const fin=()=>{const n=q?Math.floor(k.seg):k.n,duro=q?0:esfuerzo(k.reps);cerrar();n?Son.fx('gana'):0;alFin(n,duro)};boton.onclick=fin;boton.hidden=false;num(q?'0 s':'0');
        /* Escribe y además lo dice en voz alta: de lejos no se lee la pantalla */
        const di2=(x,t)=>{msg(x);if(x!=ulTxt){ulTxt=x;desde=t}if(t-desde>600&&t-hablo>(x==dicho?8000:3200)){dicho=x;hablo=t;sordo=t+2500;di(x)}};
        /* Algo no está bien: si dura un momento, la repetición en curso se borra */
        const malo=(x,t,l)=>{pinta(cv,l);listo=0;if(!va)B=[];mal=mal||t;if(!va||t-mal>350){if(k.fuera||k.max>.5)k.borra(t);else k.s=null;di2(x,t)}};
        return(l,t)=>{const dt=prev?Math.min(200,t-prev):0;prev=t;if(va){const x=nivel();if(t>sordo&&x>voz)voz=x}
          /* Seguidas: 5 segundos sin moverse cierran la cuenta. Si va a mitad de una repetición lenta, espero más */
          if(va&&!q&&t-ultRep>(k.n?k.max>.25?8000:5000:20000))return fin();if(va&&q&&k.seg>=1&&t-ultRep>5000)return fin();
          if(tam!=cv.width+'x'+cv.height){tam=cv.width+'x'+cv.height;B=[];base=null;quieto={};if(va&&!k.n&&!k.seg)va=false}
          if(girar&&!va){if(cv.width>cv.height){girar=false;otro.hidden=true}else{otro.hidden=false;otro.textContent='No puedo girarlo, seguir así';otro.onclick=()=>{girar=false;otro.hidden=true};pinta(cv,l);return di2('Pon el celular echado, en horizontal. Si la pantalla no gira, quita el bloqueo de giro',t)}}
          if(l)visto=t;if(!l){pinta(cv,null);listo=0;return t-visto>1500?malo('No te veo. Ponte frente a la cámara, con buena luz',t,null):0}
          const vis=s=>nec.reduce((a,p)=>a+(l[LADO[p][s]].visibility||0),0)/nec.length;if(vis(1-lado)>vis(lado)+.12){lado=1-lado;base=null;quieto={}}
          const ix=c.j.map(p=>LADO[p][lado]),falta=nec.find(p=>{const o=l[LADO[p][lado]];return(o.visibility||0)<(va?.35:.5)||o.x<0||o.x>1||o.y<0||o.y>1});
          if(falta)return malo('Tiene que verse tu cuerpo completo: no veo '+NOMBRE[falta],t,l);
          const P=p=>pt(l,LADO[p][lado],cv),u=Math.hypot(P('hombro').x-P('cadera').x,P('hombro').y-P('cadera').y)||1,m=c.mal(P,u,va);
          if(m)return malo(m===1?ini:m,t,l);
          const mv=c.mueve,alto=mv&&mv.p.reduce((x,p)=>x+P(p).y,0)/mv.p.length;let a=mv?(cero==null?0:(cero-alto)*mv.s/largo):angulo(...ix.map(i=>pt(l,i,cv)));
          if(q){mal=0;const ok=a>=q;pinta(cv,l,ix,ok);if(ok){if(!va){va=true;Son.fx('tic')}k.seg+=dt/1000;ultRep=t;msg('Muy bien, cuerpo recto')}else di2(va?'Endereza la cadera':'Pon el cuerpo recto',t);return num(Math.floor(k.seg)+' s')}
          if(!va&&mv){/* 1 segundo quieto para saber desde qué altura empieza */
            const g=mv.ref.map(P),L=Math.hypot(g[0].x-g[1].x,g[0].y-g[1].y);pinta(cv,l,ix,true);B=B.filter(b=>t-b.t<1000);B.push({t,y:alto,L});
            if(t-B[0].t<800)return msg('Quieto ahí un momento');const Y=B.map(b=>b.y).sort((x,y)=>x-y);if(Y[Y.length-1]-Y[0]>L*Math.max(.012,c.de*.6))return msg('Quieto ahí un momento');
            cero=Y[Y.length>>1];largo=B.map(b=>b.L).sort((x,y)=>x-y)[B.length>>1];va=true;mal=0;ultRep=t;sordo=t+500;Son.fx('aviso');return msg('¡Empieza!')}
          if(!va){const p=(a-c.de)/(c.a-c.de);pinta(cv,l,ix,p<=.1);if(p>.1){listo=0;return di2(ini,t)}listo=listo||t;if(t-listo<900)return msg('Quieto ahí un momento');va=true;mal=0;ultRep=t;sordo=t+500;Son.fx('aviso');return msg('¡Empieza!')}
          mal=0;if(mv&&Math.abs(a)<c.de)cero+=(alto-cero)*.03;
          /* Vale lo menor entre lo que dobló la articulación y lo que se movió el cuerpo: doblar solo el brazo no suma */
          if(c.viaja){const[p,s,min]=c.viaja,y=P(p).y,z=(a-c.de)/(c.a-c.de);if(!base)base={y,u};if(z<=.1){base.y+=(y-base.y)*.12;base.u+=(u-base.u)*.05}
            const d=(base.y-y)*s/base.u/min;if(z>1&&d<.35){pinta(cv,l,ix,false);if(!k.fuera){k.borra(t);if(t-aviso>2500){aviso=t;di2('Tiene que '+(s>0?'subir':'bajar')+' todo el cuerpo, no solo '+(c.j==BRAZO?'los brazos':'las piernas'),t)}return}}a=c.de+(c.a-c.de)*Math.min(z,Math.max(0,d))}
          /* Las manos y los pies apoyados no se mueven del sitio */
          const ini0=(a-c.de)/(c.a-c.de)<=.12;for(const p of c.fijo||[]){const o=P(p),f=quieto[p];if(!f)quieto[p]={...o};else if(ini0){f.x+=(o.x-f.x)*.2;f.y+=(o.y-f.y)*.2}else if(Math.hypot(o.x-f.x,o.y-f.y)>u*.4&&!k.fuera){quieto={};return malo(c.mueven||'No muevas '+NOMBRE[p],t,l)}}
          const ev=k.push(a,t);pinta(cv,l,ix,k.fuera);
          if(ev=='rep'){k.reps[k.reps.length-1].v=voz;voz=0;ultRep=t;sordo=t+450;num(k.n);Son.fx('paso',(k.n-1)%7);aviso=t;msg(k.n%5?'¡Bien!':'¡'+k.n+'! Sigue así');$c('#cn').animate&&$c('#cn').animate([{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:220})}
          else if(ev=='corta'){aviso=t;desde=0;ulTxt=c.corta+': esa no contó';di2(ulTxt,t)}}}})};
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
