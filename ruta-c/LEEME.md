# Reporta tu viaje – Ruta C

Página para el celular donde la gente reporta, sin dar su nombre, lo que le pasó en la Ruta C.
Se abre escaneando un código QR en el paradero.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página con el formulario. |
| `google-apps-script.gs` | El código que guarda cada reporte en una hoja de Google Sheets. |

## Paso 1: crear la hoja donde se guardan los reportes (10 minutos)

1. Entra a [sheets.new](https://sheets.new) con tu cuenta de Google y ponle de nombre **Reportes Ruta C**.
2. Arriba ve a **Extensiones → Apps Script**.
3. Borra lo que aparece y pega todo el contenido de `google-apps-script.gs`. Guarda (ícono del disquete).
4. Arriba, en la lista de funciones, elige **crearResumen** y toca **▶ Ejecutar**.
   Google te pedirá permiso: acepta (sale "Google no verificó esta app" → *Configuración avanzada* → *Ir a…*). Es normal porque el código es tuyo.
5. Toca **Implementar → Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
6. Toca **Implementar** y copia la **URL** que termina en `/exec`.

## Paso 2: conectar la página con la hoja

Abre `index.html`, busca esta línea (casi al final) y pega tu URL entre las comillas:

```js
const URL_GOOGLE_SHEETS = "https://script.google.com/macros/s/XXXX/exec";
```

En esa misma parte está la lista `PARADEROS`. **Revísala y corrígela** con los paraderos reales de la Ruta C
(los que puse son de ejemplo y pueden no ser exactos).

## Paso 3: publicar la página gratis y hacer el QR

1. En GitHub, ve a **Settings → Pages** del repositorio, elige la rama `main` y carpeta `/ (root)`.
2. Tu página quedará en `https://chano54.github.io/Mi-proyecto/ruta-c/`.
3. Haz el QR con esa dirección (por ejemplo en qr-code-generator.com o desde Canva) e imprímelo grande.

> Ojo: si el repositorio es privado, GitHub Pages puede pedir una cuenta de pago. Otra opción gratis es subir `index.html` a [Netlify Drop](https://app.netlify.com/drop).

## Paso 4: sacar el reporte mensual

- La pestaña **Reportes** tiene una fila por cada reporte (fecha, mes, hora, día, franja horaria, paradero, tipo, afectados, si fue grave y la descripción).
- La pestaña **Resumen** se arma sola: escribe el mes en la celda **B1** (ej. `2026-12`) y verás cuántos reportes hubo **por paradero, por tipo de incidencia, por horario** y un cruce **paradero × tipo**.
- Para bajarlo a Excel: **Archivo → Descargar → Microsoft Excel (.xlsx)**.

## Privacidad

- No se pide nombre, correo ni teléfono, y no se guarda la IP.
- Si alguien escribe algo con forma de placa (ej. `ABC-123`), se cambia por `[placa]` automáticamente.
- No hay opción para subir fotos.
- Si no hay internet al enviar, el reporte queda guardado en el celular y se manda solo la próxima vez que se abra la página.
