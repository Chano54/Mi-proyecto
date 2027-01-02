/* Paquetes rápidos: ejercicios ya armados por zona y nivel. on/off: segundos de ejercicio y descanso. v: vueltas */
const NIVEL=['Fácil','Medio','Difícil'],SALTOS=['jacks','rodillas','sentsalto','escalador'];
const ZONA={abdomen:['Abdomen','Zona media firme','elevpier'],brazos:['Pecho y brazos','Empuje con tu propio peso','flexiones'],piernas:['Piernas y glúteos','Fuerza de la cintura para abajo','sentlibre'],espalda:['Espalda y postura','Para los que pasan horas sentados','superman'],grasa:['Quemar grasa','Sube tu pulso y suda','jacks'],todo:['Todo el cuerpo','Un poco de todo','escalador']};
const PACK={
abdomen0:[30,20,2,['crunch','plancha','bicicleta','elevpier']],
abdomen1:[40,15,2,['crunch','elevpier','plancha','bicicleta','barquito']],
abdomen2:[45,15,3,['elevpier','bicicleta','barquito','escalador','crunch','plancha']],
brazos0:[30,30,2,['flexiones','plancha','fondosb','superman']],
brazos1:[40,20,2,['flexiones','fondosb','pike','plancha','escalador']],
brazos2:[45,15,3,['flexiones','pike','fondosb','escalador','plancha']],
piernas0:[30,20,2,['sentlibre','puente','zancadas','talones']],
piernas1:[40,20,2,['sentlibre','zancadas','puente','talones','sentsalto']],
piernas2:[45,15,3,['sentsalto','zancadas','puente','sentlibre','talones']],
espalda0:[30,20,2,['superman','puente','plancha']],
espalda1:[40,20,2,['superman','puente','elevpier','plancha']],
espalda2:[45,15,3,['superman','puente','plancha','bicicleta','barquito']],
grasa0:[30,20,2,['sentlibre','puente','zancadas','plancha','talones']],
grasa1:[40,20,2,['jacks','sentlibre','escalador','rodillas','zancadas','plancha']],
grasa2:[45,15,3,['sentsalto','escalador','jacks','rodillas','zancadas','flexiones']],
todo0:[30,20,2,['sentlibre','flexiones','puente','crunch','superman']],
todo1:[40,20,2,['flexiones','sentlibre','superman','zancadas','bicicleta','plancha']],
todo2:[45,15,3,['flexiones','sentsalto','superman','fondosb','zancadas','escalador','elevpier']]
};
for(const k in PACK){const[on,off,v,ex]=PACK[k];PACK[k]={z:k.slice(0,-1),n:+k.slice(-1),on,off,v,ex}}
/* 10 segundos para prepararse, y el último ejercicio no lleva descanso */
const minutos=p=>Math.round((10+p.v*p.ex.length*(p.on+p.off)-p.off)/60);
