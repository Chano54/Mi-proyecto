/* Entrada de la app: preguntas que se hacen la primera vez. Cada opción: [valor, texto, detalle, ícono] */
const IC={musica:'M9 18V5l10-2v12M9 18a3 3 0 11-6 0 3 3 0 016 0zM19 15a3 3 0 11-6 0 3 3 0 016 0z',video:'M4 5h16v14H4zM10 9l5 3-5 3z',foto:'M4 7h4l2-3h4l2 3h4v13H4zM12 17a4 4 0 100-8 4 4 0 000 8z',gente:'M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2 20c.5-4 3-6 7-6s6.500 2 7 6M16 4.500a3.500 3.500 0 010 6.500M18 14.500c2.500.8 3.700 2.700 4 5.500',lupa:'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5',mas:'M5 12h.01M12 12h.01M19 12h.01',baja:'M4 6l6 6 4-4 6 9M20 11v6h-6',brazo:'M4 20c0-8 1-13 4-16l4 1-1 4H9c0 2 1 3 2 4 3-3 9-2 9 3 0 3-3 4-6 4z',pesa:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',uno:'M5 20v-5',dos:'M5 20v-5M12 20v-9',tres:'M5 20v-5M12 20v-9M19 20V5',casa:'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',reloj:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',duda:'M9 9a3 3 0 116 0c0 2-3 2-3 5M12 18h.01',sueno:'M5 5h7l-7 8h7M14 12h5l-5 7h5',cara:'M12 21a9 9 0 100-18 9 9 0 000 18zM9 10h.01M15 10h.01M9 16c2-1.500 4-1.500 6 0'};
const PREG=[
{k:'src',t:'¿Cómo nos conociste?',o:[['tiktok','TikTok','','musica'],['instagram','Instagram','','foto'],['youtube','YouTube','','video'],['amigo','Un amigo o familiar','','gente'],['buscador','Buscando en internet','','lupa'],['otro','Otro','','mas']]},
{k:'goal',t:'¿Qué quieres lograr?',o:[['bajar','Bajar de peso','Perder grasa sin perder músculo','baja'],['musculo','Ganar músculo','Verte más grande y marcado','brazo'],['fuerza','Ganar fuerza','Levantar más peso cada mes','pesa']]},
{k:'exp',t:'¿Cuánto llevas entrenando?',s:'Así decido cuántas series ponerte.',o:[['cero','Recién empiezo','2 series por ejercicio','uno'],['medio','Unos meses','3 series por ejercicio','dos'],['pro','Más de un año','4 series por ejercicio','tres']]},
{k:'place',t:'¿Dónde vas a entrenar?',s:'Puedes cambiarlo cuando quieras.',o:[['casa','En casa','Con tu cuerpo, una silla y una mochila','casa'],['gym','En el gimnasio','Con barras, mancuernas y máquinas','pesa']]},
{k:'days',t:'¿Cuántos días por semana?',s:'Mejor pocos y que los cumplas.',o:[[2,'2 días','Para agarrar el hábito'],[3,'3 días','Lo ideal para la mayoría'],[4,'4 días','Para avanzar más rápido'],[5,'5 días','Si ya tienes experiencia']]},
{k:'freno',t:'¿Qué es lo que más te frena?',o:[['tiempo','Tengo poco tiempo','','reloj'],['nose','No sé qué ejercicios hacer','','duda'],['aburre','Me aburro y lo dejo','','sueno'],['pena','Me da vergüenza empezar','','cara']]},
{k:'name',t:'¿Cómo te llamas?',s:'Así te voy a saludar.'},
{k:'sex',t:'¿Con qué tabla de fuerza te medimos?',s:'Los límites de cada rango son distintos.',o:[['h','Hombre'],['m','Mujer']]},
{k:'cuerpo',t:'Tu peso y tu talla',s:'Tu rango compara tu fuerza con tu peso.'},
{k:'target',t:'¿A qué peso quieres llegar?'},
{k:'reto',t:'¿Cuántas flexiones seguidas te salen?',s:'Con esto sale tu primer rango. Si puedes, haz la prueba ahora.'},
{k:'rango'},
{k:'plan'}
];
const FRENO={tiempo:'Como tienes poco tiempo, tus rutinas son de solo 4 ejercicios.',nose:'No tienes que saber nada: cada ejercicio trae su animación y sus pasos.',aburre:'Para que no lo dejes, cada marca te acerca al siguiente rango.',pena:'Todos empezamos en Bronce. Ve a tu ritmo, aquí nadie te mira.'};
const LOGO='<svg class="logo" viewBox="0 0 38 42" aria-hidden="true"><path class="l1" d="M19 1 36 11 19 21 2 11z" fill="#efb92f"/><path class="l2" d="M2 11 19 21v20L2 31z" fill="#e6385a"/><path class="l3" d="M36 11 19 21v20l17-10z" fill="#861630"/></svg>';
/* Gema en bruto que la persona forja a golpes: de piedra a gema en 3 golpes */
const FORJADO=[['#5d5863','#48434e','#36323b'],['#a5552a','#7c3518','#54200d'],['#f07a2c','#c9431c','#8a2412'],['#efb92f','#e6385a','#861630']];
const gemaForja=n=>{const c=FORJADO[n];return `<svg class="logo" viewBox="0 0 38 42" aria-hidden="true"><path d="${n?'M19 1 36 11 19 21 2 11z':'M17 3 33 9 21 20 4 13z'}" fill="${c[0]}"/><path d="${n>1?'M2 11 19 21v20L2 31z':'M4 13 21 20 18 38 2 29z'}" fill="${c[1]}"/><path d="${n>1?'M36 11 19 21v20l17-10z':'M33 9 21 20 18 38 35 30z'}" fill="${c[2]}"/></svg>`};
const MARTILLO='<svg id="mart" viewBox="0 0 80 80" aria-hidden="true"><path d="M34 40 70 76" stroke="#8b5a35" stroke-width="8" stroke-linecap="round"/><path d="M8 40 40 8l14 14-32 32z" fill="#b9b3bf"/><path d="M8 40 40 8l5 5-32 32z" fill="#e6e1ea"/></svg>';
