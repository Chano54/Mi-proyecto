/* Dibujos de la app: el cuerpo con los músculos (cuerpo) y la figura que hace cada ejercicio (figura). */
/* ---------- Cuerpo: se dibuja media persona y se refleja. x=0 es el centro ---------- */
const PIEL='#57515c',PIELOSC='#47424c',PELO='#100f12',LINEA='#211f24';
const SILUETA='M0 60L12 60C12 74 13 82 17 87C26 93 42 95 52 99C62 103 67 113 68.500 125C71 138 74 150 76 164C78 176 82 184 86 196C92 214 97 234 100 257L89 259C82 241 73 224 69 208C64 188 58 170 53 150C52 146 50 142 49 140C49 160 42 180 38 200C36 214 39 230 43 246C49 268 50 292 46.500 320C43 342 40 356 40 372C44 390 45.500 408 41 430C37 448 35 458 35 471L19 471C18 452 13 432 12 410C11 396 14 384 13 372C11 350 7 320 3 277L0 273Z';
const MANO='M89 256C86 262 82 267 79 275C76 282 75 289 77.500 290.500C81 291.500 84 285 87 280C87 287 87 294 88 301C88.500 306.500 92.500 306 92.500 301L93 291L94.300 305C95 310.500 99 310 98.800 304.500L98.600 291L100.300 303C101 308 104.800 307 104.400 302L103.600 288.500L105.700 296C107 300.500 110 299.500 109.400 295C108 282 105 268 100 256Z';
const DEDOS='M92.800 291L92.300 281M98.500 291L97 281M103.500 288.500L101 280';
const HOMF='M44 99C56 99 66 110 68 126C69 134 69 140 67 146C61 140 56 132 51 126C45 118 42 108 44 99Z';
const FRENTE=[['trapecio','M14 84C19 90 30 93 42 97C32 100 20 101 10 98C12 94 13 90 14 84Z'],['hombros',HOMF],
['pecho','M2.500 104C14 99 30 99 41 102C42 114 47 124 51 130C48 142 38 150 26 150C15 150 6 147 2.500 141Z'],
['biceps','M53 135C59 141 66 149 70 154C74 166 76 178 75 190C70 192 66 188 63 180C58 168 53 152 53 135Z'],
['antebrazos','M70 200C75 194 82 194 85 201C91 217 95 235 98 253L93.500 254C88 236 79 218 70 200Z'],['antebrazos','M69 208C73 225 81 242 89.500 255L91.500 254C86 238 78 221 69 208Z'],
['abdomen','M2 155C8 152 13 153 16.500 156V166C16 169 6 170 2 169ZM2 173C7 172 12 172 16.500 172V183C16 187 6 188 2 187ZM2 191C7 190 12 190 16.500 190V202C16 206 6 207 2 206ZM2 210C7 209 12 209 16 209C17 222 12 236 2 246Z'],
['abdomen','M20 154C28 155 37 151 43.500 144C45 160 38.500 176 34.500 194C32.500 206 34 220 37 232C31 237 25 236 19.500 230C20.500 205 20.500 180 20 154Z'],
['x','M5 283C12 277 18 270 23 262C17 280 15 296 13 312C10 322 8 318 7 308Z'],
['cuadriceps','M36 260C44 270 47.500 290 44.500 314C42 334 39 348 36 356C32 350 31 338 32 322C34 300 35 280 36 260Z'],['cuadriceps','M28 255C34 268 33 300 30 324C28 338 25 346 22 346C18 338 17 316 18 296C19 278 22 264 28 255Z'],['cuadriceps','M15 308C17 326 19 340 23 351C24 362 18 367 14.500 361C11.500 350 12.500 326 15 308Z'],
['x','M26 361C31 361 34 366 33 372C32 379 28 382 26 382C23 382 20 378 19 372C19 366 22 361 26 361Z'],
['pantorrillas','M35 386C42 396 43 412 39 432C37 442 34 450 33 456C30 440 30 410 35 386Z'],['pantorrillas','M15 388C11 402 13.500 422 20 440C22.500 426 21 402 15 388Z']];
const ESPALDAS=[['trapecio','M2 68L11 74C13 88 28 94 44 99C34 106 26 116 20 132C14 148 8 162 2 176Z'],
['hombros','M46 100C58 100 67 112 68 128C69 136 69 142 67 147C58 139 48 129 40 122C38 112 40 104 46 100Z'],
['espalda','M36 112C38 120 44 128 49 134C42 140 32 140 23 136C26 126 30 118 36 112Z'],['espalda','M21 141C32 145 42 144 48.500 139C49 160 42 180 36.500 197C28 201 15 197 7 184C4 178 14 160 21 141Z'],['espalda','M2 184C8 197 16 204 29 206C28 218 21 230 12 238L2 241Z'],
['triceps','M53 138C57 140 61 143 63 147C68 160 70 176 71 191C67 191 66 187 64 182C58 169 53 156 53 138Z'],['triceps','M65 148C70 152 73 157 74.500 164C77 175 80 183 81 192C79 196 75 196 73 192C73 176 70 160 65 148Z'],
['antebrazos','M71 200C77 197 82 197 86 202C92 218 95 235 98 253L93.500 254C88 236 80 218 71 200Z'],['antebrazos','M69 208C73 225 81 242 89.500 255L91.500 254C86 238 78 221 69 208Z'],
['gluteos','M2 246C12 235 30 233 41 243C48 256 49 270 45 280C35 290 14 291 3 281Z'],
['femorales','M7 291C14 295 20 295 25 294C27 312 26 334 22 354C18 364 14 364 13.500 356C12 336 8 312 7 291Z'],['femorales','M28 294C36 293 42 289 46.500 283C48 304 44 330 39 354C36 364 31 362 30 352C29 332 30 312 28 294Z'],
['pantorrillas','M15 381C22 376 26 384 26 398C26 416 24 430 19 438C12 426 10 398 15 381Z'],['pantorrillas','M28.500 381C36 375 43 388 43 406C42 422 38 432 34 438C28 428 27 400 28.500 381Z'],
['x','M23 440C25 432 28 432 30 440C31 452 30 462 29 470H24C22 462 22 452 23 440Z']];
const CABEZA='M0 9C17 9 23.500 21 23 37C22.500 48 19 58 13 65C8 71 4 73 0 73C-4 73 -8 71 -13 65C-19 58 -22.500 48 -23 37C-23.500 21 -17 9 0 9Z';
const PELOF={h:'M-24.500 38C-28 20 -22 5 -5 3C9 -1 24 5 26 19C27 26 26 32 24.500 38L22 37C22 31 20 27 18 23C10 26 -4 25 -11 20C-16 24 -20 29 -21.500 37Z'};
const PELOB={h:'M0 3C-18 2 -27 14 -25.500 34C-25 42 -22 48 -18 54C-13 60 -6 62 0 62C6 62 13 60 18 54C22 48 25 42 25.500 34C27 14 18 2 0 3Z'};
let nGrad=0;
/* col(m) da el color de cada músculo */
const cuerpo=(atras,col,label,sexo)=>{
  const id='g'+(++nGrad),P=atras?ESPALDAS:FRENTE,s=sexo=='m'?'m':'h';
  const pie=atras?'M20 466C17 476 16 486 19 490C24 494 32 494 36 490C38 485 36 476 35 466Z':'M19 466C18 474 12 484 12 490C13 497 37 498 41 491C42 484 36 474 35 466Z';
  const lado=`<path d="${SILUETA}" fill="${PIEL}"/><path d="${MANO}" fill="${PIEL}"/><path d="${DEDOS}" fill="none" stroke="${LINEA}" stroke-width="1" stroke-linecap="round"/><path d="${pie}" fill="${PIEL}"/>${atras?'':`<path d="M17 495V490M22 496V490M28 496.500V490M34 495V490" stroke="${LINEA}" stroke-width="1"/>`}`+
  P.map(([m,d])=>m=='x'?`<path d="${d}" fill="${PIELOSC}" opacity=".7"/>`:`<g data-m="${m}" data-a="mus"><path d="${d}" fill="${col(m)}" stroke="${LINEA}" stroke-width="1.400" stroke-linejoin="round"/><path d="${d}" fill="url(#${id})"/></g>`).join('')+
  `<g fill="none" stroke="${LINEA}" stroke-opacity=".45" stroke-width="1" stroke-linecap="round" pointer-events="none">${atras?'<path d="M10 100C16 108 14 124 9 140M42 150C40 164 34 176 28 186M55 108C60 116 63 128 64 138M12 262C20 270 32 272 40 266"/>':'<path d="M10 112C22 112 34 116 44 126M10 124C22 125 32 128 42 135M12 136C22 138 30 140 37 142M54 106C59 116 62 128 63 138M42 158L30 164M39 170L28 177M36 183L26 190M24 274C25 294 25 314 24 334M40 280C41 300 39 320 36 338"/>'}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-114 -16 228 520" role="img" aria-label="${label}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs><g transform="scale(${s=='m'?.93:1} 1)">
${s=='m'?`<circle cx="0" cy="-3" r="12" fill="${PELO}"/><path d="M-7 -5C-2 -9 4 -8 7 -3" stroke="#2c2930" stroke-width="1.500" fill="none"/>`:''}<g>${lado}</g><g transform="scale(-1 1)">${lado}</g>
${atras?'':`<path d="M-41 238C-24 250 24 250 41 238C45 248 46 256 46 262C32 262 14 268 5 281H-5C-14 268 -32 262 -46 262C-46 256 -45 248 -41 238Z" fill="#17161a"/>`}
<ellipse cx="-24" cy="41" rx="4" ry="8" fill="${PIEL}"/><ellipse cx="24" cy="41" rx="4" ry="8" fill="${PIEL}"/>${atras?'':`<path d="M-12 62C-8 74 8 74 12 62V76C6 84 -6 84 -12 76Z" fill="${LINEA}" opacity=".55"/>`}
<path d="${CABEZA}" fill="${PIEL}"/>${atras?'':`<path d="M0 9C17 9 23.500 21 23 37C22.500 48 19 58 13 65C8 71 4 73 0 73C8 60 10 40 0 9Z" fill="#000" opacity=".13"/>`}
${atras?`<path d="${PELOB.h}" fill="${PELO}"/><path d="M-12 14C-16 24 -16 38 -12 50M0 10V54M12 14C16 24 16 38 12 50" stroke="#2c2930" stroke-width="1.500" fill="none"/>`:`${s=='h'?`<path d="${PELOF.h}" fill="${PELO}"/><path d="M-8 9C0 14 12 15 20 13M-14 14C-6 19 6 20 14 18" stroke="#2c2930" stroke-width="1.500" fill="none"/>`:`<path d="M0 4C-18 4 -26 17 -25 40C-19 31 -9 25 -3 17C6 25 19 31 25 40C26 17 18 4 0 4Z" fill="${PELO}"/>`}`}</g></svg>`};

/* ---------- Figura que hace el ejercicio ----------
 a y b son la posición de inicio y la final: [cadera x, y, inclinación del torso, mano x, y, tobillo x, y].
 e/k: hacia dónde dobla codo/rodilla. arco: el brazo o la pierna gira (no sigue una línea recta). */
const PISO='<path d="M4 139H196" stroke="#57525c" stroke-width="2"/>';
const banco=(x,w,y)=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="3" fill="#6c6672"/><path d="M${x+10} ${y+7}V138M${x+w-10} ${y+7}V138" stroke="#4d4852" stroke-width="5"/>`;
const PIE=[12,5],PIEP=[6,9];
const parado=(m1,m2,o)=>({a:[100,68,0,...m1,100,132],b:[100,68,0,...m2,100,132],...o});
const curl={arco:'b'};
const POSE={
banca:{a:[112,92,-90,70,47,138,132],b:[112,92,-90,77,83,138,132],q:'barra',p:banco(40,88,101)},
inclinado:{a:[112,92,-50,80,19,140,132],b:[112,92,-50,90,58,140,132],q:'barra',p:'<path d="M122 101H104L62 60" fill="none" stroke="#6c6672" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 104V138M82 84V138" stroke="#4d4852" stroke-width="5"/>'},
bancadb:{a:[112,92,-90,70,47,138,132],b:[112,92,-90,73,82,138,132],q:'manc',p:banco(40,88,101)},
militar:parado([110,20],[102,-22],{q:'barra'}),
laterales:{f:1,a:[68,20,70,9,132,0],b:[68,62,27,9,132,0],arco:'b',q:'manc'},
remo:{a:[86,74,60,125,97,97,132],b:[86,74,58,106,74,97,132],q:'barra'},
jalon:{a:[92,92,-6,101,4,122,130],b:[92,92,-14,102,46,122,130],q:'cable',c:[104,-40],p:banco(66,44,101)+'<rect x="106" y="74" width="16" height="7" rx="3" fill="#6c6672"/>'},
muerto:{a:[82,96,58,114,118,100,132],b:[100,68,0,106,69,100,132],q:'disco'},
encog:{f:1,a:[68,21,70,9,132,0],b:[68,21,62,9,132,8],q:'manc'},
curl:parado([105,70],[113,29],{...curl,q:'barra'}),
curldb:parado([105,70],[113,29],{...curl,q:'manc'}),
polea:parado([118,34],[105,70],{...curl,q:'cable',c:[124,-40]}),
muneca:{a:[78,92,32,125,91,110,130],b:[78,92,32,123,80,110,130],arco:'b',q:'barra',p:banco(52,44,101)},
crunchp:{a:[90,98,8,108,42,60,130],b:[90,98,72,142,76,60,130],q:'cable',c:[134,-40],t:[-11,5]},
sentadilla:{a:[98,69,3,96,28,100,132],b:[75,104,42,101,73,100,132],e:-1,q:'disco'},
prensa:{a:[80,108,-45,70,112,123,65],b:[80,108,-45,70,112,106,82],t:[-8,-9],q:'plat',p:'<path d="M94 120H76L38 80" fill="none" stroke="#6c6672" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 122V138M56 102V138" stroke="#4d4852" stroke-width="5"/><path d="M104 122L166 60" stroke="#4d4852" stroke-width="4"/>'},
extpierna:{a:[80,92,-12,84,94,110,123],b:[80,92,-12,84,94,143,90],arco:'p',t:[12,4],t2:[4,-12],q:'rodillo',p:banco(62,46,101)+'<path d="M66 100L56 52" stroke="#6c6672" stroke-width="7" stroke-linecap="round"/>'},
curlpierna:{a:[100,86,90,152,112,37,85],b:[100,86,90,152,112,62,56],arco:'p',t:[-10,6],t2:[-9,-8],q:'rodillo',p:banco(66,92,95)},
rumano:{a:[100,68,0,106,69,100,132],b:[82,74,74,120,105,100,132],q:'disco'},
hipthrust:{a:[92,120,-43,90,110,134,132],b:[106,88,-90,102,80,134,132],q:'cadera',p:banco(24,42,96)},
talonesp:{a:[100,68,0,96,28,100,132],b:[100,60,0,96,20,100,124],t:PIE,t2:[12,13],e:-1,q:'disco'},
flexiones:{a:[93.300,104.300,68.200,138,134,34,128],b:[97.700,122,84.700,138,134,34,128],t:PIEP},
dominadas:{f:1,esp:1,e:1,a:[68,34,-19,7,131,0],b:[35,34,-19,7,98,0],p:'<path d="M40 -19H160" stroke="#8d8693" stroke-width="5" stroke-linecap="round"/>',aire:1},
remoinv:{a:[108.700,106.300,-68,66,45,168,130],b:[118.200,89.700,-51,66,45,168,130],e:-1,t:[4,-12],p:'<path d="M22 38H112" stroke="#8d8693" stroke-width="7" stroke-linecap="round"/><path d="M30 40V138M104 40V60" stroke="#4d4852" stroke-width="5"/>'},
pike:{a:[94,74,120,140,134,60,128],b:[97,78,131,140,134,60,128],t:PIEP,hd:12},
fondosb:{a:[84,90,-5,76,92,131,131],b:[89,113,-5,76,92,131,131],p:'<rect x="38" y="95" width="42" height="7" rx="3" fill="#6c6672"/><path d="M44 102V138M74 102V138M42 95V56" stroke="#4d4852" stroke-width="5"/>'},
fondos:{a:[100,64,0,104,65,80,112],b:[93,88,20,104,65,70,122],t:[-9,8],p:'<path d="M70 70H140" stroke="#8d8693" stroke-width="5" stroke-linecap="round"/><path d="M132 70V138" stroke="#4d4852" stroke-width="5"/>'},
curlmoch:parado([105,70],[113,29],{...curl,q:'mochila'}),
colgado:{f:1,e:1,a:[71,22,-19,7,130,0],b:[70,22,-19,7,129,0],p:'<path d="M40 -19H160" stroke="#8d8693" stroke-width="5" stroke-linecap="round"/>',aire:1},
plancha:{a:[97,116.500,79.600,160,133,34,128],b:[97,115.500,79.600,160,133,34,128],t:PIEP},
crunch:{a:[104,127,-90,50,118,134,131],b:[104,127,-60,60,94,134,131]},
sentlibre:{a:[98,69,2,104,70,100,132],b:[75,104,38,144,66,100,132]},
zancadas:{a:[98,78,0,103,76,128,132],b:[98,100,2,104,98,128,132],l2:[64,127],t2b:PIEP},
puente:{a:[102,128,-90,103,132,130,131],b:[97,106,-119.400,103,132,130,131],hd:0,hd2:29},
curldesl:{a:[97,108,-117,103,132,154,131],b:[97,107,-118,103,132,122,131],hd:27},
talones:{a:[100,68,0,105,69,100,132],b:[100,60,0,105,61,100,124],t:PIE,t2:[12,13]},
/* l2 y l2b: la otra pierna, cuando se mueve distinto. alza: cuánto suben los pies a mitad de camino */
elevpier:{a:[96,128,-90,96,133,159,128],b:[96,128,-90,96,133,104,65],arco:'p',t:[4,-12],t2:[12,2]},
bicicleta:{a:[100,126,-62,68,82,160,112],b:[100,126,-62,68,82,116,100],l2:[116,100],l2b:[160,112],t:[6,-11],t2b:[6,-11]},
escalador:{a:[90.3,90,81.5,138,134,40,128],b:[90.3,90,81.5,138,134,90,126],l2:[90,126],l2b:[40,128],alza:12,t:PIEP,t2b:PIEP},
barquito:{a:[92,126,-46,112,92,146,92],b:[92,126,-43,113,91,147,89],t:[9,-9]},
superman:{a:[98,130,90,186,131,35,130],b:[98,129,74,180,96,37,113],t:[-12,3]},
rodillas:{a:[100,68,0,122,58,100,132],b:[100,66,0,100,84,118,112],l2:[118,112],l2b:[100,132],t:PIE,t2b:PIE},
jacks:{f:1,a:[68,20,70,9,132,0],b:[70,14,-22,36,129,0],arco:'b'},
sentsalto:{a:[75,104,38,120,100,100,132],b:[100,56,0,92,92,98,119],t:PIE,t2:[7,11]}
};
const L={torso:44,bra:24,ant:23,mus:32,pan:32};
const lerp=(a,b,t)=>a+(b-a)*t;
/* Dos huesos: ángulos para que la punta llegue al punto q */
const ik=(p,q,l1,l2,s)=>{const d=Math.max(Math.abs(l1-l2)+.01,Math.min(l1+l2-.01,Math.hypot(q[0]-p[0],q[1]-p[1])));const a1=Math.atan2(q[1]-p[1],q[0]-p[0])+s*Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));const j=[p[0]+l1*Math.cos(a1),p[1]+l1*Math.sin(a1)];return[a1,Math.atan2(p[1]+d*Math.sin(Math.atan2(q[1]-p[1],q[0]-p[0]))-j[1],p[0]+d*Math.cos(Math.atan2(q[1]-p[1],q[0]-p[0]))-j[0])]};
const giro=(a,b,t)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return a+d*t};
const huesos=(p,[a1,a2],l1,l2)=>{const j=[p[0]+l1*Math.cos(a1),p[1]+l1*Math.sin(a1)];return[p,j,[j[0]+l2*Math.cos(a2),j[1]+l2*Math.sin(a2)]]};
const hombroDe=c=>[c[0]+L.torso*Math.sin(c[2]*Math.PI/180),c[1]-L.torso*Math.cos(c[2]*Math.PI/180)];
const n1=x=>Math.round(x*10)/10;
const seg2=(a,b,c,w,o='')=>`<path d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${o}/>`;
/* Franja de músculo sobre un hueso, corrida hacia adelante (+) o atrás (-) */
const franja=(a,b,t1,t2,off,w,c)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=dy/l*off,ny=-dx/l*off;return seg2([a[0]+dx*t1+nx,a[1]+dy*t1+ny],[a[0]+dx*t2+nx,a[1]+dy*t2+ny],c,w)};
const F={piel:'#d9cfc7',piel2:'#a59c97',polo:'#77717e',polo2:'#625c69',short:'#45404b',short2:'#38343d',zap:'#f4f1ec',mus:'#ff5b45',mus2:'#f0a08f'};
const equipo=(q,m,o)=>{const[x,y]=m.map(n1);
  if(q=='barra')return`<circle cx="${x}" cy="${y}" r="13" fill="#3b3740" stroke="#8d8693" stroke-width="2.500"/><circle cx="${x}" cy="${y}" r="3" fill="#d8d3dc"/>`;
  if(q=='disco')return`<circle cx="${x}" cy="${y}" r="18" fill="#3b3740" fill-opacity=".9" stroke="#8d8693" stroke-width="2.500"/><circle cx="${x}" cy="${y}" r="3.500" fill="#d8d3dc"/>`;
  if(q=='manc')return`<path d="M${x-8} ${y}H${x+8}" stroke="#d8d3dc" stroke-width="3"/><rect x="${x-13}" y="${y-6}" width="7" height="12" rx="2" fill="#8d8693"/><rect x="${x+6}" y="${y-6}" width="7" height="12" rx="2" fill="#8d8693"/>`;
  if(q=='mochila')return`<path d="M${x-6} ${y+3}C${x-6} ${y-5} ${x+6} ${y-5} ${x+6} ${y+3}" stroke="#d8d3dc" stroke-width="2.500" fill="none"/><rect x="${x-11}" y="${y+2}" width="22" height="25" rx="7" fill="#8d8693"/><rect x="${x-7}" y="${y+13}" width="14" height="9" rx="3" fill="#6c6672"/>`;
  if(q=='cable')return`<path d="M${o.c[0]} ${o.c[1]}L${x} ${y}" stroke="#8d8693" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4" fill="#d8d3dc"/>`;return''};
const figura=(id,t,mus)=>{const o=POSE[id],M=m=>mus[m]?(mus[m]>=.85?F.mus:F.mus2):0;
  const v=o.a.map((x,i)=>lerp(x,o.b[i],t)),sube=(o.alza||0)*Math.sin(Math.PI*t);v[6]-=sube;let s=o.p||'';const E=o.e||1;
  if(o.f){const cad=v[0],h=cad-44-v[5],hy=h;
    const br=z=>{const p=[100+17*z,hy];const f=(w,hh)=>ik([100+17,w],hh,L.bra,L.ant,o.e||-1);let g;if(o.arco)g=f(o.a[0]-44,[100+o.a[1],o.a[2]]).map((x,i)=>giro(x,f(o.b[0]-44,[100+o.b[1],o.b[2]])[i],t));else g=f(hy,[100+v[1],v[2]]);if(z<0)g=g.map(x=>Math.PI-x);return huesos(p,g,L.bra,L.ant)};
    for(const z of[-1,1]){const c=[100+7*z,cad],g=huesos(c,ik(c,[100+v[3]*z,v[4]],L.mus,L.pan,-z),L.mus,L.pan);s+=seg2(g[0],g[1],F.piel,13)+seg2(g[1],g[2],F.piel,10)+seg2(g[0],[lerp(g[0][0],g[1][0],.6),lerp(g[0][1],g[1][1],.6)],F.short,15)+seg2([g[2][0],g[2][1]+1],[g[2][0]+3*z,g[2][1]+(o.aire?6:4)],F.zap,8)}
    s+=`<path d="M100 ${n1(hy-12)}V${n1(hy)}" stroke="${F.piel}" stroke-width="9"/><path d="M85 ${n1(hy-3)}C92 ${n1(hy-6)} 108 ${n1(hy-6)} 115 ${n1(hy-3)}C120 ${n1(hy+12)} 113 ${n1(hy+26)} 113 ${n1(cad+3)}H87C87 ${n1(hy+26)} 80 ${n1(hy+12)} 85 ${n1(hy-3)}Z" fill="${F.polo}"/>`;
    if(M('espalda'))s+=`<path d="M85 ${n1(hy+7)}L96 ${n1(hy+30)}M115 ${n1(hy+7)}L104 ${n1(hy+30)}" stroke="${M('espalda')}" stroke-width="6" stroke-linecap="round"/>`;
    if(M('trapecio'))s+=`<path d="M89 ${n1(hy-3)}L97 ${n1(hy-9)}M111 ${n1(hy-3)}L103 ${n1(hy-9)}" stroke="${M('trapecio')}" stroke-width="6" stroke-linecap="round"/>`;
    s+=`<g transform="translate(100 ${n1(hy-19)})"><path d="M0 -11C7 -11 9 -5 8.500 1C8 7 4 11 0 11C-4 11 -8 7 -8.500 1C-9 -5 -7 -11 0 -11Z" fill="${F.piel}"/><path d="${o.esp?'M0 -14C-10 -14 -11 -5 -9 2C-7 8 7 8 9 2C11 -5 10 -14 0 -14Z':'M-9.500 1C-12 -9 -6 -14 1 -14C9 -14 12 -7 9.500 1C8 -2 7 -4 6 -6C2 -4 -4 -5 -6 -6C-8 -4 -9 -2 -9.500 1Z'}" fill="${PELO}"/></g>`;
    for(const z of[-1,1]){const g=br(z);s+=seg2(g[0],g[1],F.piel,9)+seg2(g[1],g[2],F.piel,7.500);if(M('biceps'))s+=seg2([lerp(g[0][0],g[1][0],.3),lerp(g[0][1],g[1][1],.3)],[lerp(g[0][0],g[1][0],.8),lerp(g[0][1],g[1][1],.8)],M('biceps'),5);if(M('antebrazos'))s+=seg2(g[1],[lerp(g[1][0],g[2][0],.7),lerp(g[1][1],g[2][1],.7)],M('antebrazos'),5);
      s+=`<circle cx="${n1(g[0][0])}" cy="${n1(g[0][1])}" r="6.500" fill="${M('hombros')||F.polo}"/>`+equipo(o.q,g[2],o)+`<circle cx="${n1(g[2][0])}" cy="${n1(g[2][1])}" r="4.500" fill="${F.piel}"/>`}
    return s}
  const C=[v[0],v[1]],H=hombroDe(v);const ang=(i,p,l1,l2,sg,arc)=>{if(!arc)return ik(p(v),[v[i],v[i+1]],l1,l2,sg);const f=c=>ik(p(c),[c[i],c[i+1]],l1,l2,sg),x=f(o.a),y=f(o.b);return x.map((z,k)=>giro(z,y[k],t))};
  const br=huesos(H,ang(3,hombroDe,L.bra,L.ant,E,o.arco=='b'),L.bra,L.ant),pi=huesos(C,ang(5,c=>c,L.mus,L.pan,-1,o.arco=='p'),L.mus,L.pan);
  const T1=o.t||PIE,T2=o.t2||T1,T=[lerp(T1[0],T2[0],t),lerp(T1[1],T2[1],t)];
  const pierna=(g,T,dx,p,sh)=>{const m=q=>[q[0]+dx,q[1]-(dx?1:0)];const[a,b,c]=g.map(m);const l=Math.hypot(...T);return seg2(a,b,p,14)+seg2(b,c,p,10)+seg2(a,[lerp(a[0],b[0],.58),lerp(a[1],b[1],.58)],sh,16)+seg2([c[0]+T[0]*-.1,c[1]+T[1]*.45],[c[0]+T[0]*(l-2)/l,c[1]+T[1]*.8],F.zap,7)};
  const g2=o.l2?huesos(C,ik(C,o.l2b?o.l2.map((x,i)=>lerp(x,o.l2b[i],t)-(i?sube:0)):o.l2,L.mus,L.pan,-1),L.mus,L.pan):pi;
  s+=pierna(g2,o.l2?o.t2b:T,o.l2?0:4,F.piel2,F.short2);
  /* brazo de atrás */
  s+=`<g transform="translate(4 -1)">${seg2(br[0],br[1],F.piel2,9)+seg2(br[1],br[2],F.piel2,7)}</g>`;
  if(o.q=='plat')s+=seg2([pi[2][0]-8,pi[2][1]-16],[pi[2][0]+16,pi[2][1]+8],'#8d8693',6);
  if(o.q=='disco'&&E<0)s+=equipo('disco',br[2],o);
  s+=pierna(pi,T,0,F.piel,F.short);
  if(M('cuadriceps'))s+=franja(pi[0],pi[1],.15,.88,4,6,M('cuadriceps'));if(M('femorales'))s+=franja(pi[0],pi[1],.2,.88,-4,6,M('femorales'));if(M('pantorrillas'))s+=franja(pi[1],pi[2],.12,.5,-3,6,M('pantorrillas'));
  const k=v[2]+lerp(o.hd||0,o.hd2??(o.hd||0),t),kr=k*Math.PI/180;
  s+=seg2(H,[H[0]+9*Math.sin(kr),H[1]-9*Math.cos(kr)],F.piel,9);
  s+=seg2(C,H,F.polo,19)+seg2(C,[lerp(C[0],H[0],.08),lerp(C[1],H[1],.08)],F.short,18);
  /* el torso va de cadera a hombro: adelante es el lado negativo */
  if(M('pecho'))s+=franja(C,H,.66,.92,-6,8,M('pecho'));if(M('abdomen'))s+=franja(C,H,.14,.6,-6,7,M('abdomen'));if(M('espalda'))s+=franja(C,H,.3,.85,6,7,M('espalda'));if(M('trapecio'))s+=franja(C,H,.88,1.120,5,6,M('trapecio'));
  if(M('gluteos'))s+=franja(C,H,-.08,.08,6,11,M('gluteos'));
  s+=`<g transform="translate(${n1(H[0]+19*Math.sin(kr))} ${n1(H[1]-19*Math.cos(kr))}) rotate(${n1(k)})"><path d="M-6 10C-9 4 -9 -6 -4 -10C2 -13 9 -9 9 -3L11.500 1.500L9 3L8.500 8C7 11 3 11 1 10Z" fill="${F.piel}"/><path d="M9.500 -4C10 -13 -3 -16 -9 -10C-13 -4 -11 4 -7 7L-5 2L-2 0L-1 -5C3 -4 7 -4 9.500 -4Z" fill="${PELO}"/></g>`;
  if(o.q=='cadera')s+=equipo('disco',[C[0]-1,C[1]-10],o);
  if(o.q=='rodillo'){const z=o.t2[1]<-10?1:-1;const dx=pi[2][0]-pi[1][0],dy=pi[2][1]-pi[1][1];s+=`<circle cx="${n1(pi[2][0]+z*dy/32*8-dx*.12)}" cy="${n1(pi[2][1]-z*dx/32*8-dy*.12)}" r="6" fill="#8d8693"/>`}
  if(o.q=='disco'&&E>0||o.q=='barra'||o.q=='manc'||o.q=='mochila'||o.q=='cable')s+=equipo(o.q,br[2],o);
  s+=seg2(br[0],br[1],F.piel,9.500)+seg2(br[1],br[2],F.piel,7.500);
  if(M('biceps'))s+=franja(br[0],br[1],.35,.85,1.800,5.500,M('biceps'));if(M('triceps'))s+=franja(br[0],br[1],.3,.88,-1.800,5.500,M('triceps'));if(M('antebrazos'))s+=franja(br[1],br[2],.08,.65,0,5.500,M('antebrazos'));
  s+=seg2(H,[lerp(H[0],br[1][0],.12),lerp(H[1],br[1][1],.12)],M('hombros')||F.polo,12)+`<circle cx="${n1(br[2][0])}" cy="${n1(br[2][1])}" r="4.500" fill="${F.piel}"/>`;
  return s};
/* Ejercicios de piso: el cuadro grande se recorta para no dejar aire arriba */
const BAJO=['banca','bancadb','curlpierna','hipthrust','flexiones','pike','plancha','crunch','puente','curldesl','elevpier','bicicleta','escalador','barquito','superman'];
const cuadro=(id,t,mus,label)=>`<svg viewBox="${label&&BAJO.includes(id)?'6 24 188 118':'6 -44 188 186'}"${label&&BAJO.includes(id)?' class="bajo"':''} ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${PISO}<g>${figura(id,t,mus)}</g></svg>`;
