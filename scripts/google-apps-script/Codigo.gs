/**
 * CST · Formularios → hoja de Google
 *
 * Este código va pegado en el Apps Script de la hoja "CST · Formularios",
 * en la cuenta estoes.cst@gmail.com. Los pasos están en docs/FORMULARIOS.md.
 *
 * Qué hace cada vez que alguien envía un formulario en somoscst.com:
 *   1. Revisa que el envío traiga la clave secreta (SECRETO). Si no la trae,
 *      no guarda nada: así nadie más puede escribir en tu hoja.
 *   2. Busca la pestaña del formulario (Identidad, Brief página web, ...).
 *      Si no existe, la crea.
 *   3. Pone los títulos de las columnas que falten y agrega una fila nueva.
 *   4. Te manda un correo de aviso con las respuestas.
 *
 * La clave NO va escrita aquí. Va en Configuración del proyecto →
 * Propiedades del script, con el nombre SECRETO. Así, si algún día
 * compartes este código, la clave no viaja con él.
 */

/** A dónde llega el aviso de cada formulario nuevo. */
var CORREO_AVISO = 'estoes.cst@gmail.com';

/** Las columnas que van primero en todas las pestañas. */
var COLUMNAS_FIJAS = ['Fecha', 'Plan', 'Idioma', 'Página'];

function doPost(e) {
  var candado = LockService.getScriptLock();
  try {
    var datos = JSON.parse(e.postData.contents);

    var secreto = PropertiesService.getScriptProperties().getProperty('SECRETO');
    if (!secreto || !mismaClave(datos.secreto, secreto)) {
      return responder({ ok: false, error: 'secreto' });
    }

    // Si llegan dos formularios al mismo tiempo, uno espera al otro para
    // que no se escriban en la misma fila.
    candado.waitLock(20000);

    // ¿Este envío ya se guardó? Pasa cuando Google tarda en contestar, la
    // página alcanza a decir "falló" y el cliente le da "Volver a intentar".
    // Se recuerda cada número por 6 horas (lo máximo que deja Google).
    var memoria = CacheService.getScriptCache();
    var llaveEnvio = datos.envio ? 'envio:' + String(datos.envio).slice(0, 64) : '';
    if (llaveEnvio && memoria.get(llaveEnvio)) {
      candado.releaseLock();
      return responder({ ok: true, repetido: true });
    }

    var libro = SpreadsheetApp.getActiveSpreadsheet();
    var nombreHoja = String(datos.hoja || 'Otros').slice(0, 90);
    var hoja = libro.getSheetByName(nombreHoja) || libro.insertSheet(nombreHoja);

    var encabezado = [];
    if (hoja.getLastColumn() > 0) {
      encabezado = hoja.getRange(1, 1, 1, hoja.getLastColumn()).getValues()[0]
        .map(function (v) { return String(v); });
    }
    var todas = COLUMNAS_FIJAS.concat(datos.columnas || []);
    var faltan = todas.filter(function (c) { return encabezado.indexOf(c) === -1; });
    if (faltan.length > 0) {
      hoja.getRange(1, encabezado.length + 1, 1, faltan.length).setValues([faltan]);
      encabezado = encabezado.concat(faltan);
      hoja.getRange(1, 1, 1, encabezado.length).setFontWeight('bold');
      hoja.setFrozenRows(1);
    }

    var valores = Object.assign({}, datos.valores || {});
    valores['Fecha'] = datos.fecha;
    valores['Plan'] = datos.plan;
    valores['Idioma'] = datos.idioma;
    valores['Página'] = datos.origen;

    hoja.appendRow(encabezado.map(function (c) { return comoTexto(valores[c]); }));
    if (llaveEnvio) memoria.put(llaveEnvio, '1', 21600);
    candado.releaseLock();

    avisar(datos, valores);
    return responder({ ok: true });
  } catch (err) {
    // El detalle queda en Ejecuciones (menú de la izquierda del Apps Script),
    // donde solo lo ves tú. A quien llamó no se le cuenta qué falló por dentro.
    console.error(err);
    return responder({ ok: false, error: 'interno' });
  } finally {
    if (candado.hasLock()) candado.releaseLock();
  }
}

/**
 * Compara la clave que llegó con la guardada sin "delatarse" por el tiempo.
 *
 * Un !== normal se detiene en la primera letra distinta, así que en teoría
 * alguien muy paciente podría adivinar la clave midiendo cuánto tarda la
 * respuesta. Aquí se sacan las huellas SHA-256 de las dos y se revisan
 * todas sus letras siempre, coincidan o no.
 */
function mismaClave(recibida, guardada) {
  if (typeof recibida !== 'string') return false;
  var a = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, recibida, Utilities.Charset.UTF_8);
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, guardada, Utilities.Charset.UTF_8);
  var diferencia = 0;
  for (var i = 0; i < a.length; i++) diferencia |= a[i] ^ b[i];
  return diferencia === 0;
}

/** Para probar en el navegador que el script está publicado. */
function doGet() {
  return ContentService.createTextOutput('El script de formularios de CST está funcionando.');
}

/**
 * Todo se guarda como texto. El apóstrofo del principio no se ve en la
 * hoja, pero evita dos problemas:
 *   - que alguien escriba "=ALGO(...)" y la hoja lo ejecute como fórmula
 *     (se llama "inyección de fórmulas" y es un truco conocido), y
 *   - que un teléfono como 0312... pierda el cero o se vuelva un número.
 */
function comoTexto(v) {
  if (v === undefined || v === null || v === '') return '';
  return "'" + String(v).slice(0, 5000);
}

function avisar(datos, valores) {
  try {
    var negocio = datos.negocio ? ' de ' + datos.negocio : '';
    var lineas = [
      'Llegó un formulario nuevo' + negocio + ': ' + datos.titulo,
      '',
    ];
    Object.keys(valores).forEach(function (k) {
      if (valores[k]) lineas.push(k + ': ' + valores[k]);
    });
    lineas.push('', 'Está guardado en la pestaña "' + datos.hoja + '" de la hoja:');
    lineas.push(SpreadsheetApp.getActiveSpreadsheet().getUrl());
    MailApp.sendEmail({
      to: CORREO_AVISO,
      subject: 'Formulario nuevo' + negocio + ' · ' + datos.titulo,
      body: lineas.join('\n'),
    });
  } catch (err) {
    // Si el correo falla (por ejemplo, se acabó el cupo diario de Google),
    // la fila ya quedó guardada. No es motivo para decirle al cliente que falló.
  }
}

function responder(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}
