/* Avance del Taller de Isaac. Va en la hoja de cálculo: Extensiones > Apps Script.
   1. Pega aquí el ID de cliente de Google entre las comillas.
   2. Ejecuta una vez la función "preparar" y acepta los permisos.
   3. Implementar > Nueva implementación > Aplicación web.
      Ejecutar como: Yo. Quién tiene acceso: Cualquier persona. */
const CLIENTE = 'PEGA_AQUI_EL_ID_DE_CLIENTE.apps.googleusercontent.com';

/* Deja la lista vacía para que entre cualquier cuenta de Google.
   Para limitarlo: const PERMITIDOS = ['isaac@gmail.com', 'papa@gmail.com']; */
const PERMITIDOS = [];

const MAX_CUENTAS = 300, MAX_DATOS = 300000, DIAS = 180;
const TROZO = 45000;   // una celda admite hasta 50 000 caracteres
const TITULOS = ['Correo', 'Nombre', 'Lecciones', 'Retos', 'Último cambio', 'Id', 'Versión', 'Datos'];

function preparar() {
  hoja_(); secreto_();
  if (CLIENTE.indexOf('PEGA_AQUI') === 0) throw new Error('Falta pegar el ID de cliente en la primera línea de código.');
  UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=prueba', { muteHttpExceptions: true });
  Logger.log('Todo listo. Ahora: Implementar > Nueva implementación.');
}

function doGet() { return responde_({ ok: true, mensaje: 'El programa del taller está funcionando.' }); }

function doPost(e) {
  try {
    const p = JSON.parse(e.postData.contents);
    if (p.accion === 'entrar') return responde_(entrar_(p.credencial));
    const s = sesion_(p.sesion);
    if (!s || !permitido_(s.c)) return responde_({ error: 'sesion' });
    if (p.accion === 'leer') return responde_(leer_(s));
    if (p.accion === 'guardar') return responde_(guardar_(s, p));
    return responde_({ error: 'accion' });
  } catch (x) {
    console.error(x);
    return responde_({ error: 'fallo' });
  }
}

/* ---------- quién es ---------- */
function entrar_(credencial) {
  if (typeof credencial !== 'string' || credencial.length > 5000) return { error: 'credencial' };
  // Google comprueba la firma; aquí se revisa que sea para esta página y siga vigente
  const r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credencial), { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return { error: 'credencial' };
  const t = JSON.parse(r.getContentText());
  const emisor = t.iss === 'https://accounts.google.com' || t.iss === 'accounts.google.com';
  if (t.aud !== CLIENTE || !emisor || !t.sub || Number(t.exp) * 1000 < Date.now() || String(t.email_verified) !== 'true') return { error: 'credencial' };
  if (!permitido_(t.email)) return { error: 'permiso' };
  const s = { id: 'g' + t.sub, c: t.email, n: String(t.given_name || t.name || t.email).slice(0, 60), x: Date.now() + DIAS * 864e5 };
  const cuerpo = Utilities.base64EncodeWebSafe(JSON.stringify(s), Utilities.Charset.UTF_8);
  return { sesion: cuerpo + '.' + firma_(cuerpo), id: s.id, nombre: s.n, correo: s.c };
}
function sesion_(x) {
  const p = String(x || '').split('.');
  if (p.length !== 2 || firma_(p[0]) !== p[1]) return null;
  const s = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(p[0])).getDataAsString('UTF-8'));
  return s.x > Date.now() ? s : null;
}
function firma_(t) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(t, secreto_())); }
function secreto_() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty('secreto');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('secreto', s); }
  return s;
}
function permitido_(c) { return !PERMITIDOS.length || PERMITIDOS.some(function (x) { return x.toLowerCase() === String(c).toLowerCase(); }); }

/* ---------- la hoja: una fila por persona ---------- */
function hoja_() {
  const l = SpreadsheetApp.getActiveSpreadsheet();
  let h = l.getSheetByName('Avance');
  if (!h) h = l.insertSheet('Avance', 0);
  if (h.getRange(1, 1).getValue() !== TITULOS[0]) {
    h.getRange(1, 1, 1, TITULOS.length).setValues([TITULOS]).setFontWeight('bold');
    h.setFrozenRows(1);
    h.hideColumns(6, TITULOS.length - 5);
  }
  return h;
}
function fila_(h, id) {
  const n = h.getLastRow() - 1;
  if (n < 1) return 0;
  const i = h.getRange(2, 6, n, 1).getValues().findIndex(function (f) { return f[0] === id; });
  return i < 0 ? 0 : i + 2;
}
function leer_(s) {
  const h = hoja_(), f = fila_(h, s.id);
  if (!f) return { datos: {}, version: 0 };
  const v = h.getRange(f, 7, 1, h.getLastColumn() - 6).getValues()[0];
  // cada trozo empieza por | para que la hoja nunca lo tome como fórmula
  const t = v.slice(1).map(function (x) { return String(x).slice(1); }).join('');
  return { datos: t ? JSON.parse(t) : {}, version: Number(v[0]) || 0 };
}
function guardar_(s, p) {
  const t = JSON.stringify(p.datos);
  if (!p.datos || typeof p.datos !== 'object' || Array.isArray(p.datos) || t.length > MAX_DATOS) return { error: 'datos' };
  const c = LockService.getScriptLock();
  c.waitLock(15000);
  try {
    const h = hoja_();
    let f = fila_(h, s.id);
    const version = f ? Number(h.getRange(f, 7).getValue()) || 0 : 0;
    if (version !== p.version) return { conflicto: true };
    if (!f) {
      if (h.getLastRow() > MAX_CUENTAS) return { error: 'lleno' };
      f = h.getLastRow() + 1;
    }
    const trozos = [];
    for (let i = 0; i < t.length; i += TROZO) trozos.push('|' + t.slice(i, i + TROZO));
    const ancho = Math.max(h.getLastColumn(), 7 + trozos.length);
    if (h.getMaxColumns() < ancho) h.insertColumnsAfter(h.getMaxColumns(), ancho - h.getMaxColumns());
    while (trozos.length < ancho - 7) trozos.push('');
    const r = p.resumen || {};
    h.getRange(f, 1, 1, ancho).setValues([[texto_(s.c), texto_(s.n), Number(r.lecciones) || 0, Number(r.retos) || 0, new Date(), s.id, version + 1].concat(trozos)]);
    SpreadsheetApp.flush();
    return { version: version + 1 };
  } finally { c.releaseLock(); }
}
function texto_(x) { return String(x).replace(/^[\s=+\-@]+/, ''); }
function responde_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
