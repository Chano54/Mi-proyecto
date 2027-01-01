/* Calentamiento y estiramiento: 6 movimientos de 30 segundos, sin equipo. Se dibujan con la misma figura de los ejercicios.
   m: lo que trabaja. ll: un lado y luego el otro, se cambia a la mitad */
Object.assign(POSE,{
c_marcha:{a:[100,68,0,120,52,100,132],b:[100,68,0,92,66,116,108],l2:[116,108],l2b:[100,132],t:PIE,t2b:PIE},
c_brazos:{f:1,a:[68,24,66,9,132,0],b:[68,12,-46,9,132,0],arco:'b'},
c_cadera:{a:[100,68,0,112,62,100,132],b:[84,73,72,118,100,100,132]},
c_senta:{a:[98,69,2,120,40,100,132],b:[82,90,28,138,60,100,132]},
c_lados:{f:1,a:[68,20,70,9,132,0],b:[72,40,2,34,130,0],arco:'b'},
c_talon:{a:[100,68,0,116,50,100,132],b:[100,68,0,96,64,80,104],l2:[80,104],l2b:[100,132],t:PIE,t2:[-6,11],t2b:PIE},
e_panto:{a:[94,76,20,148,42,114,132],b:[97,77,20,148,44,114,132],l2:[62,128],l2b:[62,128],t2b:PIEP,t:PIE,p:'<path d="M153 -30V141" stroke="#4b4652" stroke-width="7"/>'},
e_cuadri:{a:[100,68,2,84,68,84,66],b:[100,68,-2,84,66,84,64],l2:[100,132],l2b:[100,132],t:[-10,-6],t2b:PIE},
e_isquios:{a:[86,70,96,112,112,100,132],b:[85,70,106,110,120,100,132],hd:12},
e_flexor:{a:[92,98,0,116,100,126,132],b:[98,102,-4,120,102,126,132],l2:[38,130],l2b:[38,130],t2b:[-12,3]},
e_nino:{a:[70,112,98,160,132,62,131],b:[67,113,101,158,132,62,131],t:[-12,3],hd:14},
e_cobra:{a:[92,127,52,132,133,30,130],b:[92,126,42,130,133,30,130],t:[-12,3]},
e_arriba:{f:1,a:[68,8,-46,9,132,0],b:[64,6,-46,9,132,0],e:1},
e_pecho:{f:1,a:[68,42,2,9,132,0],b:[68,40,-12,9,132,0]}
});
BAJO.push('e_nino','e_cobra');
const MOV={
c_marcha:{n:'Marcha en el sitio',x:'Sube una rodilla y luego la otra, sin saltar.',m:{cuadriceps:.9,gluteos:.5}},
c_brazos:{n:'Círculos con los brazos',x:'Sube los brazos por los lados y bájalos despacio.',m:{hombros:.9,trapecio:.5}},
c_cadera:{n:'Bisagra de cadera',x:'Lleva la cadera hacia atrás con la espalda recta y vuelve.',m:{femorales:.9,gluteos:.6}},
c_senta:{n:'Media sentadilla',x:'Baja solo hasta la mitad, suave.',m:{cuadriceps:.9,gluteos:.6}},
c_lados:{n:'Abre y cierra',x:'Un paso al costado y los brazos hasta los hombros. Sin saltar.',m:{hombros:.9,gluteos:.5}},
c_talon:{n:'Talón atrás',x:'Lleva un talón hacia el glúteo y luego el otro.',m:{femorales:.9,cuadriceps:.5}},
e_panto:{n:'Pantorrilla en la pared',x:'Empuja la pared con el talón de atrás pegado al piso.',m:{pantorrillas:.9},ll:1},
e_cuadri:{n:'Muslo de pie',x:'Lleva el talón al glúteo y junta las rodillas. Si te mueves, apóyate en la pared.',m:{cuadriceps:.9},ll:1},
e_isquios:{n:'Manos hacia los pies',x:'Baja hasta donde llegues, con las rodillas un poco sueltas.',m:{femorales:.9,espalda:.5}},
e_flexor:{n:'Zancada larga',x:'Una rodilla en el piso. Empuja la cadera hacia adelante.',m:{cuadriceps:.9,gluteos:.5},ll:1},
e_nino:{n:'Postura del niño',x:'Siéntate en tus talones y estira los brazos adelante.',m:{espalda:.9,hombros:.5}},
e_cobra:{n:'Cobra',x:'Boca abajo, sube el pecho con las manos. La cadera no se despega.',m:{abdomen:.9,pecho:.5}},
e_arriba:{n:'Brazos al techo',x:'Estírate hacia arriba como si quisieras tocar el techo.',m:{espalda:.9,triceps:.5}},
e_pecho:{n:'Pecho abierto',x:'Abre los brazos y llévalos un poco hacia atrás.',m:{pecho:.9,hombros:.5,biceps:.5}}
};
/* Elige los 6 que más tienen que ver con lo que vas a entrenar o acabas de entrenar, y respeta el orden */
const suaves=(tipo,mus)=>{const K=Object.keys(MOV).filter(k=>k.startsWith(tipo+'_')),v=k=>Object.keys(MOV[k].m).reduce((a,m)=>a+(mus[m]||0)*MOV[k].m[m],0);
 const S=new Set(K.slice().sort((a,b)=>v(b)-v(a)).slice(0,6));return K.filter(k=>S.has(k))};
