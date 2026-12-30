/* Avance en la nube. Cada casilla y cada nota lleva la hora de su último cambio (E.t);
   al unir dos copias gana, casilla por casilla, el cambio más reciente. */
const Nube = (() => {
  const K = 'taller-isaac-clave', hay = !!(NUBE.url && NUBE.llave);
  const GRUPOS = ['pasos', 'quiz', 'retos', 'notas'];
  let clave = '', version = null, espera, enCurso = null, otra = false, leer, poner, avisar = () => {};
  let estado = hay ? 'sin-clave' : 'apagada';
  try { clave = localStorage.getItem(K) || ''; } catch { }
  const di = e => { estado = e; avisar(e); };
  const limpia = c => (c.toLowerCase().match(/[0-9a-f]/g) || []).join('').replace(/(.{4})(?=.)/g, '$1-');

  async function rpc(f, datos) {
    const h = { 'Content-Type': 'application/json', apikey: NUBE.llave };
    if (NUBE.llave.startsWith('eyJ')) h.Authorization = 'Bearer ' + NUBE.llave;   // llaves anon antiguas
    const r = await fetch(NUBE.url.replace(/\/$/, '') + '/rest/v1/rpc/' + f, { method: 'POST', headers: h, body: JSON.stringify(datos), signal: AbortSignal.timeout(12000) });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }
  const lista = v => Array.isArray(v) ? v : v?.c || [];
  function unir(a, b) {
    const T = { ...(a.t || {}) }, o = { t: T }, h = (x, m) => x.t?.[m] || 0;
    for (const [m, v] of Object.entries(b.t || {})) T[m] = Math.max(T[m] || 0, v);
    for (const g of GRUPOS) {
      o[g] = {};
      for (const k of new Set([...Object.keys(a[g] || {}), ...Object.keys(b[g] || {})])) {
        const A = a[g]?.[k], B = b[g]?.[k], m = g + ':' + k;
        if (g === 'notas') { o[g][k] = h(b, m) > h(a, m) ? B ?? '' : A ?? B; continue; }
        // pasos, preguntas y criterios se unen casilla por casilla
        const la = lista(A), lb = lista(B);
        const c = [...new Set([...la, ...lb])].sort((x, y) => x - y).filter(x => {
          const ta = h(a, m + '#' + x), tb = h(b, m + '#' + x);
          return ta === tb || (ta > tb ? la : lb).includes(x);
        });
        o[g][k] = g === 'retos' ? { c, f: (h(b, m) > h(a, m) ? B?.f : A?.f) || A?.f || B?.f || '' } : c;
      }
    }
    return o;
  }
  const orden = x => JSON.stringify(x, (_, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([p], [q]) => p < q ? -1 : 1)) : v);
  const igual = (a, b) => orden(unir(a, {})) === orden(unir(b, {}));

  async function ronda(c) {
    for (let i = 0; i < 5; i++) {
      const f = (await rpc('taller_leer', { p_clave: c }))[0];
      if (!f) return 'clave-mala';
      const local = leer(), junto = unir(local, f.datos);
      if (!igual(local, junto)) poner(junto);
      if (igual(f.datos, junto)) return 'al-dia';
      if (await rpc('taller_guardar', { p_clave: c, p_datos: junto, p_version: f.version }) !== null) return 'al-dia';
    }
    throw new Error('conflicto');
  }
  function sincronizar() {
    clearTimeout(espera);
    if (!hay || !clave) return Promise.resolve(estado);
    if (enCurso) { otra = true; return enCurso; }
    di('guardando');
    enCurso = ronda(clave).catch(() => 'sin-red').then(r => {
      enCurso = null; di(r);
      if (otra && r === 'al-dia') { otra = false; return sincronizar(); }
      otra = false; return r;
    });
    return enCurso;
  }
  return {
    hay, limpia,
    get estado() { return estado; }, get clave() { return clave; },
    iniciar(o) {
      ({ leer, poner, avisar } = o);
      if (!hay) return;
      sincronizar();
      addEventListener('online', sincronizar);
      document.addEventListener('visibilitychange', () => { sincronizar(); });
      setInterval(() => { if (estado === 'sin-red' && !document.hidden) sincronizar(); }, 60000);
    },
    cambio() { if (hay && clave) { clearTimeout(espera); espera = setTimeout(sincronizar, 1200); } },
    async conectar(c) {
      c = limpia(c);
      let r; try { r = await ronda(c); } catch { return 'sin-red'; }
      if (r === 'al-dia') { clave = c; try { localStorage.setItem(K, c); } catch { } di(r); }
      return r;
    },
    desconectar() { clave = ''; try { localStorage.removeItem(K); } catch { } di('sin-clave'); }
  };
})();
