/* Avance en la nube. Cada casilla y cada nota lleva la hora de su último cambio (E.t);
   al unir dos copias gana, casilla por casilla, el cambio más reciente. */
const Nube = (() => {
  const K = 'taller-cuenta', hay = !!(NUBE.script && NUBE.cliente) && !/claude/.test(location.hostname);
  const GRUPOS = ['pasos', 'quiz', 'retos', 'notas'];
  let cuenta = null, espera, enCurso = null, otra = false, leer, poner, resumen, avisar = () => {};
  if (hay) try { cuenta = JSON.parse(localStorage.getItem(K)); } catch { }
  let estado = !hay ? 'apagada' : cuenta ? 'guardando' : 'sin-cuenta';
  const di = e => { estado = e; avisar(e); };

  async function pide(datos) {
    // texto simple: Apps Script no responde a la consulta previa que exige application/json
    const r = await fetch(NUBE.script, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(datos), signal: AbortSignal.timeout(25000) });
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

  async function ronda(yo) {
    const sigo = () => cuenta === yo;     // si cambió la cuenta a mitad de camino, no se mezcla nada
    for (let i = 0; i < 5; i++) {
      const f = await pide({ accion: 'leer', sesion: yo.sesion });
      if (!sigo()) return null;
      if (f.error) return f.error === 'sesion' ? 'sesion' : 'sin-red';
      const local = leer(), junto = unir(local, f.datos);
      if (!igual(local, junto)) poner(junto);
      if (igual(f.datos, junto)) return 'al-dia';
      const g = await pide({ accion: 'guardar', sesion: yo.sesion, datos: junto, version: f.version, resumen: resumen() });
      if (!sigo()) return null;
      if (g.version) return 'al-dia';
      if (!g.conflicto) return g.error === 'sesion' ? 'sesion' : g.error === 'lleno' ? 'lleno' : 'sin-red';
    }
    return 'sin-red';
  }
  function sincronizar() {
    clearTimeout(espera);
    if (!hay || !cuenta) return Promise.resolve(estado);
    if (enCurso) { otra = true; return enCurso; }
    const yo = cuenta;
    di('guardando');
    enCurso = ronda(yo).catch(() => 'sin-red').then(r => {
      enCurso = null;
      const sigue = cuenta === yo;
      if (sigue) di(r);
      if (cuenta && (!sigue || (otra && r === 'al-dia'))) { otra = false; return sincronizar(); }
      otra = false; return r;
    });
    return enCurso;
  }
  return {
    hay, unir, sincronizar,
    get estado() { return estado; }, get cuenta() { return cuenta; },
    iniciar(o) {
      ({ leer, poner, resumen, avisar } = o);
      if (!hay) return;
      sincronizar();
      addEventListener('online', sincronizar);
      document.addEventListener('visibilitychange', () => { sincronizar(); });
      setInterval(() => { if (estado === 'sin-red' && !document.hidden) sincronizar(); }, 60000);
    },
    cambio() { if (hay && cuenta) { clearTimeout(espera); espera = setTimeout(sincronizar, 2000); } },
    /* credencial: lo que entrega el botón de Google. Devuelve '' o el motivo por el que no entró */
    async entrar(credencial) {
      let r; try { r = await pide({ accion: 'entrar', credencial }); } catch { return 'sin-red'; }
      if (!r.sesion) return r.error || 'sin-red';
      cuenta = r; estado = 'guardando';
      try { localStorage.setItem(K, JSON.stringify(r)); } catch { }
      return '';
    },
    salir() { clearTimeout(espera); cuenta = null; try { localStorage.removeItem(K); } catch { } di('sin-cuenta'); }
  };
})();
