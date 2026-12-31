/* Música y sonidos. El celular solo deja sonar después de un toque, por eso todo arranca con el primer golpe. */
const Son=(()=>{
  let ctx,sal,filtro,vol,fuente,buf,mp3,quiere=null,mudo=false;
  const CICLO_S=30,ANTES=.2;/* el archivo trae 0,2 s de más a cada lado para repetirse sin corte */
  const abrir=()=>{if(ctx){if(ctx.state!='running'&&!document.hidden)ctx.resume().catch(()=>{});return ctx}
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
    try{ctx=new C()}catch(e){return null}
    sal=ctx.createGain();sal.gain.value=mudo?0:1;const lim=ctx.createDynamicsCompressor();sal.connect(lim);lim.connect(ctx.destination);
    filtro=ctx.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=400;vol=ctx.createGain();vol.gain.value=0;filtro.connect(vol);vol.connect(sal);ctx.resume().catch(()=>{});return ctx};
  const suena=(f,t,d,g,tipo='sine',f2)=>{const o=ctx.createOscillator(),v=ctx.createGain(),z=ctx.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,z);if(f2)o.frequency.exponentialRampToValueAtTime(f2,z+d);v.gain.setValueAtTime(0,z);v.gain.linearRampToValueAtTime(g,z+.004);v.gain.exponentialRampToValueAtTime(.0001,z+d);o.connect(v);v.connect(sal);o.start(z);o.stop(z+d+.02)};
  const ruido=(t,d,g,fr)=>{const n=Math.floor(ctx.sampleRate*d),b=ctx.createBuffer(1,n,ctx.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)**3;const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;f.Q.value=.6;v.gain.value=g;s.connect(f);f.connect(v);v.connect(sal);s.start(ctx.currentTime+t)};
  const ESC=[440,523.25,587.33,659.25,783.99,880,1046.5];
  const FX={golpe:n=>{suena(150,0,.25,.7,'sine',45);[1180,1873,2790,4120].forEach((f,i)=>suena(f*(1+n*.06),0,.7-.12*i,.16/(i+1),'triangle'));ruido(0,.12,.5,3500)},
    tic:()=>{suena(660,0,.07,.16,'triangle',990)},paso:n=>{suena(ESC[n%7],0,.28,.2,'triangle');suena(ESC[n%7]*2,0,.18,.07)},
    gana:()=>{[0,2,3,5].forEach((n,i)=>{suena(ESC[n],i*.09,.6,.2,'triangle');suena(ESC[n]*2,i*.09,.4,.06)});ruido(.27,.5,.18,6000);suena(110,.27,.5,.5,'sine',50)},
    aviso:()=>{suena(880,0,.16,.25,'triangle');suena(880,.22,.16,.25,'triangle');suena(1174.7,.44,.35,.28,'triangle')}};
  const NIVEL={fuerte:[16000,.62],suave:[750,.5]};
  const aplica=()=>{if(!ctx||!buf||!quiere)return;if(!fuente){fuente=ctx.createBufferSource();fuente.buffer=buf;fuente.loop=true;fuente.loopStart=ANTES;fuente.loopEnd=ANTES+CICLO_S;fuente.connect(filtro);fuente.start(0,ANTES)}
    const[f,g]=NIVEL[quiere],t=ctx.currentTime;filtro.frequency.cancelScheduledValues(t);filtro.frequency.setTargetAtTime(f,t,.25);vol.gain.cancelScheduledValues(t);vol.gain.setTargetAtTime(g,t,.12)};
  document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend().catch(()=>{}):ctx.resume().catch(()=>{})});
  return{abrir,callado:()=>mudo,
    mudo:v=>{mudo=v;if(ctx)sal.gain.setTargetAtTime(v?0:1,ctx.currentTime,.03)},
    fx:(n,a)=>{if(mudo||!abrir())return;try{FX[n](a||0)}catch(e){}},
    baja:()=>{if(!mp3)mp3=fetch('musica.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(()=>{mp3=null})},
    /* 'fuerte' en la presentación, 'suave' (como detrás de una puerta) en las preguntas, null para apagarla */
    musica:n=>{quiere=n;if(!n){if(fuente){const f=fuente;fuente=null;vol.gain.cancelScheduledValues(ctx.currentTime);vol.gain.setTargetAtTime(0,ctx.currentTime,.35);setTimeout(()=>{try{f.stop();f.disconnect()}catch(e){}},1800)}return}
      if(!abrir())return;if(buf)return aplica();Son.baja();if(mp3&&!mp3.listo){mp3.listo=1;mp3.then(d=>d&&new Promise((s,e)=>ctx.decodeAudioData(d,s,e))).then(b=>{if(b){buf=b;aplica()}}).catch(()=>{})}},
    estado:()=>({ctx:ctx&&ctx.state,suena:!!fuente,quiere,mudo,seg:buf&&buf.duration})
  }})();
/* Voz del celular */
const di=t=>{if(Son.callado())return;t=T(t);const en=Idioma.en();try{const s=speechSynthesis;s.cancel();const u=new SpeechSynthesisUtterance(t.replace(/ \(.*\)/,''));u.lang=Idioma.loc();const L=s.getVoices(),v=en?L.find(x=>/^en.US/i.test(x.lang))||L.find(x=>/^en/i.test(x.lang)):L.find(x=>/^es/i.test(x.lang)&&/PE|MX|US|419/.test(x.lang))||L.find(x=>/^es/i.test(x.lang));if(v){u.voice=v;u.lang=v.lang}s.speak(u)}catch(e){}};
