/* Dibujos de la app: el cuerpo con los músculos (cuerpo) y la figura que hace cada ejercicio (figura). */
/* ---------- Cuerpo: se dibuja media persona y se refleja. x=0 es el centro ---------- */
const PIEL='#f7f5f3',SOMBRA='#c3bfc7',PELO='#1b191e',LINEA='#0e0d10',TELA='#232126',TELA2='#413d47',BANDA='#ffb02e',LIENZO='#eceaee';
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
['cuadriceps','M41 262C49 278 50 304 46 326C44 342 41 352 37 357C32 348 32 330 34 308C36 288 39 276 41 262Z'],['cuadriceps','M30 262C38 272 38 296 34 318C32 336 29 346 25 350C20 340 17 322 17 302C18 282 23 270 30 262Z'],['cuadriceps','M14 304C17 322 20 338 25 353C24 364 16 368 12.500 360C10 348 11 324 14 304Z'],
['x','M26 361C31 361 34 366 33 372C32 379 28 382 26 382C23 382 20 378 19 372C19 366 22 361 26 361Z'],
['pantorrillas','M37 386C43 398 43.500 416 39 434C37 444 35 450 33 454C28 438 28 406 37 386Z'],['pantorrillas','M16 388C12 404 14 424 20 442C26 426 24 402 16 388Z']];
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
/* La mujer sale de los mismos trazos: se estrechan hombros y cintura y se ensancha la cadera.
 x hasta 45 es el torso y las piernas; de ahí hacia afuera, el brazo */
const ANCHOW={h:[[0,1.12],[80,1.12],[104,1.12],[140,1.12],[196,.98],[262,1.02],[310,1.05],[372,1],[410,1.06],[460,1],[520,1]],m:[[0,.8],[80,.8],[100,.86],[150,.84],[196,.76],[232,.92],[262,1.03],[300,1],[350,.94],[520,.9]]},BRAZOW={h:1.2,m:.86};
const anchoEn=(s,y)=>{const A=ANCHOW[s];for(let i=1;i<A.length;i++)if(y<=A[i][0]){const[a,b]=[A[i-1],A[i]];return a[1]+(b[1]-a[1])*Math.max(0,(y-a[0])/(b[0]-a[0]))}return A[A.length-1][1]};
const molde=(d,s)=>{let x=0,y=0;const f=(X,Y)=>{x=X;y=Y;const k=anchoEn(s,Y),a=Math.abs(X),v=a<=45?a*k:45*k+(a-45)*BRAZOW[s];return`${Math.round(Math.sign(X)*v*10)/10} ${Y}`};
  return d.replace(/([MLCHVZ])([^MLCHVZ]*)/g,(_,c,r)=>{const n=(r.match(/-?[\d.]+/g)||[]).map(Number);if(c=='Z')return'Z';if(c=='H')return'L'+f(n[0],y);if(c=='V')return'L'+f(x,n[0]);let o='';for(let i=0;i<n.length;i+=2)o+=(i?' ':'')+f(n[i],n[i+1]);return c+o})};
const MOLDES={};const conMolde=(d,s)=>MOLDES[s+d]||(MOLDES[s+d]=molde(d,s));
let nGrad=0;
/* col(m) da el color de cada músculo. Estilo historieta: piel blanca, sombra gris por un lado y borde negro */
const cuerpo=(atras,col,label,sexo)=>{
  const id='g'+(++nGrad),P=atras?ESPALDAS:FRENTE,s=sexo=='m'?'m':'h',q=d=>conMolde(d,s);
  const pie=atras?'M20 462C17 476 15 486 18 490C24 495 33 495 37 490C39 485 36 474 35 462Z':'M19 462C18 474 11 484 11 490C12 498 38 499 42 491C43 484 36 474 35 462Z';
  const B=[SILUETA,MANO,pie],borde=`<g fill="${LINEA}" stroke="${LINEA}" stroke-width="8" stroke-linejoin="round">${B.map(d=>`<path d="${q(d)}"/>`).join('')}</g>`;
  const musc=P.filter(([m])=>m!='x').map(([m,d])=>{const c=col(m),y=q(d);return`<g data-m="${m}" data-a="mus"><path d="${y}" fill="${c=='#7b7583'?LIENZO:c}" stroke="${LINEA}" stroke-width="1.700" stroke-linejoin="round"/><path d="${y}" fill="url(#${id})"/></g>`}).join('');
  const lado=`<path d="${q(SILUETA)}" fill="${PIEL}"/><path d="${q('M100 257L89 259C82 241 73 224 69 208C64 188 58 170 53 150C60 168 70 190 78 208C86 224 94 240 100 257Z')}" fill="${SOMBRA}"/><path d="${q('M46.500 320C43 342 40 356 40 372C44 390 45.500 408 41 430C37 448 35 458 35 471L29 471C31 440 38 410 35 385C33 360 38 340 46.500 320Z')}" fill="${SOMBRA}"/><path d="${q(MANO)}" fill="${PIEL}"/><path d="${q('M96 262C97 275 99 288 99 303C101 308 104.800 307 104.400 302L103.600 288.500L105.700 296C107 300.500 110 299.500 109.400 295C108 282 105 268 100 256Z')}" fill="${SOMBRA}"/><path d="${q(DEDOS)}" fill="none" stroke="${LINEA}" stroke-width="1.400" stroke-linecap="round"/><path d="${q('M88 250L99.500 247L101.500 257L91 260Z')}" fill="${BANDA}" stroke="${LINEA}" stroke-width="2" stroke-linejoin="round"/><path d="${q(pie)}" fill="${TELA}"/><path d="${q(atras?'M19 486C25 490 31 490 37 486L37 490C33 495 24 495 18 490Z':'M11.500 488C20 493 34 493 42 489L42 491C38 499 12 498 11 490Z')}" fill="#f7f5f3"/>`;
  const rayas=atras?'M10 100C16 108 14 124 9 140M42 150C40 164 34 176 28 186M55 108C60 116 63 128 64 138M12 262C20 270 32 272 40 266':'M8 112C20 110 32 114 42 124M42 158L30 164M39 170L28 177M36 183L26 190M58 108C62 118 64 128 63 138';
  /* Ropa: short para los dos; ella lleva top, que va debajo del color del pecho para que se siga viendo */
  const top=s=='m'?(atras?'M-44 128C-20 134 20 134 44 128L43 146C20 151 -20 151 -43 146Z':'M-36 97L-28 97C-24 108 -14 113 0 113C14 113 24 108 28 97L36 97L43 126L44 155C20 161 -20 161 -44 155L-43 126Z'):'';
  const ropa=atras?'M-44 236C-24 232 24 232 44 236C50 254 50 272 47 292C32 300 12 299 0 284C-12 299 -32 300 -47 292C-50 272 -50 254 -44 236Z':'M-42 236C-24 247 24 247 42 236C47 250 49 268 48 284C34 292 15 296 6 288L0 280L-6 288C-15 296 -34 292 -48 284C-49 268 -47 250 -42 236Z',cinta=atras?'M-44.500 235C-24 231 24 231 44.500 235L45.500 242C24 238 -24 238 -45.500 242Z':'M-42 235C-24 246 24 246 42 235L44 242C24 253 -24 253 -44 242Z';
  const pelo=s=='m'?(atras?`<path d="M0 2C-18 1 -28 14 -26 36C-25 46 -20 56 -12 58C-9 74 -8 92 0 104C8 92 9 74 12 58C20 56 25 46 26 36C28 14 18 1 0 2Z" fill="${PELO}" stroke="${LINEA}" stroke-width="4" stroke-linejoin="round"/><path d="M-8 52H8" stroke="${BANDA}" stroke-width="5" stroke-linecap="round"/><path d="M-14 14C-17 26 -14 38 -7 47M14 14C17 26 14 38 7 47M-3 62C-4 74 -2 86 0 94" stroke="${TELA2}" stroke-width="2" fill="none" stroke-linecap="round"/>`
    :`<path d="M0 3C-19 2 -28 16 -26.500 42C-25 48 -23 50 -22 50C-22 38 -18 28 -6 20C4 27 21 30 22 50C24 50 25.500 47 26.500 42C28 16 19 2 0 3Z" fill="${PELO}" stroke="${LINEA}" stroke-width="3" stroke-linejoin="round"/><path d="M-4 12C-12 15 -18 22 -20 30M4 11C12 13 19 21 21 30" stroke="${TELA2}" stroke-width="2" fill="none" stroke-linecap="round"/>`)
    :atras?`<path d="${PELOB.h}" fill="${PELO}" stroke="${LINEA}" stroke-width="3"/><path d="M-12 14C-16 24 -16 38 -12 50M12 14C16 24 16 38 12 50" stroke="${TELA2}" stroke-width="2" fill="none" stroke-linecap="round"/>`
    :`<path d="M-22.500 40C-22 50 -19 59 -13 66C-8 72 -4 74 0 74C4 74 8 72 13 66C19 59 22 50 22.500 40C19 46 15 51 9 51L0 49L-9 51C-15 51 -19 46 -22.500 40Z" fill="${TELA2}"/><path d="M-7 57C-3 55.500 3 55.500 7 57" stroke="${PIEL}" stroke-width="2.200" stroke-linecap="round"/><path d="${PELOF.h}" fill="${PELO}" stroke="${LINEA}" stroke-width="3" stroke-linejoin="round"/><path d="M-8 9C0 14 12 15 20 13" stroke="${TELA2}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const cara=atras?'':`<path d="M-14 35L-6 36.500M14 35L6 36.500" stroke="${LINEA}" stroke-width="2.600" stroke-linecap="round"/>${s=='m'?`<path d="M-4.500 56C-2 58 2 58 4.500 56" stroke="${LINEA}" stroke-width="2" fill="none" stroke-linecap="round"/>`:''}`;
  const dos=x=>`<g>${x}</g><g transform="scale(-1 1)">${x}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-131 -12 262 518" role="img" aria-label="${label}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>
${dos(borde)}${atras?'':`<path d="${CABEZA}" fill="${LINEA}" stroke="${LINEA}" stroke-width="8"/>`}${dos(lado)}
${atras?'':`<path d="${q('M-12 64C-8 80 8 80 12 64L13 80C6 88 -6 88 -13 80Z')}" fill="${SOMBRA}"/>`}
${top?`<path d="${q(top)}" fill="${TELA}" stroke="${LINEA}" stroke-width="3" stroke-linejoin="round"/>`:''}${atras?`<path d="${q(ropa)}" fill="${TELA}" stroke="${LINEA}" stroke-width="3" stroke-linejoin="round"/>`:''}
${dos(musc+`<path d="${q(rayas)}" fill="none" stroke="${LINEA}" stroke-opacity=".4" stroke-width="1.200" stroke-linecap="round" pointer-events="none"/>`)}
${atras?'':`<path d="${q(ropa)}" fill="${TELA}" stroke="${LINEA}" stroke-width="3" stroke-linejoin="round"/><path d="${q('M10 262C18 258 30 256 41 258C43 266 42 274 40 280C30 284 18 284 10 276Z')}" fill="${TELA2}" opacity=".7"/>`}<path d="${q(cinta)}" fill="${BANDA}" stroke="${LINEA}" stroke-width="2.500" stroke-linejoin="round"/>
<ellipse cx="-24" cy="41" rx="4" ry="8" fill="${PIEL}" stroke="${LINEA}" stroke-width="3"/><ellipse cx="24" cy="41" rx="4" ry="8" fill="${SOMBRA}" stroke="${LINEA}" stroke-width="3"/>
<path d="${CABEZA}" fill="${PIEL}"/>${atras?'':`<path d="M10 11C19 15 23.500 25 23 37C22.500 48 19 58 13 65C10 69 7 71 4 72C12 60 15 42 10 11Z" fill="${SOMBRA}"/>`}${cara}${pelo}</svg>`};

/* ---------- Figura que hace el ejercicio ----------
 a y b son la posición de inicio y la final: [cadera x, y, inclinación del torso, mano x, y, tobillo x, y].
 e/k: hacia dónde dobla codo/rodilla. arco: el brazo o la pierna gira (no sigue una línea recta). */
const PISO='<path d="M4 141H196" stroke="#0e0d10" stroke-opacity=".35" stroke-width="3"/>';
const banco=(x,w,y)=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="3" fill="#4b4652"/><path d="M${x+10} ${y+7}V138M${x+w-10} ${y+7}V138" stroke="#2a272e" stroke-width="5"/>`;
const PIE=[12,5],PIEP=[6,9];
const parado=(m1,m2,o)=>({a:[100,68,0,...m1,100,132],b:[100,68,0,...m2,100,132],...o});
const curl={arco:'b'};
const POSE={
banca:{a:[112,92,-90,70,47,138,132],b:[112,92,-90,77,83,138,132],q:'barra',p:banco(40,88,101)},
inclinado:{a:[112,92,-50,80,19,140,132],b:[112,92,-50,90,58,140,132],q:'barra',p:'<path d="M122 101H104L62 60" fill="none" stroke="#4b4652" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 104V138M82 84V138" stroke="#2a272e" stroke-width="5"/>'},
bancadb:{a:[112,92,-90,70,47,138,132],b:[112,92,-90,73,82,138,132],q:'manc',p:banco(40,88,101)},
militar:parado([110,20],[102,-22],{q:'barra'}),
laterales:{f:1,a:[68,20,70,9,132,0],b:[68,62,27,9,132,0],arco:'b',q:'manc'},
remo:{a:[86,74,60,125,97,97,132],b:[86,74,58,106,74,97,132],q:'barra'},
jalon:{a:[92,92,-6,101,4,122,130],b:[92,92,-14,102,46,122,130],q:'cable',c:[104,-40],p:banco(66,44,101)+'<rect x="106" y="74" width="16" height="7" rx="3" fill="#4b4652"/>'},
muerto:{a:[82,96,58,114,118,100,132],b:[100,68,0,106,69,100,132],q:'disco'},
encog:{f:1,a:[68,21,70,9,132,0],b:[68,21,62,9,132,8],q:'manc'},
curl:parado([105,70],[113,29],{...curl,q:'barra'}),
curldb:parado([105,70],[113,29],{...curl,q:'manc'}),
polea:parado([118,34],[105,70],{...curl,q:'cable',c:[124,-40]}),
muneca:{a:[78,92,32,125,91,110,130],b:[78,92,32,123,80,110,130],arco:'b',q:'barra',p:banco(52,44,101)},
crunchp:{a:[90,98,8,108,42,60,130],b:[90,98,72,142,76,60,130],q:'cable',c:[134,-40],t:[-11,5]},
sentadilla:{a:[98,69,3,96,28,100,132],b:[75,104,42,101,73,100,132],e:-1,q:'disco'},
prensa:{a:[80,108,-45,70,112,123,65],b:[80,108,-45,70,112,106,82],t:[-8,-9],q:'plat',p:'<path d="M94 120H76L38 80" fill="none" stroke="#4b4652" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 122V138M56 102V138" stroke="#2a272e" stroke-width="5"/><path d="M104 122L166 60" stroke="#2a272e" stroke-width="4"/>'},
extpierna:{a:[80,92,-12,84,94,110,123],b:[80,92,-12,84,94,143,90],arco:'p',t:[12,4],t2:[4,-12],q:'rodillo',p:banco(62,46,101)+'<path d="M66 100L56 52" stroke="#4b4652" stroke-width="7" stroke-linecap="round"/>'},
curlpierna:{a:[100,86,90,152,112,37,85],b:[100,86,90,152,112,62,56],arco:'p',t:[-10,6],t2:[-9,-8],q:'rodillo',p:banco(66,92,95)},
rumano:{a:[100,68,0,106,69,100,132],b:[82,74,74,120,105,100,132],q:'disco'},
hipthrust:{a:[92,120,-43,90,110,134,132],b:[106,88,-90,102,80,134,132],q:'cadera',p:banco(24,42,96)},
talonesp:{a:[100,68,0,96,28,100,132],b:[100,60,0,96,20,100,124],t:PIE,t2:[12,13],e:-1,q:'disco'},
flexiones:{a:[93.300,104.300,68.200,138,134,34,128],b:[97.700,122,84.700,138,134,34,128],t:PIEP},
dominadas:{f:1,esp:1,e:1,a:[68,34,-19,7,131,0],b:[35,34,-19,7,98,0],p:'<path d="M40 -19H160" stroke="#2a272e" stroke-width="5" stroke-linecap="round"/>',aire:1},
remoinv:{a:[108.700,106.300,-68,66,45,168,130],b:[118.200,89.700,-51,66,45,168,130],e:-1,t:[4,-12],p:'<path d="M66 32V138M48 139H84" stroke="#2a272e" stroke-width="6" stroke-linecap="round"/><circle cx="66" cy="45" r="6" fill="#6c6672" stroke="#0e0d10" stroke-width="2"/>'},
pike:{a:[94,74,120,140,134,60,128],b:[97,78,131,140,134,60,128],t:PIEP,hd:12},
fondosb:{a:[84,90,-5,76,92,131,131],b:[89,113,-5,76,92,131,131],p:'<rect x="38" y="95" width="42" height="7" rx="3" fill="#4b4652"/><path d="M44 102V138M74 102V138M42 95V56" stroke="#2a272e" stroke-width="5"/>'},
fondos:{a:[100,64,0,104,65,80,112],b:[93,88,20,104,65,70,122],t:[-9,8],p:'<path d="M70 70H140" stroke="#2a272e" stroke-width="5" stroke-linecap="round"/><path d="M132 70V138" stroke="#2a272e" stroke-width="5"/>'},
curlmoch:parado([105,70],[113,29],{...curl,q:'mochila'}),
colgado:{f:1,e:1,a:[71,22,-19,7,130,0],b:[70,22,-19,7,129,0],p:'<path d="M40 -19H160" stroke="#2a272e" stroke-width="5" stroke-linecap="round"/>',aire:1},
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
const F={mus:'#ff4a36',mus2:'#ffa48f'};
/* Cada parte del cuerpo es un hueso con su perfil: [avance, borde de un lado, borde del otro] */
const PERF={h:{bra:[[0,5.6,-5.6],[.25,6.6,-6.2],[.55,6.4,-6],[.85,4.6,-4.6],[1,3.9,-3.9]],ant:[[0,3.9,-3.9],[.2,5.2,-4.8],[.4,4.8,-4.4],[.8,3,-3],[1,2.8,-2.8]],mus:[[0,8.6,-8.8],[.3,8.8,-8],[.65,7.2,-6.2],[1,4.9,-4.9]],pan:[[0,4.9,-4.9],[.22,4.6,-6.6],[.42,4,-6.2],[.75,3.2,-3.600],[1,3,-3]],tor:[[-.12,-6,7],[0,-8.4,9.4],[.14,-8.2,8.4],[.36,-7.6,6.6],[.56,-8.4,7.4],[.74,-11,9],[.88,-10.4,9],[1,-7.4,7.4],[1.1,-4,5]]},
m:{bra:[[0,4.300,-4.300],[.3,4.800,-4.700],[.6,4.500,-4.400],[1,3.200,-3.200]],ant:[[0,3.200,-3.200],[.25,3.900,-3.700],[.8,2.500,-2.500],[1,2.300,-2.300]],mus:[[0,8.800,-9.600],[.3,8.400,-8.200],[.65,6.400,-5.800],[1,4.300,-4.300]],pan:[[0,4.300,-4.300],[.25,4,-5.800],[.45,3.500,-5.200],[.78,2.700,-3],[1,2.600,-2.600]],tor:[[-.12,-6,8],[0,-8,10.600],[.14,-7.400,8.800],[.38,-5.600,5],[.56,-6.400,5.600],[.72,-10.800,6.600],[.84,-10,6.800],[1,-5.400,5.600],[1.08,-3,3.600]]}};
const borde=(P,t,l)=>{for(let i=1;i<P.length;i++)if(t<=P[i][0]){const a=P[i-1],b=P[i],u=(t-a[0])/(b[0]-a[0]),w=u*u*(3-2*u);return a[l]+(b[l]-a[l])*(l<3?w*.5+u*.5:u)}return P[P.length-1][l]};
const suave=p=>p.map((q,i)=>{if(!i)return`${n1(q[0])} ${n1(q[1])}`;const a=p[i-2]||p[i-1],b=p[i-1],d=p[i+1]||q;return`C${n1(b[0]+(q[0]-a[0])/6)} ${n1(b[1]+(q[1]-a[1])/6)} ${n1(q[0]-(d[0]-b[0])/6)} ${n1(q[1]-(d[1]-b[1])/6)} ${n1(q[0])} ${n1(q[1])}`}).join('');
/* Trozo de una parte, de t0 a t1. u y v: qué ancho ocupa (1 = un borde, -1 = el otro, 0 = el centro). lente: termina en punta */
const trozo=(a,b,P,t0=P[0][0],t1=P[P.length-1][0],u=1,v=-1,lente)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,N=7,A=[],B=[];
  const pt=(t,o)=>[a[0]+dx*t+dy/l*o,a[1]+dy*t-dx/l*o],of=(t,k)=>k>=0?borde(P,t,1)*k:-borde(P,t,2)*k;
  for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N,z=lente?Math.sin(Math.PI*i/N)**.6:1;A.push(pt(t,of(t,u)));B.unshift(pt(t,lente?of(t,u)+(of(t,v)-of(t,u))*z:of(t,v)))}
  const r=lente||u!=1||v!=-1?0:1,R=p=>{const q=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])/2;return`A${n1(q)} ${n1(q)} 0 0 1 `},end=R([A[N],B[0]]),ini=R([B[N],A[0]]);
  return'M'+suave(A)+(r?end:'L')+suave(B)+(r?ini+`${n1(A[0][0])} ${n1(A[0][1])}`:'')+'Z'};
const pinta=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`;
/* Une varias partes con un solo contorno negro */
const junta=(L,w=4)=>`<path d="${L.map(x=>x[0]).join('')}" fill="${LINEA}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>`+L.map(x=>pinta(x[0],x[1])).join('');
const musculo=(d,c)=>pinta(d,c,`stroke="${LINEA}" stroke-width=".9" stroke-linejoin="round"`);
const hilo=(a,b,P,t,u,v,c=LINEA,w=1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,o=k=>k>=0?borde(P,t,1)*k:-borde(P,t,2)*k,p=k=>`${n1(a[0]+dx*t+dy/l*o(k))} ${n1(a[1]+dy*t-dx/l*o(k))}`;return`<path d="M${p(u)}L${p(v)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};
const puño=(m,c,f)=>`<circle cx="${n1(m[0])}" cy="${n1(m[1])}" r="${f?4.2:4.9}" fill="${c}" stroke="${LINEA}" stroke-width="2"/>`;
const equipo=(q,m,o)=>{const[x,y]=m.map(n1),K=`stroke="${LINEA}" stroke-width="2"`;
  if(q=='barra')return`<circle cx="${x}" cy="${y}" r="14" fill="#35313a" ${K}/><circle cx="${x}" cy="${y}" r="9.500" fill="none" stroke="#5c5663" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="#e9e6ec"/>`;
  if(q=='disco')return`<circle cx="${x}" cy="${y}" r="18" fill="#35313a" ${K}/><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#5c5663" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.500" fill="#e9e6ec"/>`;
  if(q=='manc')return`<path d="M${x-8} ${y}H${x+8}" stroke="#e9e6ec" stroke-width="3"/><rect x="${x-14}" y="${y-6.500}" width="8" height="13" rx="2" fill="#35313a" ${K}/><rect x="${x+6}" y="${y-6.500}" width="8" height="13" rx="2" fill="#35313a" ${K}/>`;
  if(q=='mochila')return`<path d="M${x-6} ${y+3}C${x-6} ${y-5} ${x+6} ${y-5} ${x+6} ${y+3}" stroke="${LINEA}" stroke-width="3" fill="none"/><rect x="${x-11}" y="${y+2}" width="22" height="25" rx="7" fill="#3f6fd1" ${K}/><rect x="${x-7}" y="${y+13}" width="14" height="9" rx="3" fill="#2f549f"/>`;
  if(q=='cable')return`<path d="M${o.c[0]} ${o.c[1]}L${x} ${y}" stroke="${LINEA}" stroke-width="2.200"/><circle cx="${x}" cy="${y}" r="4" fill="#e9e6ec"/>`;return''};
/* La app pone aquí cómo saber si dibuja hombre o mujer */
let SEXO=()=>'h';const quien=()=>SEXO()=='m'?'m':'h';
const cabezaLado=(H,k,s)=>`<g transform="translate(${n1(H[0])} ${n1(H[1])}) rotate(${n1(k)})">${s=='m'?`<path d="M-8 -5C-17 -8 -21 0 -18 11C-15 9 -12 5 -8 2Z" fill="${PELO}" stroke="${LINEA}" stroke-width="2" stroke-linejoin="round"/><path d="M-10 -5L-9 1" stroke="${BANDA}" stroke-width="2.600" stroke-linecap="round"/>`:''}<path d="M-6 10C-10 4 -9 -7 -4 -11C2 -14 9 -10 9.500 -3L11.800 1.500L9.500 3L9 8C7.500 11.500 3 11.500 1 10.500Z" fill="${PIEL}" stroke="${LINEA}" stroke-width="2.600" stroke-linejoin="round"/>${s=='m'?'':`<path d="M9.300 4L9 8C7.500 11.500 3 11.500 1 10.500L-4 8L-3 1C0 5 5 6 9.300 4Z" fill="#8b8691"/><path d="M-3.500 -3C-5.500 -3.500 -6 2 -3.500 2.500C-2 2 -2 -2.500 -3.500 -3Z" fill="${PIEL}" stroke="${LINEA}" stroke-width="1.200"/>`}<path d="M5.500 -1.500L8.500 -1.800" stroke="${LINEA}" stroke-width="1.500" stroke-linecap="round"/><path d="${s=='m'?'M10 -4C11 -14 -3 -17 -10 -10C-13.500 -4 -12 2 -7.500 5L-4.500 3L-1 -5C3 -5 7 -5 10 -4Z':'M10.500 -6C10 -15 -3 -16.500 -8.500 -10.500C-11.500 -6 -10 0 -7.500 4L-5.500 1L-5 -3L-1.500 -4L-1 -7.500C3 -7 7 -7 10.500 -6Z'}" fill="${PELO}" stroke="${LINEA}" stroke-width="1.500" stroke-linejoin="round"/></g>`;
const figura=(id,t,mus,sx=quien())=>{const o=POSE[id],M=m=>mus[m]?(mus[m]>=.85?F.mus:F.mus2):0,Q=PERF[sx],fem=sx=='m';
  const v=o.a.map((x,i)=>lerp(x,o.b[i],t)),sube=(o.alza||0)*Math.sin(Math.PI*t);v[6]-=sube;let s=o.p||'';const E=o.e||1;
  const pant=TELA,pant2='#151417';
  /* Brazo completo. f: el de atrás */
  const brazo=(g,f)=>{const p=f?SOMBRA:PIEL;let r=junta([[trozo(g[0],g[1],Q.bra),p],[trozo(g[1],g[2],Q.ant),p]]);if(f)return r+pinta(trozo(g[1],g[2],Q.ant,.78,.98),'#b87c1c')+puño(g[2],p,fem);
    r+=pinta(trozo(g[0],g[1],Q.bra,.05,1,-.25,-1),SOMBRA)+pinta(trozo(g[1],g[2],Q.ant,0,1,-.2,-1),SOMBRA);
    if(M('biceps'))r+=musculo(trozo(g[0],g[1],Q.bra,.26,.96,.98,-.25,1),M('biceps'));if(M('triceps'))r+=musculo(trozo(g[0],g[1],Q.bra,.24,.98,-.98,.2,1),M('triceps'));if(M('antebrazos'))r+=musculo(trozo(g[1],g[2],Q.ant,.04,.74,.9,-.8,1),M('antebrazos'));
    const h=trozo(g[0],g[1],Q.bra,0,.4,1,-1);r+=`<path d="${h}" fill="${M('hombros')||'none'}"${M('hombros')?` stroke="${LINEA}" stroke-width=".9"`:''}/>`+(M('hombros')?'':hilo(g[0],g[1],Q.bra,.4,.9,.1,'#8f8a95',1));
    return r+pinta(trozo(g[1],g[2],Q.ant,.78,.98),BANDA,`stroke="${LINEA}" stroke-width="1"`)+puño(g[2],PIEL,fem)};
  const zapato=(c,T,f)=>{const l=Math.hypot(...T)||1,a=[c[0]-T[0]*.1,c[1]+T[1]*.45],b=[c[0]+T[0]*(l-2)/l,c[1]+T[1]*.8];return seg2(a,b,LINEA,11)+seg2(a,b,f?'#aaa5ae':'#fff',7)};
  const pierna=(g,T,f,cad)=>{const c=f?pant2:pant;let r=zapato(g[2],T,f)+junta([[trozo(g[1],g[2],Q.pan),f?SOMBRA:PIEL],[trozo(g[0],g[1],Q.mus),c],...(cad?[[cad,c]]:[]),[trozo(g[1],g[2],Q.pan,0,.84),c]]);
    if(f)return r;r+=pinta(trozo(g[0],g[1],Q.mus,.12,.92,.72,.1,1),TELA2)+pinta(trozo(g[1],g[2],Q.pan,.1,.7,-.75,-.1,1),TELA2);
    if(M('cuadriceps'))r+=musculo(trozo(g[0],g[1],Q.mus,.1,.96,.97,-.1,1),M('cuadriceps'));if(M('femorales'))r+=musculo(trozo(g[0],g[1],Q.mus,.16,.97,-.97,.1,1),M('femorales'));if(M('pantorrillas'))r+=musculo(trozo(g[1],g[2],Q.pan,.05,.66,-.97,.2,1),M('pantorrillas'));return r};
  if(o.f){const cad=v[0],h=cad-44-v[5],hy=h,W=fem?.84:1,hx=17*(fem?.9:1);
    const br=z=>{const p=[100+hx*z,hy];const f=(w,hh)=>ik([100+17,w],hh,L.bra,L.ant,o.e||-1);let g;if(o.arco)g=f(o.a[0]-44,[100+o.a[1],o.a[2]]).map((x,i)=>giro(x,f(o.b[0]-44,[100+o.b[1],o.b[2]])[i],t));else g=f(hy,[100+v[1],v[2]]);if(z<0)g=g.map(x=>Math.PI-x);return huesos(p,g,L.bra,L.ant)};
    for(const z of[-1,1]){const c=[100+7*z,cad],g=huesos(c,ik(c,[100+v[3]*z,v[4]],L.mus,L.pan,-z),L.mus,L.pan),f=[g[2][0]+3*z,g[2][1]+(o.aire?6:4)];
      s+=seg2(g[2],f,LINEA,12)+seg2(g[2],f,'#fff',8)+junta([[trozo(g[1],g[2],Q.pan),PIEL],[trozo(g[0],g[1],Q.mus),pant],[trozo(g[1],g[2],Q.pan,0,.84),pant]])+pinta(trozo(g[0],g[1],Q.mus,.15,.9,.6,-.1,1),TELA2)}
    const X=(d)=>100+d*W,c=fem?10.500:12.500;
    const tor=`M${n1(X(-19))} ${n1(hy-3)}C${n1(X(-10))} ${n1(hy-8)} ${n1(X(10))} ${n1(hy-8)} ${n1(X(19))} ${n1(hy-3)}C${n1(X(21))} ${n1(hy+10)} ${n1(X(17))} ${n1(hy+20)} ${n1(100+c)} ${n1(cad-12)}C${n1(100+c)} ${n1(cad-5)} 115 ${n1(cad-2)} 115.500 ${n1(cad+5)}H84.500C85 ${n1(cad-2)} ${n1(100-c)} ${n1(cad-5)} ${n1(100-c)} ${n1(cad-12)}C${n1(X(-17))} ${n1(hy+20)} ${n1(X(-21))} ${n1(hy+10)} ${n1(X(-19))} ${n1(hy-3)}Z`;
    const cin=cad-7,sh=`M${n1(100-c-1)} ${n1(cin)}H${n1(100+c+1)}C114 ${n1(cad-4)} 115.500 ${n1(cad)} 115.500 ${n1(cad+6)}H84.500C84.500 ${n1(cad)} 86 ${n1(cad-4)} ${n1(100-c-1)} ${n1(cin)}Z`;
    s+=seg2([100,hy-14],[100,hy],LINEA,fem?11:14)+`<path d="${tor}" fill="${PIEL}" stroke="${LINEA}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`+seg2([100,hy-13],[100,hy-1],o.esp?PIEL:SOMBRA,fem?7:10)+
      `<path d="M${n1(X(20))} ${n1(hy+4)}C${n1(X(19))} ${n1(hy+16)} ${n1(X(15))} ${n1(hy+22)} ${n1(99+c)} ${n1(cin)}H${n1(94+c)}C${n1(X(9))} ${n1(hy+24)} ${n1(X(14))} ${n1(hy+14)} ${n1(X(20))} ${n1(hy+4)}Z" fill="${SOMBRA}"/>`;
    if(fem)s+=`<path d="M${n1(X(-15))} ${n1(hy-4)}H${n1(X(-9))}C${n1(X(-7))} ${n1(hy+4)} ${n1(X(7))} ${n1(hy+4)} ${n1(X(9))} ${n1(hy-4)}H${n1(X(15))}L${n1(X(19))} ${n1(hy+8)}L${n1(X(17))} ${n1(hy+17)}C106 ${n1(hy+20)} 94 ${n1(hy+20)} ${n1(X(-17))} ${n1(hy+17)}L${n1(X(-19))} ${n1(hy+8)}Z" fill="${TELA}" stroke="${LINEA}" stroke-width="1.500" stroke-linejoin="round"/>`;
    for(const z of[-1,1]){const x=d=>n1(X(d*z));
      if(M('espalda')&&o.esp)s+=musculo(`M${x(18)} ${n1(hy+3)}C${x(20)} ${n1(hy+12)} ${x(16)} ${n1(hy+22)} ${x(9)} ${n1(cin-3)}C${x(4)} ${n1(cin-6)} ${x(2)} ${n1(hy+16)} ${x(4)} ${n1(hy+10)}C${x(9)} ${n1(hy+10)} ${x(14)} ${n1(hy+7)} ${x(18)} ${n1(hy+3)}Z`,M('espalda'));
      if(M('trapecio'))s+=musculo(`M${x(1)} ${n1(hy-10)}C${x(6)} ${n1(hy-7)} ${x(11)} ${n1(hy-5)} ${x(17)} ${n1(hy-3)}C${x(11)} ${n1(hy+1)} ${x(5)} ${n1(hy+3)} ${x(1)} ${n1(hy+4)}Z`,M('trapecio'));
      if(!o.esp&&!fem)s+=`<path d="M${x(2)} ${n1(hy+14)}C${x(8)} ${n1(hy+17)} ${x(14)} ${n1(hy+14)} ${x(16)} ${n1(hy+8)}" fill="none" stroke="${LINEA}" stroke-width="1.600" stroke-linecap="round"/>`}
    s+=(o.esp?`<path d="M100 ${n1(hy)}V${n1(cin-3)}"`:`<path d="M100 ${n1(hy+(fem?20:6))}V${n1(cin-2)}M95 ${n1(hy+22)}L98 ${n1(hy+23)}M105 ${n1(hy+22)}L102 ${n1(hy+23)}M95 ${n1(hy+28)}H98M105 ${n1(hy+28)}H102"`)+` stroke="#77727d" stroke-width="1.300" stroke-linecap="round" fill="none"/>`+
      pinta(sh,pant,`stroke="${LINEA}" stroke-width="2"`)+`<path d="M${n1(99-c)} ${n1(cin+1)}H${n1(101+c)}" stroke="${BANDA}" stroke-width="3"/>`;
    const caraF=o.esp?'':`<path d="M8.500 -4C9 4 5 11 0 11.500C3 6 4 -2 2 -9Z" fill="${SOMBRA}"/>${fem?'':`<path d="M-8.500 2C-7 9 -4 11.500 0 11.500C4 11.500 7 9 8.500 2C5 6 -5 6 -8.500 2Z" fill="#8b8691"/>`}<path d="M-5 -1H-2.500M2.500 -1H5" stroke="${LINEA}" stroke-width="1.500" stroke-linecap="round"/>`;
    s+=`<g transform="translate(100 ${n1(hy-19)})"><path d="M0 -11C7 -11 9 -5 8.500 1C8 7 4 11.500 0 11.500C-4 11.500 -8 7 -8.500 1C-9 -5 -7 -11 0 -11Z" fill="${PIEL}" stroke="${LINEA}" stroke-width="3.500" paint-order="stroke"/>${caraF}<path d="${o.esp?(fem?'M0 -14C-10 -14 -11 -5 -9 2C-7 7 -4 8 -3 9C-4 16 -2 22 0 25C2 22 4 16 3 9C4 8 7 7 9 2C11 -5 10 -14 0 -14Z':'M0 -14C-10 -14 -11 -5 -9 2C-7 8 7 8 9 2C11 -5 10 -14 0 -14Z'):fem?'M0 -14C-10 -14 -11.500 -5 -10 5C-8.500 1 -7 -4 -2 -7C3 -4 8 -3 10 5C11.500 -5 10 -14 0 -14Z':'M-9.300 -1C-12 -10 -6 -14.500 1 -14.500C9 -14.500 11.500 -8 9.300 -1C8.500 -4 7.500 -6 6.500 -8C2 -6.500 -4 -7 -6.500 -8C-8 -6 -9 -4 -9.300 -1Z'}" fill="${PELO}" stroke="${LINEA}" stroke-width="1.500"/></g>`;
    for(const z of[-1,1]){const g=br(z);if(o.q=='cable')s+=equipo('cable',g[2],o);s+=o.q&&o.q!='cable'?equipo(o.q,g[2],o)+brazo(g):brazo(g)}
    return s}
  const C=[v[0],v[1]],H=hombroDe(v);const ang=(i,p,l1,l2,sg,arc)=>{if(!arc)return ik(p(v),[v[i],v[i+1]],l1,l2,sg);const f=c=>ik(p(c),[c[i],c[i+1]],l1,l2,sg),x=f(o.a),y=f(o.b);return x.map((z,k)=>giro(z,y[k],t))};
  const br=huesos(H,ang(3,hombroDe,L.bra,L.ant,E,o.arco=='b'),L.bra,L.ant),pi=huesos(C,ang(5,c=>c,L.mus,L.pan,-1,o.arco=='p'),L.mus,L.pan);
  const T1=o.t||PIE,T2=o.t2||T1,T=[lerp(T1[0],T2[0],t),lerp(T1[1],T2[1],t)],mover=(g,x,y)=>g.map(q=>[q[0]+x,q[1]+y]);
  const g2=o.l2?huesos(C,ik(C,o.l2b?o.l2.map((x,i)=>lerp(x,o.l2b[i],t)-(i?sube:0)):o.l2,L.mus,L.pan,-1),L.mus,L.pan):mover(pi,5,-1);
  s+=brazo(mover(br,5,-1),1)+pierna(g2,o.l2?o.t2b:T,1);
  if(o.q=='plat')s+=seg2([pi[2][0]-8,pi[2][1]-16],[pi[2][0]+16,pi[2][1]+8],LINEA,9)+seg2([pi[2][0]-8,pi[2][1]-16],[pi[2][0]+16,pi[2][1]+8],'#6c6672',5);
  if(o.q=='disco'&&E<0)s+=equipo('disco',br[2],o);
  const k=v[2]+lerp(o.hd||0,o.hd2??(o.hd||0),t),kr=k*Math.PI/180,cu=[H[0]+11*Math.sin(kr),H[1]-11*Math.cos(kr)];
  s+=seg2(H,cu,LINEA,fem?11:14)+`<path d="${trozo(C,H,Q.tor)}" fill="${PIEL}" stroke="${LINEA}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`+seg2(H,cu,SOMBRA,fem?7:10)+pinta(trozo(C,H,Q.tor,.1,1,-.3,-1),SOMBRA);
  if(fem)s+=pinta(trozo(C,H,Q.tor,.58,.9),TELA,`stroke="${LINEA}" stroke-width="1.500"`)+pinta(trozo(C,H,Q.tor,.62,.86,.85,.35,1),TELA2);
  else s+=hilo(C,H,Q.tor,.64,.95,.1,LINEA,1.600);
  if(M('abdomen'))s+=musculo(trozo(C,H,Q.tor,.16,.6,.97,-.05,1),M('abdomen'));
  for(const a of[.27,.38,.49])s+=hilo(C,H,Q.tor,a,.9,.3,M('abdomen')?LINEA:'#8f8a95',1.100);
  if(M('pecho'))s+=musculo(trozo(C,H,Q.tor,.62,1.02,.97,-.05,1),M('pecho'));if(M('espalda'))s+=musculo(trozo(C,H,Q.tor,.26,.94,-.97,.05,1),M('espalda'));if(M('trapecio'))s+=musculo(trozo(C,H,Q.tor,.8,1.08,-.97,.2,1),M('trapecio'));
  const cad=trozo(C,H,Q.tor,-.12,.12);s+=pinta(trozo(C,H,Q.tor,.08,.2),BANDA,`stroke="${LINEA}" stroke-width="1.500"`)+pierna(pi,T,0,cad);
  if(M('gluteos'))s+=musculo(trozo(C,H,Q.tor,-.12,.13,-.97,.2,1),M('gluteos'));
  s+=cabezaLado([H[0]+20*Math.sin(kr),H[1]-20*Math.cos(kr)],k,sx);
  if(o.q=='cadera')s+=equipo('disco',[C[0]-1,C[1]-10],o);
  if(o.q=='rodillo'){const z=o.t2[1]<-10?1:-1;const dx=pi[2][0]-pi[1][0],dy=pi[2][1]-pi[1][1];s+=`<circle cx="${n1(pi[2][0]+z*dy/32*9-dx*.12)}" cy="${n1(pi[2][1]-z*dx/32*9-dy*.12)}" r="6" fill="#35313a" stroke="${LINEA}" stroke-width="2"/>`}
  if(o.q=='disco'&&E>0||o.q=='barra'||o.q=='manc'||o.q=='mochila'||o.q=='cable')s+=equipo(o.q,br[2],o);
  return s+brazo(br)};
/* Ejercicios de piso: el cuadro grande se recorta para no dejar aire arriba */
const BAJO=['banca','bancadb','curlpierna','hipthrust','flexiones','pike','plancha','crunch','puente','curldesl','elevpier','bicicleta','escalador','barquito','superman'];
const cuadro=(id,t,mus,label)=>`<svg viewBox="${BAJO.includes(id)?label?'6 24 188 118':'6 6 188 188':'6 -44 188 186'}"${label&&BAJO.includes(id)?' class="bajo"':''} ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${PISO}<g>${figura(id,t,mus)}</g></svg>`;
