/* Plan por días, racha, fechas y precios. Solo cuentas: lo que se ve está en index.html */
/* Precios en dólares. El tachado del año es real: lo que costarían 12 meses pagados uno por uno */
const PRECIO={mes:2.99,ano:19.99},usd=n=>'$'+n.toFixed(2),AHORRO=Math.round((1-PRECIO.ano/(PRECIO.mes*12))*100);
/* Diseños especiales: [nombre, detalle, color, fondo] */
const DISENO={magma:['Magma','Roca negra con lava viva adentro','#ff8a3c','#6b220e'],hielo:['Glaciar','Hielo partido, frío y limpio','#8adcf7','#17516f'],galaxia:['Galaxia','Nebulosas y estrellas','#b48cff','#43207a']};
/* Ideas para el día de descanso: salen 3 distintas cada vez */
const DESCANSO=['Sal a caminar 20 o 30 minutos, sin apuro.','Estira piernas, espalda y hombros por 10 minutos.','Duerme 8 horas: ahí es cuando crece el músculo.','Toma tu agua del día completa.','Come proteína en cada comida: huevo, pollo, pescado o menestras.','Anota tu peso si ya pasó una semana.','Da un paseo en bicicleta, suave.','Juega o baila un rato, sin llegar a cansarte.','Mira cómo se hace el ejercicio que más te cuesta.'];
const ideas=k=>[0,1,2].map(i=>DESCANSO[(k*3+i)%DESCANSO.length]);
/* Fechas como número: 20270131 */
const aFecha=c=>new Date(Math.floor(c/1e4),Math.floor(c/100)%100-1,c%100,12),aClave=d=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate(),
  masDias=(c,n)=>{const d=aFecha(c);d.setDate(d.getDate()+n);return aClave(d)},entreDias=(a,b)=>Math.round((aFecha(b)-aFecha(a))/864e5),diaSem=c=>(aFecha(c).getDay()+6)%7;
/* Semanas que toma llegar. Bajar: entre 0,45% y 0,7% de tu peso por semana, un ritmo que se puede sostener.
   Sin meta de peso: de 8 a 12 semanas, lo que suele tomar notar más fuerza y músculo */
const proyecta=(kg,meta)=>{const d=kg-meta;if(!(meta>0)||d<.3)return{a:8,b:12};const a=Math.max(1,Math.ceil(d/(kg*.007)));return{a,b:Math.max(a+1,Math.ceil(d/(kg*.0045))),peso:true}};
/* Racha. r: {n: días seguidos cumplidos hasta d, d: último día cerrado, mx: récord, u: protectores usados por mes}
   Un día sin entrenar no la rompe si era de descanso. Con el plan de pago, hasta 2 faltas por mes las cubre un protector */
const PROT=2,cierraRacha=(r,hoy,entreno,toca,pro)=>{let uso=0,rota=0,c=masDias(r.d,1);for(let i=0;c<hoy&&i<800;i++,c=masDias(c,1)){const mes=Math.floor(c/100);if(entreno(c))r.n++;else if(toca(c)&&r.n){r.u=r.u||{};if(pro&&(r.u[mes]||0)<PROT){r.u[mes]=(r.u[mes]||0)+1;uso++}else{rota=r.n;r.n=0}}r.mx=Math.max(r.mx||0,r.n);r.d=c}return{uso,rota}};
/* Plan gratis: de cada 4 días, el último es descanso */
const CADA=4;
/* Semana del plan de pago: cuántas series sumar. La cuarta es suave, para recuperar */
const FASE=s=>s%4==0?[-1,'Semana suave: una serie menos para recuperarte.']:s>4?[1,'Subimos: una serie más en cada ejercicio.']:[0,s==1?'Empezamos con calma para aprender bien cada ejercicio.':'Mantén las series y busca una repetición más.'];
/* Recta que mejor sigue tus marcas. P: [[semana, valor]]. Devuelve cuánto subes por semana */
const ritmo=P=>{const n=P.length,mx=P.reduce((a,p)=>a+p[0],0)/n,my=P.reduce((a,p)=>a+p[1],0)/n,d=P.reduce((a,p)=>a+(p[0]-mx)**2,0);return d?P.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0)/d:0};
const LLAMA='<svg class="llama" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2c1 4 6 6 6 12a7 7 0 01-14 0c0-3 2-5 3-7 1 1 2 2 2 3 2-2 3-5 3-8z" fill="#f07a2c"/><path d="M12.500 12c.5 2 2.500 3 2.500 5a3 3 0 01-6 0c0-2 2.500-3 3.500-5z" fill="#ffcf6b"/></svg>';
const ESCUDO='<svg class="llama" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z" fill="#35b6e8"/><path d="M12 2l8 3v6c0 5-3 9-8 11z" fill="#1b7fa8"/></svg>';
const CANDADO='<svg class="cand" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v10H6zM8.500 11V7.500a3.500 3.500 0 017 0V11" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
