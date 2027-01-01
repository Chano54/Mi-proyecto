/* Escáner de código de barras de la comida. La imagen de la cámara no sale del celular:
   solo se manda el número del código a Open Food Facts, una base de datos abierta.
   Usa el lector del propio celular si lo tiene; si no (iPhone), baja ia/zxing.js, que es gratis (licencia Apache 2.0). */
const Escaner=(()=>{
  const CAMPOS='code,product_name,product_name_es,brands,nutriments,serving_quantity',URLP='https://world.openfoodfacts.org/api/v2/product/';
  let vivo=0,stream=null,volverA=null;
  const corta=()=>{if(stream)stream.getTracks().forEach(t=>t.stop());stream=null},cierra=()=>{vivo++;corta();const d=document.getElementById('cam');if(d)d.remove();if(volverA)volverA.focus&&volverA.focus();volverA=null};
  /* El último número de un código de barras sirve para comprobar los demás */
  const valido=c=>{if(!/^(\d{8}|\d{12,13})$/.test(c))return false;const n=[...c].map(Number),u=n.pop();return(10-n.reverse().reduce((t,x,i)=>t+x*(i%2?1:3),0)%10)%10==u};
  let lector=null;
  const carga=()=>lector||(lector=(async()=>{const F=['ean_13','ean_8','upc_a'];
    try{if('BarcodeDetector'in window){const s=await BarcodeDetector.getSupportedFormats();if(s.includes('ean_13')){const d=new BarcodeDetector({formats:F.filter(x=>s.includes(x))});return async cv=>{const r=await d.detect(cv);return r.map(x=>x.rawValue)}}}}catch(e){}
    if(!window.ZXing)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='ia/zxing.js';s.onload=ok;s.onerror=()=>{s.remove();no(new Error('red'))};document.head.append(s)});
    const Z=ZXing,h=new Map([[Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A]],[Z.DecodeHintType.TRY_HARDER,true]]),m=new Z.MultiFormatReader();m.setHints(h);
    return async cv=>{try{return[m.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(cv)))).getText()]}catch(e){return[]}}})().catch(e=>{lector=null;throw e}));
  const n=x=>{const v=parseFloat(x);return isFinite(v)&&v>=0?v:null};
  /* Devuelve {n,gr,m:[kcal,proteína,carbohidratos,grasa por 100 g]}, null si no está, o lanza un error si no hay red */
  const consulta=async c=>{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),12000);let j;try{const r=await fetch(URLP+c+'?fields='+CAMPOS,{signal:ctl.signal});if(r.status==404)return null;if(!r.ok)throw new Error('red');j=await r.json()}finally{clearTimeout(t)}
    const p=j&&j.product;if(!p)return null;const u=p.nutriments||{},kj=n(u['energy-kj_100g']??u.energy_100g),k=n(u['energy-kcal_100g'])??(kj==null?null:kj/4.184),m=[k,n(u.proteins_100g),n(u.carbohydrates_100g),n(u.fat_100g)],nom=String(p.product_name_es||p.product_name||'').trim(),ma=String(p.brands||'').split(',')[0].trim();
    const q=n(p.serving_quantity);return{n:(nom?nom+(ma&&!nom.toLowerCase().includes(ma.toLowerCase())?' '+ma:''):ma).slice(0,40),gr:q>=1&&q<=1000?Math.round(q):100,por:q>=1&&q<=1000,m:m.some(x=>x==null)||k>950||m.slice(1).some(x=>x>100)?null:m.map(x=>Math.round(x*10)/10)}};
  const abre=({alLeer,aMano})=>{cierra();volverA=document.activeElement;const d=document.createElement('div'),$v=s=>d.querySelector(s);d.id='cam';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.append(d);const yo=++vivo;
    const cab=`<div class="ch"><button class="back" id="cx" aria-label="Retroceder"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b>Código de barras</b></div>`;
    const falla=(a,b)=>{corta();d.innerHTML=cab+`<div class="cg"><h2>${a}</h2><p>${b}</p></div><div class="cp"><button class="pri big" id="cy">Escribir el número</button></div>`;$v('#cx').onclick=cierra;$v('#cy').onclick=()=>{cierra();aMano()}};
    d.innerHTML=`<div class="vista"><video playsinline muted autoplay></video></div>${cab}<div class="mira" aria-hidden="true"><i></i></div><div class="cp"><p id="cm" role="status">Prendiendo la cámara</p><button class="big" id="cy">Escribir el número</button></div>`;$v('#cx').onclick=cierra;$v('#cy').onclick=()=>{cierra();aMano()};$v('#cx').focus();
    (async()=>{let s;try{s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280},height:{ideal:720}}})}catch(e){if(yo==vivo)falla(e&&e.name=='NotAllowedError'?'No tengo permiso para la cámara':'Aquí no se puede usar la cámara','También puedes escribir los números que están debajo de las barras.');return}
      if(yo!=vivo)return s.getTracks().forEach(t=>t.stop());stream=s;const v=$v('video');v.srcObject=s;v.play().catch(()=>{});let lee;try{lee=await carga()}catch(e){if(yo==vivo)falla('No pude bajar el lector','Revisa tu internet y vuelve a intentar, o escribe los números que están debajo de las barras.');return}
      if(yo!=vivo)return;$v('#cm').textContent='Pon el código dentro del marco';const cv=document.createElement('canvas'),x=cv.getContext('2d',{willReadFrequently:true});let antes='',ini=Date.now();
      while(yo==vivo){if(v.videoWidth){/* solo la franja del medio: va más rápido */const w=v.videoWidth,h=v.videoHeight,q=Math.min(1,900/w),y0=h*.28,hh=h*.44;cv.width=Math.round(w*q);cv.height=Math.round(hh*q);x.drawImage(v,0,y0,w,hh,0,0,cv.width,cv.height);let r=[];try{r=await lee(cv)}catch(e){}if(yo!=vivo)return;const c=r.find(valido);
          /* dos lecturas iguales seguidas, para no confundirse de producto */
          if(c&&c==antes){cierra();return alLeer(c)}antes=c||antes;if(Date.now()-ini>12000)$v('#cm').textContent='Acércalo un poco y busca más luz'}
        await new Promise(z=>setTimeout(z,120))}})()};
  return{abre,cierra,consulta,valido}})();
