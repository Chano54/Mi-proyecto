/* Amigos sin servidor: cada persona manda un link con su resumen (nombre, rangos, mejores marcas y semana).
   Nunca viaja el peso ni el historial. Lo que llega de afuera se revisa entero antes de guardarlo. */
const Amigos=(()=>{
  const ent=(x,a,b)=>typeof x=='number'&&isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):null;
  const limpia=(o,mus,ejer)=>{
    if(!o||o.v!==1||typeof o.i!='string'||!/^[a-z0-9]{8,14}$/.test(o.i)||typeof o.n!='string'||!Array.isArray(o.s)||o.s.length!=mus)return null;
    const s=o.s.map(x=>ent(x,0,700)),t=ent(o.t,17e8,99e8),n=o.n.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,24);if(s.includes(null)||t==null||!n)return null;
    const e={};if(o.e&&typeof o.e=='object')for(const k of ejer){const r=Object.hasOwn(o.e,k)?ent(o.e[k],0,2000):null;if(r)e[k]=r}
    const w=Array.isArray(o.w)?[ent(o.w[0],0,99999999)||0,ent(o.w[1],0,7)||0,ent(o.w[2],0,3000)||0]:[0,0,0];
    const r=Array.isArray(o.r)&&ejer.includes(o.r[0])?[o.r[0],ent(o.r[1],1,2000)||1]:null;
    return{v:1,i:o.i,n,s,e,w,t:Math.min(t,Math.floor(Date.now()/1000)),...(r&&{r})}};
  const arma=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  /* Acepta el link completo, el mensaje entero o solo el código */
  const lee=(txt,mus,ejer)=>{try{const t=String(txt).slice(0,6000),m=t.match(/#amigo-([\w-]{20,3000})/)||t.trim().match(/^([\w-]{20,3000})$/);if(!m)return null;
    return limpia(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))),mus,ejer)}catch(e){return null}};
  const nuevoId=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),x=>(x%36).toString(36)).join('');
  return{limpia,arma,lee,nuevoId}})();
