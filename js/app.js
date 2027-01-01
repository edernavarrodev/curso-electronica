(() => {
  const CLAVE = 'taller-isaac-v1';
  const LEC = NIVELES.flatMap(n => n.lecciones.map(l => ({ ...l, nivel: n })));
  // En la vista previa de claude.ai no se permiten videos incrustados ni descargas
  const PREVIA = /claude/.test(location.hostname);
  const hl = id => '#leccion-' + id.replace('.', '-');
  const main = document.querySelector('main');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const vacio = () => ({ pasos: {}, quiz: {}, retos: {}, notas: {}, t: {} });
  // Cada cuenta tiene su avance aparte; sin cuenta se usa CLAVE
  const cajon = () => Nube.cuenta ? CLAVE + ':' + Nube.cuenta.id : CLAVE;
  let guarda = true;
  const carga = k => { try { return { ...vacio(), ...JSON.parse(localStorage.getItem(k) || '{}') }; } catch { guarda = false; return vacio(); } };
  let E = carga(cajon());
  const local = () => { try { localStorage.setItem(cajon(), JSON.stringify(E)); } catch { guarda = false; } };
  /* Anota la hora del cambio, para saber cuál copia es más nueva. i es la casilla, si aplica */
  const salvar = (grupo, id, i) => { const m = grupo + ':' + id, ya = Date.now(); E.t[m] = ya; if (i !== undefined) E.t[m + '#' + i] = ya; local(); Nube.cambio(); };
  /* Limpia un avance que viene de un archivo o de la nube */
  const sano = d => {
    const L = o => Array.isArray(o) ? o.filter(Number.isInteger) : [], N = vacio(), g = k => d?.[k] || {};
    LEC.forEach(l => { if (g('pasos')[l.id]) N.pasos[l.id] = L(g('pasos')[l.id]); if (g('quiz')[l.id]) N.quiz[l.id] = L(g('quiz')[l.id]); if (typeof g('notas')[l.id] === 'string') N.notas[l.id] = g('notas')[l.id]; });
    NIVELES.forEach(n => { const x = g('retos')[n.id]; if (x) N.retos[n.id] = { c: L(x.c), f: String(x.f || '') }; });
    for (const [k, v] of Object.entries(g('t'))) if (Number.isFinite(v)) N.t[k] = v;
    return N;
  };
  const alterna = (lista, i, si) => si ? [...new Set([...(lista || []), i])] : (lista || []).filter(x => x !== i);

  // ---------- avance ----------
  const cuenta = l => ({ p: (E.pasos[l.id] || []).length, pt: l.pasos.length, q: (E.quiz[l.id] || []).length, qt: l.quiz.length });
  const lista = l => { const c = cuenta(l); return c.p >= c.pt && c.q >= c.qt; };
  const empezada = l => { const c = cuenta(l); return c.p + c.q > 0; };
  const reto = n => (E.retos[n.id]?.c || []).length >= n.reto.c.length;
  const hechas = n => n.lecciones.filter(lista).length;
  const nivelListo = n => hechas(n) === n.lecciones.length && reto(n);
  const total = () => LEC.filter(lista).length;
  const pendiente = () => {
    for (const n of NIVELES) { const l = n.lecciones.find(l => !lista(l)); if (l) return { h: hl(l.id), t: `${l.id} ${l.t}`, id: l.id, sigue: empezada(l) }; if (!reto(n)) return { h: '#reto-' + n.id, t: 'Reto: ' + n.reto.t, id: 'r' + n.id }; }
    return null;
  };

  // Una sesión por lección o reto, seis días a la semana
  const sesiones = () => LEC.length - total() + NIVELES.filter(n => !reto(n)).length;
  const meta = () => { const d = new Date(); d.setDate(d.getDate() + Math.ceil(sesiones() * 7 / 6)); return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }); };

  // ---------- iconos: s = trazo, f = relleno ----------
  const I = {
    pinza: '<path class="f" d="M10 6l12 26 2 10 2-10L38 6l-5-2-9 22L15 4z"/>',
    metro: '<rect class="f" x="11" y="4" width="26" height="40" rx="4"/><rect class="h" x="16" y="9" width="16" height="10"/><path d="M17 25h3M23 25h2M28 25h3M16 30h16"/><circle class="h" cx="19" cy="37" r="2"/><circle class="h" cx="29" cy="37" r="2"/>',
    proto: '<rect class="f" x="4" y="9" width="40" height="30" rx="2"/><path d="M4 24h40"/><path stroke-dasharray="2 4" d="M9 15h31M9 19h31M9 29h31M9 33h31"/>',
    cautin: '<path class="f" d="M26 26l12-20 6 4-12 20z"/><path d="M29 28L16 41M16 41l-4 3"/><path d="M12 32c-4-4 2-6-1-11M19 30c-3-4 2-6 0-10"/>',
    puerta: '<path class="f" d="M14 9h10a15 15 0 0 1 0 30H14z"/><path d="M4 17h10M4 31h10M39 24h6"/>',
    uno: '<path class="f" d="M5 9h36l3 4v26H5z"/><rect class="h" x="2" y="13" width="11" height="9"/><rect class="h" x="22" y="22" width="9" height="9"/><path stroke-dasharray="2 3" d="M19 13h20M19 36h20"/>',
    oled: '<rect class="f" x="5" y="8" width="38" height="33" rx="2"/><rect class="h" x="9" y="16" width="30" height="17"/><path d="M13 28l5-6 5 4 7-6M17 8v4M22 8v4M27 8v4M32 8v4"/>',
    wifi: '<rect class="f" x="10" y="20" width="28" height="24" rx="2"/><path d="M12 14a17 17 0 0 1 24 0M17 9.5a20 20 0 0 1 14 0" transform="translate(0 -2)"/><rect class="h" x="17" y="26" width="14" height="11"/><path d="M6 26h4M6 32h4M6 38h4M38 26h4M38 32h4M38 38h4"/>',
    clip: '<rect class="f" x="13" y="12" width="22" height="24" rx="1"/><circle class="h" cx="18" cy="17" r="1.6"/><path d="M13 16H6M13 21H6M13 26H6M13 31H6M35 16h7M35 21h7M35 26h7M35 31h7"/>',
    caja: '<path class="f" d="M5 16l19-9 19 9v20l-19 9-19-9z"/><path d="M5 16l19 9 19-9M24 25v20"/>'
  };
  const icono = k => `<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">${I[k]}</svg>`;

  const regla = () => {
    const n = total(), N = LEC.length;
    return `<div class="regla" role="progressbar" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${n}" aria-label="Lecciones terminadas"><div class="lleno" style="width:${n / N * 100}%"></div>${Array.from({ length: N + 1 }, (_, i) => `<i style="left:${i / N * 100}%" class="${i % 5 ? '' : 'g'}${n && i <= n ? ' m' : ''}">${i % 5 ? '' : `<b>${i}</b>`}</i>`).join('')}</div>`;
  };

  // ---------- videos ----------
  const yt = v => `https://www.youtube.com/watch?v=${v.id}`;
  const marco = v => `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${v.titulo}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  const pie = v => `<p class="vpie"><b>${v.titulo}</b>${v.canal ? `. Canal: ${v.canal}` : ''}. <a href="${yt(v)}" target="_blank" rel="noopener">Abrir en YouTube</a></p>`;
  const datos = v => `data-video="${v.id}" data-titulo="${v.titulo}"`;
  const video = v => `<div class="video">${PREVIA ? `<a class="btn" href="${yt(v)}" target="_blank" rel="noopener">Ver en YouTube</a>` : `<button ${datos(v)} aria-label="Ver video: ${v.titulo}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span>Ver video</span></button>`}</div>${pie(v)}`;

  // ---------- conceptos clave ----------
  const CON = typeof CONCEPTOS === 'undefined' ? [] : CONCEPTOS;
  const DIB = typeof DIBUJOS === 'undefined' ? {} : DIBUJOS;
  const conDe = n => CON.filter(c => c.l.startsWith(n + '.'));
  const dibujo = c => DIB[c.d] ? `<div class="dibs">${DIB[c.d].map(([t, x]) => `<figure><svg viewBox="0 0 130 80" aria-hidden="true">${x}</svg><figcaption>${t}</figcaption></figure>`).join('')}</div>` : '';
  const ficha = (c, h) => `<${h}>${c.n}</${h}><p>${c.que}</p>${dibujo(c)}<p><b>Para qué sirve.</b> ${c.sirve}</p>${c.como ? `<p><b>Compáralo con esto.</b> ${c.como}</p>` : ''}${c.mesa ? `<p><b>En tu mesa.</b> ${c.mesa}</p>` : ''}`;
  const tarjeta = c => `<article class="con" id="c-${c.id}">${ficha(c, 'h3')}${c.v ? `<div class="vcon">${PREVIA ? `<a class="btn sec" href="${yt(c.v)}" target="_blank" rel="noopener">Ver en YouTube</a>` : `<button class="btn sec" ${datos(c.v)}>Ver video</button>`}<small>${c.v.titulo}${c.v.canal ? `, de ${c.v.canal}` : ''}</small></div>` : ''}<a class="donde" href="${hl(c.l)}">Se practica en la lección ${c.l}</a></article>`;

  const dlg = document.createElement('dialog');
  dlg.className = 'ficha'; dlg.setAttribute('aria-labelledby', 'ficha-t');
  document.body.append(dlg);
  dlg.addEventListener('close', () => { dlg.innerHTML = ''; });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-cierra]')) dlg.close(); });
  function abreFicha(id) {
    const c = CON.find(x => x.id === id); if (!c) return;
    dlg.innerHTML = `<div class="dentro"><button class="cierra" data-cierra aria-label="Cerrar">Cerrar</button>${ficha(c, 'h2').replace('<h2>', '<h2 id="ficha-t">')}${c.v ? video(c.v) : ''}</div>`;
    dlg.showModal(); dlg.scrollTop = 0;
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-concepto]');
    if (t) { e.preventDefault(); return abreFicha(t.dataset.concepto); }
    const b = e.target.closest('[data-video]');
    if (!b) return;
    const v = { id: b.dataset.video, titulo: b.dataset.titulo }, caja = b.closest('.video');
    if (caja) caja.innerHTML = marco(v);
    else b.closest('.vcon').innerHTML = `<div class="video">${marco(v)}</div><small>${v.titulo}. <a href="${yt(v)}" target="_blank" rel="noopener">Abrir en YouTube</a></small>`;
  });

  /* Subraya cada concepto la primera vez que aparece en un bloque, para tocarlo y ver qué es */
  const patron = nivel => {
    const u = CON.filter(c => c.a && !(c.desde > nivel)).sort((a, b) => b.a.length - a.a.length);
    const re = u.map(c => new RegExp('(?<![\\wáéíóúüñÁÉÍÓÚÑ-])(?:' + c.a + ')(?![\\wáéíóúüñÁÉÍÓÚÑ-])', /^(Arduino|HIGH|RAM|PWM|SMD|FPC|GND|I²C|HTML|OUTPUT|kΩ|EEPROM|BIOS)/.test(c.a) ? '' : 'i'));
    return { u, re };
  };
  function subraya(bloques, nivel) {
    const { u, re } = patron(nivel), visto = new Set();
    for (const b of bloques) {
      const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), nodos = [];
      while (w.nextNode()) if (!w.currentNode.parentElement.closest('a,button,code,pre,summary,h2,h3,legend,svg,textarea,.formula,[data-juego]')) nodos.push(w.currentNode);
      for (let n of nodos) for (;;) {
        let m, q = -1;
        re.forEach((x, i) => { if (visto.has(u[i].id)) return; const k = x.exec(n.data); if (k && (!m || k.index < m.index || (k.index === m.index && k[0].length > m[0].length))) { m = k; q = i; } });
        if (!m) break;
        const t = n.splitText(m.index), resto = t.splitText(m[0].length), e = document.createElement('button');
        e.type = 'button'; e.className = 'ter'; e.dataset.concepto = u[q].id; e.title = 'Ver qué es: ' + u[q].n; e.textContent = t.data;
        t.replaceWith(e); visto.add(u[q].id); n = resto;
      }
    }
  }

  // ---------- páginas ----------
  const plana = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, '').toLowerCase();
  function diccionario() {
    document.title = 'Diccionario | Taller de Isaac';
    main.innerHTML = `<header class="cab"><div><a class="volver" href="#inicio">Todos los niveles</a><h1>Diccionario</h1><p>Qué es cada pieza y cada palabra del curso, para qué sirve y un video cuando ayuda verlo.</p></div></header><div class="dic">
      <label for="busca"><b>Busca una palabra</b></label><input id="busca" type="search" autocomplete="off" placeholder="Por ejemplo: potenciómetro"><p data-hay role="status"></p>
      ${NIVELES.map(n => `<section data-grupo><h2>Nivel ${n.id}. ${n.nombre}</h2><div class="cons">${conDe(n.id).map(tarjeta).join('')}</div></section>`).join('')}</div>`;
    const q = main.querySelector('#busca'), hay = main.querySelector('[data-hay]');
    const ix = CON.map(c => ({ e: document.getElementById('c-' + c.id), n: plana(c.n + ' ' + (c.otros || '')), t: plana([c.que, c.sirve, c.como, c.mesa].join(' ')) }));
    q.oninput = () => {
      const b = plana(q.value.trim());
      let si = ix.filter(x => x.n.includes(b)); if (!si.length) si = ix.filter(x => x.t.includes(b));
      ix.forEach(x => { x.e.hidden = !si.includes(x); });
      main.querySelectorAll('[data-grupo]').forEach(g => { g.hidden = !g.querySelector('.con:not([hidden])'); });
      hay.textContent = !b ? '' : si.length ? `${si.length} ${si.length === 1 ? 'resultado' : 'resultados'}` : 'Esa palabra no está. Prueba con una parte de ella o escríbela en tu bitácora para preguntarla.';
    };
  }
  function conceptosNivel(id) {
    const n = NIVELES[+id]; if (!n) return inicio();
    document.title = `Conceptos del nivel ${n.id} | Taller de Isaac`;
    const l = n.lecciones[0];
    main.innerHTML = `${cabeza(n, 'Conceptos clave', 'Las palabras y piezas nuevas de este nivel. Léelas antes de empezar y vuelve cuando se te olvide una.')}<div class="dic"><div class="cons">${conDe(n.id).map(tarjeta).join('')}</div><footer class="cierre"><a href="#diccionario">Ver el diccionario completo</a><a class="btn" href="${hl(l.id)}">${l.id} ${l.t}</a></footer></div>`;
  }

  function inicio() {
    const p = pendiente(), n = total();
    document.title = 'Taller de Isaac';
    main.innerHTML = `<section class="tapete"><div class="abierto"><h1>Taller de Isaac</h1><p>Electrónica y circuitos digitales desde cero, con las piezas que ya están en tu mesa.</p>
      ${p ? `<a class="btn" href="${p.h}">${n || p.sigue ? 'Seguir con' : 'Empezar con'} ${p.t}</a>` : '<p class="fin">Terminaste el curso. Ya eres el técnico de la casa.</p>'}</div>
      <nav class="casillas" aria-label="Niveles">${NIVELES.map(v => `<a href="#nivel-${v.id}" data-nivel="${v.id}" class="${nivelListo(v) ? 'lista' : hechas(v) || v.lecciones.some(empezada) ? 'curso' : ''}">${icono(v.icono)}<span class="nn">Nivel ${v.id}</span><span class="nt">${v.nombre}</span><span class="nc">${nivelListo(v) ? 'Completo' : hechas(v) === v.lecciones.length ? 'Falta el reto' : `${hechas(v)} de ${v.lecciones.length}`}</span></a>`).join('')}</nav>
      <div class="medida"><p><strong>${n}</strong> de ${LEC.length} lecciones. Cada una suma un centímetro.${p ? ` Con una lección o un reto al día, seis días a la semana, terminas hacia el ${meta()}.` : ''}</p>${regla()}<p class="nube" data-estado-nube></p></div></section>
      <section class="niveles"><h2>El recorrido</h2><p class="intro">Ve en orden: cada nivel usa lo del anterior. Un nivel queda completo cuando terminas sus lecciones y tu papá ve funcionar el reto.</p>
      ${NIVELES.map(v => `<details id="nivel-${v.id}" ${p && (p.id === 'r' + v.id || p.id.startsWith(v.id + '.')) ? 'open' : ''}><summary>${icono(v.icono)}<span><b>Nivel ${v.id}. ${v.nombre}</b><small>${v.resumen}</small></span><em>${nivelListo(v) ? 'Completo' : hechas(v) + '/' + v.lecciones.length}</em></summary>
        <ol>${conDe(v.id).length ? `<li class="clave"><a href="#conceptos-${v.id}"><i>Aa</i><span>Conceptos clave</span><small>${conDe(v.id).length} palabras</small></a></li>` : ''}${v.lecciones.map(l => `<li class="${lista(l) ? 'ok' : empezada(l) ? 'va' : ''}"><a href="${hl(l.id)}"><i>${lista(l) ? '✓' : ''}</i><span>${l.id} ${l.t}</span><small>${l.adulto ? 'Con tu papá, ' : ''}${l.min} min</small></a></li>`).join('')}
        <li class="reto ${reto(v) ? 'ok' : ''}"><a href="#reto-${v.id}"><i>${reto(v) ? '✓' : ''}</i><span>Reto: ${v.reto.t}</span><small>Lo revisa tu papá</small></a></li></ol></details>`).join('')}</section>`;
    main.querySelectorAll('[data-nivel]').forEach(a => a.onclick = e => { e.preventDefault(); const d = document.getElementById('nivel-' + a.dataset.nivel); d.open = true; d.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); d.querySelector('summary').focus({ preventScroll: true }); });
  }

  const cabeza = (n, t, sub) => `<header class="cab"><div><a class="volver" href="#inicio">Todos los niveles</a><p class="donde">Nivel ${n.id}: ${n.nombre}</p><h1>${t}</h1><p>${sub}</p></div></header>`;

  const resalta = c => esc(c).replace(/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|(^#\w+[^\n]*)|\b(const|int|float|bool|void|if|else|for|while|return|true|false|unsigned|long|char)\b|\b(\d+(?:\.\d+)?|0x[0-9A-F]+)\b/gm,
    (m, a, b, d, e, f) => `<span class="${a ? 'c1' : b ? 'c2' : d ? 'c3' : e ? 'c4' : 'c5'}">${m}</span>`);

  /* mezcla estable: la misma pregunta siempre sale en el mismo orden */
  const mezcla = (arr, s) => { const o = arr.map((_, i) => i); let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; for (let i = o.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; };

  function leccion(id) {
    const k = LEC.findIndex(l => l.id === id), l = LEC[k];
    if (!l) return inicio();
    const n = l.nivel, ult = n.lecciones.at(-1).id === l.id;
    const sig = ult ? { h: '#reto-' + n.id, t: 'Reto del nivel: ' + n.reto.t } : { h: hl(LEC[k + 1].id), t: `${LEC[k + 1].id} ${LEC[k + 1].t}` };
    document.title = `${l.id} ${l.t} | Taller de Isaac`;
    const v = l.video, nuevas = CON.filter(c => c.l === l.id);
    main.innerHTML = `${cabeza(n, `${l.id} ${l.t}`, l.meta)}<article class="lec">
      ${l.adulto ? '<p class="aviso junto"><strong>Esta lección se hace con tu papá al lado.</strong></p>' : ''}
      ${nuevas.length ? `<section class="claves"><h2>Palabras clave</h2><p>Esto es lo nuevo de esta lección. Toca una para ver un dibujo, un ejemplo o un video.</p><div>${nuevas.map(c => `<button data-concepto="${c.id}"><b>${c.n}</b><span>${c.que}</span><em>Ver más</em></button>`).join('')}</div></section>` : ''}
      <section data-idea><h2>La idea</h2>${l.teoria}</section>
      ${l.juego ? `<section class="juego"><h2>${Juegos[l.juego].t}</h2><div data-juego></div></section>` : ''}
      ${v ? `<section><h2>Video</h2>${video(v)}</section>` : ''}
      <section><h2>Necesitas</h2><ul class="mats">${l.mats.map(m => `<li>${m}</li>`).join('')}</ul>${l.nota ? `<p class="aviso">${l.nota}</p>` : ''}</section>
      ${l.figs ? `<section><h2>Montaje</h2>${l.figs.map(f => `<figure class="fig"><div class="dg">${Diagrama.svg({ ...f.d, alt: f.pie })}</div><figcaption>${f.pie}</figcaption><details><summary>Ver las conexiones en texto</summary><ul>${Diagrama.lista(f.d).map(x => `<li>${x}</li>`).join('')}</ul></details></figure>`).join('')}</section>` : ''}
      ${l.codigo ? `<section><h2>Código</h2>${l.codigo.map((c, i) => `<div class="cod"><div><b>${c.n}</b><button data-copia="${i}">Copiar</button></div><pre tabindex="0"><code>${resalta(c.c)}</code></pre></div>`).join('')}</section>` : ''}
      <section class="prac"><h2>Práctica</h2><ol>${l.pasos.map((p, i) => `<li><label><input type="checkbox" data-paso="${i}" ${(E.pasos[l.id] || []).includes(i) ? 'checked' : ''}><span>${p}</span></label></li>`).join('')}</ol>
      <div class="ves"><h3>Lo que deberías ver</h3><p>${l.ves}</p></div>
      ${l.falla.length ? `<h3>Si algo no funciona</h3>${l.falla.map(([a, b]) => `<details class="falla"><summary>${a}</summary><p>${b}</p></details>`).join('')}` : ''}</section>
      <section class="quiz"><h2>Comprueba lo que sabes</h2>${l.quiz.map(([q, o, x], i) => { const ok = (E.quiz[l.id] || []).includes(i); return `<fieldset data-q="${i}"><legend>${q}</legend>${mezcla(o, l.id + q).map(j => `<button data-o="${j}" class="${ok && j === 0 ? 'bien' : ''}" ${ok ? 'disabled' : ''}>${o[j]}</button>`).join('')}<p role="status">${ok ? 'Correcto. ' + x : ''}</p></fieldset>`; }).join('')}</section>
      <section><h2><label for="nota">Tu bitácora</label></h2><p>Escribe lo que mediste, lo que falló y cómo lo arreglaste.</p><textarea id="nota" rows="5">${esc(E.notas[l.id] || '')}</textarea></section>
      <footer class="cierre"><p data-estado role="status"></p><a class="btn" href="${sig.h}">${sig.t}</a></footer></article>`;

    subraya([main.querySelector('[data-idea]')], n.id);
    subraya(main.querySelectorAll('.mats, .mats + .aviso, .prac, .fig figcaption'), n.id);
    if (l.juego) Juegos[l.juego].m(main.querySelector('[data-juego]'));
    const estado = () => { const c = cuenta(l); main.querySelector('[data-estado]').innerHTML = lista(l) ? '<strong>Lección terminada.</strong> Sumaste un centímetro.' : `Llevas ${c.p} de ${c.pt} pasos y ${c.q} de ${c.qt} preguntas.`; };
    estado();
    main.querySelectorAll('[data-paso]').forEach(c => c.onchange = () => { E.pasos[l.id] = alterna(E.pasos[l.id], +c.dataset.paso, c.checked); salvar('pasos', l.id, +c.dataset.paso); estado(); });
    main.querySelectorAll('.quiz fieldset').forEach(f => f.querySelectorAll('button').forEach(b => b.onclick = () => {
      const i = +f.dataset.q, ok = b.dataset.o === '0', p = f.querySelector('p');
      if (ok) { E.quiz[l.id] = alterna(E.quiz[l.id], i, true); salvar('quiz', l.id, i); f.querySelectorAll('button').forEach(x => x.disabled = true); b.classList.add('bien'); p.textContent = 'Correcto. ' + l.quiz[i][2]; estado(); }
      else { b.classList.add('mal'); b.disabled = true; p.textContent = 'Esa no es. Vuelve a “La idea” y prueba otra.'; }
    }));
    main.querySelectorAll('[data-copia]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(l.codigo[b.dataset.copia].c); b.textContent = 'Copiado'; } catch { b.textContent = 'Selecciónalo y copia a mano'; } setTimeout(() => b.textContent = 'Copiar', 2000); });
    main.querySelector('#nota').oninput = e => { E.notas[l.id] = e.target.value; salvar('notas', l.id); };
  }

  function paginaReto(id) {
    const n = NIVELES[+id]; if (!n) return inicio();
    document.title = `Reto ${n.id} | Taller de Isaac`;
    const r = E.retos[n.id] || { c: [] }, sig = NIVELES[n.id + 1], faltan = n.lecciones.filter(l => !lista(l));
    main.innerHTML = `${cabeza(n, 'Reto: ' + n.reto.t, n.reto.d)}<article class="lec">
      ${faltan.length ? `<p class="aviso">Antes del reto te falta terminar: ${faltan.map(l => `<a href="${hl(l.id)}">${l.id} ${l.t}</a>`).join(', ')}.</p>` : ''}
      <section class="prac"><h2>Lo que tu papá debe comprobar</h2><p>Hazlo sin mirar las lecciones. Si te trabas, vuelve, repasa y empieza otra vez.</p><ol>${n.reto.c.map((c, i) => `<li><label><input type="checkbox" data-c="${i}" ${r.c.includes(i) ? 'checked' : ''}><span>${c}</span></label></li>`).join('')}</ol></section>
      <footer class="cierre"><p data-estado role="status"></p>${sig ? `<a class="btn" href="${hl(sig.lecciones[0].id)}">Nivel ${sig.id}: ${sig.nombre}</a>` : '<a class="btn" href="#inicio">Ver todo el recorrido</a>'}</footer></article>`;
    const estado = () => main.querySelector('[data-estado]').innerHTML = reto(n) ? `<strong>Reto superado</strong> el ${esc(E.retos[n.id].f)}.` : `${(E.retos[n.id]?.c || []).length} de ${n.reto.c.length} comprobados.`;
    estado();
    main.querySelectorAll('[data-c]').forEach(c => c.onchange = () => { const m = alterna(E.retos[n.id]?.c, +c.dataset.c, c.checked); E.retos[n.id] = { c: m, f: new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }) }; salvar('retos', n.id, +c.dataset.c); estado(); });
  }

  function papa() {
    document.title = 'Para papá | Taller de Isaac';
    const h = Math.round(LEC.reduce((s, l) => s + l.min, 0) / 60), ad = LEC.filter(l => l.adulto);
    main.innerHTML = `<header class="cab"><div><a class="volver" href="#inicio">Todos los niveles</a><h1>Para papá</h1><p>Qué revisar, qué falta comprar y cómo cuidar el avance.</p></div></header><article class="lec">
      <section><h2>Cómo va</h2><p><strong>${total()} de ${LEC.length}</strong> lecciones y <strong>${NIVELES.filter(reto).length} de ${NIVELES.length}</strong> retos.</p><table><thead><tr><th>Nivel</th><th>Lecciones</th><th>Reto</th></tr></thead><tbody>${NIVELES.map(n => `<tr><td>${n.id}. ${n.nombre}</td><td>${hechas(n)} de ${n.lecciones.length}</td><td>${reto(n) ? esc(E.retos[n.id].f) : 'Pendiente'}</td></tr>`).join('')}</tbody></table></section>
      <section><h2>Guardar el avance</h2>${!Nube.hay ? '<p>Por ahora el avance vive solo en este navegador. Descarguen una copia de vez en cuando.</p>' : Nube.cuenta ? '<p>El avance de esta cuenta se guarda en la hoja de cálculo. <a href="#cuenta">Ver la cuenta</a></p>' : '<p>El avance está solo en este navegador. <a href="#cuenta">Entra con una cuenta de Google</a> para verlo en cualquier equipo.</p>'}<h3>Copia en un archivo</h3>${guarda ? '' : '<p class="aviso">Este navegador no está dejando guardar el avance. Revisa que no estés en modo incógnito.</p>'}${PREVIA ? '<p class="aviso">Esta es la vista previa: descargar la copia solo funciona en la página publicada en GitHub.</p>' : ''}<div class="fila"><button class="btn" data-baja ${PREVIA ? 'hidden' : ''}>Descargar copia</button><label class="btn sec">Recuperar una copia<input type="file" accept="application/json" data-sube></label></div><p data-msg role="status"></p></section>
      <section><h2>Si no entiende una palabra</h2><p>En las lecciones, las palabras subrayadas con puntos se pueden tocar: muestran qué es cada cosa, para qué sirve y, casi siempre, un video. Están todas en el <a href="#diccionario">diccionario</a>.</p></section>
      <section><h2>Lecciones para acompañar</h2><p>Hay calor, vidrio o baterías de por medio. Quédate al lado:</p><ul>${ad.map(l => `<li><a href="${hl(l.id)}">${l.id} ${l.t}</a></li>`).join('')}</ul></section>
      <section><h2>Lo que no se ve en las fotos del kit</h2><p>Puede que ya lo tengas. Conviene confirmarlo antes de llegar a cada nivel.</p><table><thead><tr><th>Pieza</th><th>Para el nivel</th><th>¿Indispensable?</th></tr></thead><tbody>
        ${[['Cautín, ojalá con temperatura regulable, y su soporte', 3, 'Sí'], ['Gafas de seguridad', 3, 'Sí'], ['Resistencias de 220 a 330 Ω, si las tuyas son de otro valor', 2, 'Según lo que mida en la lección 1.3'], ['Malla o bomba desoldadora', 3, 'Muy recomendable'], ['Cortafrío pequeño', 3, 'Muy recomendable'], ['Cable micro-USB de datos para el ESP32', 7, 'Sí'], ['Flux en pasta o gel para electrónica', 8, 'Sí'], ['Alambre esmaltado de 0,1 a 0,2 mm', 8, 'Se puede sacar de un audífono viejo'], ['Memoria 24C02 en formato DIP-8', 8, 'Opcional'], ['Placa perforada', 9, 'Sí'], ['Chasis con 2 motores, controlador DRV8833 o L298N y portapilas AA', 9, 'Solo si escoge el robot']].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></section>
      <section><h2>Ritmo sugerido</h2><p>Son unas ${h} horas de lecciones, más los retos. Isaac quiere dedicarle una o dos horas diarias. A ese paso, el plan es:</p><ul><li><strong>Un día, una lección o un reto.</strong> Casi todas las lecciones caben en una hora; las más largas toman hasta hora y media.</li><li><strong>Seis días a la semana y uno libre.</strong> ${sesiones() ? `Le quedan ${sesiones()} sesiones: terminaría hacia el ${meta()}.` : 'Ya terminó todo.'}</li><li><strong>El tiempo que sobre</strong> es para repetir el montaje sin mirar o avanzar en la bitácora, no para correr a la siguiente.</li><li><strong>Las lecciones para acompañar</strong> déjenlas para los días en que estés en casa. Si ese día no puedes, que repase o adelante la teoría.</li><li>El proyecto final (9.2) toma varios días.</li></ul></section>
      <section><h2>Tres límites que no se negocian</h2><ol><li>Nada de este curso toca el tomacorriente.</li><li>El cautín no se queda conectado sin nadie en la mesa.</li><li>Una batería inflada, golpeada o caliente no se manipula: se lleva a un punto de recolección.</li></ol></section></article>`;
    const msg = main.querySelector('[data-msg]');
    main.querySelector('[data-baja]').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(E, null, 1)], { type: 'application/json' })); a.download = 'avance-taller.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); msg.textContent = 'Copia descargada: avance-taller.json'; };
    main.querySelector('[data-sube]').onchange = async e => {
      try {
        const d = JSON.parse(await e.target.files[0].text());
        if (!d || ['pasos', 'quiz', 'retos', 'notas'].some(k => typeof d[k] !== 'object' || !d[k])) throw 0;
        const N = sano(d), ya = Date.now(); N.t = {};
        const sella = (g, k, cuantas, nada) => { N[g][k] ??= nada; N.t[g + ':' + k] = ya; for (let i = 0; i < cuantas; i++) N.t[g + ':' + k + '#' + i] = ya; };
        LEC.forEach(l => { sella('pasos', l.id, l.pasos.length, []); sella('quiz', l.id, l.quiz.length, []); sella('notas', l.id, 0, ''); });
        NIVELES.forEach(n => sella('retos', n.id, n.reto.c.length, { c: [], f: '' }));
        const poner = () => { E = N; local(); Nube.cambio(); papa(); main.querySelector('[data-msg]').textContent = 'Avance recuperado.'; };
        if (!total()) return poner();
        msg.innerHTML = 'Esto reemplaza el avance que hay en este equipo. <button class="btn">Reemplazar</button>';
        msg.querySelector('button').onclick = poner;
      } catch { msg.textContent = 'Ese archivo no es una copia del avance. Busca el que se llama avance-taller.json.'; }
    };
  }

  const TEXTO = { 'apagada': '', 'sin-cuenta': 'El avance se está guardando solo en este navegador. <a href="#cuenta">Entrar con Google</a>', 'guardando': 'Guardando en tu cuenta…', 'al-dia': 'Avance guardado en tu cuenta.', 'sin-red': 'Sin conexión. El avance está a salvo en este navegador y se subirá después.', 'sesion': 'Tu sesión terminó. <a href="#cuenta">Entra de nuevo</a> para seguir guardando en tu cuenta.', 'lleno': 'No hay espacio para más cuentas. El avance queda en este navegador.' };
  const yo = document.querySelector('[data-yo]');
  const pintaNube = () => {
    const x = main.querySelector('[data-estado-nube]'); if (x) x.innerHTML = TEXTO[Nube.estado];
    yo.hidden = !Nube.hay; yo.textContent = Nube.cuenta ? Nube.cuenta.nombre : 'Entrar';
  };

  // ---------- cuenta de Google ----------
  const conAvance = d => ['pasos', 'quiz', 'retos', 'notas'].some(g => Object.values(d[g]).some(v => v.c ? v.c.length : v.length));
  const MOTIVO = { 'sin-red': 'No hubo respuesta. Revisa internet y prueba otra vez.', permiso: 'Esa cuenta no está en la lista de quienes pueden entrar.', credencial: 'Google no confirmó la cuenta. Prueba otra vez.' };
  let gis;
  const cargaGoogle = () => gis ||= new Promise((ok, no) => {
    const e = document.createElement('script'); e.src = 'https://accounts.google.com/gsi/client'; e.async = true;
    e.onload = () => { google.accounts.id.initialize({ client_id: NUBE.cliente, callback: alEntrar }); ok(); };
    e.onerror = () => { gis = null; e.remove(); no(); };
    document.head.append(e);
  });
  async function alEntrar(x) {
    const m = () => main.querySelector('[data-aviso]');
    if (m()) m().textContent = 'Entrando…';
    const mal = await Nube.entrar(x.credential);
    if (mal) { if (m()) m().textContent = MOTIVO[mal] || 'No se pudo entrar. Prueba otra vez.'; return; }
    E = carga(cajon()); ruta(); Nube.sincronizar();
  }
  function paginaCuenta() {
    document.title = 'Cuenta | Taller de Isaac';
    const c = Nube.cuenta, otro = c && conAvance(carga(CLAVE)), boton = !c || Nube.estado === 'sesion';
    main.innerHTML = `<header class="cab"><div><a class="volver" href="#inicio">Todos los niveles</a><h1>${c ? esc(c.nombre) : 'Entra con Google'}</h1><p>${c ? esc(c.correo) : 'Así tu avance aparece en cualquier computador o celular.'}</p></div></header><article class="lec">
      ${!Nube.hay ? '<p class="aviso junto">La entrada con Google todavía no está activa aquí. El avance se guarda en este navegador.</p>' : `
      ${c ? '<section><p data-estado-nube role="status"></p></section>' : ''}
      ${boton ? '<section><div data-google></div><p data-aviso role="status"></p></section>' : ''}
      ${otro ? `<section><h2>Hay avance sin cuenta</h2><p>En este navegador se trabajó antes de entrar. Si es tuyo, súmalo a tu cuenta. Si es de otra persona, déjalo así: le seguirá apareciendo cuando salgas.</p><button class="btn" data-suma>Sumarlo a mi cuenta</button></section>` : ''}
      <section><h2>Qué se guarda</h2><p>Tu nombre, tu correo, los pasos y preguntas que completas, los retos y lo que escribes en la bitácora. Queda en una hoja de cálculo privada de quien administra el taller. Nunca se recibe tu contraseña.</p><p>Para borrar tus datos, pídeselo a quien administra el taller.</p></section>
      ${c ? '<section><button class="btn sec" data-sale>Salir de esta cuenta</button></section>' : '<section><p>También puedes seguir sin cuenta. En ese caso el avance se queda en este navegador.</p></section>'}`}</article>`;
    const caja = main.querySelector('[data-google]');
    if (caja) cargaGoogle().then(() => google.accounts.id.renderButton(caja, { theme: 'outline', size: 'large', text: 'signin_with', locale: 'es' }), () => { main.querySelector('[data-aviso]').textContent = 'No cargó el botón de Google. Revisa internet o si algún bloqueador lo impide, y recarga la página.'; });
    const su = main.querySelector('[data-suma]');
    if (su) su.onclick = () => { E = sano(Nube.unir(E, carga(CLAVE))); local(); try { localStorage.removeItem(CLAVE); } catch { } Nube.sincronizar(); paginaCuenta(); pintaNube(); };
    const sa = main.querySelector('[data-sale]');
    if (sa) sa.onclick = () => { Nube.salir(); if (window.google) google.accounts.id.disableAutoSelect(); E = carga(cajon()); ruta(); };
  }

  /* Llegó un avance más nuevo de otro equipo: se muestra sin cortar un video ni lo que se está escribiendo */
  function recibir(d) {
    const antes = E; E = sano(d); local();
    const m = location.hash.match(/^#leccion-(\d+)-(\d+)$/), y = scrollY;
    if (m) {
      const id = m[1] + '.' + m[2], v = o => JSON.stringify([o.pasos[id], o.quiz[id], o.notas[id]]);
      if (v(antes) === v(E) || main.querySelector('iframe') || document.activeElement?.id === 'nota') return;
    }
    if (/^#(conceptos|diccionario|cuenta)/.test(location.hash)) return;
    ruta(); scrollTo(0, y);
  }

  function ruta() {
    const h = location.hash.slice(1), m = h.match(/^leccion-(\d+)-(\d+)$/), r = h.match(/^reto-(\d+)$/), k2 = h.match(/^conceptos-(\d+)$/);
    if (dlg.open) dlg.close();
    if (m) leccion(m[1] + '.' + m[2]); else if (r) paginaReto(r[1]); else if (k2) conceptosNivel(k2[1]); else if (h === 'diccionario') diccionario(); else if (h === 'papa') papa(); else if (h === 'cuenta') paginaCuenta(); else inicio();
    document.querySelectorAll('.barra a').forEach(x => x.toggleAttribute('aria-current', x.getAttribute('href') === (['papa', 'diccionario', 'cuenta'].includes(h) ? '#' + h : '#inicio')));
    pintaNube();
    scrollTo(0, 0);
  }
  addEventListener('hashchange', () => { ruta(); main.focus({ preventScroll: true }); });
  ruta();
  Nube.iniciar({ leer: () => E, poner: recibir, resumen: () => ({ lecciones: total(), retos: NIVELES.filter(reto).length }), avisar: e => { if (e === 'sesion' && location.hash === '#cuenta') paginaCuenta(); pintaNube(); } });
  pintaNube();
})();
