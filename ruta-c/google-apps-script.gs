/**
 * Reporta tu viaje – Ruta C
 * Guarda cada reporte del formulario en esta hoja de Google Sheets.
 *
 * Cómo usarlo: mira ruta-c/LEEME.md (paso a paso).
 * No guarda nombre, correo, teléfono ni dirección IP de nadie.
 */

const HOJA_REPORTES = "Reportes";
const HOJA_RESUMEN = "Resumen";

const COLUMNAS = [
  "Registrado el",
  "Mes",
  "Fecha del viaje",
  "Hora del viaje",
  "Día de la semana",
  "Franja horaria",
  "Paradero",
  "Tipo de incidencia",
  "Afectados",
  "¿Fue grave?",
  "Qué pasó"
];

const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const hoja = obtenerHojaReportes_();

    const fechaViaje = limpiar_(d.fecha_viaje, 10);
    const partes = fechaViaje.split("-");
    const dia = partes.length === 3
      ? DIAS[new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2])).getDay()]
      : "";

    hoja.appendRow([
      new Date(),
      // El apóstrofo evita que Sheets cambie el formato (se guarda como texto)
      "'" + fechaViaje.slice(0, 7),      // Mes, ej. 2026-12
      "'" + fechaViaje,
      "'" + limpiar_(d.hora_viaje, 5),
      dia,
      limpiar_(d.franja_horaria, 40),
      limpiar_(d.paradero, 80),
      limpiar_(d.tipo, 60),
      limpiar_(d.afectados, 150),
      limpiar_(d.grave, 3),
      quitarPlacas_(limpiar_(d.descripcion, 300))
    ]);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  } finally {
    lock.releaseLock();
  }
}

// Para revisar que la URL funciona: ábrela en el navegador.
function doGet() {
  return ContentService.createTextOutput("El registro de la Ruta C está funcionando.");
}

function obtenerHojaReportes_() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(HOJA_REPORTES);
  if (!hoja) {
    hoja = libro.insertSheet(HOJA_REPORTES);
    hoja.appendRow(COLUMNAS);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight("bold").setBackground("#0B3D91").setFontColor("#FFFFFF");
    hoja.setFrozenRows(1);
  }
  return hoja;
}

// Evita fórmulas maliciosas (que empiecen con = + - @) y recorta el largo.
function limpiar_(valor, max) {
  let t = String(valor == null ? "" : valor).trim().slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function quitarPlacas_(t) {
  return t.replace(/\b[A-Za-z0-9]{3}\s*-\s*[0-9]{3}\b/g, "[placa]")
          .replace(/\b[A-Za-z]{1,2}[0-9][A-Za-z0-9]?\s*-\s*[0-9]{3,4}\b/g, "[placa]");
}

/**
 * Ejecuta esta función UNA vez (menú ▶ Ejecutar) para crear la hoja "Resumen"
 * con tablas que se actualizan solas: por paradero, por tipo y por horario.
 * En la celda B1 de "Resumen" escribes el mes que quieres ver (ej. 2026-12).
 */
function crearResumen() {
  obtenerHojaReportes_();
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let r = libro.getSheetByName(HOJA_RESUMEN);
  if (r) libro.deleteSheet(r);
  r = libro.insertSheet(HOJA_RESUMEN);

  const mesActual = Utilities.formatDate(new Date(), "America/Lima", "yyyy-MM");
  const src = "Reportes!A2:K";
  // Columnas en Reportes: B=Mes, F=Franja, G=Paradero, H=Tipo, J=Grave

  r.getRange("A1").setValue("Mes a revisar (AAAA-MM):").setFontWeight("bold");
  r.getRange("B1").setNumberFormat("@").setValue(mesActual).setBackground("#FFF7E0");
  r.getRange("A2").setValue("Total de reportes del mes:").setFontWeight("bold");
  r.getRange("B2").setFormula('=COUNTIF(Reportes!B2:B,B1)');
  r.getRange("A3").setValue("Reportes graves del mes:").setFontWeight("bold");
  r.getRange("B3").setFormula('=COUNTIFS(Reportes!B2:B,B1,Reportes!J2:J,"Sí")');

  r.getRange("A5").setValue("Por paradero").setFontWeight("bold").setFontSize(12);
  r.getRange("A6").setFormula(
    '=IFERROR(QUERY(' + src + ',"select G, count(G) where B = \'"&B1&"\' group by G order by count(G) desc label G \'Paradero\', count(G) \'Reportes\'",0),"Sin reportes este mes")');

  r.getRange("D5").setValue("Por tipo de incidencia").setFontWeight("bold").setFontSize(12);
  r.getRange("D6").setFormula(
    '=IFERROR(QUERY(' + src + ',"select H, count(H) where B = \'"&B1&"\' group by H order by count(H) desc label H \'Tipo\', count(H) \'Reportes\'",0),"Sin reportes este mes")');

  r.getRange("G5").setValue("Por horario").setFontWeight("bold").setFontSize(12);
  r.getRange("G6").setFormula(
    '=IFERROR(QUERY(' + src + ',"select F, count(F) where B = \'"&B1&"\' group by F order by F label F \'Franja horaria\', count(F) \'Reportes\'",0),"Sin reportes este mes")');

  r.getRange("J5").setValue("Paradero × tipo").setFontWeight("bold").setFontSize(12);
  r.getRange("J6").setFormula(
    '=IFERROR(QUERY(' + src + ',"select G, count(G) where B = \'"&B1&"\' group by G pivot H label G \'Paradero\'",0),"Sin reportes este mes")');

  r.setColumnWidths(1, 13, 170);
  r.setFrozenRows(3);
}
