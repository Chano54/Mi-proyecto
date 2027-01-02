/* Idiomas. La app se escribe en español; si la persona elige inglés, cada texto se traduce justo antes de verse.
   Para agregar un texto nuevo: escribirlo en español en la app y poner aquí su traducción (DIC, o PAT si lleva números o nombres).
   '^' al inicio: siempre con mayúscula (días de la semana, por ejemplo). Idioma.falta junta los textos sin traducir. */
const PAISES='AF AL DE AD AO AG SA DZ AR AM AU AT AZ BS BD BB BH BE BZ BJ BY BO BA BW BR BN BG BF BI BT CV KH CM CA QA TD CL CN CY CO KM CG CD KP KR CI CR HR CU DK DM EC EG SV AE ER SK SI ES US EE SZ ET PH FI FJ FR GA GM GE GH GD GR GT GN GQ GW GY HT HN HK HU IN ID IQ IR IE IS IL IT JM JP JO KZ KE KG KI KW LA LS LV LB LR LY LI LT LU MK MG MY MW MV ML MT MA MH MU MR MX FM MD MC MN ME MZ MM NA NR NP NI NE NG NO NZ OM NL PK PW PA PG PY PE PL PT PR GB CF CZ DO RW RO RU WS KN SM VC LC ST SN RS SC SL SG SY SO LK ZA SD SS SE CH SR TH TW TZ TJ PS TL TG TO TT TN TM TR TV UA UG UY UZ VU VA VE VN YE DJ ZM ZW'.split(' ');
const HISPANOS='AR BO CL CO CR CU DO EC ES GQ GT HN MX NI PA PE PR PY SV UY VE'.split(' ');
const HUSOS={Lima:'PE',Bogota:'CO',Santiago:'CL',Guayaquil:'EC',La_Paz:'BO',Caracas:'VE',Asuncion:'PY',Montevideo:'UY',Mexico_City:'MX',Monterrey:'MX',Tijuana:'MX',Cancun:'MX',Panama:'PA',Costa_Rica:'CR',Guatemala:'GT',El_Salvador:'SV',Tegucigalpa:'HN',Managua:'NI',Havana:'CU',Santo_Domingo:'DO',Puerto_Rico:'PR',Madrid:'ES',Sao_Paulo:'BR',New_York:'US',Chicago:'US',Denver:'US',Los_Angeles:'US',Phoenix:'US',Toronto:'CA',Vancouver:'CA',London:'GB',Dublin:'IE',Paris:'FR',Berlin:'DE',Rome:'IT',Lisbon:'PT',Sydney:'AU',Melbourne:'AU',Auckland:'NZ',Tokyo:'JP'};
const paisAqui=()=>{try{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';if(/Argentina/.test(z)||/Buenos_Aires/.test(z))return'AR';const c=HUSOS[z.split('/').pop()];if(c)return c}catch(e){}const r=(navigator.language||'').split('-').pop().toUpperCase();return PAISES.includes(r)?r:'PE'};
const EX_EN={banca:'Barbell bench press',inclinado:'Incline barbell press',bancadb:'Dumbbell bench press',militar:'Overhead press',laterales:'Lateral raises',remo:'Barbell row',jalon:'Lat pulldown',muerto:'Deadlift',encog:'Dumbbell shrugs',curl:'Barbell curl',curldb:'Dumbbell curl',polea:'Cable triceps pushdown',muneca:'Barbell wrist curl',crunchp:'Cable crunch',sentadilla:'Barbell squat',prensa:'Leg press',extpierna:'Leg extension',curlpierna:'Machine leg curl',rumano:'Romanian deadlift',hipthrust:'Barbell hip thrust',talonesp:'Weighted calf raise',flexiones:'Push-ups',dominadas:'Pull-ups',remoinv:'Inverted row on a low bar',pike:'Pike push-ups',fondosb:'Chair dips',fondos:'Parallel bar dips',curlmoch:'Loaded backpack curl',colgado:'Dead hang',plancha:'Plank',crunch:'Crunches',sentlibre:'Bodyweight squats',zancadas:'Lunges (per leg)',puente:'Glute bridge',curldesl:'Sliding leg curl',talones:'Calf raises',elevpier:'Leg raises',bicicleta:'Bicycle crunches (per side)',escalador:'Mountain climbers (per leg)',barquito:'Boat hold',superman:'Superman',rodillas:'High knees (per leg)',jacks:'Jumping jacks',sentsalto:'Jump squats'};
/* Mismo orden que GUIA: [qué necesitas, pasos, errores] */
const GUIA_EN={
banca:['Barbell and flat bench',['Lie down with your eyes under the bar and your feet firm on the floor.','Pull your shoulders back and grip the bar slightly wider than your shoulders.','Lower the bar with control to mid-chest.','Push until your arms are straight.'],['Bouncing the bar off your chest.','Flaring your elbows straight out from your shoulders: around 45 degrees or a bit more is better.','Lifting heavy without someone to spot you.']],
inclinado:['Barbell and incline bench',['Set the bench to about 30 degrees.','Grip the bar slightly wider than your shoulders.','Lower it to your upper chest.','Push up without lifting your back.'],['Setting the bench too steep: that works the shoulder more than the chest.','Lifting your hips to help.']],
bancadb:['Two dumbbells and a bench',['Sit with the dumbbells on your thighs and lie back with them.','Start with your arms straight above your chest.','Lower slowly until they are beside your chest.','Push and bring them together at the top without banging them.'],['Lowering so fast that you lose control.','Bending your wrists back.']],
militar:['Barbell',['Stand with your feet hip-width apart and the bar at shoulder height.','Squeeze your abs and glutes.','Push the bar up, passing close to your face.','Finish with straight arms and lower with control.'],['Arching your lower back to lift more weight.','Pushing the bar forward.']],
laterales:['Two dumbbells',['Stand with the dumbbells at your sides and your elbows slightly bent.','Raise your arms out to the sides up to shoulder height.','Hold for one second at the top.','Lower slowly, in about two seconds.'],['Swinging your body to lift.','Using too much weight and shrugging your shoulders to your ears.']],
remo:['Barbell',['Bend your knees slightly and lean forward with a straight back.','Let the bar hang with your arms straight.','Pull toward your belly button, driving your elbows back.','Lower with control without standing up.'],['Rounding your back.','Raising your torso on each rep to use momentum.']],
jalon:['High cable',['Sit down and adjust the pad over your thighs.','Grip the bar wider than your shoulders and lift your chest.','Pull to your upper chest, elbows down.','Go up slowly until your arms are straight.'],['Pulling the bar behind your neck.','Leaning far back to use momentum.']],
muerto:['Barbell',['Place the bar over the middle of your feet.','Lower your hips, grab the bar and keep your back straight.','Push the floor with your feet and rise with the bar close to your legs.','Finish standing, then lower by pushing your hips back first.'],['Rounding your back: lower the weight if it happens.','Letting the bar drift away from your body.','Pulling with bent arms.']],
encog:['Two dumbbells',['Stand tall with a dumbbell in each hand.','Raise your shoulders toward your ears without bending your elbows.','Hold for one second at the top.','Lower slowly.'],['Rolling your shoulders in circles.','Pushing your head forward.']],
curl:['Barbell',['Stand holding the bar with your palms facing forward.','Keep your elbows against your body.','Raise the bar by bending only your elbows.','Lower slowly until your arms are straight.'],['Swinging your back.','Moving your elbows forward as you lift.']],
curldb:['Two dumbbells',['Stand with a dumbbell in each hand and your elbows close.','Lift while turning your palms up.','Squeeze your biceps for one second.','Lower slowly.'],['Using your body for momentum.','Dropping the weight.']],
polea:['High cable',['Stand facing the cable with your elbows against your body.','Push the bar down until your arms are straight.','Squeeze your triceps for one second.','Go up with control to chest height.'],['Letting your elbows drift away.','Pushing with your whole body.']],
muneca:['Barbell and bench',['Sit and rest your forearms on your thighs, palms up.','Let the bar go down by bending only your wrists.','Raise your wrists as high as you can.','Lower slowly.'],['Lifting your forearms.','Using so much weight that your wrists hurt.']],
crunchp:['High cable and rope',['Kneel facing the cable with the rope at the sides of your head.','Keep your hips still.','Curl your abs, bringing your elbows to your thighs.','Go up slowly.'],['Pulling with your arms.','Moving your hips back instead of curling your abs.']],
sentadilla:['Barbell and rack',['Rest the bar on your upper back, not on your neck.','Place your feet shoulder-width apart, toes slightly out.','Go down as if you were sitting, as far as you can keep your back straight.','Rise by pushing with your whole foot.'],['Letting your knees cave in.','Lifting your heels.','Lifting heavy without the safety bars.']],
prensa:['Leg press machine',['Rest your whole back and place your feet shoulder-width apart.','Release the safeties and lower until your knees are well bent.','Push with your whole foot.','Finish without snapping your knees straight.'],['Lifting your hips off the seat on the way down.','Locking your knees at the top.']],
extpierna:['Leg extension machine',['Adjust the pad just above your ankles.','Hold the sides of the seat.','Straighten your legs all the way up.','Lower slowly, without dropping the weight.'],['Kicking with momentum.','Lifting your hips off the seat.']],
curlpierna:['Leg curl machine',['Lie face down with the pad behind your ankles.','Press your hips into the bench.','Bend your knees, bringing your heels to your glutes.','Lower slowly.'],['Lifting your hips.','Dropping the weight.']],
rumano:['Barbell',['Stand holding the bar with your knees slightly bent.','Push your hips back with a straight back.','Lower the bar close to your legs until you feel a stretch behind them.','Come back by driving your hips forward.'],['Rounding your back by going too low.','Bending your knees as in a squat.']],
hipthrust:['Barbell and bench',['Rest your upper back on the bench and the bar on your hips, with a pad.','Plant your feet, close to your body.','Raise your hips until you are straight from shoulders to knees.','Squeeze your glutes for one second and lower.'],['Arching your lower back at the top.','Pushing with your toes.']],
talonesp:['Barbell or machine',['Stand with the weight resting on your upper back.','Raise your heels as high as you can.','Hold for one second at the top.','Lower slowly until you touch the floor.'],['Bouncing at the bottom.','Bending your knees to help.']],
flexiones:['Nothing',['Place your hands slightly wider than your shoulders.','Form a straight line from head to heels.','Lower until your chest is close to the floor.','Push until your arms are straight.'],['Letting your hips drop.','Going only halfway down. If it is hard, start with your hands on the wall.']],
dominadas:['Fixed bar',['Hang with your hands wider than your shoulders.','Squeeze your abs and pull your shoulders down.','Pull until your chin passes the bar.','Lower slowly until your arms are straight.'],['Swinging to get up.','Not going all the way down.']],
remoinv:['Fixed bar at waist height',['Use an anchored bar, like the ones in a park or gym. Never a table: it tips over.','Lie underneath, grab the bar and straighten your body.','Pull your chest toward the bar.','Lower with control.'],['Letting your hips drop.','Using something that is not fixed to the floor or wall.']],
pike:['Nothing',['Put your hands and feet down and raise your hips, like an upside-down V.','Lower your head to the floor by bending your elbows.','Keep your hips high.','Push until your arms are straight.'],['Dropping your hips and turning it into a regular push-up.','Hitting your head by going down too fast.']],
fondosb:['Sturdy chair',['Set the chair against the wall.','Place your hands on the edge and move your hips forward.','Lower by bending your elbows to about 90 degrees.','Push until your arms are straight.'],['Going too low: it puts a lot of stress on your shoulders.','Moving your hips away from the chair.']],
fondos:['Parallel bars',['Get up and hold yourself with straight arms.','Lean your torso slightly forward.','Lower until your elbows are at about 90 degrees.','Push all the way up.'],['Dropping down suddenly.','Continuing if your shoulder hurts.']],
curlmoch:['Backpack with books or bottles',['Fill the backpack and weigh it so you know how much you are lifting.','Hold the handle with both hands and keep your elbows against your body.','Raise it to your chest by bending your elbows.','Lower slowly.'],['Swinging your back.','Leaving loose things inside.']],
colgado:['Fixed bar',['Grab the bar at shoulder width.','Keep your body straight and your shoulders active.','Breathe normally and hold.','Step down with your feet, without jumping.'],['Hanging from something that is not well fixed.','Holding your breath.']],
plancha:['Nothing',['Rest on your forearms, elbows under your shoulders.','Straighten your legs and rest on your toes.','Squeeze your abs and glutes in a straight line.','Breathe and hold.'],['Letting your lower back sag.','Raising your hips too much.']],
crunch:['Nothing',['Lie down with your knees bent and your hands next to your head.','Lift your shoulders off the floor by squeezing your abs.','Breathe out on the way up.','Lower slowly.'],['Pulling your neck with your hands.','Using momentum to get up.']],
sentlibre:['Nothing',['Place your feet shoulder-width apart.','Go down as if you were sitting and bring your arms forward.','Go as low as you can keep your back straight.','Rise by pushing with your whole foot.'],['Letting your knees come together.','Lifting your heels.']],
zancadas:['Nothing',['Take a long step forward.','Lower until your back knee almost touches the floor.','Keep your torso upright.','Rise by pushing with your front leg. Do them all, then switch sides.'],['Taking a very short step.','Letting your knee cave inward.']],
puente:['Nothing',['Lie face up with your knees bent.','Push with your heels and raise your hips.','Squeeze your glutes for one second at the top.','Lower slowly.'],['Arching your lower back.','Pushing with your toes.']],
curldesl:['Socks or a towel on a smooth floor',['Lie face up with your heels on the towel and raise your hips.','Slide your feet until your legs are almost straight.','Pull your heels back toward you.','Keep your hips up the whole time.'],['Letting your hips drop.','Doing it too fast.']],
talones:['Nothing, or a step',['Stand tall, near a wall for balance.','Raise your heels as high as you can.','Hold for one second.','Lower slowly.'],['Bouncing.','Leaning forward.']],
elevpier:['Nothing',['Lie face up with your hands at your sides.','Keep your legs together and raise them straight until they point at the ceiling.','Lower slowly without touching the floor.','Press your lower back to the floor the whole time.'],['Arching your lower back.','Letting your legs drop.']],
bicicleta:['Nothing',['Lie face up with your hands next to your head.','Lift your shoulders off the floor.','Bring one knee toward you while you straighten the other leg.','Keep switching legs, as if pedaling.'],['Pulling your neck.','Going so fast that you lose control.']],
escalador:['Nothing',['Get into push-up position, with straight arms.','Bring one knee to your chest.','Switch legs quickly, as if you were running.','Keep your hips low and your abs tight.'],['Raising your hips.','Placing your hands too far forward.']],
barquito:['Nothing',['Sit and lean back a little with a straight back.','Raise your legs until you form a V.','Reach your arms forward.','Breathe and hold. If it is hard, bend your knees.'],['Hunching your back.','Holding your breath.']],
superman:['Nothing',['Lie face down with your arms stretched forward.','Raise your arms, chest and legs at the same time.','Hold for one second at the top.','Lower slowly.'],['Using momentum to get up.','Looking up and straining your neck.']],
rodillas:['Nothing',['Stand tall with your feet hip-width apart.','Raise one knee to waist height.','Switch legs quickly, as if running in place.','Land softly, on the ball of your foot.'],['Leaning back.','Landing hard on your heel.']],
jacks:['Nothing',['Stand with your feet together and your arms down.','Jump, opening your legs and raising your arms.','Jump again to come back.','Land softly, with your knees slightly bent.'],['Landing with stiff knees.','Raising your arms only halfway.']],
sentsalto:['Nothing',['Go down as in a squat.','Jump as high as you can.','Land softly and go down again right away.','If your knees hurt, do the squat without the jump.'],['Landing with your knees caving in.','Landing with straight legs.']]};
const FRASES_EN=['The tiredness leaves today. The pride stays.',"You don't have to do it perfectly. Just finish one more set.","Tomorrow's you will be glad you didn't stop.",'You already did the hardest part: starting.','Ranks are not given, they are forged.','Breathe for ten seconds and try one more set.','Half a workout is worth more than one that never started.','Nobody regrets having finished.','Every rep counts, even the slow ones.','The one who ranks up is the one who comes back tomorrow.'];
/* Mismo orden que PREG[..].o: [texto, detalle] */
const PREG_EN={src:['TikTok','Instagram','YouTube','A friend or relative','Searching online','Other'],metas:['Lose weight','Build muscle','Get stronger','Look better','Be healthier','Have more energy','Relieve stress','Sleep better','Gain confidence','Perform in my sport','Improve my posture','Build the habit'],
exp:['I have never trained','Less than 3 months','I stopped and I am coming back','I train sometimes, with no plan','3 months to 1 year','1 to 3 years','More than 3 years'],
place:[['At home, no equipment','With your body, a chair and a backpack'],['At home, with dumbbells','Dumbbells and your own body'],['At the gym','With barbells, dumbbells and machines'],['At a small gym','In a building, a hotel or a university'],['At a park with bars','Pull-ups, dips and more'],['Outdoors, no equipment','A court, the beach or any park']],
freno:['I have little time',"I don't know which exercises to do",'I get bored and quit','I feel shy about starting','I am tired when I get home',"I don't see results",'I have no one to go with','The gym is expensive'],sex:['Man','Woman']};
const FRENO_EN={tiempo:'Since you have little time, try the quick packs: they start at 5 minutes.',nose:"You don't need to know anything: each exercise comes with its animation and steps.",aburre:'So you stick with it, every record brings you closer to the next rank.',pena:'We all start at Bronze. Go at your own pace, nobody is watching you here.',cansado:'On days when you are tired, do just half. That counts too.',nada:'Here you see your progress in every set: your body lights up with your strength.',solo:'Forja keeps you company: it shows you each exercise and counts your reps with the camera.',plata:'Forja is free, and you can rank up without paying for a gym.'};
const TIPO_EN={ecto:['Ectomorph','Slim, narrow shoulders. Finds it hard to gain weight.','Eat enough and rest well: that is how your muscle grows.'],meso:['Mesomorph','Athletic, broad shoulders. Builds muscle easily.','Add weight little by little and you will notice changes quickly.'],endo:['Endomorph','Broad, with a thicker waist. Usually quite strong.','Add walks to your weight training and use your strength.']};
const ESTADO_EN={del3:['Severe thinness','Your weight is far below a healthy level. See a doctor before training hard: first you need to regain weight.'],del2:['Moderate thinness','Lift light weights, do almost no cardio and eat more. A doctor or nutritionist can help you gain weight safely.'],del1:['Mild thinness','Prioritize weights, do little cardio and eat a bit more at each meal.'],normal:['Normal weight','You are at a good starting point: stay consistent and progress little by little.'],sobre:['Overweight','Combine your weights with 30-minute walks on your days off.'],ob1:['Obesity class 1','Start without jumps: weights and walks are easier on your knees.'],ob2:['Obesity class 2',"Start gently and without jumps. Get a doctor's approval before pushing to your limit."],ob3:['Obesity class 3','Start with walks and gentle exercises. Talk to a doctor before pushing to your limit.']};
const Idioma=(()=>{
  let en=false,obs=null;const D=new Map(),falta=new Set();
  const mete=(a,b)=>{if(a&&b)D.set(a.toLowerCase(),b)};
  /* español | inglés, uno por línea */
  `lunes|^Monday
martes|^Tuesday
miércoles|^Wednesday
jueves|^Thursday
viernes|^Friday
sábado|^Saturday
domingo|^Sunday
Bronce|^Bronze
Plata|^Silver
Oro|^Gold
Esmeralda|^Emerald
Rubí|^Ruby
Diamante|^Diamond
Leyenda|^Legend
Sin rango|Unranked
Pecho|Chest
Espalda|Back
Hombros|Shoulders
Trapecio|Traps
Bíceps|Biceps
Tríceps|Triceps
Antebrazos|Forearms
Abdomen|Abs
Glúteos|Glutes
Cuádriceps|Quads
Femorales|Hamstrings
Pantorrillas|Calves
Piernas|Legs
Brazos|Arms
Principiante|Beginner
Intermedio|Intermediate
Avanzado|Advanced
Fácil|Easy
Medio|Medium
Difícil|Hard
Rangos|Ranks
Rango|Rank
Entrenar|Train
Rutinas|Routines
Ejercicios|Exercises
Ejercicio|Exercise
Amigos|Friends
Progreso|Progress
Perfil|Profile
Secciones|Sections
Retroceder|Back
Saltar|Skip
Salir|Exit
Siguiente|Next
Anterior|Previous
Empezar|Start
Continuar|Continue
Terminar|Finish
Pausar|Pause
Animar|Play
Seguir|Resume
Parar|Stop
Contar|Count
Listo|Done
Quitar|Remove
Borrar|Delete
Añadir|Add
Actualizar|Update
Compartir|Share
Guardar|Save
Guardado|Saved
Calcular|Calculate
Sumar|Add
Recuperar|Restore
Entendido|Got it
Menos|Less
Más|More
Hecha|Done
segundos|seconds
reps|reps
kg por mano|kg per hand
lb por mano|lb per hand
Libre|Free workout
Descansa|Rest
meta|goal
Tú|You
hoy|today
ayer|yesterday
Mañana|Tomorrow
Empuje|Push
Jalón|Pull
Arriba|Upper body
Abajo|Lower body
Barras|Bars
Todo el cuerpo|Full body
Pecho, hombros y tríceps|Chest, shoulders and triceps
Espalda, bíceps y trapecio|Back, biceps and traps
Un repaso completo, con poco descanso|A full workout, with short rests
Casa|Home
Mancuernas|Dumbbells
Gimnasio|Gym
Gimnasio pequeño|Small gym
Parque con barras|Park with bars
Aire libre|Outdoors
Estar bien|Feel good
Bajar de peso|Lose weight
Ganar músculo|Build muscle
Ganar fuerza|Get stronger
Muévete casi todos los días: pesas de 2 a 3 veces y caminatas los demás. Termina cada serie con fuerzas para 2 o 3 repeticiones más.|Move almost every day: weights 2 to 3 times and walks on the others. Finish each set with 2 or 3 reps left in you.
Entrena 3 días por semana y camina de 30 a 45 minutos los demás. Las pesas cuidan tu músculo mientras bajas; lo que comes decide cuánto bajas.|Train 3 days a week and walk 30 to 45 minutes on the others. Weights protect your muscle while you lose weight; what you eat decides how much you lose.
Entrena de 3 a 4 días. Haz de 6 a 12 repeticiones por serie y sube el peso cuando las completes todas.|Train 3 to 4 days. Do 6 to 12 reps per set and add weight when you complete them all.
Haz de 3 a 6 repeticiones pesadas en los ejercicios grandes y descansa de 2 a 3 minutos entre series.|Do 3 to 6 heavy reps on the big exercises and rest 2 to 3 minutes between sets.
Pecho y brazos|Chest and arms
Piernas y glúteos|Legs and glutes
Espalda y postura|Back and posture
Quemar grasa|Burn fat
Zona media firme|A firm core
Empuje con tu propio peso|Push with your own weight
Fuerza de la cintura para abajo|Strength from the waist down
Para los que pasan horas sentados|For people who sit for hours
Sube tu pulso y suda|Raise your heart rate and sweat
Un poco de todo|A bit of everything
Cuerpo de frente|Front of the body
Cuerpo de espaldas|Back of the body
De frente|Front
De espaldas|Back
¿De dónde eres?|Where are you from?
Así te pongo tu idioma y tus medidas.|This sets your language and units.
País|Country
Idioma|Language
Idioma y medidas|Language and units
Puedes cambiarlo cuando quieras en Perfil.|You can change it anytime in Profile.
Peso en|Weight in
Talla en|Height in
Kilos|Kilos
Libras|Pounds
Centímetros|Centimeters
Pies y pulgadas|Feet and inches
¿Cómo nos conociste?|How did you hear about us?
¿Qué quieres lograr?|What do you want to achieve?
Marca todas las que quieras.|Choose as many as you like.
¿Cuánto llevas entrenando?|How long have you been training?
Así decido cuántas series ponerte.|This tells me how many sets to give you.
2 series por ejercicio|2 sets per exercise
3 series por ejercicio|3 sets per exercise
4 series por ejercicio|4 sets per exercise
¿Dónde vas a entrenar?|Where will you train?
Puedes cambiarlo cuando quieras.|You can change it anytime.
Tu semana|Your week
Que no se te pase|Don't miss it
¿Qué es lo que más te frena?|What holds you back the most?
¿Cómo te llamas?|What's your name?
Así te voy a saludar.|That's how I'll greet you.
¿Con qué tabla de fuerza te medimos?|Which strength table should we use?
Los límites de cada rango son distintos.|The limits of each rank are different.
Tu peso y tu talla|Your weight and height
Tu rango compara tu fuerza con tu peso.|Your rank compares your strength with your weight.
¿Cómo está tu peso?|How is your weight?
Los pesos son para tu talla. Te marqué el que te sale; cámbialo si no te representa.|The weights are for your height. I marked the one that matches; change it if it doesn't represent you.
¿Cuál se parece más a tu cuerpo?|Which one looks most like your body?
¿A qué peso quieres llegar?|What weight do you want to reach?
Tu cuerpo tiene rango|Your body has a rank
Cada músculo sube por separado. Cuanto más fuerte, mejor su color.|Each muscle ranks up on its own. The stronger it is, the better its color.
Entrena donde sea|Train anywhere
Ejercicio en movimiento|Exercise in motion
De Bronce a Leyenda|From Bronze to Legend
La cámara cuenta tus repeticiones y te da tu rango. Gratis.|The camera counts your reps and gives you your rank. Free.
Ya tengo una copia de mis datos|I already have a backup
Avance|Progress
Toca el número para escribirlo exacto|Tap the number to type it exactly
La app te avisa cuando toca la siguiente serie|The app tells you when the next set starts
Usar este plan|Use this plan
Hacer mi prueba de rango|Take my rank test
La hago después|I'll do it later
Tus datos se quedan en este celular.|Your data stays on this phone.
Pon tus entrenamientos en el calendario de tu celular. Así te avisa aunque Forja esté cerrada.|Add your workouts to your phone's calendar. It will remind you even when Forja is closed.
Agregar a mi calendario|Add to my calendar
Según tus datos|Based on your data
¿Qué es esto?|What is this?
Prefiero no decirlo|I'd rather not say
Que la cámara lo calcule|Let the camera work it out
No sé, saltar|I don't know, skip
Tu nombre o apodo|Your name or nickname
No te conviene bajar más|You shouldn't lose more
Para tu talla, tu peso ya está en el límite bajo. Mejor vamos por ganar músculo y fuerza.|For your height, your weight is already at the low end. Let's build muscle and strength instead.
Cambiar a ganar músculo|Switch to building muscle
Un buen ritmo es bajar cerca de medio kilo por semana.|A good pace is to lose about half a kilo per week.
Un buen ritmo es bajar cerca de una libra por semana.|A good pace is to lose about one pound per week.
Prefiero no poner meta|I'd rather not set a goal
¿Estudias o trabajas?|Do you study or work?
Estudio|Study
Trabajo|Work
Las dos cosas|Both
Ninguna|Neither
Tu horario de clases|Your class schedule
Tu horario de trabajo|Your work schedule
Entras|Start
Sales|End
¿Cuántos días quieres entrenar?|How many days do you want to train?
Días por semana|Days per week
Tu cuerpo crece cuando descansa: haz suaves uno o dos días.|Your body grows when it rests: go easy one or two days.
Toca las letras para elegir qué días.|Tap the letters to choose which days.
¿A qué hora te recordamos?|What time should we remind you?
Hora del recordatorio|Reminder time
A esa hora estás ocupado|You're busy at that time
Haz tu prueba para prender el cuerpo.|Take your test to light up your body.
Llegaste a lo máximo|You reached the top
lo máximo|the top
Toca un músculo para ver cómo subirlo|Tap a muscle to see how to rank it up
Descubrir mi rango|Find out my rank
Anotar una marca|Log a record
Repetir mi prueba|Repeat my test
Tus músculos|Your muscles
La escalera|The ladder
Cada rango tiene tres niveles: III, II y I. La cámara confirma tu rango: lo que anotas a mano te sube como máximo un rango más. Se calcula con tu mejor marca comparada con tu peso, así que bajar de peso sin perder fuerza también te sube. Son tablas de referencia hechas para la app, no una medición médica.|Each rank has three levels: III, II and I. The camera confirms your rank: what you log by hand raises you one more rank at most. It uses your best record compared with your weight, so losing weight without losing strength also ranks you up. These are reference tables made for the app, not a medical measurement.
Aguanta todo lo que puedas.|Hold as long as you can.
Haz todas las que puedas, seguidas.|Do as many as you can in a row.
Cómo se hace|How to do it
Otra forma de medir tu espalda. Con una barra fija también mido tus bíceps:|Another way to measure your back. With a fixed bar I also measure your biceps:
Tengo una barra|I have a bar
Usar una barra baja|Use a low bar
Sin equipo|No equipment
No puedo hacer este ahora|I can't do this one now
Terminaste tu prueba|You finished your test
Llegaste hasta aquí|You got this far
Todavía no hiciste ninguno|You haven't done any yet
Repítela cada mes para ver cuánto subiste.|Repeat it every month to see how much you improved.
Toca abajo los que te faltan cuando puedas hacerlos.|Tap the ones you're missing below when you can do them.
Ver mi rango general|See my overall rank
Prueba de rango|Rank test
La cámara cuenta tus repeticiones completas y te da tu rango de verdad. Descansa 2 minutos entre cada uno. Se guarda solo: puedes seguir otro día.|The camera counts your full reps and gives you your real rank. Rest 2 minutes between exercises. It saves by itself: you can continue another day.
La cámara ahora es más estricta.|The camera is stricter now.
Revisa tu cuerpo completo, así que los ejercicios que hiciste antes tienes que repetirlos aquí.|It checks your whole body, so you need to repeat here the exercises you did before.
Antes de empezar, habla con tu médico.|Before you start, talk to your doctor.
Esta prueba es un esfuerzo al máximo.|This test is a maximum effort.
Los 8 ejercicios|The 8 exercises
Saltado|Skipped
Pendiente|Pending
Calienta 5 minutos antes. Si algo te duele o te mareas, para.|Warm up for 5 minutes first. If something hurts or you feel dizzy, stop.
en total|in total
No necesitas nada.|You don't need anything.
Tiene saltos. Si te duelen las rodillas o recién empiezas, haz el nivel fácil.|It has jumps. If your knees hurt or you're just starting, do the easy level.
Si algo te duele o te mareas, para.|If something hurts or you feel dizzy, stop.
Tienes un entrenamiento sin terminar|You have an unfinished workout
Primero, tu prueba|First, your test
Un ejercicio por cada zona del cuerpo. La cámara cuenta y te da tu rango.|One exercise for each area of the body. The camera counts and gives you your rank.
¿Dónde entrenas hoy?|Where are you training today?
Hoy te toca|Today's workout
Paquetes rápidos|Quick workouts
Ya vienen armados y con reloj: tú solo sigues.|Ready-made and timed: you just follow along.
Otras rutinas|Other routines
Tú eliges los ejercicios|You choose the exercises
Calienta 5 minutos antes. Si algo te duele, para. Con mucho peso, pide que alguien te cuide.|Warm up for 5 minutes first. If something hurts, stop. With heavy weight, ask someone to spot you.
Elige el primer ejercicio de tu entrenamiento.|Choose the first exercise of your workout.
Agregar ejercicio|Add exercise
Contar con la cámara|Count with the camera
Agregar serie|Add set
Cambiar por otro|Swap for another
Quitar este|Remove this one
Invitar|Invite
Pegar su link|Paste their link
Todavía no tienes amigos aquí|You don't have friends here yet
Añádelos y compitan por el mejor rango.|Add them and compete for the best rank.
Toca Invitar y mándale el link por WhatsApp.|Tap Invite and send them the link on WhatsApp.
Tu amigo lo abre y te añade. No necesita cuenta.|Your friend opens it and adds you. No account needed.
Él te manda el suyo, lo abres y ya compiten.|They send you theirs, you open it and you're competing.
Invitar a un amigo|Invite a friend
Ya me mandó su link|I already got their link
Se comparte tu nombre, tus rangos, tus mejores marcas con la cámara y tus días de la semana. Nunca tu peso.|Your name, ranks, best camera records and training days this week are shared. Never your weight.
Al día|Up to date
Sin datos de esta semana|No data for this week
Gana quien entrena más días. Si empatan, quien suma más minutos.|Whoever trains more days wins. If tied, whoever has more minutes.
Mejorar mi marca|Improve my record
Superar|Beat it
Retar|Challenge
Aún no hay marcas|No records yet
Aquí solo vale lo que cuenta la cámara, para que nadie haga trampa.|Only what the camera counts is valid here, so nobody can cheat.
Hacer mi prueba|Take my test
Semana|Week
Retos|Challenges
El avance de tu amigo se actualiza cuando te manda su link otra vez. Mándale el tuyo cada semana.|Your friend's progress updates when they send you their link again. Send them yours every week.
Músculo por músculo|Muscle by muscle
Marcas con la cámara|Camera records
Sin marca|No record
Mandarle mi avance|Send them my progress
Quitar de mis amigos|Remove from my friends
Su rango general|Their overall rank
Aceptar el reto|Accept the challenge
Añadir a mis amigos|Add to my friends
¿Ya tienes Forja en tu pantalla de inicio? Copia el mensaje de tu amigo y pégalo ahí, en Amigos.|Do you already have Forja on your home screen? Copy your friend's message and paste it there, in Friends.
Vas ganando|You're winning
Van empatados|You're tied
Todavía no lo hiciste con la cámara|You haven't done it with the camera yet
Falta un paso: mándale tu link para que tú también le aparezcas.|One more step: send them your link so you show up for them too.
Mandar mi link|Send my link
Copia y mándale esto|Copy and send this
Copiado. Pégalo en el chat de tu amigo|Copied. Paste it in your friend's chat
Ese link no es de Forja o está cortado|That link isn't from Forja or it's incomplete
Ese es tu propio link. Mándaselo a un amigo|That's your own link. Send it to a friend
Ya tienes 100 amigos: quita uno para añadir otro|You already have 100 friends: remove one to add another
Guardé la invitación. La verás al terminar de entrenar|Invitation saved. You'll see it when you finish training
Pega el link de tu amigo|Paste your friend's link
Copia su mensaje completo y pégalo aquí|Copy their whole message and paste it here
Compite conmigo en Forja: mira mi rango y supérame.|Compete with me on Forja: see my rank and beat it.
Un amigo|A friend
Agua|Water
Quitar un vaso|Remove a glass
Añadir un vaso|Add a glass
Mi meta al día|My daily goal
Vasos|Glasses
Litros|Liters
Escanear otro vaso|Scan another glass
Escanea tu vaso para un cálculo más preciso|Scan your glass for a more accurate count
Por ahora cuento 250 ml por vaso, así que es un aproximado. Si lo escaneas, sumo lo que entra en el tuyo y te acercas más a lo que de verdad tomaste.|For now I count 250 ml per glass, so it's an estimate. If you scan it, I add what yours holds and you get closer to what you really drank.
Tu agua, vaso por vaso|Your water, glass by glass
Toca más o menos y el vaso se llena. Pon tu meta en vasos o en litros.|Tap plus or minus and the glass fills up. Set your goal in glasses or liters.
Mi vaso|My glass
Tu vaso, con la línea hasta donde lo llenas|Your glass, with the fill line
Tu vaso con la línea|Your glass with the line
Llénalo hasta la línea celeste.|Fill it up to the blue line.
Cada vaso que tomas suma esto.|Each glass you drink adds this.
Escanear mi vaso|Scan my glass
Medir con una botella|Measure with a bottle
Últimos 7 días|Last 7 days
Bajar la meta|Lower the goal
Subir la meta|Raise the goal
Es una guía para un día normal: unos 2 L para hombres y 1,6 L para mujeres. Con calor o ejercicio necesitas más. Si tienes un problema del riñón o del corazón, pregúntale a tu médico.|This is a guide for a normal day: about 2 L for men and 1.6 L for women. You need more in hot weather or when exercising. If you have a kidney or heart condition, ask your doctor.
Llegaste a tu meta de agua|You reached your water goal
Ya tomaste bastante hoy. No hace falta más|You've had plenty today. No need for more
Es la forma más exacta. Usa una botella llena y sirve tu vaso hasta donde siempre lo llenas, hasta vaciarla.|This is the most accurate way. Use a full bottle and fill your glass as you usually do, until the bottle is empty.
¿Cuánto trae la botella? Lo dice la etiqueta, en ml|How much does the bottle hold? It's on the label, in ml
¿Cuántos vasos llenaste? Puede ser 2,5|How many glasses did you fill? It can be 2.5
Llénalo hasta la línea celeste y toca el + cada vez que lo termines.|Fill it up to the blue line and tap + each time you finish it.
Es una medida aproximada. Para tenerla exacta, mídelo con una botella.|This is an approximate measure. For an exact one, measure it with a bottle.
Revisa los números|Check the numbers
Medir mi vaso|Measure my glass
Pon tu vaso en la mesa. Al lado, pegada al vaso,|Put your glass on the table. Next to it, touching the glass,
una tarjeta parada|a card standing up
. Todas miden igual, y así sé el tamaño real.|. They're all the same size, so I can tell the real size.
Usa tu DNI, o una tarjeta de tienda o de transporte. Si es del banco, ponla volteada y tapa los números.|Use an ID, a store card or a transit card. If it's a bank card, turn it around and cover the numbers.
Baja el celular hasta la altura del vaso, de frente, no desde arriba.|Lower your phone to the height of the glass, straight on, not from above.
Haz calzar la tarjeta con el marco amarillo y toma la foto.|Line up the card with the yellow frame and take the photo.
La foto se queda en tu celular. No se manda a ningún lado. La primera vez se baja la IA, unos 45 MB: mejor con wifi.|The photo stays on your phone. It isn't sent anywhere. The first time, the AI is downloaded, about 45 MB: better on Wi-Fi.
Prender la cámara|Turn on the camera
No tengo permiso para la cámara|I don't have camera permission
Actívala en los ajustes de tu celular y vuelve a intentar. También puedes medir tu vaso con una botella.|Turn it on in your phone's settings and try again. You can also measure your glass with a bottle.
Aquí no se puede usar la cámara|The camera can't be used here
Ábrela desde tu celular. Mientras tanto, puedes medir tu vaso con una botella.|Open it on your phone. Meanwhile, you can measure your glass with a bottle.
Tarjeta|Card
Vaso|Glass
Calza la tarjeta en el marco amarillo|Line up the card with the yellow frame
Tomar foto|Take photo
La IA está mirando tu vaso. Puede demorar unos 10 segundos.|The AI is looking at your glass. It may take about 10 seconds.
Revisa la medida|Check the measurement
Foto de tu vaso con la medida|Photo of your glass with the measurement
Vidrio|Glass
Plástico|Plastic
Taza|Mug
Si un punto no calza, arrástralo. La línea celeste es hasta donde sirves: súbela o bájala.|If a point is off, drag it. The blue line is how far you fill it: move it up or down.
No vi bien el vaso.|I couldn't see the glass well.
Arrastra los puntos blancos a sus bordes. La línea celeste es hasta donde sirves: súbela o bájala.|Drag the white points to its edges. The blue line is how far you fill it: move it up or down.
Otra foto|Retake
Usar este vaso|Use this glass
Esa medida no cuadra. Revisa los puntos|That measurement looks wrong. Check the points
Buscar un ejercicio|Search for an exercise
Buscar ejercicio|Search exercise
Buscar por nombre o músculo|Search by name or muscle
Todos|All
Casa y gimnasio|Home and gym
No encontré ninguno. Prueba con otro nombre o quita los filtros.|Nothing found. Try another name or clear the filters.
No encontré ese ejercicio.|I couldn't find that exercise.
Elige un ejercicio|Choose an exercise
Nivel:|Level:
Necesitas:|You need:
Agregar a mi entrenamiento|Add to my workout
Hacerlo ahora|Do it now
Anotar marca|Log a record
Evita estos errores|Avoid these mistakes
Músculos que trabaja|Muscles worked
Principal|Main
También ayuda|Also helps
Tu avance|Your progress
Tu mejor marca es|Your best record is
Todavía no tienes una marca aquí.|You don't have a record here yet.
Este ejercicio ya no te sube más: prueba uno más difícil.|This exercise won't rank you up any further: try a harder one.
Ya no te sube más. Prueba uno más difícil|It won't rank you up any further. Try a harder one
Para subir más, haz la prueba con la cámara|To rank up further, take the camera test
Si sientes dolor, para. Si tienes una lesión, consulta antes con un médico o fisioterapeuta.|If you feel pain, stop. If you have an injury, check with a doctor or physiotherapist first.
Haz la prueba con la cámara para prenderlo.|Take the camera test to light it up.
Cómo subirlo|How to rank it up
Tu peso|Your weight
Llegaste a tu meta.|You reached your goal.
Anotar peso|Log weight
Con tu segundo registro aparece la gráfica. Pésate una vez por semana, en la mañana.|The chart appears with your second entry. Weigh yourself once a week, in the morning.
Historial|History
Aquí van a aparecer tus entrenamientos.|Your workouts will appear here.
entrenamiento esta semana|workout this week
entrenamientos esta semana|workouts this week
Gráfica de tu peso|Chart of your weight
Nombre|Name
Talla (cm)|Height (cm)
Talla (pies y pulgadas)|Height (feet and inches)
Peso meta (kg)|Goal weight (kg)
Peso meta (lb)|Goal weight (lb)
Descanso entre series|Rest between sets
Guardar cambios|Save changes
Tabla de fuerza|Strength table
Hombre|Man
Mujer|Woman
Tus días|Your days
Elige qué días entrenas y a qué hora.|Choose which days you train and at what time.
Cambiar horario|Change schedule
Agregar al calendario|Add to calendar
Ver la presentación y rehacer mi plan|See the intro and redo my plan
No borra tus marcas ni tu historial.|It doesn't delete your records or history.
Sonido: apagado|Sound: off
Sonido: prendido|Sound: on
Prender sonido|Turn sound on
Apagar sonido|Turn sound off
Copia de seguridad|Backup
Tus datos viven solo en este celular. Si borras los datos del navegador, se pierden. Copia el texto y guárdalo en tus notas.|Your data lives only on this phone. If you clear your browser data, it is lost. Copy the text and save it in your notes.
Copiar mis datos|Copy my data
Recuperar datos|Restore data
Borrar todo y empezar de cero|Delete everything and start over
Peso total (kg)|Total weight (kg)
Peso total (lb)|Total weight (lb)
Kg en cada mano|Kg in each hand
Lb en cada mano|Lb in each hand
Repeticiones|Reps
repetición|rep
Anota una serie que hiciste de verdad y con buena técnica.|Log a set you really did, with good form.
A mano subes como máximo un rango; con la cámara, todos.|By hand you go up one rank at most; with the camera, all of them.
Guardar marca|Save record
Subiste de rango|You ranked up
Buen trabajo|Good job
Quedó en tu historial. A mano subes como máximo un rango más de lo que vio la cámara.|It's in your history. By hand you go up at most one rank above what the camera saw.
Esta vez no hubo cambio de rango, pero la marca ya cuenta en tu historial.|No rank change this time, but the record now counts in your history.
Confirmarlo con la cámara|Confirm it with the camera
Rango general:|Overall rank:
Completaste todo la última vez: hoy va con un poco más de peso.|You completed everything last time: today it's a bit heavier.
La última vez pudiste con todo: hoy va un poco más.|You did it all last time: today it's a bit more.
Presume tu rango|Show off your rank
Tu rango general|Your overall rank
Mantén presionada la imagen para guardarla.|Press and hold the image to save it.
No se pudo crear la imagen|The image couldn't be created
Descanso terminado. A la siguiente|Rest is over. On to the next one
Descanso terminado|Rest is over
A la siguiente serie|On to the next set
Prepárate|Get ready
Descansa. Sigue|Rest. Next
Descansa. Sigue:|Rest. Next:
¡Dale!|Go!
No se guardó: te saltaste todos los ejercicios|Not saved: you skipped every exercise
de entrenamiento|of training
Quedó en tu historial. Los paquetes son para moverte; tu rango sube con la cámara o tus marcas.|It's in your history. Quick workouts are for moving; your rank goes up with the camera or your records.
Muy bien. Terminaste|Well done. You finished
¿Seguro que quieres salir?|Are you sure you want to leave?
Seguir entrenando|Keep training
Guardar lo que hice y salir|Save what I did and leave
Salir sin guardar|Leave without saving
Sí, abandonar|Yes, quit
Pasar al siguiente ejercicio|Go to the next exercise
Conté 1 completa|I counted 1 full rep
Golpear la piedra|Hit the stone
Golpea 3 veces para forjarla|Hit it 3 times to forge it
Tu fuerza tiene rango|Your strength has a rank
¡Más fuerte!|Harder!
¡Una más!|One more!
Elige al menos una|Choose at least one
Dime si estudias o trabajas|Tell me if you study or work
Escribe tu nombre|Enter your name
Revisa tu peso: va en kilos|Check your weight: it's in kilos
Revisa tu peso: va en libras|Check your weight: it's in pounds
Revisa tu talla: va en centímetros|Check your height: it's in centimeters
Revisa tu talla: pon pies y pulgadas, como 5.7|Check your height: enter feet and inches, like 5.7
Tu meta tiene que ser menor que tu peso|Your goal has to be lower than your weight
Tu plan quedó actualizado|Your plan has been updated
Deja al menos un día|Keep at least one day
Tus días y horario|Your days and schedule
Guardar horario|Save schedule
Horario guardado|Schedule saved
Si ya lo tenías en tu calendario, borra el evento anterior y agrega este.|If you already had it in your calendar, delete the old event and add this one.
Tipos de cuerpo|Body types
Es una guía, no una etiqueta. Casi todos somos una mezcla, y tu cuerpo cambia cuando entrenas.|It's a guide, not a label. Most of us are a mix, and your body changes when you train.
Es un cálculo aproximado con el ancho de tus hombros y cintura, tu peso y tu talla. La ropa suelta lo cambia. Si no te convence, elige tú.|It's an estimate based on the width of your shoulders and waist, your weight and your height. Loose clothes change it. If you're not convinced, choose yourself.
Usar este|Use this one
Elegir yo|I'll choose
No conté ninguna completa|I didn't count any full reps
Revisa el peso y toca ✓ para guardarla.|Check the weight and tap ✓ to save it.
Toca ✓ para guardarla.|Tap ✓ to save it.
Hacerlo otra vez|Do it again
Puede ser el ángulo o la luz. Si es que todavía no te sale, no pasa nada.|It could be the angle or the light. If you just can't do one yet, that's fine.
Probar otra vez|Try again
Todavía no me sale|I can't do it yet
Todos empiezan aquí. Entrena tu rutina y vuelve a probar en 2 semanas.|Everyone starts here. Train your routine and try again in 2 weeks.
Siguiente ejercicio|Next exercise
Es el promedio de tus 12 músculos.|It's the average of your 12 muscles.
Los músculos sin rango bajan tu promedio.|Unranked muscles lower your average.
Ver mi cuerpo|See my body
Estado de peso|Weight status
Compara tu peso con tu talla usando el índice de masa corporal, la tabla de la Organización Mundial de la Salud.|It compares your weight with your height using the body mass index, the World Health Organization table.
No distingue músculo de grasa: alguien muy musculoso puede salir con sobrepeso y estar sano. Si tienes menos de 18 años se usa otra tabla.|It doesn't tell muscle from fat: a very muscular person can come out overweight and be healthy. If you're under 18, a different table applies.
Es una guía, no un diagnóstico. Eso lo da un médico. Lo que elijas se queda en tu celular.|It's a guide, not a diagnosis. Only a doctor can give you that. What you choose stays on your phone.
¿Primero descubrimos tu rango?|Shall we find out your rank first?
Es una prueba con la cámara, con un ejercicio por cada zona del cuerpo. Después tus rutinas se ajustan a lo que te salió.|It's a camera test with one exercise for each area of the body. Your routines then adjust to your result.
Hacer la prueba|Take the test
Entrenar sin la prueba|Train without the test
Tienes un entrenamiento sin terminar. Si empiezas otro, se pierde.|You have an unfinished workout. If you start another, it will be lost.
Empezar otro|Start another
Pon primero cuánto hiciste|First enter how much you did
Ejercicio completo. Toca Siguiente|Exercise complete. Tap Next
Completaste todo. Toca Terminar|All done. Tap Finish
Marca al menos una serie como hecha|Mark at least one set as done
No se van a guardar.|They won't be saved.
Terminar igual|Finish anyway
¿Cuánto pesas hoy?|How much do you weigh today?
Peso (kg)|Weight (kg)
Peso (lb)|Weight (lb)
Guardar peso|Save weight
Si ya anotaste hoy, se cambia por el nuevo.|If you already logged today, the new one replaces it.
Borrar del historial|Delete from history
¿Borrar este registro? Tus rangos se vuelven a calcular sin él.|Delete this entry? Your ranks will be recalculated without it.
Datos copiados. Pégalos en tus notas|Data copied. Paste it in your notes
Copia este texto|Copy this text
Pega aquí el texto que copiaste|Paste here the text you copied
Reemplaza lo que hay ahora en la app.|It replaces what is in the app now.
¿Borrar todos tus datos? No se puede deshacer.|Delete all your data? This can't be undone.
Borrar todo|Delete everything
Revisa tu peso meta|Check your goal weight
Cambios guardados|Changes saved
Peso guardado|Weight saved
Datos recuperados|Data restored
Ese texto no es una copia de Forja|That text isn't a Forja backup
Tu navegador no deja guardar datos|Your browser doesn't allow saving data
Hora de entrenar|Time to train
Tu rutina te espera en Forja|Your routine is waiting in Forja
Entrenar con Forja|Train with Forja
calorías, más o menos|calories, roughly
Las calorías se calculan con tu peso y el tiempo que entrenaste. Puede variar bastante de una persona a otra.|Calories are based on your weight and how long you trained. It can vary quite a bit from person to person.
tus hombros|your shoulders
tus codos|your elbows
tus manos|your hands
tu cadera|your hips
tus rodillas|your knees
tus pies|your feet
Párate de costado, con el pecho arriba|Stand sideways, with your chest up
Apoya bien los pies en el piso|Keep your feet flat on the floor
Baja más el pecho|Lower your chest more
Ponte boca abajo, con las manos en el piso y las piernas estiradas|Get face down, with your hands on the floor and your legs straight
Apoya las manos en el piso, debajo de los hombros|Put your hands on the floor, under your shoulders
Estira las piernas: con las rodillas apoyadas no cuenta|Straighten your legs: with your knees down it doesn't count
Pon el cuerpo recto, sin levantar ni hundir la cadera|Keep your body straight, without raising or dropping your hips
Baja un poco más|Go a bit lower
Apoya las manos en el borde de una silla, con los pies adelante y la cadera en el aire|Put your hands on the edge of a chair, with your feet forward and your hips in the air
Apoya las manos en el borde de la silla|Put your hands on the edge of the chair
Súbete a las barras con los brazos estirados|Get up on the bars with straight arms
Sube más|Go higher
Cuélgate de la barra con los brazos estirados|Hang from the bar with straight arms
No balancees el cuerpo ni muevas el codo|Don't swing your body or move your elbow
Párate con los brazos estirados hacia abajo|Stand with your arms straight down
Párate derecho, de costado|Stand tall, sideways
Baja más|Go lower
Párate derecho, con los pies al ancho de los hombros|Stand tall, with your feet shoulder-width apart
Párate derecho con la barra en la espalda|Stand tall with the bar on your back
Sube más la cadera|Raise your hips more
Échate boca arriba, con las rodillas dobladas y los pies en el piso|Lie face up, with your knees bent and your feet on the floor
Dobla las rodillas y apoya los pies|Bend your knees and put your feet down
Ponte boca abajo, apoyado en los antebrazos y las puntas de los pies|Get face down, resting on your forearms and toes
Levanta el cuerpo, apoyado en los antebrazos|Lift your body, resting on your forearms
Estira las piernas|Straighten your legs
Sube más el pecho|Raise your chest more
Échate boca abajo, con los brazos estirados hacia adelante|Lie face down, with your arms stretched forward
Estira los brazos hacia adelante, por encima de la cabeza|Stretch your arms forward, past your head
Échate boca arriba debajo de la barra y agárrate, con los brazos y las piernas estirados|Lie face up under the bar and grab it, with your arms and legs straight
Baja más la cabeza|Lower your head more
Pon las manos y los pies en el piso, y sube la cadera como una V al revés|Put your hands and feet on the floor, and raise your hips like an upside-down V
Apoya las manos en el piso|Put your hands on the floor
Sube más los talones|Raise your heels more
Párate derecho, con las piernas estiradas|Stand tall, with your legs straight
Estira las piernas: solo se mueven los talones|Straighten your legs: only your heels move
de costado|sideways
de frente o de espaldas|facing or with your back
Preparando la cámara|Getting the camera ready
Preparando la IA|Getting the AI ready
Actívala en los ajustes de tu celular para Forja o Safari y vuelve a intentar. También puedes anotarlo a mano.|Turn it on in your phone's settings for Forja or Safari and try again. You can also log it by hand.
Ábrela desde la app instalada o desde el navegador de tu celular. Mientras tanto, anótalo a mano.|Open it from the installed app or your phone's browser. Meanwhile, log it by hand.
Girar cámara|Flip camera
Preparando la IA. La primera vez demora un poco.|Getting the AI ready. The first time takes a moment.
No pude cargar la IA|I couldn't load the AI
Revisa tu internet: la primera vez descarga unos 20 MB. Después funciona sin conexión.|Check your internet: the first time it downloads about 20 MB. After that it works offline.
La cámara se detuvo|The camera stopped
Se cortó la imagen. Estoy prendiendo la cámara otra vez|The picture cut out. I'm turning the camera back on
Listo, ya te veo otra vez|All set, I can see you again
No llega imagen de la cámara. Revisa que nada la tape y cierra otras apps que la usen|No picture from the camera. Check that nothing is covering it and close other apps using it
Prender la cámara otra vez|Turn the camera on again
La cámara se recupera sola|The camera recovers by itself
Si la imagen se pone negra, Forja vuelve a prender la cámara sin que toques nada.|If the picture goes black, Forja turns the camera back on without you touching anything.
Cierra otras apps que la estén usando y vuelve a intentar.|Close other apps that are using it and try again.
El video y el sonido no se graban ni salen de tu celular.|Video and sound are not recorded and never leave your phone.
El micrófono solo sirve para notar cuándo te empieza a costar.|The microphone is only used to notice when it starts getting hard.
Pon el celular|Place your phone
echado|lying down
(horizontal), apoyado contra algo firme en el piso, a unos 2 o 3 metros.|(landscape), leaning against something firm on the floor, about 2 to 3 meters away.
Apoya el celular parado contra algo firme, a unos 2 o 3 metros.|Stand your phone against something firm, about 2 to 3 meters away.
a la cámara.|to the camera.
Tiene que verse tu|I need to see your
cuerpo completo|whole body
, de la cabeza a los pies. Sube el volumen: te voy hablando.|, from head to feet. Turn up the volume: I'll talk you through it.
. Sube el volumen: te voy hablando.|. Turn up the volume: I'll talk you through it.
El tiempo corre solo mientras tengas el cuerpo recto. Si paras 5 segundos, se cierra la cuenta y la próxima empieza de cero.|Time only runs while your body is straight. If you stop for 5 seconds, the count closes and the next one starts from zero.
Empieza cuando escuches el sonido. Solo cuento las completas. Si paras 5 segundos, se cierra la cuenta y la próxima empieza de cero.|Start when you hear the sound. I only count full reps. If you stop for 5 seconds, the count closes and the next one starts from zero.
No puedo girarlo, seguir así|I can't rotate it, continue
Pon el celular echado, en horizontal. Si la pantalla no gira, quita el bloqueo de giro|Turn your phone sideways, in landscape. If the screen doesn't rotate, turn off the rotation lock
No te veo. Ponte frente a la cámara, con buena luz|I can't see you. Get in front of the camera, in good light
No te veo. Ponte frente a la cámara|I can't see you. Get in front of the camera
Muy bien, cuerpo recto|Very good, body straight
Endereza la cadera|Straighten your hips
Pon el cuerpo recto|Straighten your body
Quieto ahí un momento|Hold still for a moment
¡Empieza!|Start!
¡Bien!|Good!
Tiene que subir todo el cuerpo, no solo los brazos|Your whole body has to go up, not just your arms
Tiene que bajar todo el cuerpo, no solo los brazos|Your whole body has to go down, not just your arms
Tiene que subir todo el cuerpo, no solo las piernas|Your whole body has to go up, not just your legs
Tiene que bajar todo el cuerpo, no solo las piernas|Your whole body has to go down, not just your legs
Tu tipo de cuerpo|Your body type
Quédate vestido: con ropa pegada al cuerpo basta. No tomo ninguna foto y la imagen no sale de tu celular.|Keep your clothes on: tight clothing is enough. I don't take any photos and the image never leaves your phone.
Apoya el celular parado, a la altura de tu cintura, a unos 2 metros.|Stand your phone at waist height, about 2 meters away.
Párate de frente, con los brazos separados del cuerpo, como una A.|Stand facing it, with your arms away from your body, like an A.
Quédate quieto 3 segundos. Mido el ancho de tus hombros y tu cintura.|Stay still for 3 seconds. I measure the width of your shoulders and waist.
Aléjate un poco: tengo que verte de la cabeza a las rodillas|Step back a little: I need to see you from head to knees
Párate derecho y de frente|Stand tall and facing me
Separa los brazos del cuerpo, como una A|Move your arms away from your body, like an A
No logro medirte bien. Usa ropa pegada y buena luz|I can't measure you well. Wear tight clothes and use good light
Quieto, estoy midiendo|Stay still, I'm measuring
Diseños|Designs
Cambian los colores de tu cuerpo en el inicio y en la imagen que compartes. Para ver el rango de un músculo, tócalo.|They change your body's colors on the home screen and in the image you share. To see a muscle's rank, tap it.
Normal|Normal
Cada músculo con el color de su rango|Each muscle in its rank color
Magma|Magma
Roca negra con lava viva adentro|Black rock with live lava inside
Glaciar|Glacier
Hielo partido, frío y limpio|Cracked ice, cold and clean
Galaxia|Galaxy
Nebulosas y estrellas|Nebulas and stars
Usar este diseño|Use this design
Desbloquear con el plan|Unlock with the plan
Cambiar diseño|Change design
Ya hiciste tu paquete de hoy|You already did today's workout pack
Gratis tienes uno al día. A las 12 de la noche se renueva.|You get one free per day. It renews at midnight.
Todavía puedes hacer tu rutina del día.|You can still do your routine of the day.
Quiero paquetes sin límite|I want unlimited packs
Mañana sigo|I'll continue tomorrow
Ya vienen armados y con reloj: tú solo sigues. Haz todos los que quieras.|Ready-made and timed: you just follow along. Do as many as you want.
Ya vienen armados y con reloj: tú solo sigues. Ya hiciste el de hoy. A las 12 de la noche tienes otro.|Ready-made and timed: you just follow along. You've done today's. You get another at midnight.
Ya vienen armados y con reloj: tú solo sigues. Tienes uno gratis cada día.|Ready-made and timed: you just follow along. You get one free every day.
Toca un músculo para ver su rango y cómo subirlo|Tap a muscle to see its rank and how to raise it
Empieza tu racha|Start your streak
Ya cumpliste hoy.|You're done for today.
Hoy es descanso: tu racha no se pierde.|Today is a rest day: your streak is safe.
Entrena hoy para no perderla.|Train today to keep it.
Entrena hoy y prende la llama.|Train today and light the flame.
Tu racha se cortó. Hoy puedes empezar otra|Your streak ended. You can start a new one today
Un protector salvó tu racha|A protector saved your streak
Es tu récord.|It's your record.
Suma un día cada vez que entrenas: una rutina, un paquete o la cámara.|You add a day every time you train: a routine, a pack or the camera.
Los días de descanso de tu plan no la cortan.|Rest days in your plan don't break it.
Si faltas un día que te tocaba, vuelve a cero.|If you miss a training day, it goes back to zero.
Proteger mi racha|Protect my streak
Protectores|Protectors
Tu plan personalizado|Your personalized plan
Desbloquear mi plan personalizado|Unlock my personalized plan
Mira en qué fecha puedes notar el cambio.|See the date you could notice the change.
Ver mi fecha|See my date
Tu peso semana a semana|Your weight week by week
Es un cálculo con tu peso de hoy y un ritmo sano, no una promesa. Lo que comes es lo que más decide, y también dormir bien y no faltar.|This is an estimate based on your weight today and a healthy pace, not a promise. What you eat matters most, along with sleeping well and not skipping.
Es lo que suele tomar notar más fuerza y músculo si no faltas, comes bien y duermes. No es una promesa: cada cuerpo responde distinto.|That's how long it usually takes to notice more strength and muscle if you don't skip, eat well and sleep. It's not a promise: every body responds differently.
En verde, lo primero que vamos a reforzar.|In green, what we'll work on first.
Hecho con tus datos|Made with your data
Las series suben de a pocos y cada 4 semanas hay una suave.|Sets go up little by little, with an easy week every 4 weeks.
Qué cambia|What changes
Gratis|Free
Plan|Plan
Rangos, cámara, amigos y racha|Ranks, camera, friends and streak
Sí|Yes
No|No
Rutina para cada día|A routine for each day
Igual para todos|Same for all
A tu medida|Made for you
Tu avance semana a semana hacia tu fecha|Your week-by-week progress toward your date
1 al día|1 a day
Sin límite|Unlimited
Protectores de racha|Streak protectors
2 al mes|2 a month
Cuándo subes de rango y qué te frena|When you'll rank up and what's holding you back
Diseños Magma, Glaciar y Galaxia|Magma, Glacier and Galaxy designs
Precio|Price
Un año|One year
Un mes|One month
Desbloquear mi plan|Unlock my plan
Forja está en prueba: hoy se abre gratis y no te pide ningún pago. Los anuncios de la versión gratis llegan con el lanzamiento.|Forja is in testing: today it unlocks for free and doesn't ask for any payment. Ads in the free version arrive at launch.
Plan personalizado|Personalized plan
Paquetes ilimitados|Unlimited packs
Mi plan|My plan
Este es el plan gratis: el mismo para todos los que entrenan en tu mismo lugar. Son 3 días de entrenamiento y 1 de descanso.|This is the free plan: the same for everyone who trains in the same kind of place. It's 3 training days and 1 rest day.
Anotar mi peso de hoy|Log today's weight
Empezamos con calma para aprender bien cada ejercicio.|We start easy to learn each exercise well.
Mantén las series y busca una repetición más.|Keep the same sets and aim for one more rep.
Semana suave: una serie menos para recuperarte.|Easy week: one less set so you can recover.
Subimos: una serie más en cada ejercicio.|We go up: one more set on each exercise.
Hoy tu cuerpo se recupera. Tu racha no se pierde. Puedes hacer esto:|Your body recovers today. Your streak is safe. You can do this:
Ese día tu cuerpo se recupera. Tu racha no se pierde. Puedes hacer esto:|Your body recovers that day. Your streak is safe. You can do this:
Sal a caminar 20 o 30 minutos, sin apuro.|Go for a 20 or 30 minute walk, no rush.
Estira piernas, espalda y hombros por 10 minutos.|Stretch your legs, back and shoulders for 10 minutes.
Duerme 8 horas: ahí es cuando crece el músculo.|Sleep 8 hours: that's when muscle grows.
Toma tu agua del día completa.|Drink all your water for the day.
Come proteína en cada comida: huevo, pollo, pescado o menestras.|Eat protein at every meal: eggs, chicken, fish or beans.
Anota tu peso si ya pasó una semana.|Log your weight if a week has gone by.
Da un paseo en bicicleta, suave.|Take an easy bike ride.
Juega o baila un rato, sin llegar a cansarte.|Play or dance for a while, without tiring yourself out.
Mira cómo se hace el ejercicio que más te cuesta.|Review how to do the exercise you find hardest.
Empieza otra vuelta: tus rutinas parten de lo que ya logras.|Start another round: your routines build on what you can already do.
Empezar de nuevo|Start again
Descansa. Mañana seguimos.|Rest up. We continue tomorrow.
Ver todos los días|See all days
Ya lo completaste.|You already completed it.
Todavía no toca. Cuando llegue el día lo puedes empezar.|Not yet. You can start it when the day comes.
Tu plan está listo|Your plan is ready
Ver mi plan|See my plan
Trabaja:|Works:
También ayudan:|Also helping:
Ver rangos|See ranks
Todavía no tienes rango aquí.|You don't have a rank here yet.
Llegaste al rango más alto.|You reached the highest rank.
Mídelo con|Measure it with
Estás aquí|You are here
Ya lo pasaste|Already passed
Con tu primera marca ya entras|Your first record gets you in
Este ejercicio no alcanza. Elige uno más difícil|This exercise isn't enough. Choose a harder one
Ya lo haces: confírmalo con la cámara|You can already do it: confirm it with the camera
Todo en una sola serie, sin parar. Si paras, vuelves a empezar de cero. Para subir más de un rango, la cámara tiene que verlo.|All in a single set, without stopping. If you stop, you start again from zero. To climb more than one rank, the camera has to see it.
Tiene que ser todo en una sola serie, sin parar. Si paras, vuelves a empezar de cero.|It has to be all in a single set, without stopping. If you stop, you start again from zero.
Anota una sola serie, hecha sin parar y con buena técnica. No sumes varias.|Log a single set, done without stopping and with good form. Don't add several together.
Anota una sola serie, hecha sin parar y con buena técnica. No sumes varias. A mano subes como máximo un rango; con la cámara, todos.|Log a single set, done without stopping and with good form. Don't add several together. By hand you go up one rank at most; with the camera, all of them.
Hacerlo con la cámara|Do it with the camera
Ver cuándo subo y qué me frena|See when I rank up and what's holding me back
A tu ritmo|At your pace
Haz un ejercicio de este músculo y aquí te digo a qué ritmo subes.|Do an exercise for this muscle and I'll tell you here how fast you're improving.
Vas subiendo. Sigue así.|You're improving. Keep it up.
Tu marca está quieta. Prueba descansar un día más o sumar una serie.|Your record isn't moving. Try one more rest day or adding a set.
Qué te frena|What's holding you back
Nada por ahora: los músculos que lo ayudan van parejos.|Nothing for now: the muscles that help it are keeping up.
Tu versión|Your version
Tienes el plan personalizado desbloqueado. Mientras Forja está en prueba, es gratis.|You have the personalized plan unlocked. It's free while Forja is in testing.
Volver a la versión gratis|Go back to the free version
¿Volver a la versión gratis? Tus marcas y tu racha se quedan.|Go back to the free version? Your records and your streak stay.
Volver a la gratis|Go back to free
Estás usando la versión gratis.|You're using the free version.
Ver el plan personalizado|See the personalized plan
Descanso|Rest
Tu semana pasada, en resumen|Your last week, summed up
Qué músculo subió y qué mejorar esta semana.|Which muscle went up and what to improve this week.
Antes de cada rutina tienes un calentamiento de 3 minutos. Si algo te duele, para. Con mucho peso, pide que alguien te cuide.|Before every routine you get a 3-minute warm-up. If something hurts, stop. With heavy weight, ask someone to spot you.
Primero, calienta|First, warm up
3 minutos suaves, según lo que te toca hoy.|3 easy minutes, based on today's workout.
Calentar|Warm up
Ya calenté|Already did
Calentar 3 minutos antes|Warm up for 3 minutes first
Saltar el calentamiento|Skip the warm-up
Terminar aquí|Finish here
Suave|Easy
Sigue:|Next:
Mantén y respira|Hold and breathe
Primero un lado|One side first
Ahora el otro lado|Now the other side
Cambia de lado|Switch sides
Marcha en el sitio|March in place
Sube una rodilla y luego la otra, sin saltar.|Lift one knee, then the other, without jumping.
Círculos con los brazos|Arm circles
Sube los brazos por los lados y bájalos despacio.|Raise your arms out to the sides and lower them slowly.
Bisagra de cadera|Hip hinge
Lleva la cadera hacia atrás con la espalda recta y vuelve.|Push your hips back with a straight back, then return.
Media sentadilla|Half squat
Baja solo hasta la mitad, suave.|Go only halfway down, gently.
Abre y cierra|Step jacks
Un paso al costado y los brazos hasta los hombros. Sin saltar.|Step to the side and raise your arms to shoulder height. No jumping.
Talón atrás|Heel to glute
Lleva un talón hacia el glúteo y luego el otro.|Bring one heel toward your glute, then the other.
Pantorrilla en la pared|Wall calf stretch
Empuja la pared con el talón de atrás pegado al piso.|Push the wall with your back heel flat on the floor.
Muslo de pie|Standing quad stretch
Lleva el talón al glúteo y junta las rodillas. Si te mueves, apóyate en la pared.|Bring your heel to your glute and keep your knees together. If you wobble, lean on a wall.
Manos hacia los pies|Hands toward your feet
Baja hasta donde llegues, con las rodillas un poco sueltas.|Go down as far as you can, with your knees slightly soft.
Zancada larga|Long lunge
Una rodilla en el piso. Empuja la cadera hacia adelante.|One knee on the floor. Push your hips forward.
Postura del niño|Child's pose
Siéntate en tus talones y estira los brazos adelante.|Sit on your heels and stretch your arms forward.
Cobra|Cobra
Boca abajo, sube el pecho con las manos. La cadera no se despega.|Face down, lift your chest with your hands. Your hips stay on the floor.
Brazos al techo|Arms to the ceiling
Estírate hacia arriba como si quisieras tocar el techo.|Stretch up as if you wanted to touch the ceiling.
Pecho abierto|Open chest
Abre los brazos y llévalos un poco hacia atrás.|Open your arms and bring them slightly back.
Estirar 3 minutos|Stretch for 3 minutes
Listo. Tu cuerpo te lo agradece|Done. Your body thanks you
Anuncio|Ad
Ver mi resultado|See my result
Resumen de tu semana|Your week in review
Qué hiciste, qué músculo subió y qué mejorar.|What you did, which muscle went up and what to improve.
Tu antes y después|Your before and after
Guarda tu foto de hoy para compararla después.|Save today's photo to compare it later.
Semana anterior|Previous week
Semana siguiente|Next week
Esta semana|This week
La semana pasada|Last week
días que entrenaste|days you trained
días entrenados|days trained
serie|set
series|sets
Lo que más subió|What went up the most
lo que más subió|went up the most
Marcas que superaste|Records you beat
Agua y comida|Water and food
de agua al día|of water a day
calorías al día|calories a day
Solo cuentan los días que anotaste.|Only the days you logged count.
Para cerrar bien la semana|To finish the week strong
Qué mejorar|What to improve
Cumpliste todo. Sigue así.|You did it all. Keep it up.
Compartir mi semana|Share my week
Esa semana no entrenaste.|You didn't train that week.
Todavía no entrenas esta semana. Hoy es buen día para empezar.|You haven't trained yet this week. Today is a good day to start.
Anota tu agua: con eso el resumen sale más completo.|Log your water: it makes your review more complete.
minutos|minutes
kcal quemadas|kcal burned
marca superada|record beaten
marcas superadas|records beaten
Tu punto de partida|Your starting point
Hoy no vas a notar nada. En unas semanas, esta foto es la que te dice cuánto cambiaste.|You won't notice anything today. In a few weeks, this photo will show how much you changed.
Tomar mi foto de antes|Take my before photo
Tomar mi foto de hoy|Take today's photo
Guardar mi foto de antes|Save my before photo
De cuerpo entero, con ropa deportiva.|Full body, in workout clothes.
Siempre en el mismo lugar, con la misma luz.|Always in the same place, with the same light.
Solo se guarda en este celular. Forja no la recibe ni la comparte.|It is only stored on this phone. Forja doesn't receive or share it.
Tu resultado|Your result
Tu resultado está listo|Your result is ready
Tu antes y después, y todo lo que hiciste: cuánto cambió tu peso, cuánta agua tomaste, cuántas calorías comiste y cuántas quemaste.|Your before and after, plus everything you did: how much your weight changed, how much water you drank, and how many calories you ate and burned.
Terminaste tu plan. Míralo completo.|You finished your plan. See all of it.
Ver mi resultado completo|See my full result
Ver cómo voy|See how I'm doing
Verlo con Forja Plus|See it with Forja Plus
Antes|Before
Después|After
Tus fotos|Your photos
Tu foto de antes|Your before photo
Tu foto de antes quedó guardada|Your before photo is saved
Foto guardada|Photo saved
No pude guardar esa foto. Prueba con otra|I couldn't save that photo. Try another one
Borrar esta foto|Delete this photo
¿Borrar esta foto? No se puede recuperar.|Delete this photo? It can't be recovered.
Borrar la foto|Delete photo
No se pudo borrar|Couldn't delete it
Tu foto del primer día junto a la de hoy, y un resumen con tu peso, el agua que tomaste y las calorías que comiste y quemaste.|Your first-day photo next to today's, and a review with your weight, the water you drank and the calories you ate and burned.
Guardar tus fotos de avance|Save your progress photos
Tu antes y después, con el resumen de todo|Your before and after, with a full review
Forja está en prueba: hoy se abre gratis y no te pide ningún pago.|Forja is in testing: today it unlocks for free and doesn't ask for any payment.
Se renueva solo hasta que lo canceles. Puedes cancelar cuando quieras desde las suscripciones de tu celular.|It renews automatically until you cancel. You can cancel any time from your phone's subscriptions.
Restaurar mi compra|Restore my purchase
Todavía no hay compras|No purchases yet
Forja está en prueba y nadie ha pagado nada, así que no hay qué restaurar. Forja Plus se abre gratis.|Forja is in testing and nobody has paid anything, so there is nothing to restore. Forja Plus unlocks for free.
Cuando Forja esté en las tiendas, aquí recuperas tu compra si cambias de celular o la instalas otra vez.|Once Forja is in the app stores, you can recover your purchase here if you change phones or reinstall it.
Buscando tu compra|Looking for your purchase
No encontré una compra con esta cuenta|I didn't find a purchase on this account
Listo. Recuperaste Forja Plus|Done. Forja Plus is back
No pude revisar. Mira tu conexión|I couldn't check. Look at your connection
Ábrelo desde los ajustes de tu celular|Open it from your phone's settings
No se hizo ningún cobro|You were not charged
No se pudo completar el pago. Prueba otra vez|The payment didn't go through. Try again
Tienes Forja Plus. Gracias por apoyar la app.|You have Forja Plus. Thanks for supporting the app.
Administrar mi suscripción|Manage my subscription
Esto es todo lo que hiciste.|This is everything you did.
Te mantuviste en|You stayed at
Bajaste|You lost
Subiste|You gained
Anota tu peso una vez por semana para ver el cambio.|Log your weight once a week to see the change.
Entrenaste|You trained
vez|time
veces|times
Quemaste entrenando|You burned while training
Más o menos. Cambia de una persona a otra.|More or less. It varies from person to person.
Comiste|You ate
Lo que más anotaste:|What you logged the most:
Tomaste|You drank
litros de agua|liters of water
El músculo que más subió|The muscle that went up the most
Tu plan, en números|Your plan in numbers
Lo que llevas|Your progress so far
de cambio en tu peso|change in your weight
menos en tu peso|less on the scale
más en tu peso|more on the scale
entrenamiento|workout
entrenamientos|workouts
kcal que comiste|kcal eaten
de agua|of water
mi rango|my rank
Cerrar|Close
Comparte tu avance|Share your progress
Resumen de tu avance|Review of your progress
Terminaste tu plan|You finished your plan
Mira tu antes y después, con el resumen de todo.|See your before and after, with a full review.
Empezar otro plan|Start another plan
¿Empezar otro plan desde hoy? Tu historial, tus rangos y tus fotos se quedan.|Start another plan today? Your history, ranks and photos stay.
Copia el texto y guárdalo en tus notas. Tus fotos de avance no entran en la copia: pesan mucho.|Copy the text and save it in your notes. Progress photos are not included: they are too big.
Tus datos viven solo en este celular. Si borras los datos del navegador, se pierden. Copia el texto y guárdalo en tus notas. Tus fotos de avance no entran en la copia: pesan mucho.|Your data lives only on this phone. If you clear your browser data, it is lost. Copy the text and save it in your notes. Progress photos are not included: they are too big.
Versión 10|Version 10
Tu primera flexión|Your first push-up
¿No te sale ni una? Empieza en la pared y avanza paso a paso. También hay caminos para la sentadilla, la plancha y la dominada.|Can't do a single one? Start at the wall and move up step by step. There are also paths for the squat, plank and pull-up.
Tus primeras 10 sentadillas|Your first 10 squats
Tus primeros 30 segundos de plancha|Your first 30-second plank
Tu primera dominada|Your first pull-up
Ya haces flexiones|You can do push-ups now
Ya haces sentadillas|You can do squats now
Ya aguantas la plancha|You can hold a plank now
Ya haces dominadas|You can do pull-ups now
Flexión en la pared|Wall push-up
Flexión inclinada|Incline push-up
Flexión con rodillas apoyadas|Knee push-up
Bajada lenta|Slow lowering
Sentarte y pararte con ayuda|Sit and stand with help
Sentarte y pararte sin manos|Sit and stand without hands
Siéntate en 5 segundos|Sit down in 5 seconds
Plancha inclinada|Incline plank
Plancha con rodillas apoyadas|Knee plank
Dominada solo bajando|Lowering-only pull-up
Pon las manos en la pared, a la altura del pecho.|Put your hands on the wall at chest height.
Da un paso atrás y deja el cuerpo recto.|Step back and keep your body straight.
Acerca el pecho a la pared y empuja.|Bring your chest to the wall and push.
Busca algo firme pegado a la pared: un escritorio, un mueble pesado o un escalón. Empújalo antes para ver que no se mueva.|Find something sturdy against the wall: a desk, a heavy piece of furniture or a step. Push it first to check it doesn't move.
Usa una barra anclada, a la altura de la cintura. Nunca una mesa: se voltea.|Use an anchored bar at waist height. Never a table: it tips over.
Más seguro en casa|Safer at home
El remo ya no se hace en una mesa: ahora pide una barra fija. En casa, la espalda se trabaja en el piso.|Rows are no longer done on a table: they now need a fixed bar. At home, you train your back on the floor.
Manos en el borde y pies atrás, con el cuerpo recto.|Hands on the edge, feet back, body straight.
Baja el pecho hasta el borde y empuja.|Lower your chest to the edge and push.
Apoya las rodillas en algo blando.|Rest your knees on something soft.
Deja una línea recta de la cabeza a las rodillas.|Keep a straight line from head to knees.
Baja el pecho casi hasta el piso y empuja.|Lower your chest almost to the floor and push.
Empieza arriba, con los brazos y las piernas estirados.|Start at the top with your arms and legs straight.
Baja lo más lento que puedas, en 5 segundos.|Lower as slowly as you can, over 5 seconds.
Apoya las rodillas para volver a subir.|Use your knees to get back up.
Manos un poco más abiertas que los hombros.|Hands a little wider than your shoulders.
Aprieta el abdomen y los glúteos.|Squeeze your abs and glutes.
Baja hasta que el pecho quede cerca del piso y empuja con todo.|Lower until your chest is near the floor and push hard.
Pon una silla firme contra la pared.|Put a sturdy chair against the wall.
Siéntate despacio, con las manos en los muslos.|Sit down slowly with your hands on your thighs.
Empuja con las manos y las piernas para pararte.|Push with your hands and legs to stand up.
Estira los brazos hacia adelante.|Reach your arms forward.
Siéntate despacio, sin dejarte caer.|Sit down slowly, without dropping.
Párate empujando con todo el pie, sin usar las manos.|Stand up pushing through your whole foot, no hands.
Baja contando hasta 5, sin dejarte caer.|Lower for a count of 5, without dropping.
Toca la silla apenas, sin descansar en ella.|Barely touch the chair, without resting on it.
Párate en un solo impulso.|Stand up in one go.
Pies al ancho de los hombros.|Feet shoulder-width apart.
Baja como si la silla siguiera ahí.|Lower as if the chair were still there.
Sube empujando con todo el pie.|Come up pushing through your whole foot.
Manos en el borde, brazos estirados y pies atrás.|Hands on the edge, arms straight, feet back.
Aprieta el abdomen y respira normal.|Tighten your abs and breathe normally.
Apoya los antebrazos y las rodillas en algo blando.|Rest your forearms and knees on something soft.
Apoya los antebrazos y las puntas de los pies.|Rest on your forearms and toes.
No hundas la espalda ni subas la cadera.|Don't let your back sag or your hips rise.
Respira normal y aguanta.|Breathe normally and hold.
Agarra una barra bien fija, al ancho de los hombros.|Grab a firmly fixed bar, shoulder-width.
Cuélgate con los hombros activos, lejos de las orejas.|Hang with active shoulders, away from your ears.
Para bajar, apoya los pies. No saltes.|To get down, put your feet on the floor. Don't jump.
Échate debajo y agarra la barra.|Lie underneath and grab the bar.
Jala el pecho hacia la barra. Con las rodillas dobladas es más fácil.|Pull your chest to the bar. Bending your knees makes it easier.
Súbete a un banco firme para empezar arriba, con el mentón sobre la barra.|Step on a sturdy bench to start at the top, chin over the bar.
Quita los pies y baja en 5 segundos.|Take your feet off and lower over 5 seconds.
Vuelve a subir con el banco, no con los brazos.|Go back up using the bench, not your arms.
Cuélgate con los brazos estirados.|Hang with your arms straight.
Lleva los codos hacia el piso.|Drive your elbows toward the floor.
Sube hasta que el mentón pase la barra.|Pull up until your chin clears the bar.
1 completa|1 complete
Aguanta|Hold
Baja lento|Lower slowly
Párate|Stand up
Vuelve arriba con ayuda|Get back up with help
Sube|Up
Baja|Down
Acércate|Move in
Empuja|Push
¿Cuántos segundos aguantaste?|How many seconds did you hold?
¿Cuántas hiciste?|How many did you do?
Fue la última serie.|That was the last set.
Empezar la siguiente|Start the next one
No puedo más|That's all I've got
Empezar ya|Start now
¿Todavía no te sale?|Can't do it yet?
Nadie empieza sabiendo. Aquí vas de lo más fácil hasta hacerlo completo.|Nobody starts out knowing how. Here you go from the easiest version to the full one.
Por eso vamos por pasos.|That's why we go step by step.
Tu peso también cuenta|Your weight matters too
Cada kilo que bajas es un kilo menos que carga tu cuerpo.|Every bit of weight you lose is less for your body to carry.
Las dos cosas avanzan juntas: más fuerza y menos peso.|Both move forward together: more strength and less weight.
Camina 20 o 30 minutos los días que no practicas.|Walk 20 to 30 minutes on the days you don't practice.
Anota lo que comes y mira cuánto te queda en el día.|Log what you eat and see how much you have left for the day.
Ver mi comida de hoy|See today's food
Llegaste. Ahora súbele a tu rango.|You made it. Now raise your rank.
Ver el ejercicio|See the exercise
Tu meta|Your goal
Para pasar al siguiente|To reach the next step
Ve con calma y para si te falta el aire.|Take it easy and stop if you run out of breath.
Ya practicaste hoy. Mañana descansa: el músculo crece cuando recuperas.|You already practiced today. Rest tomorrow: muscle grows while you recover.
Intentarlo con la cámara|Try it with the camera
Ya me salió, anotarlo|I did it, log it
Practicar conmigo|Practice with me
Practicar otra vez|Practice again
La figura te marca el ritmo y cuenta contigo. Practica 3 días por semana, con un día libre en medio.|The figure sets the pace and counts with you. Practice 3 days a week, with a day off in between.
Tu camino|Your path
¿Muy fácil o muy difícil? Toca otro paso y sigue desde ahí.|Too easy or too hard? Tap another step and go on from there.
Si algo te duele o te mareas, para. Las metas son una guía: cada cuerpo avanza a su ritmo.|If something hurts or you feel dizzy, stop. The goals are a guide: every body moves at its own pace.
No me sale, enséñame|I can't do it, teach me
Si todavía no te sale, no pasa nada. Hay un camino para llegar, empezando por algo más fácil.|If you can't do it yet, that's fine. There's a path to get there, starting with something easier.
Enséñame paso a paso|Teach me step by step
Lo intento otra vez|I'll try again
No se guardó: no hiciste ninguna|Not saved: you didn't do any
Lo que sigue:|Up next:
La primera serie ya te salió completa. Falta que te salga en las 3.|You completed the first set. Now get it in all 3.
Cada vez que practicas te sale un poco más. La próxima, busca una más.|Every practice gets you a little further. Next time, go for one more.
Descansa mañana y vuelve pasado mañana.|Rest tomorrow and come back the day after.
Versión 9|Version 9
Versión 8|Version 8
Versión 7|Version 7
Calienta y estira|Warm up and stretch
3 minutos antes y 3 después, según lo que entrenas.|3 minutes before and 3 after, based on what you train.
Cuánto entrenaste, qué músculo subió y qué mejorar. Lo puedes compartir.|How much you trained, which muscle went up and what to improve. You can share it.
Guarda tu foto de hoy y compárala cuando termines tu plan.|Save today's photo and compare it when you finish your plan.
Tu presupuesto|Your budget
¿Cuánto puedes gastar en comida?|How much can you spend on food?
Para hoy|For today
Para la semana|For the week
Para 1 persona. Precios en la moneda de|For 1 person. Prices in the currency of
. El país se cambia en Perfil.|. You can change the country in Profile.
Nos basamos en los precios de la web de plazaVea del|We use the prices from the plazaVea website from
. En la tienda física pueden cambiar.|. Prices in the physical store may differ.
Son precios aproximados: partimos de los precios web de un supermercado de Perú y los ajustamos a tu país. En la tienda física pueden cambiar.|These are approximate prices: we start from the online prices of a supermarket in Peru and adjust them to your country. Prices in the physical store may differ.
Todavía no tengo precios de tu país, así que uso un precio medio en dólares. En la tienda física pueden cambiar.|I do not have prices for your country yet, so I use an average price in dollars. Prices in the physical store may differ.
¿Qué tienes en tu cocina?|What do you have in your kitchen?
Toca lo que ya tienes y no lo ponemos en la compra. Marca solo lo que te alcance para hoy.|Tap what you already have and we leave it off the shopping list. Only mark what will last you for today.
Toca lo que ya tienes y no lo ponemos en la compra. Marca solo lo que te alcance para la semana.|Tap what you already have and we leave it off the shopping list. Only mark what will last you for the week.
Despensa|Pantry
Carnes y huevos|Meat and eggs
Lácteos|Dairy
Verduras|Vegetables
Frutas|Fruit
Armar mi menú|Build my menu
Armar otro menú|Build another menu
Armando tu menú…|Building your menu…
Tu menú de la semana|Your menu for the week
Tu menú del día|Your menu for today
No tienes que comprar nada|You do not need to buy anything
Te faltan|You are short by
Justo lo que tenías|Exactly what you had
Te alcanza y te sobran|It is enough, and you have left
Con lo de tu cocina te alcanza. Tu plata se queda contigo.|What is in your kitchen is enough. You keep your money.
Es lo más barato que encontré sin dejarte con hambre. Sube un poco el monto o marca más cosas de tu cocina.|It is the cheapest I found without leaving you hungry. Raise the amount a little or mark more things from your kitchen.
Gastas unos|You spend about
de los|of the
que pusiste.|you set.
Qué vas a comer|What you will eat
Lista de compras|Shopping list
Toca el precio para poner lo que te costó de verdad.|Tap a price to enter what it really cost you.
Total aproximado|Approximate total
La sal, el vinagre, la canela y las hierbas no están en la cuenta.|Salt, vinegar, cinnamon and herbs are not included.
Dónde comprar|Where to shop
Google Maps te muestra los supermercados que tienes cerca, su horario y cómo llegar. Ahí le das tu ubicación a Google; Forja no la ve.|Google Maps shows you the supermarkets near you, their hours and how to get there. You give your location to Google there; Forja does not see it.
Ver tiendas cerca|See nearby stores
Cambiar lo de mi cocina|Change what is in my kitchen
Cambiar mi presupuesto|Change my budget
Escribe cuánto puedes gastar|Enter how much you can spend
Cambiar por otra|Swap for another
¿Cuánto cuesta en tu tienda?|How much is it in your store?
Buscar su precio en la web|Look up its price online
Volver al precio de Forja|Go back to Forja's price
Escribe un precio|Enter a price
Precio guardado|Price saved
Cambiar precio|Change price
Come con tu presupuesto|Eat on your budget
Ya tienes un menú armado con su lista de compras.|You already have a menu with its shopping list.
Dime cuánto puedes gastar y qué tienes en tu cocina. Forja te arma la comida del día o de la semana.|Tell me how much you can spend and what is in your kitchen. Forja plans your food for the day or the week.
Ver mi menú|See my menu
Pones cuánto puedes gastar y qué tienes en tu cocina. Te sale el menú del día o de la semana, con su lista de compras.|You enter how much you can spend and what is in your kitchen. You get the menu for the day or the week, with its shopping list.
Menú y compras según tu presupuesto|Menu and shopping list for your budget
Pon cuánto puedes gastar y qué tienes en tu cocina: sale tu menú y tu lista de compras.|Enter how much you can spend and what is in your kitchen: you get your menu and your shopping list.
1 unidad|1 unit
Mis rutinas|My routines
Esto es de Forja Plus|This is part of Forja Plus
Para agregar ejercicios y armar tu propio entrenamiento necesitas Forja Plus. Puedes verlo en tu perfil cuando termines.|You need Forja Plus to add exercises and build your own workout. You can see it in your profile when you finish.
Sin ejercicios todavía|No exercises yet
Mi rutina|My routine
Arma la tuya con los ejercicios que más te gustan.|Build your own with the exercises you like most.
Crear rutina|Create routine
Crear rutina nueva|Create new routine
Arma tus propias rutinas|Build your own routines
Con Forja Plus eliges los ejercicios, los ordenas y guardas hasta 5 rutinas.|With Forja Plus you pick the exercises, order them and save up to 5 routines.
Guardar en favoritos|Save to favorites
Guardado en favoritos|Saved to favorites
Quitado de favoritos|Removed from favorites
Favoritos|Favorites
Ver mis favoritos|See my favorites
Los ejercicios y las recetas que guardas con el corazón.|The exercises and recipes you save with the heart.
Todavía no guardas ejercicios.|You haven't saved any exercises yet.
Todavía no guardas recetas.|You haven't saved any recipes yet.
Toca el corazón que está arriba en cada ejercicio y aparece aquí.|Tap the heart at the top of any exercise and it shows up here.
Toca el corazón que está arriba en cada receta y aparece aquí.|Tap the heart at the top of any recipe and it shows up here.
Ver ejercicios|See exercises
Añadir a rutina|Add to routine
¿A qué rutina?|Which routine?
Ya está en esta rutina|It's already in this routine
Añadido a tu rutina|Added to your routine
Series de cada ejercicio|Sets per exercise
Todavía no tiene ejercicios. Añade el primero.|No exercises yet. Add the first one.
Añadir ejercicio|Add exercise
Borrar rutina|Delete routine
¿Borrar esta rutina? Tu historial se queda.|Delete this routine? Your history stays.
Subir|Move up
Bajar|Move down
Ejercicios sueltos sin equipo|Single exercises with no equipment
Ejercicios sueltos con pesas, máquinas o barra|Single exercises with weights, machines or a bar
Los que no piden equipo son gratis. Los del candado son de Forja Plus, pero puedes ver cómo se hacen.|Exercises with no equipment are free. The locked ones are part of Forja Plus, but you can see how they're done.
Hasta 5 rutinas hechas por ti|Up to 5 routines you build
Favoritos: ejercicios y recetas|Favorites: exercises and recipes
Ya tienes 5 rutinas|You already have 5 routines
Ya tienes 5 rutinas. Borra una para crear otra.|You already have 5 routines. Delete one to create another.
Cada rutina lleva hasta 12 ejercicios|Each routine holds up to 12 exercises
Versión 6|Version 6
Tus propias rutinas|Your own routines
Arma hasta 5 con los ejercicios que quieras y ordénalas a tu gusto.|Build up to 5 with any exercises you want, in the order you like.
Guarda ejercicios y recetas con el corazón. Están en tu perfil.|Save exercises and recipes with the heart. They're in your profile.
Escanear comida|Scan food
Escanear|Scan
Código de barras|Barcode
Para productos con etiqueta: yogur, galletas, atún. Sale con sus calorías.|For packaged products: yogurt, cookies, tuna. You get the calories.
Foto de mi plato|Photo of my plate
Miro tu foto y te digo qué puede ser. Tú confirmas y eliges cuánto.|I look at your photo and tell you what it could be. You confirm and choose how much.
Prendiendo la cámara|Turning on the camera
Escribir el número|Type the number
Pon el código dentro del marco|Place the barcode inside the frame
Acércalo un poco y busca más luz|Move it a little closer and find more light
También puedes escribir los números que están debajo de las barras.|You can also type the numbers below the bars.
No pude bajar el lector|I couldn't download the reader
Revisa tu internet y vuelve a intentar, o escribe los números que están debajo de las barras.|Check your internet and try again, or type the numbers below the bars.
Buscando el producto|Looking for the product
Borrar de mis productos|Remove from my products
Escribe el número|Type the number
Son los 8, 12 o 13 números debajo de las barras.|They are the 8, 12 or 13 numbers below the bars.
Número del código de barras|Barcode number
Buscar|Search
Ese número no cuadra. Revísalo|That number doesn't add up. Check it
Ese producto no está|That product isn't listed
No hay conexión|No connection
Le faltan datos|Some data is missing
La lista la llena gente de todo el mundo y faltan varios de aquí. Puedes copiar la etiqueta una vez y Forja lo recuerda.|The list is filled in by people around the world and some products are missing. Copy the label once and Forja remembers it.
No pude buscar el producto. Puedes copiar la etiqueta una vez y Forja lo recuerda.|I couldn't look up the product. Copy the label once and Forja remembers it.
En 100 g o 100 ml tiene|In 100 g or 100 ml it has
Calorías (kcal)|Calories (kcal)
Proteína (g)|Protein (g)
Carbohidratos (g)|Carbs (g)
Grasa (g)|Fat (g)
¿Cuánto trae una porción, en gramos?|How many grams is one serving?
Guardar producto|Save product
Ponle un nombre|Give it a name
Revisa los números de la etiqueta|Check the numbers on the label
La porción va de 1 a 1000 gramos|The serving must be 1 to 1000 grams
Tu foto|Your photo
¿Qué es?|What is it?
No veo comida en esta foto|I don't see food in this photo
Prueba con otra foto, más cerca del plato. Si sí es comida, búscala abajo.|Try another photo, closer to the plate. If it is food, search for it below.
¿Quieres que esto ayude a que Forja reconozca mejor la comida?|Do you want this to help Forja recognize food better?
Tu corrección le enseña a la IA, y a todos les va a acertar más.|Your correction teaches the AI, so it gets it right more often for everyone.
Se envía la foto del plato, lo que dijo la IA y lo que corregiste. Sin tu nombre, tu peso ni tus otros datos. Lo cambias cuando quieras en tu perfil.|We send the photo of the plate, what the AI said and what you corrected. Without your name, weight or other data. You can change it any time in your profile.
Sí, quiero ayudar a la comunidad|Yes, I want to help the community
No, gracias|No, thanks
Leer la política de privacidad|Read the privacy policy
Gracias por ayudar|Thanks for helping
Listo. Ya no se envía nada|Done. Nothing is sent anymore
Tus correcciones de comida ayudan a entrenar la IA de Forja.|Your food corrections help train the Forja AI.
Tus correcciones de comida no se envían.|Your food corrections are not sent.
Dejar de ayudar|Stop helping
Ayudar a la comunidad|Help the community
Quiero ayudar a la comunidad|I want to help the community
Opcional. Cuando corrijas a la IA de comida, se envía la foto del plato y tu corrección para que reconozca mejor. Sin tu nombre ni tu peso.|Optional. When you correct the food AI, the photo of the plate and your correction are sent so it recognizes food better. Without your name or weight.
No es ninguno|None of these
¿Qué es, entonces?|What is it, then?
Escríbelo y elígelo abajo. Con tu corrección, la IA aprende en tu celular.|Type it and pick it below. Your correction teaches the AI on your phone.
Añadido. La IA tendrá en cuenta tu corrección|Added. The AI will take your correction into account
Mirando tu foto|Looking at your photo
La primera vez se baja la IA, unos 40 MB. Mejor con wifi. Si no quieres esperar, búscala abajo.|The first time it downloads the AI, about 40 MB. Better on wifi. If you don't want to wait, search below.
¿Es alguno de estos?|Is it one of these?
Toca el que es. Puedo fallar: si no está, búscalo abajo.|Tap the right one. I can be wrong: if it isn't here, search below.
No pude usar la IA|I couldn't use the AI
Mira tu conexión. Mientras tanto, búscala abajo y tu foto se queda guardada con ella.|Check your connection. Meanwhile, search below and your photo is saved with it.
No sé qué es|I don't know what it is
Búscala abajo y tu foto se queda guardada con ella. La próxima vez que comas lo mismo me será más fácil.|Search below and your photo is saved with it. Next time you eat the same thing, it will be easier for me.
Reconoce tu plato|Recognizes your plate
Tómale foto a tu comida y te digo qué puede ser.|Take a photo of your food and I'll tell you what it could be.
Quitar la foto|Remove the photo
¿Borrar este producto? Lo que ya anotaste se queda.|Remove this product? What you already logged stays.
No pude abrir esa foto. Prueba con otra|I couldn't open that photo. Try another one
Escanear tu comida: código de barras y foto|Scan your food: barcode and photo
Escanear en vez de escribir|Scan instead of typing
Lees el código de barras de un producto y sale con sus calorías.|Read a product's barcode and get its calories.
Listo por hoy|Done for today
Toca descansar|Rest day
Ya hiciste lo de hoy. Come bien y duerme.|You did today's work. Eat well and sleep.
El músculo crece cuando paras.|Muscle grows when you stop.
Vamos|Let's go
¿Qué comiste?|What did you eat?
1 porción|1 serving
Novedades|What's new
Cómo va creciendo Forja, versión por versión.|How Forja keeps growing, version by version.
Comida de verdad|Real food
Fotos reales de la comida, lector de código de barras y productos que guardas tú.|Real food photos, a barcode reader and products you save yourself.
Dibujos nuevos|New drawings
El cuerpo y los ejercicios, dibujados otra vez desde cero, en hombre y en mujer.|The body and the exercises, redrawn from scratch, for men and women.
Comida y Forja Plus|Food and Forja Plus
Menú del día con platos peruanos, recetas y el plan personalizado.|Daily menu with Peruvian dishes, recipes and the personalized plan.
Cámara más estricta|Stricter camera
Revisa tu cuerpo completo antes de contar una repetición.|It checks your whole body before counting a rep.
Amigos, agua y paquetes|Friends, water and packs
Compara rangos con tus amigos, mide tu vaso y haz rutinas con tiempo.|Compare ranks with friends, measure your glass and do timed routines.
La primera versión|The first version
Rangos por músculo, del Bronce a la Leyenda.|A rank for each muscle, from Bronze to Legend.
Versión 5|Version 5
Versión 4|Version 4
Versión 3|Version 3
Versión 2|Version 2
Versión 1|Version 1
Comida|Food
Anotar|Log
Proteína|Protein
Carbohidratos|Carbs
Grasa|Fat
Desayuno|Breakfast
Almuerzo|Lunch
Cena|Dinner
Snack|Snack
Snacks al día|Snacks a day
Menos snacks|Fewer snacks
Más snacks|More snacks
Cambiar mi meta de calorías|Change my calorie goal
Poner mi edad para ajustar mi meta|Add my age to adjust my goal
Ver recetas|See recipes
Recetas|Recipes
Todas|All
Lo elegí por las calorías y la proteína que te faltan hoy.|I picked these based on the calories and protein you have left today.
Ver otras ideas|See other ideas
Ideas según lo que te falta hoy|Ideas based on what you have left today
Forja Plus mira tus calorías y tu proteína, y te propone qué comer, con receta.|Forja Plus looks at your calories and protein, and suggests what to eat, with the recipe.
Ver la guía otra vez|See the guide again
Son aproximaciones: cambian según la receta, la marca y el tamaño del plato.|These are estimates: they change with the recipe, the brand and the size of the serving.
Sirven para orientarte, no reemplazan a un nutricionista.|They are a guide and don't replace a nutritionist.
Busca un plato o alimento|Search a dish or food
¿No está tu comida?|Can't find your food?
Crea tu plato con sus ingredientes y Forja suma lo que aporta.|Create your dish from its ingredients and Forja adds up what it has.
Crear mi plato|Create my dish
Lo tuyo y lo más común|Yours and the most common
Lo más común|Most common
No encontré esa comida. Prueba con otro nombre o crea tu plato.|I couldn't find that food. Try another name or create your dish.
Con Forja Plus abres los ingredientes, las cantidades y los pasos de cada una.|With Forja Plus you open the ingredients, amounts and steps of each one.
Añadir a mi día|Add to my day
Ingredientes|Ingredients
Editar ingredientes|Edit ingredients
Lo que tiene|What's in it
Créditos de las fotos|Photo credits
Mi receta|My recipe
¿Cómo se llama?|What is it called?
¿Para cuántos platos alcanza?|How many plates does it make?
Si anotas toda la olla, pon cuántos salen.|If you enter the whole pot, say how many plates it makes.
Gramos|Grams
Quitar|Remove
Añadir ingrediente|Add ingredient
Las cantidades van en gramos.|Amounts are in grams.
Cada plato tiene|Each plate has
Guardar mi plato|Save my dish
Borrar este plato|Delete this dish
Porciones|Servings
O en gramos|Or in grams
¿En qué comida?|Which meal?
Añadir|Add
Añadido|Added
Quitado|Removed
Borrado|Deleted
Escribe entre 1 y 5000 gramos|Enter between 1 and 5000 grams
Mi meta de calorías|My calorie goal
Tu edad|Your age
Es un cálculo con tu peso, tu talla, tu edad y los días que entrenas. Si estás embarazada, tienes una enfermedad o te preocupa tu relación con la comida, habla con un médico o nutricionista.|This is calculated from your weight, height, age and training days. If you are pregnant, have a medical condition or worry about your relationship with food, talk to a doctor or nutritionist.
Listo|Done
Es para mantener tu peso.|This is to maintain your weight.
Es un poco menos de lo que gastas, para bajar de a pocos sin perder fuerza.|This is a little less than you burn, to lose weight slowly without losing strength.
Es un poco más de lo que gastas, para ganar músculo.|This is a little more than you burn, to build muscle.
Tu peso está por debajo de lo sano, así que la meta es para subir.|Your weight is below the healthy range, so the goal is to gain.
Con menos de 18 años tu cuerpo todavía crece: no te pongo una meta para bajar.|Under 18 your body is still growing, so I don't set a weight-loss goal.
Si quieres hacerlo, ve con un nutricionista.|If you want to lose weight, see a nutritionist.
Pon tu edad para ajustarla a tu meta.|Add your age to match it to your goal.
Usar la que me calcula Forja|Use the one Forja calculates
Escribe una edad entre 14 y 99|Enter an age between 14 and 99
Busca un ingrediente|Search an ingredient
No encontré ese ingrediente. Prueba con uno parecido.|I couldn't find that ingredient. Try a similar one.
Son 30 ingredientes como máximo|30 ingredients at most
Ponle un nombre a tu plato|Give your dish a name
Falta la cantidad de un ingrediente|One ingredient has no amount
¿Borrar este plato? Lo que ya anotaste se queda.|Delete this dish? What you already logged stays.
Ese plato ya no está en tu lista. ¿Quitarlo de hoy?|That dish is no longer in your list. Remove it from today?
1 plato|1 plate
Tu día|Your day
Aquí ves cuánto llevas hoy y cuánto te queda. Toca tu meta si la quieres cambiar.|Here you see how much you've had today and how much is left. Tap your goal to change it.
Tus snacks|Your snacks
Con estos botones eliges cuántos snacks comes al día. Puedes cambiarlo cuando quieras.|Use these buttons to choose how many snacks you eat a day. You can change it anytime.
Anota lo que comes|Log what you eat
Toca el más, busca tu comida y elige cuánto fue.|Tap the plus, search your food and choose how much it was.
Platillos con su imagen, sus pasos y lo que aportan.|Dishes with a picture, steps and nutrition.
Entendido|Got it
Anotar tu comida y ver tus calorías|Log your food and see your calories
Recetas con imagen y pasos|Recipes with pictures and steps
Ideas de qué comer según lo que te falta|Ideas of what to eat based on what you have left
Tus propios platos, con la receta de tu casa|Your own dishes, with your home recipe
Con imagen, pasos y cantidades, según las calorías y la proteína que te faltan.|With pictures, steps and amounts, based on the calories and protein you have left.
Tus propios platos|Your own dishes
Pones la receta de tu casa y Forja suma lo que aporta.|Enter your home recipe and Forja adds up what it has.
Antes de empezar|Before you start
Tus datos se guardan en este celular.|Your data is stored on this phone.
El video de la cámara no se graba ni se envía.|The camera video is never recorded or sent.
Tienes 14 años o más. Si eres menor de 18, tienes permiso de tus papás o tutor.|You are 14 or older. If you are under 18, you have permission from a parent or guardian.
Términos y condiciones|Terms and conditions
Política de privacidad|Privacy policy
Leí y acepto los términos y la política de privacidad|I have read and accept the terms and the privacy policy
Ayuda y privacidad|Help and privacy
Escribir a soporte|Contact support
Gratis o Forja Plus|Free or Forja Plus
Plus|Plus
Forja Plus|Forja Plus
Rangos por músculo|Rank for each muscle
Cámara que cuenta|Camera that counts
Amigos y racha|Friends and streak
Plan día por día|Day-by-day plan
Eliges tus días|You choose your days
Sin anuncios|No ads
Por ahora|For now
Siempre|Always
Incluido|Included
No incluido|Not included
Ver Forja Plus|See Forja Plus
Tienes Forja Plus. Mientras Forja está en prueba, es gratis.|You have Forja Plus. It's free while Forja is in testing.
Por qué puede ayudarte a avanzar más rápido|Why it can help you progress faster
A todo lo gratis se le suma esto:|On top of everything free, you get:
Refuerzo donde más te falta|Extra work where you need it most
Una rutina que sube contigo|A routine that grows with you
Las series suben de a pocos y cada 4 semanas hay una suave para recuperarte.|Sets go up little by little, with an easy week every 4 weeks to recover.
Tus días, no los de todos|Your days, not everyone's
Sabes qué te frena|You know what's holding you back
Ves a qué ritmo subes y qué músculo te está atrasando.|See how fast you're improving and which muscle is slowing you down.
Paquetes sin límite|Unlimited packs
Si un día tienes ganas de más, no esperas a mañana.|If you want more one day, you don't wait until tomorrow.
2 protectores de racha al mes|2 streak protectors a month
Un mal día no te hace empezar de cero.|One bad day doesn't send you back to zero.
Y encima, sin anuncios|And on top of that, no ads
Entrenas y ves tu resultado al toque.|You train and see your result right away.
3 días de entrenamiento y 1 de descanso|3 training days and 1 rest day
Tus días se usan en el plan personalizado. El plan gratis es igual para todos: 3 días de entrenamiento y 1 de descanso.|Your days are used in the personalized plan. The free plan is the same for everyone: 3 training days and 1 rest day.
Es un cálculo con tus datos, no una promesa. Con el plan personalizado tú eliges tus días y todo se arma a tu medida.|This is an estimate from your data, not a promise. With the personalized plan you choose your days and everything is built around you.
Seguir con el plan gratis|Continue with the free plan
3 sí y 1 no|3 on, 1 off
Los eliges tú|You choose them`.split('\n').forEach(l=>{const i=l.indexOf('|');mete(l.slice(0,i),l.slice(i+1))});
  for(const k in GUIA)if(GUIA_EN[k]){mete(GUIA[k][1],GUIA_EN[k][0]);[2,3].forEach(j=>GUIA[k][j].forEach((t,i)=>mete(t,GUIA_EN[k][j-1][i])))}
  FRASES.forEach((t,i)=>mete(t,FRASES_EN[i]));for(const q of PREG)if(PREG_EN[q.k])q.o.forEach((o,i)=>{const e=[].concat(PREG_EN[q.k][i]);mete(o[1],e[0]);mete(o[2],e[1])});
  for(const k in FRENO)mete(FRENO[k],FRENO_EN[k]);for(const k in TIPO)[0,1,2].forEach(i=>mete(TIPO[k][i],TIPO_EN[k][i]));for(const k in ESTADO){mete(ESTADO[k][0],ESTADO_EN[k][0]);mete(ESTADO[k][3],ESTADO_EN[k][1])}
  /* Frases con partes que cambian. {1} se traduce; [1] va tal cual (nombres y números) */
  const PAT=[
  ['Paso (\\d+) de (\\d+)','Step [1] of [2]'],['Paso (\\d+) de (\\d+): (.+)','Step [1] of [2]: {3}'],['Serie (\\d+) de (\\d+)','Set [1] of [2]'],['(\\d+) lentas','[1] slow'],['3 series de (.+)','3 sets of {1}'],['Meta: (.+)','Goal: {1}'],['Descansa (\\d+) segundos','Rest [1] seconds'],['La última vez hiciste (.+)\\.','Last time you did [1].'],['Hiciste ([\\d, ]+)\\.','You did [1].'],['¡Pasaste al paso (\\d+)!','You reached step [1]!'],
  ['En una flexión completa empujas unos (.+)\\. Con las rodillas apoyadas, unos (.+)\\. Por eso vamos por pasos\\.',"In a full push-up you push about [1]. With your knees down, about [2]. That's why we go step by step."],['En una dominada subes todo tu cuerpo: (.+)\\. Por eso vamos por pasos\\.',"In a pull-up you lift your whole body: [1]. That's why we go step by step."],['Cuando llegues a tu meta de peso, la flexión completa serán unos (.+)\\.','When you reach your goal weight, a full push-up will be about [1].'],['Cuando llegues a tu meta de peso, serán (.+)\\.','When you reach your goal weight, it will be [1].'],
  ['De ([\\d.,]+) a ([\\d.,]+ (?:kg|lb))','From [1] to [2]'],
  ['Prepárate\\. (.+)','Get ready. {1}'],['Sigue (.+)','Next: {1}'],['Un plan con tus días y más trabajo para (.+)\\. Y sin este anuncio\\.','A plan with your days and more work for {1}. And without this ad.'],['Ver mi resultado en (\\d)','See my result in [1]'],
  ['Te faltan? (\\d+) días? para cumplir tu semana\\.',(a,n)=>n+(n==1?' day':' days')+' left to complete your week.'],['Te falt(?:ó|aron) (\\d+) días?\\. Si no tienes tiempo, haz un paquete de (\\d+) minutos\\.',(a,n,m)=>'You missed '+n+(n==1?' day':' days')+'. If you are short on time, do a '+m+'-minute pack.'],
  ['(.+) casi no trabajó\\. Prueba con (.+)\\.','{1} barely got any work. Try {2}.'],['Tomaste (.+) de agua al día\\. Tu meta es (.+)\\.','You drank [1] of water a day. Your goal is [2].'],['Avanzó (\\d+)% de un nivel','Moved up [1]% of a level'],['Hace (\\d+) semanas','[1] weeks ago'],
  ['Tu foto de antes es del (.+)\\.','Your before photo is from [1].'],['Tu plan termina en (\\d+) días?\\.',(a,n)=>'Your plan ends in '+n+(n==1?' day.':' days.')],['Tu plan termina en (\\d+) días?\\. Mientras, puedes ver cómo vas\\.',(a,n)=>'Your plan ends in '+n+(n==1?' day':' days')+'. Meanwhile, you can see how you are doing.'],
  ['Llevas (\\d+) semanas?',(a,n)=>n+(n==1?' week':' weeks')+' in'],['([\\d,.]+) minutos en total\\. Tu mejor racha: (\\d+) días\\.','[1] minutes in total. Your best streak: [2] days.'],['En (\\d+) días? que anotaste: unas ([\\d,.]+) al día\\.',(a,n,m)=>'On '+n+(n==1?' day':' days')+' you logged: about '+m+' a day.'],['En (\\d+) días? que anotaste?: unas ([\\d,.]+) al día\\.','On [1] days you logged: about [2] a day.'],
  ['En (\\d+) días?\\. Son ([\\d,.]+) bid(?:ón|ones) de 20 litros\\.',(a,n,m)=>'In '+n+(n==1?' day':' days')+'. That is '+m+(m=='1'?' jug':' jugs')+' of 20 liters.'],['En (\\d+) días?\\. Son (.+) al día\\.',(a,n,m)=>'In '+n+(n==1?' day':' days')+'. That is '+m+' a day.'],['antes: (.+)','before: {1}'],
  ['(\\d+) unidades','[1] units'],['([\\d.]+) (oz|lb)','[1] [2]'],['Tu porción: (\\d+) g','Your portion: [1] g'],['Tu porción: (\\d+) g\\. Lista en (\\d+) minutos\\.','Your portion: [1] g. Ready in [2] minutes.'],
  ['(\\d+) ejercicios?, (\\d+) min',(a,n,m)=>n+(n==1?' exercise, ':' exercises, ')+m+' min'],['Tienes (\\d+) de (\\d+) rutinas\\.','You have [1] of [2] routines.'],['Dura unos (\\d+) minutos\\.','Takes about [1] minutes.'],
  ['(\\d+) de (\\d+) kcal','[1] of [2] kcal'],['de (\\d+) kcal','of [1] kcal'],['(\\d+) de (\\d+) g','[1] of [2] g'],['unas (\\d+) kcal','about [1] kcal'],['Te quedan unas (\\d+) kcal para hoy\\.','You have about [1] kcal left today.'],['Pasaste tu meta por (\\d+) kcal\\. Un día no cambia nada, sigue normal\\.','You went over your goal by [1] kcal. One day changes nothing, carry on as usual.'],['Añadir a tu (.+)','Add to {1}'],['Qué comer en tu (.+)','What to eat for {1}'],['[Ss]nack (\\d)','Snack [1]'],['(.+)[,:] (\\d+) g','{1}, [2] g'],['Para 1 persona\\. Lista en (\\d+) minutos\\.','For 1 person. Ready in [1] minutes.'],['(\\d+) recetas paso a paso','[1] step-by-step recipes'],['(\\d+) recetas y qué comer hoy','[1] recipes and what to eat today'],
  ['Llega a (.+) entre el (.+) y el (.+)','Reach [1] between [2] and [3]'],['Nota el cambio entre el (.+) y el (.+)','Notice the change between [1] and [2]'],['De (.+) a (.+): mira en qué fecha puedes llegar\\.','From [1] to [2]: see what date you could get there.'],['De (.+) a (.+), semana a semana\\.','From [1] to [2], week by week.'],
  ['De (\\d+) a (\\d+) semanas con tu plan\\.','[1] to [2] weeks with your plan.'],['Más trabajo para (.+), para que no te frenen\\.','More work for {1}, so they don\'t hold you back.'],
  ['Refuerzo para (.+)\\.','Extra work for {1}.'],['Entrenas todos los días, sin descanso, con lo que tienes: (.+)\\.','You train every day, no rest days, with what you have: {1}.'],['Entrenas (.+), con lo que tienes: (.+)\\.','You train on {1}, with what you have: {2}.'],['Ahorras (\\d+)%','You save [1]%'],['Son (\\$[\\d.]+) al mes\\. El precio tachado es lo que pagarías mes a mes\\.',"That's [1] a month. The crossed-out price is what you'd pay month by month."],
  ['Día (\\d+), semana (\\d+) de (\\d+)','Day [1], week [2] of [3]'],['Día (\\d+) completo','Day [1] complete'],['Día (\\d+): (.+)','Day [1]: {2}'],['Día (\\d+)','Day [1]'],['Empezar el día (\\d+)','Start day [1]'],['Semana (\\d+)','Week [1]'],['Terminaste tus (\\d+) semanas','You finished your [1] weeks'],['(\\d+) semanas, desde hoy\\. Hoy es tu día 1\\.','[1] weeks, starting today. Today is your day 1.'],
  ['Sumé (.+) para reforzar (.+), uno de tus puntos más bajos\\.','I added {1} to strengthen your {2}, one of your weakest spots.'],['Al terminar, camina (\\d+) minutos a paso rápido\\.','When you finish, walk briskly for [1] minutes.'],
  ['(\\d+) días? de racha','[1]-day streak'],['Tu récord es (\\d+)\\.','Your record is [1].'],['Te quedan (\\d) de (\\d) protectores este mes\\. Se usan solos si faltas\\.','You have [1] of [2] protectors left this month. They work on their own if you miss a day.'],
  ['(\\d+) seguidas','[1] in a row'],['(\\d+) segundos sin parar','[1] seconds without stopping'],['Te faltan (\\d+) segundos','[1] more seconds to go'],['Te faltan? (\\d+)','[1] more to go'],['(.+): tus rangos','{1}: your ranks'],['Hoy estás en (.+?)\\.','Today you are {1}.'],['Te faltan? (\\d) rangos? para Leyenda\\.',(a,n)=>`${n} ${n==1?'rank':'ranks'} to go until Legend.`],
  ['A este ritmo llegas a (.+) cerca del (.+)\\.',"At this pace you'll reach {1} around [2]."],['Tu avance en (.+)','Your progress in {1}'],['Necesito marcas de 3 días distintos, en 2 semanas o más, para calcular tu fecha\\. Llevas (\\d+)\\.','I need records from 3 different days, over 2 weeks or more, to estimate your date. You have [1].'],
  ['(.+) está en (.+), más abajo que (.+), y los dos trabajan en (.+)\\. Refuérzalo dos veces por semana\\.','{1}: {2}. That is lower than your {3}, and both work in {4}. Strengthen it twice a week.'],['(.+)\\. Repeticiones seguidas\\. Es un cálculo con tus propias marcas\\.','{1}. Reps in a row. Estimated from your own records.'],['(.+)\\. En segundos sin parar\\. Es un cálculo con tus propias marcas\\.','{1}. In seconds without stopping. Estimated from your own records.'],['(.+)\\. En (kg|lb), lo máximo que podrías levantar una vez\\. Es un cálculo con tus propias marcas\\.','{1}. In [2], the most you could lift once. Estimated from your own records.'],
  ['Hola, (.+)\\. Tu rango general','Hi, [1]. Your overall rank'],['(\\d+)% del camino a (.+)','[1]% of the way to {2}'],['(\\d+)% del camino al siguiente nivel','[1]% of the way to the next level'],
  ['Seguir mi prueba \\((\\d) de 8\\)','Continue my test ([1] of 8)'],['(\\d+) de 12 con rango\\. Los que faltan bajan tu rango general: prueba con (.+)\\.','[1] of 12 ranked. The missing ones lower your overall rank: try {2}.'],
  ['Hoy entrenas a las ([\\d:]+)\\.','You train today at [1].'],['Hoy descansas\\. Mañana entrenas a las ([\\d:]+)\\.','Rest day today. You train tomorrow at [1].'],['Hoy descansas\\. El (\\S+) entrenas a las ([\\d:]+)\\.','Rest day today. You train on {1} at [2].'],
  ['Ejercicio (\\d+) de (\\d+)','Exercise [1] of [2]'],['Mide (.+?)\\. (.+)','Measures {1}. {2}'],['Animación: (.+)','Animation: {1}'],['(\\d+) de (\\d+)','[1] of [2]'],['(\\d+) a (\\d+)','[1] to [2]'],
  ['En tu casa sin equipo, en el gimnasio o en el parque\\. (\\d+) ejercicios con movimiento y pasos claros\\.','At home with no equipment, at the gym or in the park. [1] animated exercises with clear steps.'],['(.+), tu plan está listo','[1], your plan is ready'],['Empiezas con (.+)','You start with {1}'],
  ['(.+)\\. (\\d+) ejercicios, (\\d+) series de cada uno','{1}. [2] exercises, [3] sets each'],['(\\d+) ejercicios, (\\d+) series de cada uno','[1] exercises, [2] sets each'],['(\\d+) segundos de descanso','[1] seconds of rest'],
  ['(?:A las (.+?)\\. )?Meta: (.+?), de ([\\d.,]+) a ([\\d.,]+) (kg|lb)',(a,h,m,x,y,u)=>`${h?'At '+tr(h)+'. ':''}Goal: ${tr(m)}, from ${x} to ${y} ${u}`],['A las (.+?)\\. Meta: (.+)','At {1}. Goal: {2}'],['Meta: (.+)','Goal: {1}'],['Todos los días','Every day'],
  ['A las (.+)','At {1}'],['(.+), a las (.+)\\.','{1}, at {2}.'],['A esa hora estás ocupado\\. Lo acomodé: (.+)\\.',"You're busy at that time. I moved it: {1}."],['[\\d:]{5} \\(.+\\)',a=>a.replace(/\(([^)]+)\)/g,(x,d)=>'('+tr(d)+')').replace(/\) y /g,') and ')],['Sigue (.+)','Next: {1}'],
  ['De ([\\d.,]+) a ([\\d.,]+) (kg|lb)','[1] to [2] [3]'],['Desde ([\\d.,]+) (kg|lb)','From [1] [2]'],['Menos de ([\\d.,]+) (kg|lb)','Less than [1] [2]'],['Peso en (kg|lb)','Weight in [1]'],['Talla en cm','Height in cm'],['Talla en pies y pulgadas','Height in feet and inches'],['Peso meta en (kg|lb)','Goal weight in [1]'],
  ['Con (.+) frente a la cámara llegas a (.+?) en (.+)','With {1} on camera you reach {2} in {3}'],['Con (.+) frente a la cámara llegas a (.+)','With {1} on camera you reach {2}'],['Con (.+) llegas a (.+?) en (.+)','With {1} you reach {2} in {3}'],['Con (.+) llegas a (.+)','With {1} you reach {2}'],
  ['(.+) en cada mano','[1] in each hand'],['Tu mejor marca: (.+?)\\. (.+)','Your best record: {1}. {2}'],['Tu mejor marca: (.+?)\\.?','Your best record: {1}.'],['(Bronce|Plata|Oro|Esmeralda|Rubí|Diamante|Leyenda) (I{1,3})','{1} [2]'],['(.+) → (.+)','{1} → {2}'],['(.+): ((?:Sin rango|Bronce|Plata|Oro|Esmeralda|Rubí|Diamante|Leyenda).*)','{1}: {2}'],
  ['(\\d+) min\\. (.+)','[1] min. {2}'],['de (\\d+) ejercicios','of [1] exercises'],['(\\d+) vueltas?',(a,n)=>n+(n==1?' round':' rounds')],['(\\d+) segundos de ejercicio y (\\d+) de descanso\\. (.+)','[1] seconds of exercise and [2] of rest. {3}'],['Necesitas: (.+)\\.','You need: {1}.'],
  ['Empezar (.+)','Start {1}'],['Ir a (.+)','Go to {1}'],['Peso, serie (\\d+)','Weight, set [1]'],['(reps|s), serie (\\d+)','[1], set [2]'],['Serie (\\d+) hecha','Set [1] done'],['Borrar serie (\\d+)','Delete set [1]'],
  ['hace (\\d+) días','[1] days ago'],['Actualizado (.+?)\\.?',(a,x)=>'Updated '+tr(x)+(/\.$/.test(a)?'.':'')],['Músculos donde va adelante cada uno\\. (.+)','Muscles where each of you leads. {1}'],['(\\d+) min de entrenamiento','[1] min of training'],['(\\d+) días?',(a,n)=>n+(n==1?' day':' days')],['(\\d+)\\. Tú','[1]. You'],
  ['(.+) te reta','[1] challenges you'],['(.+) actualizó su avance','[1] updated their progress'],['(.+) quiere competir contigo','[1] wants to compete with you'],['Solo actualizar a (.+)','Just update [1]'],['Solo añadir a (.+)','Just add [1]'],['Tú tienes (.+)','You have {1}'],['Ya compites con (.+)',"You're now competing with [1]"],['¿Quitar a (.+) de tus amigos\\?','Remove [1] from your friends?'],
  ['Te reto en Forja: hice (.+) de (.+)\\. ¿Me superas\\?','I challenge you on Forja: I did {1} of {2}. Can you beat me?'],
  ['([\\d.,]+) de (\\d+) vasos','[1] of [2] glasses'],['de (\\d+) vasos','of [1] glasses'],['(\\d+) vasos?',(a,n)=>n+(n=='1'?' glass':' glasses')],['([\\d.,]+ (?:ml|L)) de ([\\d.,]+ (?:ml|L))','[1] of [2]'],['de ([\\d.,]+ (?:ml|L))','of [1]'],['Tu vaso: (\\d+) ml','Your glass: [1] ml'],['Tu vaso es de (\\d+) ml','Your glass holds [1] ml'],['Hasta la línea: unos (\\d+) ml','Up to the line: about [1] ml'],
  ['(\\d+) ejercicios?',(a,n)=>n+(n==1?' exercise':' exercises')],['(\\d+) series?',(a,n)=>n+(n==1?' set':' sets')],['(\\d+) repetición','[1] rep'],['(\\d+) segundos','[1] seconds'],['(Bajaste|Subiste) ([\\d.,]+) (kg|lb) desde el ([^.]+)\\.',(a,v,n,u,d)=>`You ${v=='Bajaste'?'lost':'gained'} ${n} ${u} since ${d}.`],['Te faltan ([\\d.,]+) (kg|lb) para tu meta de ([\\d.,]+)\\.','[1] [2] to go to your goal of [3].'],
  ['Cuenta también la barra, que suele pesar (\\d+) (kg|lb)\\. (.+)','Count the bar too, which usually weighs [1] [2]. {3}'],['Esa meta es muy baja para tu talla\\. Elige una de (.+) o más\\.','That goal is too low for your height. Choose [1] or more.'],['¡Completaste (.+)!','You completed {1}!'],['(.+) (fácil|medio|difícil)','{1}, {2}'],
  ['¿Seguro que quieres abandonar (.+)\\?','Are you sure you want to quit {1}?'],['Ya llevas (\\d+) series? hechas?\\.',(a,n)=>`You've done ${n} ${n==1?'set':'sets'} so far.`],['Aguantaste (\\d+) segundos\\. (.+)','You held for [1] seconds. {2}'],['Aguantaste (\\d+) segundos','You held for [1] seconds'],['Hiciste (\\d+) completas?\\. (.+)','You did [1] full. {2}'],['Conté (\\d+) completas','I counted [1] full reps'],
  ['Te empezó a costar en la número (\\d+)\\. Para ganar músculo, haz series de (\\d+) a (\\d+)\\.','It started getting hard at number [1]. To build muscle, do sets of [2] to [3].'],['Te empezó a costar en la número (\\d+)\\.','It started getting hard at number [1].'],
  ['Te pareces más a un (.+)',"You're closest to an {1}"],['Lo puse en tu serie (\\d+)\\. (.+)','I put it in your set [1]. {2}'],['¿Hacer otra vez (.+)\\? Se queda tu mejor marca\\.','Do {1} again? Your best record is kept.'],['Te faltan? (\\d+) ejercicios? de la prueba\\. (.+)',(a,n,x)=>`You have ${n} ${n==1?'exercise':'exercises'} left in the test. ${tr(x)}`],
  ['¿Quitar (.+)\\?','Remove {1}?'],['Hay (\\d+) series? sin marcar\\. (.+)',(a,n,x)=>`There ${n==1?'is 1 unmarked set':`are ${n} unmarked sets`}. ${tr(x)}`],['Paquete guiado: (.+) en (\\d+) min\\.','Guided workout: {1} in [2] min.'],['[Uu]nas (\\d+) calorías',(a,n)=>(a[0]=='U'?'About ':'about ')+n+' calories'],['(Cámara|Marca|Prueba): (.+)',(a,k,x)=>({Cámara:'Camera',Marca:'Record',Prueba:'Test'})[k]+': '+tr(x)],['(.+) es','[1] is'],
  ['Tiene que verse tu cuerpo completo: no veo (.+)',"I need to see your whole body: I can't see {1}"],['No muevas (.+)',"Don't move {1}"],['(.+): esa no contó',"{1}: that one didn't count"],['¡(\\d+)! Sigue así','[1]! Keep it up'],['(.+), (de costado|de frente o de espaldas) a la cámara','{1}, {2} to the camera'],['(.+), al','{1}, to'],
  ['(.+), (de costado|de frente o de espaldas)','{1}, {2}'],['Menos','Less']
  ].map(([a,b])=>[new RegExp('^'+a+'$'),b]);
  const NADA=/\b(kcal|g|kg|lb|ml|min|reps?|cm|s|L|FORJA|Forja|III|II|I|TikTok|Instagram|YouTube)\b/g;
  const caja=(c,v)=>{if(v[0]=='^')return v.slice(1);if(/[A-ZÁÉÍÓÚÑ]/.test(c[0]))return v[0].toUpperCase()+v.slice(1);return c[0]!=c[0].toUpperCase()&&!/^(I |I'|I$)/.test(v)?v[0].toLowerCase()+v.slice(1):v};
  /* Devuelve null si no sabe traducirlo */
  const busca=c=>{if(/^([A-Z]|(Mon|Tue|Wed|Thu|Fri|Sat|Sun), [A-Z][a-z]{2} \d+)$/.test(c)||!/[a-záéíóúñ]/i.test(c.replace(NADA,'')))return c;let v=D.get(c.toLowerCase());if(v)return caja(c,v);const f=c.match(/^([\s\S]+?)([.:,]+)$/);if(f&&(v=D.get(f[1].toLowerCase())))return caja(c,v)+f[2];
    for(const[r,o]of PAT){const m=c.match(r);if(m)return typeof o=='string'?o.replace(/\{(\d)\}|\[(\d)\]/g,(x,a,b)=>a?tr(m[a]):m[b]):o(...m)}
    if(f&&(v=busca(f[1]))!=null&&v!=f[1])return v+f[2];
    for(const[sep,une]of[[0,' '],[' · ',' · ']]){const P=sep==0?c.replace(/([.!?])\s+/g,'$1\n').split('\n'):c.split(sep);if(P.length>1){const Q=P.map(x=>x&&busca(x));if(Q.every(x=>x!=null))return Q.join(une)}}
    if(/, | y /.test(c)){const P=c.split(/, | y /),Q=P.map(busca);if(Q.every(x=>x!=null)){let i=0;return Q[0]+[...c.matchAll(/, | y /g)].map(s=>(s[0]==' y '?' and ':', ')+Q[++i]).join('')}}
    return null};
  const tr=c=>{const v=busca(c);if(v==null){falta.add(c);return c}return v};
  /* lo ya traducido no se vuelve a tocar */
  const hecho=new Set();
  const T=s=>{if(!en||s==null||hecho.has(s))return s;const m=String(s).match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return s;const v=m[1]+tr(m[2].replace(/\s+/g,' '))+m[3];if(hecho.size>4000)hecho.clear();hecho.add(v);return v};
  const ATR=['placeholder','aria-label','alt'];
  const nodo=n=>{if(n.nodeType==3){const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)||p.closest&&p.closest('[data-nt]'))return;const v=T(n.data);if(v!=n.data)n.data=v}
    else if(n.nodeType==1){if(n.matches('[data-nt]'))return;atr(n);n.querySelectorAll('[placeholder],[aria-label],[alt]').forEach(atr);const w=document.createTreeWalker(n,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(nodo)}};
  const atr=e=>{for(const a of ATR){const x=e.getAttribute(a);if(x){const v=T(x);if(v!=x)e.setAttribute(a,v)}}};
  const pon=l=>{en=l=='en';document.documentElement.lang=en?'en':'es';if(obs)obs.disconnect();if(!en)return;if(!obs)obs=new MutationObserver(M=>{for(const m of M){
      /* las figuras en movimiento se redibujan todo el tiempo y no tienen texto */
      if(m.target instanceof SVGElement)continue;if(m.type=='childList')m.addedNodes.forEach(nodo);else if(m.type=='attributes')atr(m.target);else nodo(m.target)}});
    nodo(document.body);obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATR})};
  return{T,pon,mete,falta,en:()=>en,loc:()=>en?'en-US':'es-PE'}})();
const T=Idioma.T;
/* Nombre de cada país en el idioma elegido, en orden alfabético */
const listaPaises=()=>{let d=null;try{d=new Intl.DisplayNames([Idioma.en()?'en':'es'],{type:'region'})}catch(e){}return PAISES.map(c=>[c,d?d.of(c):c]).sort((a,b)=>a[1].localeCompare(b[1],Idioma.en()?'en':'es'))};
