/* Dibuja los montajes en protoboard a partir de una descripción corta.
   Agujeros: "a5" (fila a, columna 5), "+5" y "-5" (rieles de arriba).
   Pines: "U:13" (tarjeta) o "M:VCC" (módulo). */
const Diagrama = (() => {
  const P = 18, X0 = 46, W = 614;
  const x = c => X0 + (c - 1) * P;
  const filas = 'abcdefghij';
  const COLOR = { rojo: '#D62F24', negro: '#1E2A33', amarillo: '#E3B400', verde: '#1C9A57', azul: '#1D5FD1', naranja: '#EE6A1F', blanco: '#8FA3AF', morado: '#7B45C4' };
  const LED = { rojo: '#F0392B', amarillo: '#F7C61B', verde: '#27B565' };

  function geo(d) {
    const g = { pins: {}, y: {} };
    const top = 62;                       // debajo de la tarjeta
    if (!d.suelto) {
      g.y['+'] = top + 34; g.y['-'] = top + 52;
      for (let i = 0; i < 10; i++) g.y[filas[i]] = top + 84 + i * P + (i > 4 ? P : 0);
      g.pb = [top + 18, g.y.j + 28];
    }
    const base = d.suelto ? 210 : g.y.j + 74;
    const caja = (id, m, y, x0, ancho) => {
      const paso = ancho / m.pins.length;
      m.pins.forEach((p, i) => { g.pins[id + ':' + p] = [x0 + paso * (i + .5), y]; });
      return { ...m, id, x0, ancho, paso };
    };
    g.cajas = [];
    if (d.tarjeta) {
      const a = Math.min(560, d.tarjeta.pins.length * 58);
      g.cajas.push({ ...caja('U', d.tarjeta, 46, (W - a) / 2, a), y: 6, h: 44, arriba: true });
    }
    const ms = d.modulos || [];
    const tot = ms.reduce((s, m) => s + m.pins.length * 48, 0) + (ms.length - 1) * 30;
    let cx = (W - tot) / 2;
    ms.forEach((m, i) => {
      const a = m.pins.length * 48;
      g.cajas.push({ ...caja(m.id || 'M', m, base, cx, a), y: base - 6, h: 44, arriba: false });
      cx += a + 30;
    });
    g.H = ms.length ? base + 50 : (d.tarjeta || !d.suelto ? g.pb[1] + 12 : 100);
    if (!d.tarjeta && !d.suelto) g.y0 = top + 8; else g.y0 = 0;
    return g;
  }
  function punto(g, h) {
    if (h.includes(':')) { if (!g.pins[h]) throw new Error('pin ' + h); return g.pins[h]; }
    const c = +h.slice(1);
    if (!(h[0] in g.y) || !c || c > 30) throw new Error('agujero ' + h);
    return [x(c), g.y[h[0]]];
  }

  function svg(d) {
    const g = geo(d), o = [];
    if (!d.suelto) {
      o.push(`<rect x="22" y="${g.pb[0]}" width="${W - 44}" height="${g.pb[1] - g.pb[0]}" rx="5" fill="#FDFDFB" stroke="#B9C6CE"/>`);
      o.push(`<path d="M34 ${g.y['+'] - 10}H${W - 34}" stroke="#D62F24" stroke-width="1.5"/><path d="M34 ${g.y['-'] + 10}H${W - 34}" stroke="#1D5FD1" stroke-width="1.5"/>`);
      o.push(`<rect x="22" y="${g.y.e + 13}" width="${W - 44}" height="10" fill="#E4EAEE"/>`);
      o.push(`<g class="dg-t"><text x="30" y="${g.y['+'] + 4}" fill="#D62F24">+</text><text x="30" y="${g.y['-'] + 4}" fill="#1D5FD1">−</text>`);
      for (const f of filas) o.push(`<text x="30" y="${g.y[f] + 4}">${f}</text>`);
      for (let c = 5; c <= 30; c += 5) o.push(`<text x="${x(c)}" y="${g.y.a - 12}" text-anchor="middle">${c}</text><text x="${x(c)}" y="${g.y.j + 21}" text-anchor="middle">${c}</text>`);
      o.push('</g><g class="dg-h">');
      for (const f of ['+', '-', ...filas]) for (let c = 1; c <= 30; c++)
        o.push(`<rect x="${x(c) - 3}" y="${g.y[f] - 3}" width="6" height="6" rx="1" data-h="${f}${c}"/>`);
      o.push('</g>');
    }
    for (const b of g.cajas) {
      o.push(`<rect x="${b.x0 - 8}" y="${b.y}" width="${b.ancho + 16}" height="${b.h}" rx="4" fill="${b.color || '#0B5C86'}"/>`);
      o.push(`<text x="${W / 2 && b.x0 + b.ancho / 2}" y="${b.arriba ? b.y + 15 : b.y + 37}" text-anchor="middle" fill="#fff" class="dg-n">${b.nombre}</text>`);
      b.pins.forEach(p => {
        const [px, py] = g.pins[b.id + ':' + p];
        const t = b.nota && b.nota[p] || p;
        o.push(`<rect x="${px - 5}" y="${py - 5}" width="10" height="10" fill="#F3D14B" stroke="#6E5A00" stroke-width=".8"/>`);
        o.push(`<text x="${px}" y="${b.arriba ? py - 10 : py + 17}" text-anchor="middle" fill="#fff" class="dg-p">${t}</text>`);
      });
    }
    for (const p of d.partes || []) {
      if (p.t === 'r') {
        const [x1, y] = punto(g, p.a), [x2] = punto(g, p.b), m = (x1 + x2) / 2;
        o.push(`<path d="M${x1} ${y}H${x2}" stroke="#8A979F" stroke-width="2.5"/><rect x="${m - 15}" y="${y - 6}" width="30" height="12" rx="5" fill="#5CA9D6" stroke="#2C6F98"/>`);
        [['#8C4A1E', -9], ['#222', -4], ['#222', 1], ['#8C4A1E', 8]].forEach(([c, dx]) => o.push(`<rect x="${m + dx}" y="${y - 6}" width="2.6" height="12" fill="${c}"/>`));
      } else if (p.t === 'led') {
        const [x1, y] = punto(g, p.a), [x2] = punto(g, p.k), m = (x1 + x2) / 2;
        o.push(`<path d="M${x1} ${y}L${m - 4} ${y + 26}M${x2} ${y}L${m + 4} ${y + 26}" stroke="#7C8890" stroke-width="2.2"/><circle cx="${m}" cy="${y + 34}" r="11" fill="${LED[p.color || 'rojo']}" stroke="#4a1a16" stroke-opacity=".5"/><circle cx="${m - 3}" cy="${y + 30}" r="3" fill="#fff" opacity=".65"/><text class="dg-s" x="${x1 - 10}" y="${y + 18}" text-anchor="middle">+</text><text class="dg-s" x="${x2 + 10}" y="${y + 18}" text-anchor="middle">−</text>`);
      } else if (p.t === 'btn') {
        const [x1, y1] = punto(g, 'd' + p.c), [x2, y2] = punto(g, 'g' + (p.c + 2));
        for (const X of [x1, x2]) o.push(`<path d="M${X} ${y1}V${y2}" stroke="#8A979F" stroke-width="3"/>`);
        const my = (y1 + y2) / 2;
        o.push(`<rect x="${x1 - 5}" y="${y1 + 9}" width="${x2 - x1 + 10}" height="${y2 - y1 - 18}" rx="4" fill="#27343D"/><circle cx="${(x1 + x2) / 2}" cy="${my}" r="14" fill="${p.color || '#F0392B'}"/><text x="${(x1 + x2) / 2}" y="${my + 5}" text-anchor="middle" fill="#fff" class="dg-n">${p.n || ''}</text>`);
      } else if (p.t === 'pot') {
        const [x1, y] = punto(g, 'e' + p.c), [x3] = punto(g, 'e' + (p.c + 4)), m = (x1 + x3) / 2;
        for (const c of [0, 2, 4]) o.push(`<path d="M${x(p.c + c)} ${y}V${y + 22}" stroke="#8A979F" stroke-width="3"/>`);
        o.push(`<circle cx="${m}" cy="${y + 50}" r="32" fill="#C9A24B" stroke="#8a6b22"/><circle cx="${m}" cy="${y + 50}" r="13" fill="#39464F"/><path d="M${m} ${y + 50}V${y + 38}" stroke="#fff" stroke-width="3"/>`);
      }
    }
    for (const [a, b, c] of d.cables || []) {
      const [x1, y1] = punto(g, a), [x2, y2] = punto(g, b), col = COLOR[c || 'azul'];
      const pin = a.includes(':') || b.includes(':');
      let path;
      if (pin) { const k = (y2 - y1) * .5; path = `M${x1} ${y1}C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`; }
      else if (Math.abs(y1 - y2) < 4) path = `M${x1} ${y1}Q${(x1 + x2) / 2} ${y1 - 16} ${x2} ${y2}`;
      else path = `M${x1} ${y1}Q${(x1 + x2) / 2 + 7} ${(y1 + y2) / 2} ${x2} ${y2}`;
      o.push(`<path d="${path}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="${path}" fill="none" stroke="${col}" stroke-width="3.6" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="3.4" fill="${col}"/><circle cx="${x2}" cy="${y2}" r="3.4" fill="${col}"/>`);
    }
    return `<svg viewBox="0 ${g.y0} ${W} ${g.H - g.y0}" role="img" aria-label="${(d.alt || 'Diagrama de conexión')}">${o.join('')}</svg>`;
  }

  const nom = h => h.startsWith('U:') ? 'pin ' + h.slice(2) : h.includes(':') ? h.slice(h.indexOf(':') + 1) + ' del módulo'
    : h[0] === '+' ? 'riel +' : h[0] === '-' ? 'riel −' : h;
  function lista(d) {
    const l = [];
    for (const p of d.partes || []) {
      if (p.t === 'r') l.push(`Resistencia de ${p.a} a ${p.b}`);
      if (p.t === 'led') l.push(`LED ${p.color || 'rojo'}: pata larga (+) en ${p.a}, pata corta (−) en ${p.k}`);
      if (p.t === 'btn') l.push(`Botón${p.n ? ' ' + p.n : ''}: patas en d${p.c}, d${p.c + 2}, g${p.c} y g${p.c + 2}`);
      if (p.t === 'pot') l.push(`Potenciómetro: patas en e${p.c}, e${p.c + 2} y e${p.c + 4}`);
    }
    for (const [a, b] of d.cables || []) l.push(`Cable de ${nom(a)} a ${nom(b)}`);
    return l;
  }
  /* Agujeros unidos por dentro con el que se toca */
  function unidos(h) {
    const f = h[0], c = +h.slice(1);
    if (f === '+' || f === '-') return Array.from({ length: 30 }, (_, i) => f + (i + 1));
    return ('abcde'.includes(f) ? 'abcde' : 'fghij').split('').map(k => k + c);
  }
  return { svg, lista, unidos };
})();
if (typeof module !== 'undefined') module.exports = Diagrama;
