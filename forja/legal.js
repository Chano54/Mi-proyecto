/* Términos y política de privacidad. Se leen dentro de la app y en terminos.html y privacidad.html.
   LEGAL_V: si un cambio es importante, súbelo y Forja vuelve a pedir que se acepte.
   CORREO: correo de soporte. Mientras esté vacío no se muestra nada de contacto. */
const LEGAL_V=2,CORREO='';
const LEGAL={
terminos:{es:['Términos y condiciones',[
['Qué es Forja','Una app para entrenar, ver tu rango por músculo y seguir tu avance. Al usarla aceptas estos términos.'],
['Tu edad','Tienes que tener 14 años o más. Si eres menor de 18, pide permiso a tu papá, mamá o tutor antes de usarla.'],
['Tu salud va primero','Forja no es un médico ni reemplaza a uno. Si tienes una enfermedad, una lesión, estás embarazada o hace mucho que no te mueves, consulta antes de empezar. Si sientes dolor, mareo o te falta el aire, para.'],
['Resultados','Los rangos, las fechas, las calorías y las semanas son cálculos. No son una promesa: cada cuerpo responde distinto.'],
['Forja Plus','Forja está en prueba. Hoy Forja Plus se abre gratis y nadie te cobra. Cuando se cobre de verdad, vas a ver el precio antes y tú decides si pagas. Nunca te vamos a cobrar por haberlo abierto durante la prueba.'],
['Tus opiniones','Si algún día te pedimos una reseña, te preguntaremos ahí mismo si podemos mostrarla. Puedes decir que no y usar Forja igual. Si dices que sí, después puedes pedir que la quitemos.'],
['Lo que no se puede hacer','No uses Forja para molestar a otros, ni copies la app, sus dibujos o su nombre para hacer otra igual.'],
['Cambios','Forja puede cambiar o dejar de funcionar por un tiempo. Si cambiamos algo importante de estos términos, te lo volvemos a preguntar. Se aplican las leyes de Perú y los derechos que tienes como consumidor en tu país.']]],
en:['Terms and conditions',[
['What Forja is','An app to train, see your rank for each muscle and follow your progress. By using it you accept these terms.'],
['Your age','You must be 14 or older. If you are under 18, ask a parent or guardian for permission before using it.'],
['Your health comes first','Forja is not a doctor and does not replace one. If you have an illness or injury, are pregnant or have not been active for a long time, get advice before you start. If you feel pain, dizziness or short of breath, stop.'],
['Results','Ranks, dates, calories and weeks are estimates. They are not a promise: every body responds differently.'],
['Forja Plus','Forja is in testing. Today Forja Plus unlocks for free and nobody charges you. When it is really paid, you will see the price first and decide whether to pay. We will never charge you for unlocking it during testing.'],
['Your opinions','If we ever ask you for a review, we will ask right there whether we can show it. You can say no and keep using Forja. If you say yes, you can ask us to remove it later.'],
['What you cannot do','Do not use Forja to bother other people, or copy the app, its drawings or its name to make another one like it.'],
['Changes','Forja may change or stop working for a while. If we change something important in these terms, we will ask you again. The laws of Peru apply, along with your consumer rights in your country.']]]},
privacidad:{es:['Política de privacidad',[
['En corto','Tus datos se guardan en tu celular. Forja no tiene cuentas, no tiene anuncios de otras empresas y no vende tus datos. El único anuncio que sale es de Forja Plus.'],
['Qué guardas en Forja','Tu nombre o apodo, sexo, talla, peso, metas, estado de peso y tipo de cuerpo, tu horario, tus marcas, tus entrenamientos, tu edad si la pones, lo que comes y el agua que tomas, tu presupuesto de comida y lo que tienes en tu cocina si usas esa parte, y los resúmenes que te mandan tus amigos. Se usan solo para armar tu plan, tus rangos y tus recordatorios.'],
['Dónde se guardan','En la memoria del navegador o de la app, en tu propio celular. No los recibimos en ningún servidor. Por eso, si borras los datos del navegador, se pierden.'],
['La cámara','Cuenta tus repeticiones, mira tu forma y mide tu vaso de agua. Todo se calcula dentro del celular: no grabamos, no guardamos y no enviamos el video. Solo se prende si das permiso. Si le tomas foto a tu comida, la IA la mira dentro de tu celular y esa foto se guarda ahí mismo. Lo mismo pasa con tus fotos de antes y después: no salen de tu celular, no van en la copia de seguridad y las borras cuando quieras.'],
['Lo que compartes tú','Si mandas tu link a un amigo, ese link lleva tu nombre, tus rangos, tus mejores marcas y tu semana de entrenamiento. Nunca lleva tu peso. Si agregas tus horarios a un calendario, los guarda ese calendario.'],
['Otras empresas','La página está alojada en GitHub y usa letras de Google. Como en cualquier página web, ellos ven datos de tu conexión, como tu dirección IP. No les mandamos tus datos de Forja. Si escaneas un código de barras, mandamos solo ese número a Open Food Facts, una base de datos abierta, para saber qué producto es. Si tocas "Ver tiendas cerca" o "Buscar su precio en la web", se abre Google: él te pide la ubicación si la necesita, y Forja no la recibe.'],
['Ver, llevarte o borrar tus datos','En Perfil puedes copiar todos tus datos o borrarlos con "Borrar todo y empezar de cero". Se borran al instante.'],
['Menores','Forja es para personas de 14 años o más.'],
['Si esto cambia','Si más adelante hay cuentas, anuncios de otras empresas o pagos, cambiaremos esta política y te pediremos permiso otra vez antes de usar tus datos de otra forma.']]],
en:['Privacy policy',[
['In short','Your data is stored on your phone. Forja has no accounts, no ads from other companies and does not sell your data. The only ad you see is for Forja Plus.'],
['What you store in Forja','Your name or nickname, sex, height, weight, goals, weight status and body type, your schedule, your records, your workouts, your age if you enter it, what you eat and drink, your food budget and what is in your kitchen if you use that part, and the summaries your friends send you. They are only used to build your plan, your ranks and your reminders.'],
['Where it is stored','In the memory of the browser or app, on your own phone. We do not receive it on any server. That is why it is lost if you clear your browser data.'],
['The camera','It counts your reps, looks at your form and measures your glass of water. Everything is calculated on the phone: we do not record, store or send the video. It only turns on if you allow it. If you take a photo of your food, the AI looks at it on your phone and the photo is stored right there. The same goes for your before and after photos: they never leave your phone, are not included in the backup and you can delete them any time.'],
['What you share','If you send your link to a friend, it contains your name, your ranks, your best records and your training week. It never contains your weight. If you add your schedule to a calendar, that calendar stores it.'],
['Other companies','The page is hosted on GitHub and uses Google fonts. As with any web page, they see connection data such as your IP address. We do not send them your Forja data. If you scan a barcode, we send only that number to Open Food Facts, an open database, to find out which product it is. If you tap "See nearby stores" or "Look up its price online", Google opens: it asks for your location if it needs it, and Forja does not receive it.'],
['See, take or delete your data','In Profile you can copy all your data or delete it with "Delete everything and start over". It is deleted instantly.'],
['Minors','Forja is for people aged 14 or older.'],
['If this changes','If there are accounts, ads from other companies or payments later on, we will change this policy and ask for your permission again before using your data in any other way.']]]}};
const textoLegal=(k,en)=>{const[t,L]=LEGAL[k][en?'en':'es'];return`<h2 style="margin-top:0">${t}</h2><p class="mut sm">${en?'Last updated: January 1, 2027':'Última actualización: 1 de enero de 2027'}</p>${L.map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join('')}${CORREO?`<h3>${en?'Contact':'Contacto'}</h3><p><a href="mailto:${CORREO}">${CORREO}</a></p>`:''}`};
/* En la app de las tiendas Forja Plus sí se cobra, así que ese punto dice otra cosa */
if(typeof window!='undefined'&&window.ForjaTienda)for(const[k,t]of[['es','Es una suscripción por mes o por año. Ves el precio antes de pagar y el cobro lo hace la tienda de tu celular. Se renueva sola hasta que la canceles, y la cancelas cuando quieras desde las suscripciones de tu celular. Si cambias de celular, toca "Restaurar mi compra". Haberla abierto gratis durante la prueba no te generó ningún cobro.'],['en','It is a monthly or yearly subscription. You see the price before paying, and your phone\'s app store charges you. It renews automatically until you cancel, and you can cancel any time from your phone\'s subscriptions. If you change phones, tap "Restore my purchase". Unlocking it for free during testing never cost you anything.']])LEGAL.terminos[k][1].find(x=>x[0]=='Forja Plus')[1]=t;
