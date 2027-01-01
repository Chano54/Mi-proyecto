/* Fotos de avance: viven en la base de datos del propio celular (IndexedDB), nunca salen de ahí.
   No entran en la copia de seguridad en texto porque pesan demasiado. */
const Fotos=(()=>{let db;
  const abre=()=>db||(db=new Promise((r,j)=>{const q=indexedDB.open('forja-fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f',{keyPath:'t'});q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)}).catch(e=>{db=null;throw e}));
  const haz=(modo,fn)=>abre().then(d=>new Promise((r,j)=>{const t=d.transaction('f',modo),q=fn(t.objectStore('f'));t.oncomplete=()=>r(q&&q.result);t.onerror=t.onabort=()=>j(t.error)}));
  return{todas:()=>haz('readonly',s=>s.getAll()),pon:x=>haz('readwrite',s=>s.put(x)),quita:t=>haz('readwrite',s=>s.delete(t)),borra:()=>haz('readwrite',s=>s.clear())}})();
/* Achica la foto a 900 px de ancho como máximo, en vertical 3:4, para que no llene el celular */
const achica=async(f,W=900,H=1200)=>{const u=URL.createObjectURL(f),i=new Image();try{i.src=u;await i.decode();const k=Math.max(W/i.naturalWidth,H/i.naturalHeight),w=W/k,h=H/k,c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(i,(i.naturalWidth-w)/2,(i.naturalHeight-h)/2,w,h,0,0,W,H);return c.toDataURL('image/jpeg',.82)}finally{URL.revokeObjectURL(u)}};
/* Suma lo que pasó entre dos fechas (clave AAAAMMDD, las dos incluidas) con lo que la persona anotó */
const cuenta=(S,a,b)=>{const K=t=>aClave(new Date(t)),en=c=>c>=a&&c<=b,r={n:0,min:0,kc:0,ser:0,ag:0,agd:0,co:0,cod:0,pr:0},D=new Set;
  for(const w of S.ws)if(w.min>0&&en(K(w.t))){r.n++;r.min+=w.min;r.kc+=w.kc||0;D.add(K(w.t))}
  for(const x of S.sets)if(en(K(x.t)))r.ser++;
  const A=S.agua&&S.agua.d||{};for(const k in A)if(en(+k)&&A[k]>0){r.ag+=A[k];r.agd++}
  const C=S.co||{},P={};for(const k in C.h||{})if(en(+k)&&!(C.d||{})[k]){r.co+=C.h[k];r.cod++}
  for(const k in C.d||{})if(en(+k)){let s=0;for(const L of Object.values(C.d[k]))for(const x of L){s+=x.k;r.pr+=x.p||0;P[x.i]=(P[x.i]||0)+1}if(s){r.co+=s;r.cod++}}
  r.dias=D.size;r.plato=Object.entries(P).sort((x,y)=>y[1]-x[1])[0]||null;
  const W=S.w.filter(x=>K(x.t)<=b),antes=W.filter(x=>K(x.t)<=a);r.w0=(antes[antes.length-1]||W[0]||S.w[0]).kg;r.w1=(W[W.length-1]||S.w[0]).kg;return r};
/* Puente con las tiendas. En la web no existe y Forja Plus se abre gratis, porque está en prueba.
   La app de Play Store y App Store pone aquí su objeto ForjaTienda con:
   comprar('mes'|'ano') y restaurar(): dicen true si quedó activa · activa(): si hoy tiene Plus · administrar(): abre las suscripciones
   precios: {mes:'$4.99',ano:'$29.99'} en la moneda de la persona · anuncio(): muestra el anuncio y termina cuando se cierra */
const Tienda=(()=>{const t=()=>window.ForjaTienda||null,va=(f,...a)=>{try{return Promise.resolve(t()[f](...a))}catch(e){return Promise.reject(e)}};
  return{hay:()=>!!t(),comprar:p=>va('comprar',p),restaurar:()=>va('restaurar'),activa:()=>va('activa'),administrar:()=>va('administrar'),precio:k=>t()&&t().precios&&t().precios[k]||'',
    /* si el anuncio falla o demora más de 40 segundos, la persona sigue igual */
    anuncio:()=>t()&&t().anuncio?Promise.race([va('anuncio').catch(()=>{}),new Promise(r=>setTimeout(r,4e4))]):null}})();
