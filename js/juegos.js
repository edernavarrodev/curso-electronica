/* Pequeños laboratorios interactivos dentro de las lecciones */
const Juegos = (() => {
  const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
  const num = (n, d = 1) => n.toLocaleString('es-CO', { maximumFractionDigits: d });
  const ohmios = r => r >= 1e6 ? num(r / 1e6, 2) + ' MΩ' : r >= 1000 ? num(r / 1000, 2) + ' kΩ' : num(r, 2) + ' Ω';
  const J = {};

  J.ohm = { t: 'Laboratorio de la ley de Ohm', m(el) {
    el.append($(`<div class="j2"><div><label>Voltaje <output data-v></output><input type="range" min="0" max="50" value="50" data-iv></label>
      <label>Resistencia <output data-r></output><input type="range" min="0" max="100" value="50" data-ir></label></div>
      <div class="tubo"><svg viewBox="0 0 300 120" aria-hidden="true"><path d="M10 60H290" stroke="#B9C6CE" stroke-width="34"/><path data-ang d="" fill="#5CA9D6"/><g data-gotas></g></svg><p class="lectura"><b data-i></b><span data-p></span></p></div></div>`));
    const q = s => el.querySelector(s), S = [100, 220, 330, 470, 1000, 2200, 4700, 10000];
    const gotas = q('[data-gotas]'), pts = [];
    for (let i = 0; i < 12; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 4); c.setAttribute('cy', 60 + ((i * 7) % 13) - 6); c.setAttribute('fill', '#F3D14B'); c.setAttribute('stroke', '#6E5A00'); gotas.append(c); pts.push(i * 24); }
    let ma = 0;
    const f = () => {
      const v = q('[data-iv]').value / 10, r = S[Math.round(q('[data-ir]').value / 100 * (S.length - 1))];
      ma = v / r * 1000; const w = v * v / r;
      q('[data-v]').textContent = num(v) + ' V'; q('[data-r]').textContent = ohmios(r);
      q('[data-i]').textContent = 'Corriente: ' + num(ma, 2) + ' mA';
      q('[data-p]').textContent = `${num(v)} V ÷ ${ohmios(r)}. Potencia: ${num(w * 1000, 1)} mW` + (w > .25 ? '. ¡Una resistencia de 1/4 W se quemaría!' : w > .2 ? '. Cerca del límite de 1/4 W.' : '');
      const a = 15 - Math.round(q('[data-ir]').value / 100 * 10);
      q('[data-ang]').setAttribute('d', `M10 43H290V77H10Z M100 43V${60 - a}H200V43Z M100 77V${60 + a}H200V77Z`);
      q('[data-ang]').setAttribute('fill-rule', 'evenodd');
    };
    el.addEventListener('input', f); f();
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const paso = () => { if (!el.isConnected) return; pts.forEach((x, i) => { pts[i] = 10 + (x - 10 + Math.min(5, ma ? .25 + ma / 12 : 0)) % 280; gotas.children[i].setAttribute('cx', pts[i]); }); if (!quieto) requestAnimationFrame(paso); };
    setTimeout(paso);
  } };

  const COL = [['negro', '#1b1b1b'], ['café', '#7A4320'], ['rojo', '#D62F24'], ['naranja', '#EE7A1F'], ['amarillo', '#F3D14B'], ['verde', '#1C9A57'], ['azul', '#1D5FD1'], ['violeta', '#7B45C4'], ['gris', '#8A979F'], ['blanco', '#ffffff']];
  J.colores = { t: 'Decodificador de resistencias', m(el) {
    const ini = [1, 0, 0, 1], nom = ['1.ª cifra', '2.ª cifra', '3.ª cifra', 'Ceros'];
    el.append($(`<div><svg viewBox="0 0 420 90" class="res" role="img" aria-label="Resistencia con las bandas elegidas"><path d="M0 45H420" stroke="#8A979F" stroke-width="6"/><rect x="70" y="14" width="280" height="62" rx="26" fill="#5CA9D6"/>${[110, 150, 190, 230].map((x, i) => `<rect data-b="${i}" x="${x}" y="14" width="18" height="62"/>`).join('')}<rect x="300" y="14" width="18" height="62" fill="#7A4320"/></svg>
      <div class="sels">${nom.map((n, i) => `<label>${n}<select data-s="${i}">${COL.slice(0, i === 3 ? 7 : 10).map((c, k) => `<option value="${k}" ${k === ini[i] ? 'selected' : ''}>${c[0]} (${k})</option>`).join('')}</select></label>`).join('')}</div><p class="lectura"><b data-o></b><span data-e></span></p></div>`));
    const f = () => {
      const v = [...el.querySelectorAll('select')].map(s => +s.value);
      v.forEach((k, i) => el.querySelector(`[data-b="${i}"]`).setAttribute('fill', COL[k][1]));
      const r = (v[0] * 100 + v[1] * 10 + v[2]) * 10 ** v[3];
      el.querySelector('[data-o]').textContent = ohmios(r);
      el.querySelector('[data-e]').textContent = `Con ±1 % (última banda café) debe medir entre ${ohmios(r * .99)} y ${ohmios(r * 1.01)}.`;
    };
    el.addEventListener('input', f); f();
  } };

  J.proto = { t: 'Toca un agujero', m(el) {
    const caja = $('<div class="dg toca"></div>'), msg = $('<p class="lectura" role="status"><b>Toca cualquier agujero</b><span>Se iluminan todos los que están unidos a él por dentro.</span></p>');
    caja.innerHTML = Diagrama.svg({ partes: [], cables: [], alt: 'Protoboard interactiva' });
    caja.addEventListener('click', e => {
      const s = caja.querySelector('svg'), m = s.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
      let mejor, d = 12;
      s.querySelectorAll('[data-h]').forEach(r => { const k = Math.hypot(+r.getAttribute('x') + 3 - p.x, +r.getAttribute('y') + 3 - p.y); if (k < d) { d = k; mejor = r; } });
      if (!mejor) return;
      const h = mejor.dataset.h, u = Diagrama.unidos(h);
      s.querySelectorAll('.on').forEach(r => r.classList.remove('on'));
      u.forEach(k => s.querySelector(`[data-h="${CSS.escape(k)}"]`).classList.add('on'));
      msg.innerHTML = u.length > 5 ? `<b>Riel ${h[0]}</b><span>Unido a lo largo. Comprueba en la tuya si está cortado en la mitad.</span>` : `<b>${h} está unido con ${u.filter(k => k !== h).join(', ')}</b><span>La columna vecina y el otro lado del canal están separados.</span>`;
    });
    el.append(caja, msg);
  } };

  J.juntas = { t: 'Buen punto o mal punto', m(el) {
    const F = {
      bien: ['M20 70Q52 66 56 28H64Q68 66 100 70Z', '#D5DDE2', 'Correcta', 'Volcán: cubre todo el pad y se ve la punta del pin.'],
      bola: ['M34 70C10 40 30 14 60 14S110 40 86 70Z', '#C3CCD2', 'Exceso o pad frío', 'Bola: puede no estar tocando el pad. Recalienta y retira estaño.'],
      poca: ['M46 70Q54 66 56 52H64Q66 66 74 70Z', '#D5DDE2', 'Falta estaño', 'Se ve cobre sin cubrir. Agrega un poco.'],
      fria: ['M24 70L32 54 40 58 46 40 54 44 58 28H64L68 42 76 40 80 56 90 54 98 70Z', '#98A3AA', 'Soldadura fría', 'Opaca y granulada. Se movió o le faltó calor: recalienta.']
    };
    el.append($(`<div class="juntas">${Object.values(F).map(([d, c, t, x]) => `<figure><svg viewBox="0 0 120 100" aria-hidden="true"><rect y="76" width="120" height="16" fill="#1C7A4B"/><rect x="18" y="70" width="84" height="6" fill="#C98A3A"/><rect x="56" y="8" width="8" height="86" fill="#C9A24B"/><path d="${d}" fill="${c}" stroke="#5f6b72"/><rect x="56" y="8" width="8" height="${t === 'Exceso o pad frío' ? 6 : 24}" fill="#C9A24B"/></svg><figcaption><b>${t}</b>${x}</figcaption></figure>`).join('')}</div>`));
  } };

  J.compuertas = { t: 'Simulador de compuertas', m(el) {
    const G = { AND: (a, b) => a & b, OR: (a, b) => a | b, NOT: a => 1 - a, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b };
    const D = { AND: 'Enciende solo si A y B están en 1.', OR: 'Enciende si al menos una está en 1.', NOT: 'Da lo contrario de A.', NAND: 'Lo contrario de AND.', NOR: 'Enciende solo si las dos están en 0.', XOR: 'Enciende si son distintas.' };
    const forma = { AND: 'M90 20H130A40 40 0 0 1 130 100H90Z', OR: 'M84 20Q130 20 168 60Q130 100 84 100Q106 60 84 20Z', NOT: 'M94 24L164 60L94 96Z' };
    forma.NAND = forma.AND; forma.NOR = forma.OR; forma.XOR = forma.OR;
    let g = 'AND', a = 0, b = 0;
    const pinta = () => {
      const una = g === 'NOT', o = G[g](a, b), neg = ['NAND', 'NOR', 'NOT'].includes(g), c = v => v ? '#D62F24' : '#8A979F';
      const foco = document.activeElement?.dataset?.k;
      el.lastChild.innerHTML = `<div class="tabs" role="group" aria-label="Compuerta">${Object.keys(G).map(k => `<button data-k="g${k}" aria-pressed="${k === g}">${k}</button>`).join('')}</div>
      <div class="j2"><div><svg viewBox="0 0 260 120" aria-hidden="true">${una ? `<path d="M20 60H100" stroke="${c(a)}" stroke-width="5"/>` : `<path d="M20 40H100" stroke="${c(a)}" stroke-width="5"/><path d="M20 80H100" stroke="${c(b)}" stroke-width="5"/>`}<path d="M165 60H215" stroke="${c(o)}" stroke-width="5"/><path d="${forma[g]}" fill="#fff" stroke="#0D2A3A" stroke-width="4"/>${g === 'XOR' ? '<path d="M74 20Q96 60 74 100" fill="none" stroke="#0D2A3A" stroke-width="4"/>' : ''}${neg ? '<circle cx="174" cy="60" r="7" fill="#fff" stroke="#0D2A3A" stroke-width="4"/>' : ''}<circle cx="232" cy="60" r="17" fill="${o ? '#27B565' : '#DDE5E9'}" stroke="#0D2A3A" stroke-width="3"/></svg>
      <div class="llaves"><button data-k="a" aria-pressed="${!!a}">A = ${a}</button>${una ? '' : `<button data-k="b" aria-pressed="${!!b}">B = ${b}</button>`}<output>Salida = ${o}</output></div></div>
      <div><table class="verdad"><thead><tr><th>A</th>${una ? '' : '<th>B</th>'}<th>Salida</th></tr></thead><tbody>${(una ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]).map(([x, y]) => `<tr class="${x === a && (una || y === b) ? 'aqui' : ''}"><td>${x}</td>${una ? '' : `<td>${y}</td>`}<td>${G[g](x, y)}</td></tr>`).join('')}</tbody></table><p>${D[g]}</p></div></div>`;
      if (foco) el.querySelector(`[data-k="${foco}"]`)?.focus();
    };
    el.append(document.createElement('div'));
    el.addEventListener('click', e => { const k = e.target.dataset.k; if (!k) return; if (k === 'a') a ^= 1; else if (k === 'b') b ^= 1; else g = k.slice(1); pinta(); });
    pinta();
  } };

  J.binario = { t: 'Contador binario', m(el) {
    let n = 5;
    el.append($('<div></div>'));
    const pinta = () => { const f = document.activeElement?.dataset?.k; el.lastChild.innerHTML = `<div class="bits">${[8, 4, 2, 1].map(v => `<button data-k="${v}" aria-pressed="${!!(n & v)}" aria-label="Bit que vale ${v}"><i></i><b>${n & v ? 1 : 0}</b><span>vale ${v}</span></button>`).join('')}</div><p class="lectura"><b>${n.toString(2).padStart(4, '0')} = ${n}</b><span>${[8, 4, 2, 1].filter(v => n & v).join(' + ') || 'Todo apagado'}</span></p>`; if (f) el.querySelector(`[data-k="${f}"]`).focus(); };
    el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { n ^= +b.dataset.k; pinta(); } });
    pinta();
  } };

  J.pwm = { t: 'PWM en cámara lenta', m(el) {
    el.append($(`<div class="j2"><div><label>analogWrite <output data-n></output><input type="range" min="0" max="255" value="64"></label><svg viewBox="0 0 320 90" role="img" aria-label="Señal PWM"><path d="M0 80H320" stroke="#B9C6CE"/><path data-w fill="none" stroke="#0777AF" stroke-width="4"/></svg></div><div class="foco"><i data-l></i><p class="lectura"><b data-t></b><span data-m></span></p></div></div>`));
    const f = () => { const n = +el.querySelector('input').value, p = n / 255; let d = ''; for (let i = 0; i < 4; i++) { const x = i * 80, w = 80 * p; d += p >= 1 ? `M${x} 14H${x + 80}` : p <= 0 ? `M${x} 80H${x + 80}` : `M${x} 80V14H${x + w}V80H${x + 80}`; }
      el.querySelector('[data-w]').setAttribute('d', d); el.querySelector('[data-n]').textContent = n; el.querySelector('[data-l]').style.opacity = .12 + p * .88;
      el.querySelector('[data-t]').textContent = `Encendido el ${num(p * 100, 0)} % del tiempo`; el.querySelector('[data-m]').textContent = `El multímetro marcaría cerca de ${num(p * 5, 1)} V de promedio.`; };
    el.addEventListener('input', f); f();
  } };

  J.rgb = { t: 'Mezclador de color', m(el) {
    el.append($(`<div class="j2"><div>${[['Rojo', 255], ['Verde', 80], ['Azul', 0]].map(([n, v]) => `<label>${n} <output></output><input type="range" min="0" max="255" value="${v}"></label>`).join('')}</div><div class="mezcla"><i></i><code></code></div></div>`));
    const f = () => { const v = [...el.querySelectorAll('input')].map(i => +i.value); el.querySelectorAll('output').forEach((o, i) => o.textContent = v[i]); el.querySelector('i').style.background = `rgb(${v})`; el.querySelector('code').textContent = `color(${v.join(', ')});`; };
    el.addEventListener('input', f); f();
  } };
  return J;
})();
