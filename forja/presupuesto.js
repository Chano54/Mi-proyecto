/* Comer con un presupuesto: arma el menú del día o de la semana con lo que la persona puede gastar y lo que ya tiene en su cocina.
   Todo se calcula en el celular. */
const Presu=(()=>{
  /* Precios de la web de plazaVea (Perú), en soles. Para actualizarlos: cambiar los precios y FECHA.
     id (también es su foto) | español | inglés | grupo | gramos de lo que se compra | precio de eso | s: se vende suelto, u: por unidad | gramos por unidad */
  const FECHA=[2027,0,1];
  const ART={};`arroz|Arroz|Rice|d|750|4.3
fideos|Fideos|Pasta|d|500|2.5
avena|Avena|Oats|d|500|4.9
quinua|Quinua|Quinoa|d|500|7.2
pan|Pan francés|Bread rolls|d|40|.34|u|40
panmolde|Pan de molde|Sandwich bread|d|500|7.5
panint|Pan integral|Whole wheat bread|d|500|7.6
torttrigo|Tortillas de trigo|Flour tortillas|d|260|8.4
tortmaiz|Tortillas de maíz|Corn tortillas|d|255|8.7
lenteja|Lentejas|Lentils|d|500|4.2
frejol|Frejoles|Beans|d|500|6.9
garbanzo|Garbanzos|Chickpeas|d|500|4.5
aceite|Aceite|Oil|d|828|5.7
azucar|Azúcar|Sugar|d|1000|4.2
harina|Harina de trigo|Wheat flour|d|1000|4
atun|Atún en lata|Canned tuna|d|100|4.3|u|100
sillao|Sillao|Soy sauce|d|250|2.2
mani|Maní|Peanuts|d|200|5.5
mantemani|Mantequilla de maní|Peanut butter|d|410|18.9
pecana|Pecanas|Pecans|d|100|13
mayonesa|Mayonesa|Mayonnaise|d|190|6.2
aceituna|Aceitunas|Olives|d|250|7.19
gallsoda|Galletas de soda|Crackers|d|170|2.99
miel|Miel|Honey|d|200|9.5
aji|Pasta de ají amarillo|Yellow chili paste|d|240|4
huevo|Huevos|Eggs|p|400|6.49|u|50
pollo|Pechuga de pollo|Chicken breast|p|100|2.19|s
pierna|Pierna de pollo|Chicken legs|p|100|1.3|s
res|Carne de res|Beef|p|100|4.29|s
molida|Carne molida|Ground beef|p|100|2.25|s
pescado|Filete de pescado|Fish fillet|p|100|1.49|s
leche|Leche entera|Whole milk|l|975|5.8
lechedes|Leche descremada|Skim milk|l|975|5.9
lecheev|Leche evaporada|Evaporated milk|l|410|4
yogurgr|Yogur griego|Greek yogurt|l|1000|13.5
yogur|Yogur natural|Plain yogurt|l|946|5.7
queso|Queso fresco|Fresh cheese|l|100|3.59|s
quesoam|Queso en tajadas|Sliced cheese|l|180|9.9
mantequilla|Mantequilla|Butter|l|100|6.5
papa|Papa|Potatoes|v|100|.65|s
camote|Camote|Sweet potatoes|v|100|.38|s
choclo|Choclo|Corn|v|120|4.99|u|120
cebolla|Cebolla|Onions|v|100|.58|s
tomate|Tomate|Tomatoes|v|100|.62|s
zanahoria|Zanahoria|Carrots|v|100|.98|s
zapallo|Zapallo|Squash|v|100|.61|s
arveja|Arvejas|Green peas|v|100|1.25|s
lechuga|Lechuga|Lettuce|v|250|3.8|u|250
espinaca|Espinaca|Spinach|v|350|5.9
brocoli|Brócoli|Broccoli|v|100|.88|s
pimiento|Pimiento|Bell pepper|v|100|1.33|s
limon|Limón|Limes|f|100|.47|s
palta|Palta|Avocados|f|100|1.09|s
platano|Plátano|Bananas|f|100|.38|s
manzana|Manzana|Apples|f|100|.58|s
mandarina|Mandarina|Mandarins|f|100|.5|s`.split('\n').forEach(l=>{const[i,n,en,g,gr,p,t,u]=l.split('|');ART[i]={i,n,en,g,gr:+gr,p:+p,t:t||'',u:+u||0};Idioma.mete(n,en)});
  /* Paquetes más grandes, que salen más baratos: [gramos, cuántas veces cuesta el chico] */
  const GRANDE={huevo:[[1500,17.5/6.49],[750,9.3/6.49]]};
  const GRU={d:'Despensa',p:'Carnes y huevos',l:'Lácteos',v:'Verduras',f:'Frutas'};
  /* De lo que va en el plato a lo que se compra: el arroz crece al cocinarse, la carne se encoge, la fruta tiene cáscara */
  const RAW={arroz:.37,fideos:.43,quinua:.36,lenteja:.4,frejol:.4,garbanzo:.42,pollo:1.33,pierna:1.8,res:1.4,molida:1.35,pescado:1.25,papa:1.1,camote:1.15,zapallo:1.25,cebolla:1.1,zanahoria:1.1,brocoli:1.3,limon:2.5,palta:1.4,platano:1.5,mandarina:1.35,huevo:1};
  const OTRO={papafrita:['papa',2],platfrito:['platano',1.6],huevofr:['huevo',1.08],clara:['huevo',1.5]};
  const compra=a=>OTRO[a]||(ART[a]?[a,RAW[a]||1]:null);
  /* País: [símbolo, unidades por dólar, nivel de precios de la comida (Banco Mundial, 2021, mundo = 100), redondeo].
     Cambio del 1 de enero de 2027. Sin nivel: no hay datos de ese país. */
  const PEN=3.5027,NIV=89.4,PAIS={PE:['S/',PEN,NIV,.01],MX:['$',20.02,100.2,.5],CO:['$',3465,78.5,50],CL:['$',1024,124.9,10],AR:['$',1629,81.7,10],BO:['Bs',11.71,68.9,.1],EC:['$',1,99.5,.01],PY:['₲',6209,79.2,100],UY:['$',41.4,139.4,1],CR:['₡',445.8,124.5,5],DO:['RD$',61.29,91.6,1],GT:['Q',7.664,91.9,.05],HN:['L',26.84,94,.1],NI:['C$',36.79,80.7,.1],PA:['$',1,108.6,.01],SV:['$',1,88.3,.01],GQ:['FCFA',620.5,133.9,5],ES:['€',.9459,114.5,.01],US:['$',1,116.5,.01],PR:['$',1,116.5,.01],GB:['£',.7877,110.7,.01],IE:['€',.9459,139.9,.01],CA:['$',1.444,145.8,.01],AU:['$',1.543,148.3,.01],NZ:['$',1.876,140,.01]},
    LEJOS=['US$',1,0,.01],de=c=>PAIS[c]||LEJOS,hay=c=>!!PAIS[c];
  const red=(x,r)=>Math.max(r,Math.round(x/r)*r);
  /* Precio de un paquete (o de 100 g, o de una unidad) en la moneda del país. px: los que corrigió la persona */
  const precio=(i,c,px)=>{if(px&&px[i]>0)return px[i];const[,f,n,r]=de(c),a=ART[i];return c=='PE'?a.p:red(a.p/PEN*f*(n||95)/NIV,r)};
  const plata=(x,c)=>{const[s,,,r]=de(c),d=r>=1?0:2;return s+(s.length>1&&!/\$$/.test(s)?' ':'')+(Math.round(x*100)/100).toLocaleString(Idioma.act=='en'?'en-US':['CO','CL','AR','PY','UY','ES','BO','EC','CR'].includes(c)?'de-DE':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d})};
  /* Qué se puede servir en cada momento */
  const LISTA={d:['r1','r2','r3','r14','panpalta','panhuevo','panqueso','avenaleche'],a:['r6','r7','r8','r9','r10','r11','r12','r13','ajigallina','arrozpollo','tallverdes','tallrojos','tallsalt','lentejas','frejoles','chaufa','huancaina','estofado','tacutacu','escabeche','caldo','aguadito','enscesar','tacos','burrito','bolonesa','locro'],c:['r2','r3','r7','r8','r10','r11','r12','r13','tallrojos','tallsalt','lentejas','chaufa','huancaina','estofado','caldo','aguadito','minuta','enscesar','tacos','burrito','bolonesa','locro','panpollo','quesadilla','arrozpollo'],s:['r14','r15','r16','platano','manzana','mandarina','yogur','panqueso','panpalta','huevo']};
  const ings=i=>ALIM[i]?[[i,100]]:PLATO[i].ing,base=i=>ALIM[i]?100:Comida.peso(PLATO[i].ing);
  const sirve=(i,c)=>ings(i).every(([a])=>compra(a))&&(c=='PE'||!ings(i).some(([a])=>a=='aji'));
  const tipo=k=>k.length>1?'s':k,opciones=(k,c)=>LISTA[tipo(k)].filter(i=>sirve(i,c));
  /* Gramos del plato para llegar a las calorías de ese momento, sin porciones absurdas */
  const porcion=(i,kcal)=>{const v=Comida.ver(i),f=Math.max(.6,Math.min(ALIM[i]?2:1.8,kcal/(v.k*v.gr/100)));return Math.round(v.gr*f/5)*5};
  /* Lo que hay que comprar: suma todo, quita lo que ya tiene y redondea a paquetes enteros */
  const lista=(M,ten,c,px)=>{const N={};for(const D of M)for(const x of D){const b=base(x.i);for(const[a,g]of ings(x.i)){const[t,f]=compra(a);N[t]=(N[t]||0)+g*x.w/b*f}}
    return Object.keys(ART).filter(i=>N[i]&&!ten.includes(i)).map(i=>{const q=precio(i,c,px);let f=N[i]*.96,g=0,p=0;for(const[G,P]of GRANDE[i]||[])while(f>G*.55){f-=G;g+=G;p+=q*P}const n=f>0?Math.ceil(f/ART[i].gr):0;return{i,g:g+n*ART[i].gr,p:p+n*q}})};
  const total=L=>L.reduce((t,x)=>t+x.p,0);
  /* Mientras más baja, mejor: primero que alcance la plata, con un poco de sobra porque los precios se mueven, después que no se repita y que tenga proteína. ve: cuánto importa variar */
  const nota=(M,o,ve=1)=>{const c=total(lista(M,o.ten,o.c,o.px)),B=Math.max(o.v,.01);let s=Math.max(0,c-B*.96)/B*120+Math.min(c/B,1)*1.5,r=0;const V={};
    M.forEach((D,j)=>{let p=0;const H={};for(const x of D){const v=Comida.ver(x.i);p+=v.p*x.w/100;if(H[x.i])r+=4;H[x.i]=1;V[x.i]=(V[x.i]||0)+1;if(j&&M[j-1].some(y=>y.i==x.i&&y.k==x.k))r+=x.k.length>1?.1:.5}s+=Math.max(0,1-p/o.p)*3});
    for(const i in V)r+=(ALIM[i]?.03:.2)*(V[i]-1)**2;return s+r*ve};
  /* o: {v presupuesto, dias, ten lo que tiene, px precios corregidos, c país, O momentos del día, kc calorías de cada momento, p proteína del día} */
  const arma=o=>{const azar=L=>L[Math.floor(Math.random()*L.length)],P={};for(const k of o.O)P[k]=opciones(k,o.c).map(i=>({k,i,w:porcion(i,o.kc[k])}));
    /* Prueba menús al azar y se queda con los cambios que mejoran. ini: desde cuál parte */
    const busca=(ini,ve,n,cal)=>{let M=ini||Array.from({length:o.dias},()=>o.O.map(k=>azar(P[k]))),s=nota(M,o,ve),ms=s,mejor=M;
      for(let t=0;t<n;t++){const d=Math.floor(Math.random()*o.dias),j=Math.floor(Math.random()*o.O.length),N=M.map(x=>x.slice()),a=N[d][j],q=azar(P[o.O[j]]);
        if(Math.random()<.35)for(const D of N)D.forEach((x,h)=>{if(x.i==a.i){const y=P[x.k].find(z=>z.i==q.i);if(y)D[h]=y}});else N[d][j]=q;
        const z=nota(N,o,ve),T=cal*(1-t/n)**2;if(z<=s||Math.random()<Math.exp((s-z)/Math.max(T,.001))){s=z;M=N;if(s<ms){ms=s;mejor=M}}}
      return mejor};
    const n=o.dias>1?1400:400,cuesta=M=>total(lista(M,o.ten,o.c,o.px));
    let M=null,ms=1e9;for(let r=0;r<2;r++){const m=busca(null,1,n,3),s=nota(m,o);if(s<ms){ms=s;M=m}}
    /* No alcanza variando: que repita platos antes que pasarse */
    for(const[ve,ini]of[[.3,1],[.08,1],[.08,0],[.03,0],[.03,1],[.03,1]]){if(cuesta(M)<=o.v)break;const m=busca(ini?M:null,ve,n*1.5,ini?6:12);if(cuesta(m)<cuesta(M))M=m}
    return M.map(D=>D.map(x=>({...x})))};
  /* Cambia una comida por la que mejor calza, sin repetir las que ya se vieron */
  const cambia=(M,d,j,o,vistos)=>{const k=M[d][j].k,L=opciones(k,o.c).filter(i=>!vistos.includes(i)).map(i=>{const Q=M.map(x=>x.slice());Q[d][j]={k,i,w:porcion(i,o.kc[k])};return[nota(Q,o),Q[d][j]]}).sort((a,b)=>a[0]-b[0]);return L.length?L[0][1]:null};
  /* lb: en libras, para quien pesa en libras */
  const canti=(x,lb)=>{const a=ART[x.i];if(a.t=='u'||a.u){const n=Math.round(x.g/a.u);return n==1?'1 unidad':n+' unidades'}if(lb)return x.g<440?Math.max(1,Math.round(x.g/28.35))+' oz':Comida.r1(x.g/453.6)+' lb';return x.g>=1000?Comida.r1(x.g/1000)+' kg':x.g+' g'};
  /* Lo que se vende suelto se muestra por kilo o por libra. cadaF: por cuánto multiplicar el precio guardado */
  const cadaF=(i,lb)=>ART[i].t=='s'?lb?4.536:10:1,cada=(i,lb)=>ART[i].t=='s'?lb?'1 lb':'1 kg':canti({i,g:ART[i].gr},lb);
  /* Revisa lo que viene de una copia */
  const limpia=o=>{const A=x=>Array.isArray(x)?x:[],r={v:0,per:'s',ten:[],px:{},ok:[]};if(!o||typeof o!='object')return r;if(o.v>0&&o.v<1e9)r.v=+o.v;if(o.per=='d')r.per='d';r.ten=[...new Set(A(o.ten).filter(i=>typeof i=='string'&&ART[i]))];r.ok=[...new Set(A(o.ok).filter(i=>typeof i=='string'&&ART[i]))];
    if(o.px&&typeof o.px=='object')for(const i in o.px)if(ART[i]&&o.px[i]>0&&o.px[i]<1e8)r.px[i]=+o.px[i];if(/^[A-Z]{2}$/.test(o.c))r.c=o.c;
    const K=['d','s1','a','s2','c','s3','s4'],M=A(o.m).slice(0,7).map(D=>A(D).filter(x=>x&&K.includes(x.k)&&typeof x.i=='string'&&(ALIM[x.i]||PLATO[x.i])&&ings(x.i).every(([a])=>compra(a))&&x.w>0&&x.w<3000).slice(0,7).map(x=>({k:x.k,i:x.i,w:Math.round(x.w)})));if(M.length&&M.every(D=>D.length)){r.m=M;r.mv=o.mv>0&&o.mv<1e9?+o.mv:r.v;r.t=+o.t>0?+o.t:Date.now()}return r};
  return{ART,GRU,FECHA,de,hay,precio,plata,arma,cambia,lista,total,canti,cada,cadaF,limpia,ings,base}})();
