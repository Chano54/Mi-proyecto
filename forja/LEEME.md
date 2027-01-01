# Forja

App gratis de ejercicio con rangos por músculo: Bronce, Plata, Oro, Esmeralda, Rubí, Diamante y Leyenda, cada uno con niveles III, II y I.

- `index.html`: pantallas, rutinas y cálculo de rangos.
- `figuras.js`: dibujo del cuerpo y animación de cada ejercicio.
- `comida.js`: alimentos, platos y recetas. `fotos/`: foto de cada uno, `fotos/lista.js` dice cuáles hay y `fotos/creditos.html` quién tomó cada una.
- `escaner.js`: lector de código de barras. Pregunta los datos a Open Food Facts. `ia/zxing.js` es el lector ZXing (licencia Apache 2.0), para celulares que no traen uno.
- `ejercicios.js`: explicación de los 44 ejercicios y frases motivadoras.
- `bienvenida.js`: logo y preguntas de la primera vez. Las respuestas cambian el plan (series, descanso, días y largo de la rutina).
- `paquetes.js`: paquetes rápidos por zona y nivel, con su reloj. El tiempo total se calcula solo.
- `amigos.js`: competir con amigos por link, sin servidor ni cuentas.
- `agua.js`: mide un vaso con la cámara usando una tarjeta como regla (`ia/objeto.task`, MediaPipe, Apache 2.0).
- `camara.js` e `ia/`: cuenta repeticiones con la cámara dentro del celular. `ia/` es MediaPipe, de Google, con licencia Apache 2.0.
- `sonido.js` y `musica.mp3`: efectos y música original hecha para la app (sin derechos de terceros).
- `sw.js` y `manifest.webmanifest`: permiten instalarla en el celular y usarla sin internet.
- No usa servidor ni cuentas. Los datos se guardan en el celular de cada persona.

## Cómo se calcula el rango

1. Con cada serie se estima el peso máximo para una repetición (fórmula de Epley, contando hasta 12 repeticiones) y se divide entre el peso corporal. En ejercicios sin peso cuentan las repeticiones o los segundos.
2. Ese número se compara con la tabla del ejercicio (`EX` en `index.html`). Los límites son una referencia propia y se pueden ajustar.
3. La cámara confirma el rango: lo anotado a mano sube como máximo un rango por encima de lo que ella vio. La prueba de rango tiene 8 ejercicios que cubren los 12 músculos.
4. Cada músculo toma su mejor ejercicio. El rango general es el promedio de los 12 músculos; los que no tienen marca cuentan como cero.

## Probarla en una computadora

`python3 -m http.server` dentro de esta carpeta y abrir `http://localhost:8000`.
