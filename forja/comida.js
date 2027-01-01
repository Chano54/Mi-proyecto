/* Comida: alimentos, platos y recetas. Todo se calcula dentro del celular.
   Los alimentos van por 100 g, con valores promedio de tablas de composición; cada plato suma sus ingredientes. */
const ALIM={},PLATO={};
/* id | español | inglés | kcal | proteína | carbohidrato | grasa | porción | porción en inglés | gramos | otros nombres */
`arroz|Arroz blanco cocido|Cooked white rice|130|2.7|28|.3|1 taza|1 cup|160
arrozint|Arroz integral cocido|Cooked brown rice|123|2.7|25.6|1|1 taza|1 cup|160
quinua|Quinua cocida|Cooked quinoa|120|4.4|21.3|1.9|1 taza|1 cup|160|quinoa
fideos|Fideos cocidos|Cooked pasta|157|5.8|30.9|.9|1 plato|1 plate|200|tallarines pasta espagueti
avena|Avena en hojuelas|Rolled oats|379|13.2|67.7|6.5|Media taza|Half a cup|40
pan|Pan francés|French bread roll|272|9|55|1.6|1 unidad|1 roll|40|marraqueta bolillo
panint|Pan integral|Whole wheat bread|250|12|43|3.5|1 tajada|1 slice|30
panmolde|Pan de molde blanco|White sandwich bread|266|8.9|49|3.3|1 tajada|1 slice|27
tortmaiz|Tortilla de maíz|Corn tortilla|218|5.7|44.6|2.9|1 unidad|1 tortilla|28
torttrigo|Tortilla de trigo|Flour tortilla|306|8.2|50|7.7|1 unidad|1 tortilla|45|wrap
arepa|Arepa de maíz|Corn arepa|213|4.5|44|2|1 unidad|1 arepa|100
papa|Papa cocida|Boiled potato|87|1.9|20.1|.1|1 mediana|1 medium|150|patata
papafrita|Papas fritas|French fries|312|3.4|41|15|1 porción|1 serving|120
camote|Camote cocido|Boiled sweet potato|76|1.4|17.7|.1|1 mediano|1 medium|130|batata boniato
yuca|Yuca cocida|Boiled cassava|150|1.3|36|.3|2 trozos|2 pieces|120|mandioca
choclo|Choclo cocido|Boiled corn|96|3.4|19|1.3|1 unidad|1 ear|120|maiz elote
platano|Plátano|Banana|89|1.1|22.8|.3|1 mediano|1 medium|118|banana guineo
platfrito|Plátano frito|Fried plantain|236|1.4|40|9|3 tajadas|3 slices|75
cancha|Canchita de maíz|Popcorn|387|13|78|4.5|2 tazas|2 cups|16|palomitas pop corn
canchaser|Cancha serrana|Toasted corn|420|9|68|14|1 puñado|1 handful|25
harina|Harina de trigo|Wheat flour|364|10.3|76|1|1 cucharada|1 tablespoon|10
azucar|Azúcar|Sugar|387|0|100|0|1 cucharadita|1 teaspoon|5
miel|Miel|Honey|304|.3|82|0|1 cucharada|1 tablespoon|20
mermelada|Mermelada|Jam|265|.4|69|.1|1 cucharada|1 tablespoon|20
granola|Granola|Granola|471|10|64|20|Un cuarto de taza|Quarter cup|30
pollo|Pechuga de pollo cocida|Cooked chicken breast|165|31|0|3.6|1 filete|1 fillet|120
pierna|Pierna de pollo cocida|Cooked chicken leg|195|25|0|10|1 pieza|1 piece|110|encuentro muslo
brasa|Pollo a la brasa|Peruvian roast chicken|225|26|.5|13|Un cuarto|Quarter chicken|230
pavo|Pavo cocido|Cooked turkey|147|30|0|2.1|1 porción|1 serving|110|pavita
res|Carne de res magra cocida|Cooked lean beef|205|29|0|9|1 bistec|1 steak|120|bistec lomo
molida|Carne molida cocida|Cooked ground beef|250|26|0|16|1 porción|1 serving|100
cerdo|Cerdo cocido|Cooked pork|212|28|0|10.5|1 chuleta|1 chop|110|chancho
corazon|Corazón de res|Beef heart|165|28.5|.2|4.7|1 porción|1 serving|100
higado|Hígado de res|Beef liver|175|27|5|4.7|1 filete|1 fillet|100
sangre|Sangrecita de pollo|Chicken blood|105|22|.5|1.3|1 porción|1 serving|80|sangrecita
pescado|Pescado blanco cocido|Cooked white fish|110|23|0|1.7|1 filete|1 fillet|130|merluza tilapia
pescrudo|Pescado blanco crudo|Raw white fish|92|20|0|1.1|1 porción|1 serving|150
bonito|Bonito o jurel cocido|Cooked bonito or mackerel|172|26|0|7|1 filete|1 fillet|120
salmon|Salmón cocido|Cooked salmon|206|22|0|12.4|1 filete|1 fillet|120
atun|Atún en agua|Canned tuna in water|116|25.5|0|.8|1 lata escurrida|1 drained can|120
atunac|Atún en aceite|Canned tuna in oil|198|29|0|8.2|1 lata escurrida|1 drained can|120
camaron|Camarón cocido|Cooked shrimp|99|24|.2|.3|1 porción|1 serving|100|langostino
huevo|Huevo cocido|Boiled egg|155|12.6|1.1|10.6|1 unidad|1 egg|50|sancochado duro
huevofr|Huevo frito|Fried egg|196|13.6|.8|15|1 unidad|1 egg|46
clara|Clara de huevo|Egg white|52|11|.7|.2|1 unidad|1 white|33
jamon|Jamón|Ham|145|18|3|6.5|2 tajadas|2 slices|40
hotdog|Salchicha|Hot dog sausage|290|11|4|26|1 unidad|1 sausage|45|hot dog
chorizo|Chorizo|Chorizo|330|17|3|28|1 unidad|1 sausage|70
tofu|Tofu|Tofu|120|13|3|7|1 porción|1 serving|100
lenteja|Lentejas cocidas|Cooked lentils|116|9|20|.4|1 taza|1 cup|180|menestra
frejol|Frejoles cocidos|Cooked beans|130|8.7|23.5|.5|1 taza|1 cup|180|frijoles porotos menestra
garbanzo|Garbanzos cocidos|Cooked chickpeas|164|8.9|27.4|2.6|1 taza|1 cup|160|menestra
pallar|Pallares cocidos|Cooked lima beans|115|7.8|20.9|.4|1 taza|1 cup|170|menestra
arveja|Arvejas cocidas|Cooked peas|84|5.4|15.6|.2|Media taza|Half a cup|80|guisantes
leche|Leche entera|Whole milk|62|3.2|4.8|3.3|1 vaso|1 glass|240
lechedes|Leche descremada|Skim milk|35|3.4|5|.1|1 vaso|1 glass|240
lecheev|Leche evaporada|Evaporated milk|134|6.8|10|7.6|Un chorro|A splash|50
yogur|Yogur natural|Plain yogurt|61|3.5|4.7|3.3|1 vaso|1 cup|200
yogurgr|Yogur griego|Greek yogurt|73|9.5|3.9|2|1 vaso|1 cup|170
yogurfr|Yogur con fruta|Fruit yogurt|90|3.5|15|1.8|1 vaso|1 cup|200
queso|Queso fresco|Fresh cheese|264|18|4|20|1 tajada|1 slice|30
quesoam|Queso amarillo|Yellow cheese|380|23|2.5|31|1 tajada|1 slice|25|cheddar edam
mantequilla|Mantequilla|Butter|717|.9|.1|81|1 cucharadita|1 teaspoon|5
aceite|Aceite|Oil|884|0|0|100|1 cucharada|1 tablespoon|14|oliva vegetal
mayonesa|Mayonesa|Mayonnaise|680|1|1.5|75|1 cucharada|1 tablespoon|14
ketchup|Ketchup|Ketchup|101|1|26|.1|1 cucharada|1 tablespoon|15
sillao|Sillao|Soy sauce|53|8|5|.1|1 cucharada|1 tablespoon|15|salsa de soya
palta|Palta|Avocado|160|2|8.5|14.7|Media|Half|80|aguacate
mani|Maní|Peanuts|567|25.8|16|49|1 puñado|1 handful|28|cacahuate
mantemani|Mantequilla de maní|Peanut butter|588|25|20|50|1 cucharada|1 tablespoon|16
almendra|Almendras|Almonds|579|21|21.6|49.9|1 puñado|1 handful|28
pecana|Pecanas o nueces|Pecans or walnuts|670|13|14|67|1 puñado|1 handful|28|nuez
aceituna|Aceitunas|Olives|145|1|4|15|5 unidades|5 olives|20
manzana|Manzana|Apple|52|.3|13.8|.2|1 mediana|1 medium|180
naranja|Naranja|Orange|47|.9|11.8|.1|1 mediana|1 medium|150
mandarina|Mandarina|Tangerine|53|.8|13.3|.3|1 unidad|1 tangerine|90
fresa|Fresas|Strawberries|32|.7|7.7|.3|1 taza|1 cup|150|frutilla
arandano|Arándanos|Blueberries|57|.7|14.5|.3|Media taza|Half a cup|75
papaya|Papaya|Papaya|43|.5|10.8|.3|1 taza|1 cup|150
pina|Piña|Pineapple|50|.5|13.1|.1|1 tajada|1 slice|120
mango|Mango|Mango|60|.8|15|.4|1 taza|1 cup|165
uva|Uvas|Grapes|69|.7|18.1|.2|1 taza|1 cup|150
sandia|Sandía|Watermelon|30|.6|7.6|.2|1 tajada|1 slice|280
pera|Pera|Pear|57|.4|15.2|.1|1 mediana|1 medium|178
lucuma|Lúcuma|Lucuma|110|1.5|25|.5|1 porción|1 serving|80
granadilla|Granadilla|Sweet passion fruit|80|2|16|1.5|1 unidad|1 fruit|70
lechuga|Lechuga|Lettuce|15|1.4|2.9|.2|1 taza|1 cup|50
tomate|Tomate|Tomato|18|.9|3.9|.2|1 mediano|1 medium|120
cebolla|Cebolla|Onion|40|1.1|9.3|.1|Media|Half|60
zanahoria|Zanahoria|Carrot|41|.9|9.6|.2|1 mediana|1 medium|70
brocoli|Brócoli cocido|Cooked broccoli|35|2.4|7.2|.4|1 taza|1 cup|150
espinaca|Espinaca|Spinach|23|2.9|3.6|.4|1 taza|1 cup|40
pepino|Pepino|Cucumber|15|.7|3.6|.1|Medio|Half|150|pepinillo
beterraga|Beterraga cocida|Cooked beet|44|1.7|10|.2|1 porción|1 serving|100|remolacha betabel
vainita|Vainitas cocidas|Cooked green beans|35|1.9|7.9|.3|1 taza|1 cup|120|ejotes judias verdes
zapallo|Zapallo cocido|Cooked pumpkin|38|1|8.5|.3|1 taza|1 cup|200|calabaza
pimiento|Pimiento|Bell pepper|28|1|6|.3|Medio|Half|70
aji|Crema de ají amarillo|Yellow chili paste|70|1.5|9|3.2|1 cucharada|1 tablespoon|15
limon|Jugo de limón|Lime juice|25|.4|8|.1|2 cucharadas|2 tablespoons|30
pizza|Pizza de queso|Cheese pizza|266|11.4|33.3|9.7|1 tajada|1 slice|107
hamburg|Hamburguesa con queso|Cheeseburger|263|13.5|25|12|1 unidad|1 burger|150
empanada|Empanada de carne|Beef empanada|290|9.5|30|14.5|1 unidad|1 empanada|110
salchipapa|Salchipapa|Fries with sausage|290|6.5|28|17|1 plato|1 plate|250
tamal|Tamal|Tamale|175|6|21|7.5|1 unidad|1 tamale|180|humita
chicharron|Chicharrón de cerdo|Fried pork|375|25|0|30.5|1 porción|1 serving|120
polloempan|Pollo empanizado frito|Breaded fried chicken|275|20|14|15.5|1 pieza|1 piece|130|broaster broster nuggets
sushi|Maki o sushi|Sushi roll|165|5.5|27|3.8|8 piezas|8 pieces|220|makis
galleta|Galletas dulces|Cookies|480|6|68|20.5|3 unidades|3 cookies|30
gallsoda|Galletas de soda|Soda crackers|420|9.5|72|10|1 paquete|1 pack|35
torta|Torta de chocolate|Chocolate cake|370|5|53|16|1 tajada|1 slice|95|pastel queque
queque|Queque casero|Homemade loaf cake|360|6|52|14.5|1 tajada|1 slice|70|bizcocho
helado|Helado|Ice cream|207|3.5|24|11|1 bola|1 scoop|66
chocolate|Chocolate con leche|Milk chocolate|535|7.7|59|30|1 barra chica|1 small bar|30
choconegro|Chocolate negro|Dark chocolate|580|7.8|46|43|2 cuadrados|2 squares|20
papitas|Papitas en bolsa|Potato chips|536|7|53|34|1 bolsa|1 bag|40|chips
picarones|Picarones|Peruvian doughnuts|290|3.5|50|9|4 unidades|4 pieces|160
churro|Churro|Churro|400|5|50|20|1 unidad|1 churro|70
mazamorra|Mazamorra morada|Purple corn pudding|110|.4|27|.1|1 vaso|1 cup|200
arrozleche|Arroz con leche|Rice pudding|135|3.3|24|2.9|1 vaso|1 cup|200
gaseosa|Gaseosa|Soda|42|0|10.6|0|1 vaso|1 glass|250|refresco coca inca kola
jugonar|Jugo de naranja|Orange juice|45|.7|10.4|.2|1 vaso|1 glass|250
chicha|Chicha morada con azúcar|Purple corn drink with sugar|45|.1|11.2|0|1 vaso|1 glass|250
cafe|Café sin azúcar|Black coffee|2|.2|0|0|1 taza|1 cup|240
cafeleche|Café con leche|Coffee with milk|35|1.8|2.8|1.9|1 taza|1 cup|240
emoliente|Emoliente con azúcar|Herbal barley drink with sugar|30|.2|7.5|0|1 vaso|1 glass|250
chocotaza|Chocolate caliente con leche|Hot chocolate with milk|88|3.4|12|3|1 taza|1 cup|240
whey|Proteína en polvo|Protein powder|390|78|8|5|1 medida|1 scoop|30|whey`.split('\n').forEach(l=>{const[i,n,en,k,p,c,g,po,pe,gr,s]=l.split('|');ALIM[i]={i,n,en,k:+k,p:+p,c:+c,g:+g,po,pe,gr:+gr,s:s||''}});
/* Platos. id | español | inglés | ingredientes en gramos para 1 persona | otros nombres */
`lomo|Lomo saltado|Lomo saltado (beef stir-fry)|res:120,papafrita:90,arroz:150,cebolla:60,tomate:70,aceite:10,sillao:12
ajigallina|Ají de gallina|Ají de gallina (creamy chicken)|pollo:100,pan:30,lecheev:60,aji:25,pecana:8,queso:10,aceite:12,cebolla:30,papa:100,arroz:150,huevo:25
arrozpollo|Arroz con pollo|Chicken with cilantro rice|pierna:130,arroz:230,arveja:30,zanahoria:25,cebolla:40,espinaca:20,aceite:10
ceviche|Ceviche de pescado|Fish ceviche|pescrudo:180,limon:60,cebolla:60,camote:100,choclo:50,canchaser:15,lechuga:20
causa|Causa de atún|Peruvian potato and tuna cake|papa:200,atun:60,palta:40,mayonesa:10,aji:12,limon:12,huevo:25,aceituna:6,lechuga:15
tallverdes|Tallarines verdes con bistec|Green pasta with steak|fideos:220,espinaca:50,queso:30,lecheev:40,pecana:8,aceite:10,res:110
tallrojos|Tallarines rojos con pollo|Red pasta with chicken|fideos:220,tomate:120,zanahoria:40,cebolla:40,aceite:10,pierna:120,queso:8
tallsalt|Tallarín saltado|Peruvian stir-fried noodles|fideos:230,res:100,cebolla:60,tomate:70,pimiento:30,sillao:15,aceite:14
lentejas|Lentejas con arroz y huevo|Lentils with rice and egg|lenteja:200,arroz:130,huevofr:46,cebolla:30,tomate:40,aceite:6
frejoles|Frejoles con arroz y seco de res|Beans and rice with beef stew|frejol:160,arroz:150,res:110,cebolla:50,zanahoria:30,aceite:14
chaufa|Arroz chaufa de pollo|Peruvian chicken fried rice|arroz:260,pollo:90,huevo:50,cebolla:20,sillao:15,aceite:14
brasapapa|Pollo a la brasa con papas y ensalada|Roast chicken with fries and salad|brasa:200,papafrita:150,lechuga:50,tomate:50,pepino:40,mayonesa:14
anticucho|Anticuchos con papa y choclo|Beef heart skewers|corazon:150,papa:120,choclo:60,aceite:10,aji:15
huancaina|Papa a la huancaína|Potatoes in spicy cheese sauce|papa:200,queso:50,lecheev:50,aji:25,gallsoda:10,aceite:10,huevo:25,lechuga:20,aceituna:6
rocoto|Rocoto relleno con pastel de papa|Stuffed rocoto with potato bake|pimiento:120,molida:80,queso:30,papa:150,lecheev:40,huevo:25,mani:8,aceite:10,cebolla:40
estofado|Estofado de pollo con arroz|Chicken stew with rice|pierna:120,papa:100,zanahoria:40,arveja:30,tomate:60,cebolla:40,arroz:150,aceite:10
tacutacu|Tacu tacu con bistec|Rice and bean cake with steak|frejol:130,arroz:140,res:110,huevofr:46,platfrito:50,aceite:12,cebolla:30
carapulcra|Carapulcra con arroz|Dried potato stew with rice|papa:180,cerdo:80,mani:15,cebolla:30,aceite:12,arroz:120,aji:15
escabeche|Escabeche de pescado|Fish in pickled onion sauce|pescado:140,harina:10,cebolla:90,aji:15,aceite:14,camote:100,huevo:25,aceituna:6
cau|Cau cau con arroz|Tripe and potato stew with rice|res:90,papa:150,arveja:30,cebolla:40,aceite:10,arroz:140
caldo|Caldo de gallina|Hen noodle soup|pierna:120,fideos:100,papa:80,huevo:50,cebolla:10
aguadito|Aguadito de pollo|Chicken and rice cilantro soup|pierna:100,arroz:90,arveja:30,zanahoria:30,papa:60,espinaca:15,aceite:5
minuta|Sopa a la minuta|Beef noodle soup with milk|molida:60,fideos:120,lecheev:50,huevo:50,tomate:30,cebolla:20,aceite:6
panpalta|Pan con palta|Bread with avocado|pan:40,palta:60
panhuevo|Pan con huevo frito|Bread with fried egg|pan:40,huevofr:46
panqueso|Pan con queso|Bread with cheese|pan:40,queso:35
panpollo|Pan con pollo|Chicken sandwich|pan:60,pollo:60,mayonesa:12,lechuga:10
panchich|Pan con chicharrón|Fried pork sandwich|pan:70,chicharron:90,camote:40,cebolla:20,limon:5
butifarra|Butifarra|Peruvian ham sandwich|pan:70,jamon:70,lechuga:10,cebolla:20,mayonesa:10
triple|Sándwich triple|Avocado, egg and tomato sandwich|panmolde:81,palta:40,huevo:50,tomate:40,mayonesa:14
huevosrev|Huevos revueltos|Scrambled eggs|huevo:100,aceite:5
avenaleche|Avena con leche|Oatmeal with milk|avena:40,leche:200,azucar:5
ensmixta|Ensalada mixta|Mixed salad|lechuga:60,tomate:80,pepino:60,zanahoria:40,aceite:7,limon:10
enscesar|Ensalada César con pollo|Chicken Caesar salad|pollo:110,lechuga:120,panmolde:25,quesoam:15,mayonesa:25
tacos|Tacos de carne|Beef tacos|tortmaiz:84,res:100,cebolla:20,tomate:30,limon:10,aceite:5
burrito|Burrito de pollo|Chicken burrito|torttrigo:70,pollo:90,frejol:70,arroz:70,quesoam:20,tomate:30
quesadilla|Quesadilla|Quesadilla|torttrigo:90,quesoam:60
bolonesa|Espagueti a la boloñesa|Spaghetti bolognese|fideos:230,molida:90,tomate:120,cebolla:30,aceite:8,quesoam:8
paella|Arroz con mariscos|Seafood rice|arroz:260,camaron:120,pescado:40,arveja:30,pimiento:30,cebolla:30,aceite:12
panqueque|Panqueques con miel|Pancakes with honey|harina:60,leche:90,huevo:30,mantequilla:8,miel:25
locro|Locro de zapallo|Pumpkin stew with cheese|zapallo:220,papa:80,choclo:40,queso:30,lecheev:30,aceite:8,arroz:120
pure|Puré de papa|Mashed potatoes|papa:200,leche:40,mantequilla:10
olluquito|Olluquito con carne y arroz|Ulluco with beef and rice|papa:160,res:70,cebolla:30,aceite:10,arroz:140
r1|Avena con plátano y maní|Banana peanut oatmeal|avena:50,lechedes:240,platano:100,mantemani:16
r2|Tostadas con palta y huevo|Avocado egg toast|panint:60,palta:70,huevo:100,tomate:50
r3|Tortilla de espinaca y tomate|Spinach tomato omelette|huevo:100,clara:66,espinaca:40,tomate:60,queso:25,aceite:5,pan:40
r4|Yogur con fruta y granola|Yogurt with fruit and granola|yogurgr:200,fresa:100,arandano:50,granola:30
r5|Ceviche casero|Homemade ceviche|pescrudo:200,limon:70,cebolla:60,camote:130,choclo:60,lechuga:20
r6|Lomo saltado ligero|Light lomo saltado|res:140,cebolla:80,tomate:100,papa:130,arroz:120,sillao:15,aceite:8
r7|Pollo a la plancha con quinua|Grilled chicken with quinoa|pollo:150,quinua:160,lechuga:40,tomate:80,palta:40,aceite:5,limon:10
r8|Lentejas con arroz y ensalada|Lentils with rice and salad|lenteja:220,arroz:120,huevo:50,cebolla:30,tomate:80,lechuga:30,aceite:7
r9|Arroz con pollo ligero|Light chicken and cilantro rice|pollo:140,arroz:200,arveja:50,zanahoria:40,espinaca:30,cebolla:40,aceite:7
r10|Pescado al horno con camote|Baked fish with sweet potato|pescado:170,camote:180,brocoli:120,aceite:8,limon:15
r11|Ensalada de atún con choclo|Tuna and corn salad|atun:120,choclo:80,lechuga:60,tomate:100,huevo:50,palta:50,limon:15
r12|Sopa de pollo con fideos|Chicken noodle soup|pollo:110,fideos:100,zanahoria:60,papa:80,cebolla:20
r13|Causa ligera de atún|Light potato and tuna cake|papa:200,atun:90,palta:60,aji:12,limon:15,yogurgr:20,huevo:25,lechuga:15
r14|Batido de plátano y avena|Banana oat smoothie|platano:120,lechedes:240,avena:25,mantemani:10
r15|Garbanzos con zanahoria|Chickpea dip with carrots|garbanzo:110,zanahoria:120,aceite:6,limon:15
r16|Fruta con maní|Fruit with peanuts|manzana:150,mani:20`.split('\n').forEach(l=>{const[i,n,en,g,s]=l.split('|');PLATO[i]={i,n,en,ing:g.split(',').map(x=>{const[a,b]=x.split(':');return[a,+b]}),s:s||''}});
/* Recetas: [para qué comida, minutos, pasos]. d desayuno, a almuerzo, c cena, s snack */
const RECETA={
r1:['ds',10,['Pon la avena y la leche en una olla a fuego medio. Mueve 5 minutos, hasta que espese.','Apaga, agrega la mantequilla de maní y mezcla.','Corta el plátano en rodajas y ponlo encima.'],['Put the oats and milk in a pot over medium heat. Stir for 5 minutes until thick.','Turn off the heat, add the peanut butter and mix.','Slice the banana and put it on top.']],
r2:['dc',12,['Hierve los huevos 10 minutos. Pásalos por agua fría y pélalos.','Tuesta el pan. Aplasta la palta con una pizca de sal y úntala.','Pon encima el tomate y el huevo en rodajas.'],['Boil the eggs for 10 minutes. Cool them in water and peel.','Toast the bread. Mash the avocado with a pinch of salt and spread it.','Top with sliced tomato and egg.']],
r3:['dc',12,['Bate los huevos y las claras con una pizca de sal.','Calienta el aceite en la sartén y dora la espinaca con el tomate 2 minutos.','Echa el huevo y el queso. Cuando cuaje abajo, dobla por la mitad y cocina 1 minuto más.','Sirve con el pan.'],['Beat the eggs and egg whites with a pinch of salt.','Heat the oil in a pan and cook the spinach and tomato for 2 minutes.','Add the egg and cheese. When the bottom sets, fold in half and cook 1 more minute.','Serve with the bread.']],
r4:['ds',5,['Lava la fruta y corta las fresas.','Sirve el yogur en un tazón y pon la fruta encima.','Echa la granola al final, para que siga crocante.'],['Wash the fruit and slice the strawberries.','Put the yogurt in a bowl and top with the fruit.','Add the granola last so it stays crunchy.']],
r5:['a',25,['Compra pescado bien fresco y mantenlo frío. Córtalo en cubos de 2 cm.','Corta la cebolla en tiras finas y lávala con agua fría.','Mezcla el pescado con sal, ají picado y el jugo de limón. Deja 5 a 10 minutos en la refrigeradora.','Agrega la cebolla y culantro. Sirve al momento con el camote, el choclo y la lechuga.','El limón no mata todos los microbios. Si estás embarazada o tienes las defensas bajas, hazlo con pescado cocido.'],['Buy very fresh fish and keep it cold. Cut it into 2 cm cubes.','Slice the onion thinly and rinse it in cold water.','Mix the fish with salt, chopped chili and the lime juice. Leave it in the fridge for 5 to 10 minutes.','Add the onion and cilantro. Serve right away with the sweet potato, corn and lettuce.','Lime does not kill every germ. If you are pregnant or have weak defenses, make it with cooked fish.']],
r6:['a',30,['Corta la papa en bastones y hornéala 25 minutos, o usa la freidora de aire.','Calienta bien la sartén con el aceite. Dora la carne 2 minutos y sácala.','En la misma sartén saltea la cebolla y el tomate 1 minuto, a fuego fuerte.','Regresa la carne, echa el sillao y un chorrito de vinagre. Mezcla y sirve con la papa y el arroz.'],['Cut the potato into sticks and bake for 25 minutes, or use an air fryer.','Heat the pan well with the oil. Sear the beef for 2 minutes and take it out.','In the same pan, stir-fry the onion and tomato for 1 minute over high heat.','Return the beef, add the soy sauce and a splash of vinegar. Mix and serve with the potato and rice.']],
r7:['ac',25,['Cocina la quinua lavada en el doble de agua, unos 15 minutos.','Sazona el pollo con sal, ajo y limón. Cocínalo 5 a 6 minutos por lado, hasta que no quede rosado.','Arma la ensalada con lechuga, tomate y palta. Ponle aceite y limón.','Sirve todo junto.'],['Cook the rinsed quinoa in twice its volume of water for about 15 minutes.','Season the chicken with salt, garlic and lime. Cook 5 to 6 minutes per side, until no pink is left.','Make the salad with lettuce, tomato and avocado. Dress with oil and lime.','Serve everything together.']],
r8:['ac',35,['Dora la cebolla y ajo en el aceite.','Agrega las lentejas ya cocidas con un poco de su agua. Hierve 10 minutos hasta que espese.','Hierve el huevo 10 minutos.','Sirve con el arroz y la ensalada de tomate y lechuga con limón: ayuda a aprovechar el hierro.'],['Brown the onion and garlic in the oil.','Add the cooked lentils with some of their water. Simmer 10 minutes until thick.','Boil the egg for 10 minutes.','Serve with the rice and a tomato and lettuce salad with lime: it helps you absorb the iron.']],
r9:['a',40,['Licúa la espinaca con un puñado de culantro y media taza de agua.','Dora el pollo en el aceite y sácalo. En la misma olla dora la cebolla y ajo.','Echa el licuado, el arroz crudo lavado, la zanahoria y las arvejas. Agrega agua y tapa 18 minutos a fuego bajo.','Pon el pollo encima y deja 5 minutos más, hasta que esté bien cocido.'],['Blend the spinach with a handful of cilantro and half a cup of water.','Brown the chicken in the oil and take it out. Brown the onion and garlic in the same pot.','Add the blend, the rinsed raw rice, the carrot and the peas. Add water and cover for 18 minutes over low heat.','Put the chicken on top and leave 5 more minutes, until fully cooked.']],
r10:['ac',30,['Calienta el horno a 200 °C. Corta el camote en rodajas y hornéalo 10 minutos.','Pon el pescado al lado con aceite, limón, sal y ajo. Hornea 12 a 15 minutos más.','Cocina el brócoli al vapor 4 minutos.','Está listo cuando el pescado se separa fácil con el tenedor.'],['Heat the oven to 200 °C (390 °F). Slice the sweet potato and bake for 10 minutes.','Put the fish next to it with oil, lime, salt and garlic. Bake 12 to 15 more minutes.','Steam the broccoli for 4 minutes.','It is ready when the fish flakes easily with a fork.']],
r11:['ac',12,['Hierve el huevo 10 minutos.','Escurre el atún. Corta el tomate, la palta y la lechuga.','Mezcla todo con el choclo, limón y sal. Pon el huevo encima.'],['Boil the egg for 10 minutes.','Drain the tuna. Cut the tomato, avocado and lettuce.','Mix everything with the corn, lime and salt. Put the egg on top.']],
r12:['c',35,['Pon el pollo en agua con sal, apio y cebolla. Hierve 20 minutos.','Agrega la papa y la zanahoria en cubos. Cocina 10 minutos.','Echa los fideos y cocina lo que diga el paquete.','Deshilacha el pollo, regrésalo a la sopa y sirve.'],['Put the chicken in water with salt, celery and onion. Boil for 20 minutes.','Add the diced potato and carrot. Cook for 10 minutes.','Add the noodles and cook as the package says.','Shred the chicken, return it to the soup and serve.']],
r13:['ac',30,['Sancocha la papa y aplástala caliente con la crema de ají, limón y sal.','Mezcla el atún escurrido con el yogur.','En un molde pon una capa de papa, el atún, la palta y otra capa de papa.','Enfría 15 minutos. Decora con el huevo y la lechuga.'],['Boil the potato and mash it hot with the chili paste, lime and salt.','Mix the drained tuna with the yogurt.','In a mold, layer potato, tuna, avocado and another layer of potato.','Chill for 15 minutes. Top with the egg and lettuce.']],
r14:['ds',5,['Pon todo en la licuadora.','Licúa 1 minuto, hasta que no haya grumos.','Sírvelo frío. Si quieres más proteína, agrégale una medida de proteína en polvo y anótala aparte.'],['Put everything in the blender.','Blend for 1 minute, until smooth.','Serve cold. If you want more protein, add a scoop of protein powder and log it separately.']],
r15:['s',10,['Licúa los garbanzos cocidos con el aceite, el limón, ajo, sal y un poco de agua.','Corta la zanahoria en bastones.','Úntalos en la crema.'],['Blend the cooked chickpeas with the oil, lime, garlic, salt and a little water.','Cut the carrot into sticks.','Dip them in the cream.']],
r16:['s',2,['Lava la manzana y córtala en gajos.','Acompáñala con un puñado de maní sin sal.'],['Wash the apple and cut it into wedges.','Have it with a handful of unsalted peanuts.']],
ajigallina:['a',40,["Cocina el pollo en agua con sal 20 minutos. Deshiláchalo y guarda el caldo.", "Remoja el pan en el caldo y licúalo con la leche y las pecanas.", "Dora la cebolla y el ají en el aceite 5 minutos. Echa el licuado y mueve hasta que espese.", "Agrega el pollo y el queso. Sirve con la papa, el arroz y el huevo."],["Cook the chicken in salted water for 20 minutes. Shred it and keep the broth.", "Soak the bread in the broth and blend it with the milk and pecans.", "Cook the onion and chili paste in the oil for 5 minutes. Add the blend and stir until thick.", "Add the chicken and cheese. Serve with the potato, rice and egg."]],
arrozpollo:['ac',45,["Licúa la espinaca con un puñado de culantro y media taza de agua.", "Dora el pollo en el aceite por todos lados y sácalo. En la misma olla dora la cebolla.", "Echa el licuado, el arroz crudo lavado, la zanahoria y las arvejas. Agrega agua y pon el pollo encima.", "Tapa y cocina 20 minutos a fuego bajo, hasta que el pollo no tenga nada rosado."],["Blend the spinach with a handful of cilantro and half a cup of water.", "Brown the chicken on all sides in the oil and take it out. Brown the onion in the same pot.", "Add the blend, the rinsed raw rice, the carrot and the peas. Add water and put the chicken on top.", "Cover and cook for 20 minutes over low heat, until the chicken has no pink left."]],
tallverdes:['a',30,["Cocina los fideos lo que diga el paquete.", "Licúa la espinaca pasada por agua caliente con la leche, el queso, las pecanas y el aceite.", "Calienta la salsa sin que hierva fuerte y mézclala con los fideos.", "Cocina el bistec 3 minutos por lado y sírvelo encima."],["Cook the pasta as the package says.", "Blend the blanched spinach with the milk, cheese, pecans and oil.", "Warm the sauce without boiling hard and mix it with the pasta.", "Cook the steak 3 minutes per side and serve it on top."]],
tallrojos:['ac',40,["Licúa el tomate con la zanahoria.", "Dora el pollo en el aceite y sácalo. En la misma olla dora la cebolla.", "Echa el licuado, regresa el pollo y cocina tapado 25 minutos, hasta que no tenga nada rosado.", "Cocina los fideos, cúbrelos con la salsa y pon el queso encima."],["Blend the tomato with the carrot.", "Brown the chicken in the oil and take it out. Brown the onion in the same pot.", "Add the blend, return the chicken and cook covered for 25 minutes, until no pink is left.", "Cook the pasta, cover it with the sauce and top with the cheese."]],
tallsalt:['ac',25,["Cocina los fideos 1 minuto menos de lo que diga el paquete.", "Calienta bien la sartén con el aceite. Dora la carne 2 minutos y sácala.", "Saltea la cebolla, el pimiento y el tomate 2 minutos a fuego fuerte.", "Regresa la carne, echa los fideos y el sillao, y mezcla 1 minuto."],["Cook the pasta 1 minute less than the package says.", "Heat the pan well with the oil. Sear the beef for 2 minutes and take it out.", "Stir-fry the onion, pepper and tomato for 2 minutes over high heat.", "Return the beef, add the pasta and soy sauce, and toss for 1 minute."]],
lentejas:['ac',45,["Hierve las lentejas en agua 30 minutos, hasta que estén suaves.", "Dora la cebolla y el tomate en el aceite 5 minutos.", "Júntalo con las lentejas, sazona y cocina 5 minutos más.", "Fríe el huevo y sirve todo con el arroz."],["Boil the lentils in water for 30 minutes, until soft.", "Cook the onion and tomato in the oil for 5 minutes.", "Add to the lentils, season and cook 5 more minutes.", "Fry the egg and serve everything with the rice."]],
frejoles:['a',80,["Remoja los frejoles desde la noche anterior. Hiérvelos con agua nueva hasta que estén suaves, al menos 1 hora.", "Dora la carne en trozos con la mitad del aceite y la cebolla.", "Agrega la zanahoria y una taza de agua. Tapa y cocina 50 minutos, hasta que la carne esté suave.", "Sirve los frejoles con el arroz y la carne."],["Soak the beans overnight. Boil them in fresh water until soft, at least 1 hour.", "Brown the beef chunks with half the oil and the onion.", "Add the carrot and a cup of water. Cover and cook for 50 minutes, until the beef is tender.", "Serve the beans with the rice and beef."]],
chaufa:['ac',20,["Usa arroz cocido y frío: queda más suelto.", "Haz una tortilla delgada con el huevo y córtala en tiras.", "Dora el pollo en cubos en el aceite hasta que no tenga nada rosado.", "Echa la cebolla, el arroz y el sillao. Mueve 3 minutos a fuego fuerte y mezcla con el huevo."],["Use cold cooked rice so it stays loose.", "Make a thin omelette with the egg and cut it into strips.", "Cook the diced chicken in the oil until no pink is left.", "Add the onion, rice and soy sauce. Stir for 3 minutes over high heat and mix in the egg."]],
huancaina:['ac',25,["Sancocha la papa y el huevo.", "Licúa el queso, la leche, el ají, las galletas y el aceite hasta que quede cremoso.", "Pon la papa en rodajas sobre la lechuga y cúbrela con la crema.", "Decora con el huevo y las aceitunas."],["Boil the potato and the egg.", "Blend the cheese, milk, chili paste, crackers and oil until creamy.", "Put the sliced potato over the lettuce and cover it with the sauce.", "Top with the egg and olives."]],
estofado:['ac',45,["Dora el pollo en el aceite por todos lados y sácalo.", "En la misma olla dora la cebolla y el tomate 5 minutos.", "Regresa el pollo con la zanahoria y una taza de agua. Tapa 15 minutos.", "Agrega la papa y las arvejas. Cocina 15 minutos más, hasta que el pollo no tenga nada rosado, y sirve con el arroz."],["Brown the chicken on all sides in the oil and take it out.", "Cook the onion and tomato in the same pot for 5 minutes.", "Return the chicken with the carrot and a cup of water. Cover for 15 minutes.", "Add the potato and peas. Cook 15 more minutes, until the chicken has no pink left, and serve with the rice."]],
tacutacu:['a',25,["Aplasta la mitad de los frejoles cocidos y mézclalos con el arroz.", "Dora la cebolla en la mitad del aceite y únela a la mezcla.", "Cocina la masa en la sartén 5 minutos por lado, hasta que dore.", "Sirve con el bistec, el huevo y el plátano fritos."],["Mash half of the cooked beans and mix them with the rice.", "Brown the onion in half the oil and add it to the mix.", "Cook the mix in the pan for 5 minutes per side, until golden.", "Serve with the steak, fried egg and plantain."]],
escabeche:['a',30,["Pasa el pescado por harina y dóralo 4 minutos por lado.", "En la misma sartén cocina la cebolla en tiras gruesas con el ají 4 minutos.", "Echa un chorro de vinagre y deja 2 minutos.", "Cubre el pescado con la cebolla. Sirve con el camote, el huevo y las aceitunas."],["Coat the fish in flour and cook it 4 minutes per side.", "Cook the thickly sliced onion with the chili paste in the same pan for 4 minutes.", "Add a splash of vinegar and leave for 2 minutes.", "Cover the fish with the onion. Serve with the sweet potato, egg and olives."]],
caldo:['ac',50,["Pon el pollo en agua con sal y la cebolla china. Hierve 30 minutos.", "Agrega la papa y cocina 15 minutos.", "Echa los fideos y cocina lo que diga el paquete.", "Sirve con el huevo sancochado."],["Put the chicken in salted water with the green onion. Boil for 30 minutes.", "Add the potato and cook for 15 minutes.", "Add the noodles and cook as the package says.", "Serve with the boiled egg."]],
aguadito:['ac',45,["Licúa la espinaca con un puñado de culantro.", "Dora el pollo en el aceite, agrega el licuado y 3 tazas de agua.", "Echa el arroz crudo, la zanahoria y las arvejas. Cocina 15 minutos.", "Agrega la papa y cocina 15 minutos más, hasta que el pollo no tenga nada rosado."],["Blend the spinach with a handful of cilantro.", "Brown the chicken in the oil, add the blend and 3 cups of water.", "Add the raw rice, carrot and peas. Cook for 15 minutes.", "Add the potato and cook 15 more minutes, until the chicken has no pink left."]],
minuta:['c',25,["Dora la cebolla en el aceite. Agrega la carne y cocina hasta que no quede rosada.", "Echa el tomate picado y 2 tazas de agua. Hierve 5 minutos.", "Agrega los fideos y cocina lo que diga el paquete.", "Baja el fuego, echa el huevo batido y la leche, y mueve 2 minutos."],["Brown the onion in the oil. Add the beef and cook until no pink is left.", "Add the chopped tomato and 2 cups of water. Boil for 5 minutes.", "Add the noodles and cook as the package says.", "Lower the heat, add the beaten egg and milk, and stir for 2 minutes."]],
panpalta:['ds',3,["Parte el pan y caliéntalo un poco.", "Aplasta la palta con una pizca de sal y úntala."],["Split the roll and warm it a little.", "Mash the avocado with a pinch of salt and spread it."]],
panhuevo:['dc',6,["Fríe el huevo en una sartén con muy poco aceite, hasta que cuaje.", "Ponlo dentro del pan."],["Fry the egg in a pan with very little oil, until set.", "Put it in the roll."]],
panqueso:['ds',2,["Parte el pan y ponle el queso.", "Si quieres, caliéntalo 2 minutos en la sartén."],["Split the roll and add the cheese.", "If you like, warm it in a pan for 2 minutes."]],
panpollo:['dc',10,["Usa pollo cocido y deshiláchalo.", "Mézclalo con la mayonesa.", "Arma el pan con la lechuga."],["Use cooked chicken and shred it.", "Mix it with the mayonnaise.", "Put it in the roll with the lettuce."]],
avenaleche:['d',8,["Calienta la leche con la avena a fuego medio.", "Mueve 5 minutos, hasta que espese.", "Endulza al final."],["Heat the milk with the oats over medium heat.", "Stir for 5 minutes, until thick.", "Sweeten at the end."]],
enscesar:['ac',20,["Sazona el pollo y cocínalo 5 a 6 minutos por lado, hasta que no quede rosado.", "Tuesta el pan en cubos.", "Mezcla la lechuga con la mayonesa, el queso y unas gotas de limón.", "Pon encima el pollo en tiras y el pan."],["Season the chicken and cook it 5 to 6 minutes per side, until no pink is left.", "Toast the bread in cubes.", "Toss the lettuce with the mayonnaise, cheese and a few drops of lime.", "Top with the sliced chicken and the bread."]],
tacos:['ac',20,["Corta la carne en tiras y sazónala.", "Cocínala en el aceite a fuego fuerte 4 minutos.", "Calienta las tortillas.", "Rellénalas con la carne, el tomate, la cebolla y limón."],["Cut the beef into strips and season it.", "Cook it in the oil over high heat for 4 minutes.", "Warm the tortillas.", "Fill them with the beef, tomato, onion and lime."]],
burrito:['ac',20,["Cocina el pollo en tiras hasta que no quede rosado.", "Calienta el arroz y los frejoles cocidos.", "Pon todo sobre la tortilla con el queso y el tomate. Dobla los lados y enrolla.", "Dóralo 2 minutos por lado en la sartén."],["Cook the chicken strips until no pink is left.", "Warm the cooked rice and beans.", "Put everything on the tortilla with the cheese and tomato. Fold the sides and roll.", "Toast it in the pan for 2 minutes per side."]],
quesadilla:['dc',8,["Pon el queso sobre media tortilla y dóblala.", "Cocínala 3 minutos por lado a fuego medio, hasta que se derrita."],["Put the cheese on half the tortilla and fold it.", "Cook for 3 minutes per side over medium heat, until it melts."]],
bolonesa:['ac',35,["Dora la cebolla en el aceite. Agrega la carne y cocina hasta que no quede rosada.", "Echa el tomate licuado y cocina 20 minutos a fuego bajo.", "Cocina los fideos lo que diga el paquete.", "Sirve con la salsa y el queso."],["Brown the onion in the oil. Add the beef and cook until no pink is left.", "Add the blended tomato and cook for 20 minutes over low heat.", "Cook the pasta as the package says.", "Serve with the sauce and cheese."]],
locro:['ac',35,["Dora la cebolla en el aceite.", "Agrega el zapallo y la papa en cubos con media taza de agua. Tapa 20 minutos.", "Echa el choclo y la leche, y cocina 5 minutos más.", "Mezcla el queso y sirve con el arroz."],["Brown the onion in the oil.", "Add the diced squash and potato with half a cup of water. Cover for 20 minutes.", "Add the corn and milk, and cook 5 more minutes.", "Mix in the cheese and serve with the rice."]]};
const Comida=(()=>{
  const LIB=['d','s1','a','s2','c','s3','s4'],TODOS=['d','s1','a','s2','c','s3','s4'];
  const NOM={d:'Desayuno',a:'Almuerzo',c:'Cena'};
  const r1=n=>Math.round(n*10)/10,cero=()=>({k:0,p:0,c:0,g:0}),suma=L=>L.reduce((t,x)=>({k:t.k+x.k,p:t.p+x.p,c:t.c+x.c,g:t.g+x.g}),cero());
  const de=(a,g)=>({k:a.k*g/100,p:a.p*g/100,c:a.c*g/100,g:a.g*g/100}),ingr=L=>suma(L.filter(([i])=>ALIM[i]).map(([i,g])=>de(ALIM[i],g))),peso=L=>L.reduce((t,[,g])=>t+g,0);
  /* Una cosa que se puede anotar: alimento, plato o plato propio. {n, po, gr, k,p,c,g por 100 g} */
  const ver=(id,mi)=>{if(ALIM[id])return ALIM[id];const q=PLATO[id]||(mi||[]).find(x=>x.i==id);if(!q)return null;/* producto con etiqueta: trae sus valores por 100 g */if(q.m)return{i:id,n:q.n,en:q.n,mio:true,prod:true,po:q.po?'1 porción':'100 g',pe:q.po?'1 serving':'100 g',gr:q.gr,k:q.m[0],p:q.m[1],c:q.m[2],g:q.m[3],s:''};const por=q.por||1,w=peso(q.ing),t=ingr(q.ing),f=w?100/w:0;return{i:id,n:q.n,en:q.en||q.n,mio:!PLATO[id],base:q.base,plato:true,ing:q.ing,por,po:'1 plato',pe:'1 plate',gr:Math.round(w/por),k:t.k*f,p:t.p*f,c:t.c*f,g:t.g*f,s:q.s||''}};
  /* Qué snacks van y en qué orden, según cuántos eligió */
  const snacks=n=>[[],['s2'],['s1','s2'],['s1','s2','s3'],['s1','s2','s3','s4']][n]||[];
  const orden=(n,dia={})=>TODOS.filter(k=>k.length==1||snacks(n).includes(k)||(dia[k]||[]).length);
  const nombre=(k,L)=>NOM[k]||(L.filter(x=>x.length>1).length>1?'Snack '+(L.filter(x=>x.length>1).indexOf(k)+1):'Snack');
  const parte=(k,n)=>{const s=Math.min(.3,n*.09);return k.length>1?(n?s/n:0):{d:.28,a:.4,c:.32}[k]*(1-s)};
  /* Meta diaria. Gasto en reposo con la fórmula de Mifflin-St Jeor y un factor por los días que entrena.
     Solo se baja la meta si dijo que es adulto, quiere bajar y su peso no está por debajo de lo sano. */
  const meta=({kg,h,sexo,edad,dias,goal,target})=>{const a=edad||30,m=h/100,imc=kg/(m*m),gasto=(10*kg+6.25*h-5*a+(sexo=='m'?-161:5))*(1.35+.045*dias),min=sexo=='m'?1400:1700;
    let k=gasto,por='mantener';const ok=edad>=18;
    if(imc<18.5){k=gasto+300;por='subir'}else if(goal=='bajar'&&ok&&(!target||target/(m*m)>=18.5)){k=Math.max(Math.min(min,gasto),gasto-Math.min(500,gasto*.15));por='bajar'}else if(goal=='musculo'){k=gasto+200;por='musculo'}
    return{k:Math.round(k/50)*50,por,gasto}};
  const macros=(k,kg,h)=>{const m=h/100,p=Math.min(Math.round(Math.min(kg,25*m*m)*1.6),Math.round(k*.3/4)),g=Math.round(k*.28/9);return{p,g,c:Math.max(0,Math.round((k-p*4-g*9)/4))}};
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  let IDX;
  const busca=(q,mi,solo)=>{if(!IDX)IDX=[...Object.values(PLATO),...Object.values(ALIM)].map(x=>({i:x.i,a:!!ALIM[x.i],t:norm(x.n+' '+x.en+' '+x.s),n:norm(x.n),e:norm(x.en)}));
    const w=norm(q).split(/\s+/).filter(x=>x&&!/^(de|con|la|el|y|a|al|with|and)$/.test(x));if(!w.length)return[];
    const P=[...(solo?[]:(mi||[]).map(x=>({i:x.i,t:norm(x.n),n:norm(x.n),e:norm(x.n)}))),...IDX.filter(x=>!solo||x.a)];
    const pt=x=>Math.min(...[x.n,x.e].map(n=>n.startsWith(w[0])?0:(' '+n).includes(' '+w[0])?1:2));
    return P.filter(x=>w.every(y=>x.t.includes(y)||y.length>4&&x.t.includes(y.replace(/e?s$/,'')))).map((x,j)=>[pt(x),j,x.i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,40).map(x=>x[2])};
  /* Recetas que mejor calzan con lo que le queda para esa comida; si va corto de proteína, pesan más las que traen más */
  const ideas=(k,kcal,prot,salta=0)=>{const t=k.length>1?'s':k,L=Object.keys(RECETA).filter(r=>RECETA[r][0].includes(t)).map(r=>{const v=ver(r),q=v.k*v.gr/100,p=v.p*v.gr/100;return[Math.abs(q-kcal)/Math.max(kcal,150)+Math.max(0,prot-p)/Math.max(prot,15)*.6,r]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const n=L.length;return[0,1].map(i=>L[(salta*2+i)%n]).filter((x,i,a)=>a.indexOf(x)==i)};
  /* Revisa lo que viene de una copia antes de guardarlo */
  const ent=(x,a,b)=>typeof x=='number'&&isFinite(x)?Math.max(a,Math.min(b,Math.round(x))):0;
  const limpia=o=>{const r={n:2,d:{},mi:[]};if(!o||typeof o!='object')return r;r.n=ent(o.n,0,4);if(ent(o.edad,0,99))r.edad=ent(o.edad,14,99);if(ent(o.meta,0,9999))r.meta=ent(o.meta,1400,5000);if(o.luz)r.luz=1;
    const ING=L=>(Array.isArray(L)?L:[]).filter(x=>Array.isArray(x)&&ALIM[x[0]]&&x[1]>0).slice(0,30).map(x=>[x[0],ent(x[1],1,20000)]);
    for(const x of(Array.isArray(o.mi)?o.mi:[]).slice(0,200))if(x&&/^m[a-z0-9]{4,14}$/.test(x.i)&&typeof x.n=='string'&&ING(x.ing).length)r.mi.push({i:x.i,...((ALIM[x.base]||PLATO[x.base])&&{base:x.base}),n:x.n.slice(0,40),por:ent(x.por,1,30)||1,ing:ING(x.ing)});
    for(const x of(Array.isArray(o.mi)?o.mi:[]).slice(0,200))if(x&&/^m[a-z0-9]{4,14}$/.test(x.i)&&typeof x.n=='string'&&Array.isArray(x.m)&&x.m.length==4&&x.m.every(y=>typeof y=='number'&&y>=0&&y<=950))r.mi.push({i:x.i,n:x.n.slice(0,40),m:x.m.map(r1),gr:ent(x.gr,1,1000)||100,...(x.po&&{po:1}),...(/^\d{8,13}$/.test(x.cb)&&{cb:x.cb})});
    if(o.d&&typeof o.d=='object')for(const f of Object.keys(o.d))if(/^20\d{6}$/.test(f)&&o.d[f]&&typeof o.d[f]=='object'){const D={};for(const s of TODOS){const L=(Array.isArray(o.d[f][s])?o.d[f][s]:[]).filter(x=>x&&typeof x.i=='string'&&(ALIM[x.i]||PLATO[x.i]||/^m[a-z0-9]{4,14}$/.test(x.i)&&typeof x.n=='string')&&isFinite(x.w)&&isFinite(x.k)).slice(0,40).map(x=>({i:x.i,w:ent(x.w,1,5000),k:ent(x.k,0,2e4),p:ent(x.p,0,2e3),c:ent(x.c,0,4e3),g:ent(x.g,0,2e3),...(typeof x.f=='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]{100,40000}$/.test(x.f)&&{f:x.f}),...(ALIM[x.i]||PLATO[x.i]?{}:{n:x.n.slice(0,40)})}));if(L.length)D[s]=L}if(Object.keys(D).length)r.d[f]=D}
    if(o.h&&typeof o.h=='object')for(const f of Object.keys(o.h).slice(-800))if(/^20\d{6}$/.test(f)&&ent(o.h[f],0,3e4)){r.h=r.h||{};r.h[f]=ent(o.h[f],0,3e4)}
    if(Array.isArray(o.ojo)){const J=o.ojo.filter(x=>Array.isArray(x)&&/^[a-z0-9]{2,16}$/.test(x[0])&&Array.isArray(x[1])&&x[1].every(y=>Array.isArray(y)&&isFinite(y[0])&&isFinite(y[1]))).slice(-60).map(x=>[x[0],x[1].slice(0,12).map(y=>[+y[0],+y[1]])]);if(J.length)r.ojo=J}
    return r};
  return{ver,ingr,peso,suma,de,snacks,orden,nombre,parte,meta,macros,busca,ideas,limpia,r1}})();
/* ---------- Dibujos de las recetas: el plato visto desde arriba ---------- */
const dibujo=(()=>{
  const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  const C=(x,y,r,f,e='')=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${f}" ${e}/>`,E=(x,y,a,b,f,g=0,e='')=>`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${a}" ry="${b}" fill="${f}" transform="rotate(${g|0} ${x.toFixed(1)} ${y.toFixed(1)})" ${e}/>`,R=(x,y,w,h,r,f,g=0,e='')=>`<rect x="${(x-w/2).toFixed(1)}" y="${(y-h/2).toFixed(1)}" width="${w}" height="${h}" rx="${r}" fill="${f}" transform="rotate(${g|0} ${x.toFixed(1)} ${y.toFixed(1)})" ${e}/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,L=(d,c,w)=>P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
  /* n cosas repartidas dentro de un óvalo, de atrás hacia adelante */
  const riega=(n,x,y,a,b,s,f)=>{const z=azar(s),Q=[];for(let i=0;i<n;i++){const t=i*2.39996+z()*.5,d=Math.sqrt((i+.5)/n);Q.push([x+Math.cos(t)*a*d,y+Math.sin(t)*b*d,z()])}return Q.sort((p,q)=>p[1]-q[1]).map(([u,v,w])=>f(u,v,w)).join('')};
  const plato=(c='#f3efe8',b='#dcd5ca')=>E(104,110,88,86,'#0004')+C(100,102,88,b)+C(100,100,88,c)+C(100,100,64,'#fff8')+`<circle cx="100" cy="100" r="66" fill="none" stroke="${b}" stroke-width="2"/>`;
  const bol=(c,f)=>E(104,112,84,82,'#0004')+C(100,103,84,'#16130f55')+C(100,100,84,c)+C(100,100,74,'#0003')+C(100,102,72,f);
  const arroz=(x,y,a,b,s,c='#fffdf6',d='#e6dfcf')=>E(x,y+4,a+3,b+3,'#0002')+E(x,y,a,b,d)+riega(Math.round(a*b/9),x,y,a-2,b-2,s,(u,v,w)=>E(u,v,4.4,1.9,w>.5?c:d=='#e6dfcf'?'#f4eedf':c,w*360));
  const hoja=(x,y,s,g,c='#4f9e3f')=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})">${P('M0 0C6-14 20-18 30-14 42-18 52-6 48 4 52 14 40 20 30 16 20 22 6 14 0 0z',c)}${L('M2 0C16-2 30 0 46 1M16-1l6-8M28 0l7-8M18 1l7 7M30 1l7 7','#a5d67c',1.6)}</g>`;
  const tomate=(x,y,r)=>C(x,y,r,'#c92c20')+C(x,y,r*.84,'#ee5340')+[0,1,2,3,4].map(i=>{const t=i*1.2566;return E(x+Math.cos(t)*r*.48,y+Math.sin(t)*r*.48,r*.24,r*.16,'#ffb183',t*57.3)}).join('')+C(x,y,r*.14,'#ffd0b0');
  const huevoD=(x,y,r)=>E(x+1,y+2,r,r*.86,'#0002')+E(x,y,r,r*.86,'#fffef8')+C(x,y,r*.5,'#f6b52c')+C(x-r*.14,y-r*.14,r*.14,'#ffe08a');
  const frito=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-30-6C-32-26-10-32 4-28 22-34 36-16 30 0 38 16 20 30 4 26-12 34-34 20-30-6z','#0002','transform="translate(1 3)"')}${P('M-30-6C-32-26-10-32 4-28 22-34 36-16 30 0 38 16 20 30 4 26-12 34-34 20-30-6z','#fffdf7')}${C(0,0,13,'#f4a81f')}${C(-4,-4,4,'#ffe08a')}</g>`;
  const cebolla=(x,y,r,g)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g|0})">${L(`M${-r} 0A${r} ${r} 0 01${r} 0`,'#a63a7a',4)}${L(`M${-r} 0A${r} ${r} 0 01${r} 0`,'#f2d4e6',1.8)}</g>`;
  const camote=(x,y,r)=>E(x,y+2,r,r*.86,'#9c4210')+E(x,y,r,r*.86,'#f08a2c')+E(x,y,r*.72,r*.6,'#f9a548');
  const maiz=(x,y,s)=>riega(18,x,y,20,13,s,(u,v)=>E(u,v,4.6,3.8,'#f7d568',0,'stroke="#d9a92f" stroke-width=".8"'));
  const palta=(x,y,g,s=1)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})">${P('M-24 0C-20-14 18-16 26-2 20 4-14 8-24 0z','#3d6b25')}${P('M-21-1C-17-11 16-13 22-3 16 1-12 4-21-1z','#cfe07a')}${P('M-14-3C-9-8 9-9 15-4','none','stroke="#eef3b0" stroke-width="2.4" stroke-linecap="round"')}</g>`;
  const brocoli=(x,y,s)=>P(`M${x-4} ${y}h8l2 18h-12z`,'#a9cf7c')+riega(14,x,y-4,15*s,11*s,7,(u,v,w)=>C(u,v,6*s,w>.5?'#3f8a33':'#56a844'));
  const limon=(x,y,r)=>C(x,y,r,'#5d9a2b')+C(x,y,r*.86,'#eaf4b8')+[0,1,2,3,4,5,6,7].map(i=>{const a=i*.7854,b=a+.62;return P(`M${x} ${y}L${(x+Math.cos(a)*r*.76).toFixed(1)} ${(y+Math.sin(a)*r*.76).toFixed(1)}A${r*.76} ${r*.76} 0 01${(x+Math.cos(b)*r*.76).toFixed(1)} ${(y+Math.sin(b)*r*.76).toFixed(1)}z`,'#a9d04a')}).join('');
  const zanah=(x,y,r)=>C(x,y+1.5,r,'#b9530f')+C(x,y,r,'#f5892b')+C(x,y,r*.5,'#ffab55');
  const verde=(n,x,y,a,b,s)=>riega(n,x,y,a,b,s,(u,v,w)=>E(u,v,3.4,1.9,w>.5?'#3f8f35':'#67b84b',w*360));
  const D={
  r1:()=>bol('#3c6e8f','#e9d3a8')+riega(90,100,102,68,68,5,(u,v,w)=>E(u,v,5,3.2,w>.6?'#f6e6c5':w>.3?'#dcbf8b':'#cda970',w*360))+L('M44 84C62 66 74 98 92 78S120 64 138 82M52 126c16-16 30 14 46-4s28-6 50-12','#a8662a',6)+[[74,70],[100,62],[126,72],[140,96],[60,96],[82,98],[110,92]].map(([x,y])=>C(x+1,y+2.5,15,'#0003')+C(x,y,15,'#e8cf74')+C(x,y,13.4,'#fdf3c9')+[0,1,2].map(i=>E(x+Math.cos(i*2.1)*4,y+Math.sin(i*2.1)*4,2.2,1,'#a98a4a',i*120)).join('')).join(''),
  r2:()=>plato()+[[68,-8],[134,6]].map(([x,g])=>`<g transform="rotate(${g} ${x} 100)">${R(x,103,62,92,16,'#0003')}${R(x,100,62,92,16,'#a8622a')}${R(x,100,54,84,13,'#e9bd7f')}${P(`M${x-22} 66q22-10 44 0 6 34 0 68-22 10-44 0-6-34 0-68z`,'#a9c64f')}${riega(12,x,100,20,32,x,(u,v)=>C(u,v,3,'#c9dd78'))}${tomate(x,76,13)}${huevoD(x-5,102,16)}${huevoD(x+5,124,15)}${riega(9,x,104,18,28,x+3,(u,v)=>C(u,v,1.2,'#3a2a1c'))}</g>`).join(''),
  r3:()=>plato()+hoja(30,126,.8,-50)+hoja(150,58,.7,20)+P('M36 104C34 64 74 46 108 50c36 4 58 28 54 56-38 26-92 24-126-2z','#0003','transform="translate(2 5)"')+P('M36 104C34 64 74 46 108 50c36 4 58 28 54 56-38 26-92 24-126-2z','#f2b632')+P('M44 98C46 68 78 56 106 58c28 2 46 20 46 40-34 20-78 18-108 0z','#ffd25e')+riega(12,98,80,42,16,11,(u,v,w)=>w>.5?E(u,v,7,4,'#3f8f35',w*360):R(u,v,8,7,2,'#e2442f',w*300))+riega(7,98,82,38,14,23,(u,v,w)=>R(u,v,6,6,1.5,'#fff7e0',w*360))+tomate(70,140,15)+tomate(98,146,15)+R(140,138,40,24,11,'#c98642',-20)+R(140,135,32,15,7,'#eec38a',-20),
  r4:()=>bol('#7a4b8f','#fdfbf6')+L('M52 108c14-30 56-40 80-16M60 128c26 20 62 12 78-14','#ece5da',5)+riega(46,72,118,30,26,9,(u,v,w)=>E(u,v,5.4,3.4,w>.5?'#c98a3e':w>.25?'#9d6226':'#e5b56c',w*360))+[[104,72,-10],[130,86,20],[122,112,60],[92,92,-40]].map(([x,y,g])=>`<g transform="translate(${x} ${y}) rotate(${g})">${P('M0 17C-16 6-16-10-8-13q8-3 8 1 0-4 8-1C16-10 16 6 0 17z','#c9202f')}${P('M0 12C-9 5-10-5-5-8q5-2 5 2 0-4 5-2C10-5 9 5 0 12z','#f7909a')}</g>`).join('')+[[82,62],[146,108],[108,134],[130,132],[72,82],[112,96]].map(([x,y])=>C(x,y+1,8.5,'#232a5c')+C(x,y,8,'#4656a6')+C(x-2,y-2,2.6,'#8fa0e4')).join(''),
  r5:()=>plato()+hoja(36,68,1.25,-28)+hoja(60,46,1,10)+E(96,104,48,36,'#f5efd8')+riega(22,96,100,42,30,4,(u,v,w)=>R(u,v+2,17,15,4,'#cfc4ae',w*90)+R(u,v,17,15,4,w>.5?'#ffffff':'#f7f0e4',w*90))+riega(13,96,92,38,24,14,(u,v,w)=>cebolla(u,v,11,w*360))+riega(9,96,98,38,24,31,(u,v,w)=>R(u,v,5,4,1,'#e2361f',w*360))+verde(18,96,98,42,28,8)+camote(140,132,17)+camote(150,108,16)+maiz(66,142,3)+limon(150,76,12),
  r6:()=>plato()+arroz(66,70,32,26,3)+riega(13,136,76,26,26,6,(u,v,w)=>R(u,v+2,34,8,2,'#b57a1e',w*180)+R(u,v,34,8,2,w>.5?'#f6c95a':'#eab53e',w*180))+E(98,128,56,28,'#5a2c124d')+riega(17,98,124,48,24,17,(u,v,w)=>R(u,v+2,24,10,5,'#35180b',w*180)+R(u,v,24,10,5,w>.5?'#7a3f20':'#93512b',w*180))+riega(7,98,122,46,20,44,(u,v,w)=>`<g transform="rotate(${w*360|0} ${u} ${v})">${P(`M${u-11} ${v}a11 11 0 0122 0z`,'#d8331f')}${P(`M${u-7} ${v-1}a7 7 0 0114 0z`,'#ff8a68')}</g>`)+riega(9,98,122,48,22,52,(u,v,w)=>cebolla(u,v,10,w*360))+verde(20,98,120,48,22,9),
  r7:()=>plato()+arroz(64,76,32,28,3,'#f5e3b4','#dcc183')+riega(26,64,76,28,24,8,(u,v)=>L(`M${(u-2).toFixed(1)} ${v.toFixed(1)}a2 2 0 103 0`,'#b98d45',1))+hoja(112,50,1,-10)+hoja(122,70,.95,20,'#67b34a')+tomate(128,62,12)+tomate(150,78,11)+palta(140,98,16)+P('M44 126c8-22 48-30 78-22 24 6 30 26 14 38-22 14-54 16-76 8-12-4-20-14-16-24z','#0003','transform="translate(2 5)"')+P('M44 126c8-22 48-30 78-22 24 6 30 26 14 38-22 14-54 16-76 8-12-4-20-14-16-24z','#d9913f')+P('M50 126c8-17 44-23 70-17 20 5 24 20 12 29-20 12-48 13-68 6-10-3-17-10-14-18z','#f0b767')+L('M64 112l12 36M82 107l13 43M100 105l12 41M117 107l10 30','#8a4a19',5)+verde(10,90,124,38,14,5),
  r8:()=>plato()+arroz(66,72,32,26,3)+E(116,118,50,36,'#5f3516')+E(116,115,48,33,'#8a5125')+riega(80,116,115,45,30,21,(u,v,w)=>E(u,v,4.6,3.4,w>.6?'#b87a3f':w>.3?'#9a6130':'#7a4620',w*360))+hoja(118,54,.95,-8)+tomate(132,58,12)+tomate(152,72,11)+huevoD(60,122,18)+huevoD(74,142,17)+verde(12,116,112,38,22,6),
  r9:()=>plato()+arroz(100,92,58,48,3,'#a9c45a','#6f9135')+riega(16,100,90,50,40,13,(u,v)=>C(u,v,4.6,'#4f9a33')+C(u-1,v-1,1.6,'#a4d978'))+riega(13,100,92,50,40,29,(u,v,w)=>R(u,v,8,8,2,'#f5892b',w*90))+P('M62 118c6-22 46-28 70-16 18 10 16 30-4 36-24 7-44 6-58-1-8-5-10-12-8-19z','#0003','transform="translate(2 5)"')+P('M62 118c6-22 46-28 70-16 18 10 16 30-4 36-24 7-44 6-58-1-8-5-10-12-8-19z','#b96a24')+P('M68 118c6-16 40-21 60-12 13 7 11 21-4 25-20 6-38 5-49 0-6-3-8-8-7-13z','#e0964a')+L('M80 110q14-8 32-6M78 122q20 8 44 0','#f6c487',3)+[0,1,2,3,4].map(i=>cebolla(66+i*17,62+(i%2)*6,12,i*50)).join('')+R(118,60,30,6,3,'#d8331f',24)+R(84,70,28,6,3,'#d8331f',-30),
  r10:()=>plato()+[[58,70],[80,58],[64,92],[104,54]].map(([x,y])=>camote(x,y,17)).join('')+brocoli(136,72,1.05)+brocoli(154,96,.9)+brocoli(128,94,.85)+P('M36 132c14-26 64-34 100-18 10 4 20 2 28-6 2 14 0 26-6 34-8-6-16-6-26-2-36 14-80 14-96-8z','#0003','transform="translate(2 5)"')+P('M36 132c14-26 64-34 100-18 10 4 20 2 28-6 2 14 0 26-6 34-8-6-16-6-26-2-36 14-80 14-96-8z','#dba864')+P('M46 131c14-18 54-24 86-11-24 18-70 24-86 11z','#f8deab')+L('M64 122q4 8 0 15M82 118q5 9 0 19M100 117q5 9 0 18','#c98d47',2.5)+verde(14,86,128,36,9,5)+limon(118,142,13),
  r11:()=>bol('#2f6f5c','#dcecc2')+hoja(36,80,1.3,-20)+hoja(92,46,1.3,10,'#67b34a')+hoja(60,130,1.2,20)+hoja(112,120,1.1,-10,'#67b34a')+riega(11,92,104,40,32,7,(u,v,w)=>R(u,v+2,20,15,5,'#9c6f58',w*120)+R(u,v,20,15,5,'#dcae94',w*120)+L(`M${(u-6).toFixed(1)} ${v.toFixed(1)}h11`,'#c08f76',1.5))+maiz(72,76,5)+maiz(122,86,9)+tomate(62,112,13)+tomate(108,140,13)+palta(132,112,70)+palta(96,62,-10)+huevoD(118,64,17)+huevoD(144,84,16),
  r12:()=>bol('#b5452c','#f0b94a')+E(100,98,62,60,'#f8cf6b')+[0,1,2,3,4,5,6].map(i=>L(`M${46+i*5} ${74+i*8}c14-18 24 16 38-2s18 6 24-4`,i%2?'#fff0bf':'#fbe09a',5)).join('')+riega(8,96,112,42,30,5,(u,v,w)=>R(u,v+2,24,11,5,'#c99a66',w*180)+R(u,v,24,11,5,'#fbe6c8',w*180))+[[62,82],[128,76],[142,110],[84,136],[116,128]].map(([x,y])=>zanah(x,y,10)).join('')+[[72,112],[108,68],[132,134]].map(([x,y])=>R(x,y+2,20,18,4,'#c9a648',20)+R(x,y,20,18,4,'#fbeaa0',20)).join('')+verde(26,100,102,54,48,12)+C(80,66,3,'#fff6')+C(140,92,4,'#fff6'),
  r13:()=>plato()+hoja(34,70,1,-30)+hoja(128,52,1,20)+hoja(40,138,1,30)+E(103,112,52,48,'#0003')+C(100,104,48,'#d99a1c')+C(100,98,48,'#f7c33a')+C(100,98,42,'#ffd868')+riega(12,100,98,24,20,7,(u,v,w)=>R(u,v+1.5,16,11,4,'#a87a62',w*160)+R(u,v,16,11,4,'#e2b79d',w*160))+palta(84,76,-24)+palta(118,80,20)+huevoD(100,98,17)+[[126,116]].map(([x,y])=>E(x,y+1,8,6,'#2c1730')+E(x,y,8,6,'#5a2f60')+C(x-2,y-2,1.8,'#c9a0cf')).join('')+verde(14,100,104,34,28,4),
  r14:()=>E(104,182,52,9,'#0004')+P('M62 36h76l-10 138q-1 8-9 8H81q-8 0-9-8z','#ffffff2e')+P('M66 56h68l-8 114q-1 7-8 7H82q-7 0-8-7z','#e9c987')+P('M66 56h68l-1 14q-34 10-66 0z','#fbe9bf')+E(100,56,34,8,'#fff6dc')+P('M72 84l6 80','none','stroke="#fff7" stroke-width="6" stroke-linecap="round"')+R(121,52,7,74,3.5,'#e6385a',14)+riega(12,98,56,24,4,6,(u,v,w)=>E(u,v,4,2,'#b98442',w*180))+E(100,36,38,8,'none',0,'stroke="#ffffff66" stroke-width="2.5"')+[[36,160],[52,172],[164,166]].map(([x,y])=>C(x,y+2,15,'#0003')+C(x,y,15,'#e8cf74')+C(x,y,13.2,'#fdf3c9')+[0,1,2].map(i=>E(x+Math.cos(i*2.1)*4,y+Math.sin(i*2.1)*4,2.2,1,'#a98a4a',i*120)).join('')).join(''),
  r15:()=>plato()+[0,1,2,3,4,5,6].map(i=>{const t=-2.75+i*.42;return`<g transform="translate(${(100+Math.cos(t)*52).toFixed(1)} ${(98+Math.sin(t)*52).toFixed(1)}) rotate(${(t*57.3)|0})">${R(0,3,48,12,3,'#a84a0c')}${R(0,0,48,12,3,'#f58a2c')}${R(0,-3,44,3,1.5,'#ffb869')}</g>`}).join('')+C(102,118,44,'#0003')+C(100,114,44,'#4a7f8f')+C(100,112,38,'#e6c88c')+L('M78 112a22 22 0 1122 22 14 14 0 11-10-24 7 7 0 0110 6','#cfa961',5)+riega(7,100,112,22,20,8,(u,v)=>C(u,v+1,5,'#b98a42')+C(u,v,5,'#f0d59a'))+P('M84 124q14 10 30 0','none','stroke="#d9a520" stroke-width="4" stroke-linecap="round"')+verde(9,100,112,24,22,3),
  r16:()=>plato()+[[62,70,-60],[92,54,-25],[126,60,15],[52,104,-95],[148,90,50]].map(([x,y,g])=>`<g transform="translate(${x} ${y}) rotate(${g})">${P('M-28 2C-22-22 22-22 28 2 14 16-14 16-28 2z','#0003','transform="translate(1 4)"')}${P('M-28 2C-22-22 22-22 28 2z','#cf2b33')}${P('M-28 2C-14-9 14-9 28 2 14 16-14 16-28 2z','#fff3d2')}${E(-4,4,2,4,'#6b3a1c',20)}${E(6,4,2,4,'#6b3a1c',-20)}</g>`).join('')+E(104,126,40,28,'#0002')+riega(30,102,122,36,24,10,(u,v,w)=>E(u,v+1.5,8,5,'#8f5522',w*360)+E(u,v,8,5,w>.5?'#e0a860':'#cf9148',w*360)+L(`M${(u-3).toFixed(1)} ${v.toFixed(1)}h6`,'#a86a2c',1))};
  return id=>D[id]?`<svg viewBox="0 0 200 200" role="img" aria-label="${PLATO[id].n}"><rect width="200" height="200" fill="#4a3f38"/><path d="M0 46h200M0 104h200M0 160h200" stroke="#3d332d" stroke-width="2"/>${D[id]()}</svg>`:''})();
/* Inglés */
for(const x of[...Object.values(ALIM),...Object.values(PLATO)]){Idioma.mete(x.n,x.en);if(x.po)Idioma.mete(x.po,x.pe)}
for(const r of Object.values(RECETA))r[2].forEach((t,i)=>Idioma.mete(t,r[3][i]));
