/* Caminos: llevan de "no me sale ni una" a la primera completa.
   El orden y las metas siguen las progresiones que usan los entrenadores (pared, manos en alto, rodillas, bajada lenta, completa).
   Cada paso: [figura, meta, cómo hacerlo]. Si la figura aguanta quieta, la meta son segundos. */
const silla='<rect x="36" y="107" width="44" height="7" rx="3" fill="#4b4652"/><path d="M42 114V138M74 114V138M40 107V62" stroke="#2a272e" stroke-width="5"/>';
const mesa='<path d="M132 101H178" stroke="#4b4652" stroke-width="8" stroke-linecap="round"/><path d="M142 104V138M172 104V138" stroke="#2a272e" stroke-width="5"/><path d="M185 -30V141" stroke="#4b4652" stroke-width="7"/>';
Object.assign(POSE,{
p_pared:{a:[90.500,69.900,14,148,33,75,132],b:[105,75.400,28,148,34,75,132],p:'<path d="M153 -30V141" stroke="#4b4652" stroke-width="7"/>'},
p_mesa:{a:[79,89,50,142,95,30,130],b:[86.500,100,62,142,95,30,130],t:PIEP,p:mesa},
p_rodillas:{a:[95.800,114,53.700,138,134,46,112],b:[101.400,124.700,78.600,138,134,47,112],t:[-8,-9]},
p_bajada:POSE.flexiones,
p_manos:{a:[100,68,0,106,69,100,132],b:[68,98,24,98,92,104,132],p:silla},
p_silla:{a:[100,68,0,140,34,100,132],b:[68,98,24,130,62,104,132],p:silla},
p_lenta:{a:[100,68,0,140,34,100,132],b:[68,98,24,130,62,104,132],p:silla},
p_plmesa:{a:[79,89,50,142,95,30,130],b:[79,88,50,142,95,30,130],t:PIEP,p:mesa},
p_plrod:{a:[98.400,121.900,71.600,160,133,46,112],b:[98.400,121,71.600,160,133,46,112],t:[-8,-9]},
p_dombaja:{...POSE.dominadas,a:POSE.dominadas.b,b:POSE.dominadas.a}
});
BAJO.push('p_rodillas','p_bajada','p_plrod');
Object.assign(MOV,{
p_pared:{n:'Flexión en la pared',m:{pecho:1,triceps:.7,hombros:.5}},
p_mesa:{n:'Flexión inclinada',m:{pecho:1,triceps:.8,hombros:.6}},
p_rodillas:{n:'Flexión con rodillas apoyadas',m:{pecho:1,triceps:.8,hombros:.6}},
p_bajada:{n:'Bajada lenta',m:{pecho:1,triceps:.8,hombros:.6}},
p_manos:{n:'Sentarte y pararte con ayuda',m:{cuadriceps:1,gluteos:.8}},
p_silla:{n:'Sentarte y pararte sin manos',m:{cuadriceps:1,gluteos:.8}},
p_lenta:{n:'Siéntate en 5 segundos',m:{cuadriceps:1,gluteos:.9}},
p_plmesa:{n:'Plancha inclinada',m:{abdomen:1}},
p_plrod:{n:'Plancha con rodillas apoyadas',m:{abdomen:1}},
p_dombaja:{n:'Dominada solo bajando',m:{espalda:1,biceps:.8}}
});
/* lento: la fuerza está en la bajada. quieto: se aguanta */
const LENTO=['p_bajada','p_lenta','p_dombaja'],QUIETO=['p_plmesa','p_plrod','colgado','plancha'];
const CAMINO={
fl:{t:'Tu primera flexión',ya:'Ya haces flexiones',ex:'flexiones',pasos:[
 ['p_pared',10,['Pon las manos en la pared, a la altura del pecho.','Da un paso atrás y deja el cuerpo recto.','Acerca el pecho a la pared y empuja.']],
 ['p_mesa',10,['Busca algo firme pegado a la pared: un escritorio, un mueble pesado o un escalón. Empújalo antes para ver que no se mueva.','Manos en el borde y pies atrás, con el cuerpo recto.','Baja el pecho hasta el borde y empuja.']],
 ['p_rodillas',10,['Apoya las rodillas en algo blando.','Deja una línea recta de la cabeza a las rodillas.','Baja el pecho casi hasta el piso y empuja.']],
 ['p_bajada',5,['Empieza arriba, con los brazos y las piernas estirados.','Baja lo más lento que puedas, en 5 segundos.','Apoya las rodillas para volver a subir.']],
 ['flexiones',1,['Manos un poco más abiertas que los hombros.','Aprieta el abdomen y los glúteos.','Baja hasta que el pecho quede cerca del piso y empuja con todo.']]]},
se:{t:'Tus primeras 10 sentadillas',ya:'Ya haces sentadillas',ex:'sentlibre',pasos:[
 ['p_manos',10,['Pon una silla firme contra la pared.','Siéntate despacio, con las manos en los muslos.','Empuja con las manos y las piernas para pararte.']],
 ['p_silla',10,['Estira los brazos hacia adelante.','Siéntate despacio, sin dejarte caer.','Párate empujando con todo el pie, sin usar las manos.']],
 ['p_lenta',8,['Baja contando hasta 5, sin dejarte caer.','Toca la silla apenas, sin descansar en ella.','Párate en un solo impulso.']],
 ['sentlibre',10,['Pies al ancho de los hombros.','Baja como si la silla siguiera ahí.','Sube empujando con todo el pie.']]]},
pl:{t:'Tus primeros 30 segundos de plancha',ya:'Ya aguantas la plancha',ex:'plancha',pasos:[
 ['p_plmesa',20,['Busca algo firme pegado a la pared: un escritorio, un mueble pesado o un escalón. Empújalo antes para ver que no se mueva.','Manos en el borde, brazos estirados y pies atrás.','Aprieta el abdomen y respira normal.']],
 ['p_plrod',20,['Apoya los antebrazos y las rodillas en algo blando.','Deja una línea recta de la cabeza a las rodillas.','Aprieta el abdomen y respira normal.']],
 ['plancha',30,['Apoya los antebrazos y las puntas de los pies.','No hundas la espalda ni subas la cadera.','Respira normal y aguanta.']]]},
dom:{t:'Tu primera dominada',ya:'Ya haces dominadas',ex:'dominadas',pasos:[
 ['colgado',20,['Agarra una barra bien fija, al ancho de los hombros.','Cuélgate con los hombros activos, lejos de las orejas.','Para bajar, apoya los pies. No saltes.']],
 ['remoinv',10,['Usa una barra anclada, a la altura de la cintura. Nunca una mesa: se voltea.','Échate debajo y agarra la barra.','Jala el pecho hacia la barra. Con las rodillas dobladas es más fácil.']],
 ['p_dombaja',5,['Súbete a un banco firme para empezar arriba, con el mentón sobre la barra.','Quita los pies y baja en 5 segundos.','Vuelve a subir con el banco, no con los brazos.']],
 ['dominadas',1,['Cuélgate con los brazos estirados.','Lleva los codos hacia el piso.','Sube hasta que el mentón pase la barra.']]]}
};
const metaTx=(id,n)=>QUIETO.includes(id)?`${n} segundos`:n==1?'1 completa':LENTO.includes(id)?`${n} lentas`:`${n} seguidas`;
/* Sesión guiada: la figura marca el ritmo y cuenta contigo. 3 series; descanso de 60 segundos.
   alFin recibe lo que hizo la persona en cada serie y los minutos */
/* recibe de la app: los dibujos (mov), la ventana de preguntas (D) y sus botones */
const armaPaso=({mov,D,BACK,VOZ})=>{let s=null;const SER=3,DESC=60;
  const $q=x=>document.querySelector('#guia '+x);
  /* un ciclo: [segundos, desde, hasta, palabra] */
  const ciclo=id=>QUIETO.includes(id)?[[1,0,0,'Aguanta']]:LENTO.includes(id)?[[5,0,1,'Baja lento'],[3,1,0,id=='p_lenta'?'Párate':'Vuelve arriba con ayuda']]:id=='remoinv'?[[1.5,0,1,'Sube'],[.4,1,1,'Sube'],[2,1,0,'Baja'],[.4,0,0,'Baja']]:[[2,0,1,id=='p_pared'||id=='p_mesa'?'Acércate':'Baja'],[.4,1,1,'Empuja'],[1.5,1,0,'Empuja'],[.4,0,0,'Empuja']];
  const pinta=()=>{const g=document.querySelector('#guia'),e=mov(s.id),q=QUIETO.includes(s.id),u=s.i==SER-1;g.className=s.f=='on'?'on':'';
    g.innerHTML=`<div class="ch"><button class="back" data-a="pasosal" aria-label="Salir">${BACK}</button><b>Serie ${s.i+1} de ${SER}</b>${VOZ()}</div><div class="stage">${cuadro(s.id,0,e.m,e.n)}</div><div class="gtx">`+
    (s.f=='des'?`<p>${q?'¿Cuántos segundos aguantaste?':'¿Cuántas hiciste?'}</p><div class="masv paso"><button data-a="pasomas" data-v="-1" aria-label="Quitar">−</button><div class="num" id="pn">${s.r[s.i]}</div><button data-a="pasomas" data-v="1" aria-label="Añadir">+</button></div><p class="mut" id="pd">${u?'Fue la última serie.':''}</p></div><div class="row"><button class="g pri" data-a="pasosig">${u?'Terminar':'Empezar la siguiente'}</button></div>`
    :`<p id="pf">${s.f=='prep'?'Prepárate':''}</p><h2>${e.n}</h2><div class="num" id="pn" role="timer"></div><p class="mut">Meta: ${metaTx(s.id,s.m)}</p></div><div class="row"><button class="g${s.f=='on'?'':' pri'}" data-a="pasosig">${s.f=='on'?'No puedo más':'Empezar ya'}</button></div>`);
    s.seg=null;s.pal='';tic()};
  const pasa=f=>{s.f=f;s.t=performance.now();s.n=0;pinta();if(f=='prep')di('Prepárate. '+mov(s.id).n);if(f=='on')Son.fx('aviso');if(f=='des'){Son.fx('gana');di(s.i==SER-1?'Muy bien. Terminaste':'Descansa')}};
  const acaba=()=>{s.r[s.i]=s.n;pasa('des')};
  const txt=(q,v)=>{const x=$q(q);if(x&&x.textContent!==String(v))x.textContent=v};
  const tic=()=>{if(!s)return;if(D.open||document.hidden){s.t+=performance.now()-(s.u||performance.now());s.u=performance.now();return}s.u=performance.now();const t=(s.u-s.t)/1000;
    if(s.f=='prep'){const k=Math.ceil(5-t);if(k!=s.seg&&k>0){s.seg=k;txt('#pn',k);if(k<=3)Son.fx('tic')}if(t>=5)pasa('on');return}
    if(s.f=='des'){if(s.i==SER-1)return;const k=Math.ceil(DESC-t);if(k!=s.seg&&k>=0){s.seg=k;txt('#pd',`Descansa ${k} segundos`);if(k<=3&&k>0)Son.fx('tic')}if(t>=DESC)sig();return}
    const C=ciclo(s.id),T=C.reduce((a,x)=>a+x[0],0),n=Math.floor(t/T);let r=t-n*T,z=C[0];for(z of C){if(r<z[0])break;r-=z[0]}
    if(n>s.n){s.n=n;if(QUIETO.includes(s.id)){if(n%10==0)di(n+'')}else{Son.fx('tic');di(n+'')}if(n>=s.m)return acaba()}
    if(s.pal!=z[3]){s.pal=z[3];txt('#pf',z[3])}txt('#pn',s.n);
    const p=Math.min(1,r/z[0]),v=z[1]+(z[2]-z[1])*p*p*(3-2*p),g=$q('.stage svg>g');if(g)g.innerHTML=figura(s.id,QUIETO.includes(s.id)?.5+.5*Math.sin(t*1.5):v,mov(s.id).m)};
  const sig=()=>{if(s.f=='prep')return pasa('on');if(s.f=='on')return acaba();if(s.i<SER-1){s.i++;s.r[s.i]=0;return pasa('on')}const f=s.fin,r=s.r,min=Math.max(1,Math.round((performance.now()-s.t0)/60000));cierra();f(r,min)};
  const cierra=()=>{clearInterval(s.r0);if(s.lock)s.lock.release().catch(()=>{});try{speechSynthesis.cancel()}catch(e){}s=null;const g=document.querySelector('#guia');if(g)g.remove()};
  return{abre(id,m,fin){Son.abrir();Son.musica(null);const g=document.createElement('div');g.id='guia';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');document.body.append(g);
      const yo=s={id,m,fin,i:0,r:[0],t0:performance.now()};s.r0=setInterval(tic,50);try{navigator.wakeLock.request('screen').then(l=>{s==yo?yo.lock=l:l.release()}).catch(()=>{})}catch(e){}pasa('prep')},
    sig:()=>s&&sig(),mas:d=>{if(!s||s.f!='des')return;s.r[s.i]=Math.max(0,Math.min(300,s.r[s.i]+d));txt('#pn',s.r[s.i])},hecho:()=>!!s&&(s.r.some(x=>x>0)||s.n>0),cierra:()=>s&&cierra(),abierta:()=>!!s}};
