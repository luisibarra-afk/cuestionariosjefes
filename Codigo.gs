/**
 * Registro de convivios navideños — Jefes y Subjefes de Grupo
 * Backend de Google Apps Script: recibe las respuestas del formulario
 * y las escribe en la hoja de cálculo.
 *
 * Hoja destino:
 * https://docs.google.com/spreadsheets/d/1M1AoCyfvXUH6hMAoBS17Ly4wQmhCcY31HueF3s9_HIc/edit
 */

var SPREADSHEET_ID = '1M1AoCyfvXUH6hMAoBS17Ly4wQmhCcY31HueF3s9_HIc';
var SHEET_NAME     = 'Respuestas';
var ZONA           = 'America/Mexico_City';
var COL_FOLIO      = 20;   // columna T — "ID de envío"
var URL_FORMULARIO = 'https://luisibarra-afk.github.io/cuestionariosjefes/';

var ENCABEZADOS = [
  'Marca de tiempo', 'Cargo', 'Grupo', 'Semestre', 'Carrera', 'Turno',
  'Apellido paterno', 'Apellido materno', 'Nombre(s)', 'Nombre completo',
  'Celular', '¿Habrá convivio?', 'Motivo (si no habrá)', 'Docente responsable',
  'Hora de inicio (aprox.)', 'Hora de término (aprox.)',
  'Lugar (aula / taller / área)', '¿Qué van a traer?',
  'Enterado del encendido del árbol', 'ID de envío'
];

/**
 * Sirve el formulario cuando se abre la URL del web app.
 * Si el proyecto no tiene el archivo HTML 'Formulario', manda a quien entre
 * hacia la versión publicada en GitHub Pages en lugar de mostrar un error.
 */
function doGet() {
  try {
    return HtmlService.createHtmlOutputFromFile('Formulario')
      .setTitle('Registro de Convivios Navideños')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (err) {
    return HtmlService
      .createHtmlOutput(
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<div style="font:16px/1.5 system-ui,sans-serif;max-width:34em;margin:12vh auto;padding:0 20px;text-align:center">' +
        '<h2 style="color:#1a4a35">Registro de convivios navideños</h2>' +
        '<p>El formulario está disponible aquí:</p>' +
        '<p><a style="font-size:18px;font-weight:700;color:#1a4a35" href="' + URL_FORMULARIO + '">' +
        'Abrir el cuestionario</a></p></div>')
      .setTitle('Registro de Convivios Navideños')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
}

/** Recibe los envíos cuando el formulario está alojado fuera de Apps Script. */
function doPost(e) {
  var salida;
  try {
    var datos = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    salida = guardarRespuesta(datos);
  } catch (err) {
    salida = { ok: false, error: String(err) };
  }
  return ContentService
    .createTextOutput(JSON.stringify(salida))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Guarda una respuesta. Se llama desde doPost() o directamente con
 * google.script.run cuando el formulario se sirve desde este mismo proyecto.
 * Es idempotente: si el folio ya existe, no duplica la fila.
 */
function guardarRespuesta(datos) {
  if (!datos || !datos.grupo) {
    return { ok: false, error: 'Datos incompletos' };
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    var hoja = obtenerHoja_();
    var folio = String(datos.id || '').trim() || ('CNV-' + Date.now());

    // Evita duplicados si el navegador reintenta el envío.
    var ultima = hoja.getLastRow();
    if (ultima > 1) {
      var folios = hoja.getRange(2, COL_FOLIO, ultima - 1, 1).getValues();
      for (var i = 0; i < folios.length; i++) {
        if (String(folios[i][0]).trim() === folio) {
          return { ok: true, folio: folio, duplicado: true };
        }
      }
    }

    hoja.appendRow([
      Utilities.formatDate(new Date(), ZONA, 'dd/MM/yyyy HH:mm:ss'),
      datos.cargo           || '',
      datos.grupo           || '',
      datos.semestre        || '',
      datos.carrera         || '',
      datos.turno           || '',
      datos.apPaterno       || '',
      datos.apMaterno       || '',
      datos.nombres         || '',
      datos.nombreCompleto  || '',
      "'" + (datos.celular || ''),   // apóstrofo: conserva el 0 inicial
      datos.convivio        || '',
      datos.motivo          || '',
      datos.docente         || '',
      datos.horaInicio      || '',
      datos.horaFin         || '',
      datos.lugar           || '',
      datos.traer           || '',
      datos.enterado        || '',
      folio
    ]);

    return { ok: true, folio: folio };

  } catch (err) {
    return { ok: false, error: String(err) };
  } finally {
    lock.releaseLock();
  }
}

/** Devuelve la hoja destino, creando el encabezado si hiciera falta. */
function obtenerHoja_() {
  var libro = SpreadsheetApp.openById(SPREADSHEET_ID);
  var hoja = libro.getSheetByName(SHEET_NAME);

  if (!hoja) {
    hoja = libro.insertSheet(SHEET_NAME);
  }

  if (hoja.getLastRow() === 0) {
    hoja.appendRow(ENCABEZADOS);
    hoja.setFrozenRows(1);
  }

  return hoja;
}

/** Ejecútala una vez desde el editor para autorizar los permisos y probar. */
function prueba() {
  var r = guardarRespuesta({
    id: 'CNV-PRUEBA1',
    cargo: 'Jefe de grupo',
    grupo: '3AMPRO',
    semestre: '3.º',
    carrera: 'Programación',
    turno: 'Matutino',
    apPaterno: 'PRUEBA',
    apMaterno: 'PRUEBA',
    nombres: 'Borrar esta fila',
    nombreCompleto: 'PRUEBA PRUEBA Borrar esta fila',
    celular: '7710000000',
    convivio: 'Sí',
    motivo: '',
    docente: 'MTRO. PEDRO MALDONADO VARGAS',
    horaInicio: '11:00 a.m.',
    horaFin: '12:30 p.m.',
    lugar: 'Aula 9',
    traer: 'Fila de prueba, se puede borrar.',
    enterado: 'Sí'
  });
  Logger.log(r);
}
