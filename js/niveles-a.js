/* Contenido del curso, niveles 0 a 4.
   Cada lección: id, t (título), min, adulto, meta, teoria (HTML), figs, juego, video, mats, pasos, ves, falla, quiz.
   En quiz la PRIMERA opción es la correcta; la página las mezcla. */
const V = (id, titulo, canal) => ({ id, titulo, canal });
const NIVELES = [
{ id: 0, nombre: 'Tu mesa de trabajo', icono: 'pinza',
  resumen: 'Conoce cada herramienta y aprende a trabajar sin dañar nada ni lastimarte.',
  lecciones: [
  { id: '0.1', t: 'Qué hay sobre el tapete', min: 40,
    meta: 'Reconocer cada pieza del kit y saber para qué sirve.',
    teoria: `<p>Antes de armar algo, un técnico sabe qué tiene y dónde está. Tu kit se divide en cuatro grupos:</p>
<dl><dt>Para abrir y sujetar</dt><dd>Destornillador con puntas intercambiables, palancas plásticas, púas triangulares, pinzas ESD-11 (recta y fina), ESD-13 (recta) y ESD-15 (curva), y el alicate de punta.</dd>
<dt>Para medir</dt><dd>El multímetro YD-A6. Va a ser tus ojos: la electricidad no se ve, se mide.</dd>
<dt>Para armar circuitos</dt><dd>Protoboard, cables, resistencias, LEDs, botones, potenciómetro, Arduino UNO, ESP32, pantalla OLED y sensores.</dd>
<dt>Para soldar y reparar</dt><dd>Estaño, esponjas, cinta Kapton (la que aguanta calor), pasta térmica, el programador de memorias CH341A con su pinza y las placas viejas para practicar.</dd></dl>
<p>Las palancas son de plástico por una razón: el metal raya y puede hacer corto entre dos puntos. Regla simple: <strong>para abrir, plástico; para atornillar, metal</strong>.</p>`,
    video: V('pbt7V_7ZUPo', 'Herramientas básicas para iniciar en electrónica'),
    mats: ['Todo el kit', 'Hojas pequeñas o cinta para rotular', 'Tu celular para tomar fotos'],
    pasos: ['Limpia la mesa y pon el tapete azul. Todo el curso pasa encima de él.', 'Saca las piezas y sepáralas en los cuatro grupos.', 'Abre la bolsa de componentes y clasifica: LEDs por color, botones, potenciómetros y “no sé qué es”.', 'Rotula el grupo “no sé qué es”. Lo irás resolviendo durante el curso.', 'Guarda los tornillos y piezas pequeñas en los compartimientos del tapete.', 'Toma una foto de tu mesa ordenada: es la foto del día uno.'],
    ves: 'Un tapete donde encuentras cualquier pieza en menos de diez segundos.',
    falla: [['No sé cómo se llama una pieza', 'Mira si tiene letras o números impresos y búscalos. Si no tiene, déjala en “no sé qué es”: eso también es un dato.']],
    quiz: [['¿Por qué las palancas para abrir equipos son de plástico?', ['Porque no rayan ni hacen corto entre dos puntos', 'Porque pesan menos', 'Porque son más fuertes que el metal'], 'El metal conduce: si toca dos puntos con energía, los une y puede dañar la placa.'],
      ['¿Para qué sirve la cinta Kapton?', ['Para proteger zonas cercanas al calor', 'Para pegar la protoboard a la mesa', 'Para limpiar la punta del cautín'], 'Aguanta el calor de la soldadura y además aísla la electricidad.']] },
  { id: '0.2', t: 'Reglas para no quemarte ni quemar nada', min: 35,
    meta: 'Conocer los riesgos reales y las cinco reglas del taller.',
    teoria: `<p>En este curso trabajas con <strong>5 voltios o menos</strong>, los de un puerto USB. Con eso no te vas a electrocutar, pero sí puedes quemar una pieza o calentar un cable. Los riesgos serios son otros tres:</p>
<ol><li><strong>El tomacorriente.</strong> En Colombia tiene unos 110 a 120 voltios y puede matar. En este curso nunca se abre, se mide ni se conecta nada ahí, aunque el multímetro diga que aguanta 600 V.</li>
<li><strong>El cautín.</strong> Trabaja a más de 300 °C.</li>
<li><strong>Las baterías de litio</strong> de celulares y tabletas. Si se perforan o se doblan pueden incendiarse.</li></ol>
<p>También está la <strong>descarga electrostática</strong> (ESD). Es el corrientazo pequeño que sientes al tocar una manija. A ti no te hace nada, pero puede dañar un chip sin que se note. Por eso los módulos vienen en bolsas metalizadas.</p>`,
    video: V('pl1080JVn48', 'Aprende a prevenir daños por la electricidad estática'),
    mats: ['Tapete', 'Papel y marcador'],
    pasos: ['Toca algo metálico grande, como la pata de una mesa o un marco de ventana, antes de agarrar una placa.', 'Practica agarrar el Arduino por los bordes, sin tocar los pines ni los chips.', 'Escribe las cinco reglas en una hoja: 1) Desconecto antes de cambiar cables. 2) Nada de tomacorriente. 3) Cautín y baterías, solo con un adulto. 4) Gafas y ventilación al soldar. 5) Manos lavadas al terminar.', 'Pega la hoja donde la veas desde la mesa.', 'Acuerda con tu papá qué hacer si algo se calienta o huele a quemado: desconectar el USB primero y averiguar después.'],
    ves: 'La hoja de reglas en la pared y el hábito de agarrar las placas por el borde.',
    falla: [['Se me olvida descargar la estática', 'Pon en la hoja de reglas un paso cero: “toca metal”.']],
    quiz: [['Algo huele a quemado en tu circuito. ¿Qué haces primero?', ['Desconectar el USB', 'Tocar las piezas para ver cuál está caliente', 'Soplar'], 'Sin energía el problema deja de crecer. Después buscas la causa con calma.'],
      ['El multímetro dice 600 V. ¿Puedes medir el tomacorriente?', ['No, en este curso no se toca el tomacorriente', 'Sí, porque 120 es menos que 600', 'Sí, si uso guantes'], 'El aparato aguanta, pero un error de tus manos no. Queda por fuera del curso.'],
      ['¿Cómo se agarra una placa?', ['Por los bordes', 'Por los chips', 'Por los pines'], 'Así no la contaminas con grasa ni le pasas estática.']] }],
  reto: { t: 'Guía del taller', d: 'Haz de guía: muéstrale tu mesa a tu papá.', c: ['Nombro diez piezas del kit sin mirar apuntes', 'Explico qué es la estática y cómo la evito', 'Digo las cinco reglas de memoria'] } },

{ id: 1, nombre: 'Electricidad y multímetro', icono: 'metro',
  resumen: 'Voltaje, corriente y resistencia: qué son, cómo se relacionan y cómo se miden.',
  lecciones: [
  { id: '1.1', t: 'Voltaje, corriente y resistencia', min: 45,
    meta: 'Entender las tres palabras que explican casi todo en electrónica.',
    teoria: `<p>Imagina un tanque de agua elevado con una manguera abajo.</p>
<dl><dt>Voltaje (V, voltios)</dt><dd>La presión que empuja. Entre más alto el tanque, más empuje. Siempre se mide <em>entre dos puntos</em>.</dd>
<dt>Corriente (I, amperios)</dt><dd>La cantidad de agua que pasa cada segundo. En tus circuitos será pequeña: miliamperios (mA). 1000 mA = 1 A.</dd>
<dt>Resistencia (R, ohmios Ω)</dt><dd>Qué tan angosta es la manguera. Más resistencia, menos corriente.</dd></dl>
<p>La corriente solo circula si hay un <strong>camino cerrado</strong>: sale del positivo (+), pasa por el circuito y vuelve al negativo, que en las placas se llama <strong>GND</strong> (tierra). Si el camino se corta en cualquier parte, todo se detiene.</p>
<p>Si el camino existe pero casi no tiene resistencia, pasa demasiada corriente. Eso es un <strong>cortocircuito</strong>: calienta, quema y hay que evitarlo.</p>`,
    juego: 'ohm',
    video: V('ApPKEh5BRxQ', 'Voltaje, corriente y resistencia: ¿qué son?', 'A Cierta Ciencia'),
    mats: ['Cargadores de la casa, desconectados', 'Cuaderno'],
    pasos: ['En el laboratorio virtual de arriba, deja el voltaje en 5 V y sube la resistencia. Anota qué pasa con la corriente.', 'Ahora deja la resistencia quieta y sube el voltaje. Anota.', 'Busca tres cargadores desconectados y lee en la etiqueta su salida (OUTPUT): voltios y amperios.', 'Ordénalos del que menos corriente puede entregar al que más.', 'Dibuja el tanque de agua y marca dónde estarían V, I y R.'],
    ves: 'Con más resistencia la corriente baja; con más voltaje la corriente sube.',
    falla: [['El cargador dice “5V⎓2A”', 'Ese símbolo es corriente continua. 5 V es lo que empuja y 2 A es lo máximo que puede entregar, no lo que entrega siempre.']],
    quiz: [['¿Qué necesita la corriente para circular?', ['Un camino cerrado de + a GND', 'Solo un cable conectado al +', 'Mucho voltaje, aunque no haya camino'], 'Si el camino está abierto no circula corriente.'],
      ['Subes la resistencia y dejas igual el voltaje. La corriente…', ['Baja', 'Sube', 'No cambia'], 'La manguera más angosta deja pasar menos agua.'],
      ['¿Qué es un cortocircuito?', ['Un camino con casi nada de resistencia', 'Un cable muy corto', 'Un circuito apagado'], 'Al no haber resistencia pasa demasiada corriente y todo se calienta.']] },
  { id: '1.2', t: 'El multímetro, tus ojos', min: 60,
    meta: 'Medir continuidad y voltaje con el YD-A6.',
    teoria: `<p>Tu multímetro se maneja con botones, no con perilla. Con <strong>SEL</strong> lo enciendes y cambias de función; el ícono de la pantalla te dice en cuál estás. El cable negro va en <strong>COM</strong> y el rojo en <strong>INPUT</strong>.</p>
<dl><dt>V⎓ voltaje continuo</dt><dd>El de baterías, USB y Arduino. Se mide con el circuito <strong>encendido</strong>.</dd>
<dt>Ω resistencia</dt><dd>Se mide con la pieza <strong>suelta y sin energía</strong>.</dd>
<dt>•))) continuidad</dt><dd>Pita si hay camino directo entre las puntas. Sirve para encontrar cables rotos y cortos. Sin energía.</dd>
<dt>▷| diodo</dt><dd>Prueba LEDs y diodos: si es un LED, muchas veces lo enciende bajito.</dd>
<dt>V~, NCV y Live</dt><dd>Son para la red eléctrica de la casa. En este curso no se usan.</dd></dl>
<p>En las etiquetas del tuyo no aparece medición de corriente (A). No hay problema: en la lección 1.4 aprenderás a calcularla midiendo voltaje.</p>`,
    video: V('OCZkcxEUR0M', 'Cómo usar un multímetro digital paso a paso', 'Bob. Kalpon'),
    mats: ['Multímetro con sus puntas', 'Arduino UNO y cable USB', '3 cables macho-macho', '1 LED', 'Una pila AA o AAA, si tienes'],
    pasos: ['Conecta las puntas: negro en COM, rojo en INPUT. Enciéndelo con SEL.', 'Busca continuidad (•))) y junta las dos puntas. Debe pitar.', 'Prueba tres cables macho-macho, una punta en cada extremo. Mueve el cable mientras mides: si el pito se corta, está dañado.', 'Cambia a diodo (▷|) y toca las patas de un LED: roja en la larga, negra en la corta. Inviértelas y compara.', 'Conecta el Arduino al computador por USB. Mete un cable en el pin 5V y otro en GND, sin que sus puntas se toquen.', 'Pasa a V⎓ y mide: roja en el cable de 5V, negra en el de GND. Anota el valor exacto.', 'Mueve el cable de 5V al pin 3.3V y mide otra vez.', 'Invierte las puntas y mira qué signo aparece.'],
    ves: 'Cerca de 5 V en el pin 5V (entre 4,7 y 5,2 es normal por USB) y cerca de 3,3 V en el otro. Con las puntas al revés, el mismo número con signo menos.',
    falla: [['No pita al juntar las puntas', 'Revisa que estén metidas hasta el fondo y que el ícono sea •))) y no Ω.'], ['Marca 0 V', 'Mira que el Arduino tenga un LED encendido y que las puntas toquen metal.'], ['El LED no enciende en modo diodo', 'Dale la vuelta. Si tampoco, mira si cambia el número en pantalla: con luz fuerte cuesta ver el brillo.']],
    quiz: [['Quieres saber si un cable está roto por dentro. ¿Qué función usas?', ['Continuidad', 'Voltaje continuo', 'NCV'], 'Si pita, hay camino; si no pita, está roto.'],
      ['¿Cuándo mides resistencia?', ['Con la pieza suelta y sin energía', 'Con el circuito encendido', 'Da igual'], 'Si hay energía u otras piezas conectadas, la lectura sale mal.'],
      ['Mides el pin 5V y sale −5,02. ¿Qué pasó?', ['Las puntas están invertidas', 'El Arduino está dañado', 'Hay un corto'], 'El signo solo dice que la punta roja está en el lado negativo.']] },
  { id: '1.3', t: 'Leer resistencias', min: 50,
    meta: 'Saber el valor de una resistencia por sus colores y comprobarlo midiendo.',
    teoria: `<p>Las resistencias son tan pequeñas que el valor va pintado en bandas de color. Las tuyas son azules, de película metálica, que normalmente traen <strong>cinco bandas</strong>: tres cifras, un multiplicador y la tolerancia.</p>
<p>Ejemplo: café, negro, negro, café, café. Las cifras son 1, 0, 0 y se agrega un cero: <strong>1000 Ω = 1 kΩ</strong>, con ±1 % de tolerancia.</p>
<p>La <strong>tolerancia</strong> dice cuánto se puede desviar. Una de 1 kΩ al 1 % puede medir entre 990 y 1010 Ω y estar perfecta. La letra k significa mil y la M, millón.</p>
<p>¿De qué lado se empieza? La banda de tolerancia suele estar un poco más separada. Si dudas, mide: el multímetro desempata.</p>`,
    juego: 'colores',
    video: V('iUqWNxjrnQw', 'Código de colores de resistencias (curso de electrónica básica)'),
    mats: ['La tira de resistencias', 'Multímetro', 'Cinta y lapicero'],
    pasos: ['Saca una resistencia y lee sus bandas. Ponlas en el decodificador de arriba.', 'Pon el multímetro en Ω y mídela sobre el tapete, sin sostener las dos puntas con los dedos.', 'Compara lo leído con lo medido. ¿Está dentro de la tolerancia?', 'Repite con otras cuatro. ¿Son todas del mismo valor?', 'Rotula la tira con su valor. Lo vas a necesitar en todo el curso.', 'Mide la misma resistencia apretando las puntas con los dedos y compara.'],
    ves: 'El valor medido debe quedar muy cerca del leído. Si aprietas las puntas metálicas con los dedos puede cambiar, porque tu cuerpo también conduce un poco.',
    falla: [['El número no tiene sentido', 'Léela desde el otro extremo.'], ['La pantalla muestra OL', 'Significa que no hay camino o que el valor es muy alto. Revisa que las puntas toquen el alambre.']],
    nota: '<strong>Importante para lo que viene:</strong> para los LEDs sirven valores entre 220 Ω y 1 kΩ. Si las tuyas son de 10 kΩ, el LED encenderá muy tenue y conviene comprar unas de 330 Ω. Si son de menos de 220 Ω, pon dos o tres seguidas para sumar.',
    quiz: [['Café, negro, negro, rojo, café. ¿Cuánto vale?', ['10 kΩ', '1 kΩ', '100 Ω'], '1, 0, 0 y se agregan dos ceros: 10 000 Ω.'],
      ['Una de 330 Ω al 1 % mide 332 Ω. ¿Está bien?', ['Sí, está dentro de la tolerancia', 'No, debería medir exactamente 330', 'No, está quemada'], 'El 1 % de 330 es 3,3: puede medir de 326,7 a 333,3 Ω.'],
      ['Conectas dos de 100 Ω una detrás de la otra. ¿Cuánto suman?', ['200 Ω', '50 Ω', '100 Ω'], 'En serie se suman.']] },
  { id: '1.4', t: 'La ley de Ohm', min: 55,
    meta: 'Calcular la corriente y comprobarla con tu multímetro.',
    teoria: `<p>Una sola fórmula une las tres palabras de este nivel:</p>
<p class="formula">V = I × R</p>
<p>Despejando: <strong>I = V ÷ R</strong> y <strong>R = V ÷ I</strong>. Ejemplo: 5 V sobre 1000 Ω dan 5 ÷ 1000 = 0,005 A = <strong>5 mA</strong>.</p>
<p>Este es tu truco para medir corriente sin función de amperios: mides el voltaje <em>entre las dos patas</em> de una resistencia que conoces y divides por su valor.</p>
<p>La <strong>potencia</strong>, P = V × I, dice cuánto calienta la pieza. Tus resistencias suelen aguantar un cuarto de vatio (0,25 W). En el ejemplo, 5 V × 0,005 A = 0,025 W: ni se entera.</p>`,
    juego: 'ohm',
    video: V('wHQrMuJAjak', 'Ley de Ohm, explicación fácil', 'seletube'),
    mats: ['Arduino y cable USB', 'Protoboard', '3 resistencias de tu tira', 'Cables', 'Multímetro'],
    figs: [{ pie: 'Dos resistencias en fila entre 5V y GND. Mide el voltaje entre las patas de cada una.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['5V', 'GND'] }, partes: [{ t: 'r', a: 'b8', b: 'b13' }, { t: 'r', a: 'c13', b: 'c18' }], cables: [['U:5V', 'a8', 'rojo'], ['a18', 'U:GND', 'negro']] } }],
    pasos: ['Con el USB desconectado, arma el diagrama. Los agujeros de una misma columna (a, b, c, d, e) están unidos por dentro; lo verás a fondo en el nivel 2.', 'Antes de conectar, calcula: R total = R1 + R2, luego I = 5 ÷ R total. Anota tu predicción en mA.', 'Conecta el USB y mide el voltaje entre las dos patas de la primera resistencia.', 'Mide la segunda. Suma los dos voltajes.', 'Calcula la corriente: voltaje de R1 ÷ valor de R1. Compárala con tu predicción.', 'Desconecta, agrega una tercera resistencia en la fila y repite.'],
    ves: 'Los voltajes de las resistencias suman lo mismo que mide el pin 5V. Si son iguales, cada una se lleva la mitad. Con tres, la corriente baja.',
    falla: [['Mido 0 V en una y 5 V en la otra', 'Alguna pata no entró bien en su columna: el camino está abierto.'], ['No me coincide el cálculo', 'Usa el voltaje real que mediste en 5V y el valor medido de la resistencia, no los teóricos.']],
    quiz: [['5 V sobre 500 Ω. ¿Cuánta corriente pasa?', ['10 mA', '100 mA', '2,5 mA'], '5 ÷ 500 = 0,01 A = 10 mA.'],
      ['Mides 2 V entre las patas de una resistencia de 1 kΩ. ¿Qué corriente pasa?', ['2 mA', '0,5 mA', '2 A'], '2 ÷ 1000 = 0,002 A.'],
      ['Quieres 10 mA con 3 V. ¿Qué resistencia usas?', ['300 Ω', '30 Ω', '3 kΩ'], 'R = 3 ÷ 0,01 = 300 Ω.']] }],
  reto: { t: 'La resistencia misteriosa', d: 'Tu papá tapa las bandas de una resistencia con cinta y la conecta en serie con una que tú conoces.', c: ['Descubro su valor midiendo solo voltajes, sin usar Ω', 'Compruebo el resultado con Ω, ya sin energía', 'Explico con el tanque de agua qué son V, I y R'] } },

{ id: 2, nombre: 'Circuitos en protoboard', icono: 'proto',
  resumen: 'Arma, prueba y desarma circuitos de verdad sin soldar.',
  lecciones: [
  { id: '2.1', t: 'La protoboard por dentro', min: 35,
    meta: 'Saber qué agujeros están unidos y cuáles no.',
    teoria: `<p>Debajo del plástico hay láminas de metal que unen agujeros. En la MB-102:</p>
<ul><li>Cada <strong>columna</strong> tiene dos grupos de cinco: a-b-c-d-e van unidos, y f-g-h-i-j van unidos.</li>
<li>El <strong>canal del medio</strong> los separa. Así un chip o un botón puede quedar montado encima sin hacer corto.</li>
<li>Los <strong>rieles</strong> + y − corren a lo largo y reparten la energía.</li></ul>
<p>Ojo: en muchas MB-102 los rieles están <strong>cortados en la mitad</strong>. Si la línea roja y la azul se interrumpen en el centro, son dos rieles distintos. Lo vas a comprobar.</p>`,
    juego: 'proto',
    video: V('AaXXu292iNg', 'Cómo usar una protoboard para principiantes', 'Viterbo Barrera'),
    mats: ['Protoboard', 'Multímetro en continuidad', '2 cables macho-macho'],
    pasos: ['Toca varios agujeros en la protoboard de arriba y mira cuáles se encienden juntos.', 'En la real, mete un cable en a10 y otro en e10. Mide continuidad entre ellos.', 'Pasa el segundo a a11. ¿Pita?', 'Pásalo a f10, al otro lado del canal. ¿Pita?', 'Pon un cable en cada punta del riel +. Si no pita, encuentra dónde está cortado.', 'Dibuja en tu cuaderno cómo está unida la tuya.'],
    ves: 'Pita entre a10 y e10. No pita con a11 ni con f10.',
    falla: [['El cable no entra', 'Empuja derecho. Si está doblado, enderézalo con el alicate de punta.'], ['No pita donde debería', 'Mueve el cable un poco: a veces hay que llegar al fondo.']],
    quiz: [['¿Cuáles están unidos?', ['c7 y e7', 'c7 y c8', 'e7 y f7'], 'Misma columna y mismo lado del canal.'],
      ['¿Para qué sirve el canal del medio?', ['Para separar las patas de cada lado de un chip', 'Para guardar cables', 'Para que quepa el multímetro'], 'Sin el canal, las patas enfrentadas quedarían en corto.'],
      ['Pones las dos patas de una resistencia en b4 y d4. ¿Qué pasa?', ['Queda en corto: la corriente la ignora', 'Funciona normal', 'Se suma dos veces'], 'Los dos agujeros ya están unidos por dentro, así que la corriente no pasa por la resistencia.']] },
  { id: '2.2', t: 'Tu primer LED', min: 45,
    meta: 'Encender un LED sin quemarlo y saber por qué funciona.',
    teoria: `<p>Un LED es un diodo que da luz: deja pasar la corriente en <strong>un solo sentido</strong>. La pata larga es el ánodo (+). La corta es el cátodo (−) y del lado de esa pata el borde del LED es plano.</p>
<p>El LED se queda con un voltaje casi fijo: cerca de <strong>2 V</strong> si es rojo o amarillo. Si lo conectas directo a 5 V, nada limita la corriente y se quema. Para eso va la resistencia, que se queda con lo que sobra:</p>
<p class="formula">R = (5 V − 2 V) ÷ corriente</p>
<p>Para 10 mA: 3 ÷ 0,010 = 300 Ω. Con 1 kΩ pasan 3 mA y se ve bien. <strong>Todo LED suelto lleva resistencia</strong>, sin excepción.</p>`,
    video: V('iTnboPlnvSI', 'Cómo encender un LED en protoboard desde cero'),
    mats: ['Arduino solo como fuente de 5 V', 'Protoboard', '1 LED rojo', '1 resistencia de 220 Ω a 1 kΩ', '4 cables', 'Multímetro'],
    figs: [{ pie: 'La corriente sale de 5V, cruza la resistencia, cruza el LED y vuelve a GND.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['5V', 'GND'] }, partes: [{ t: 'r', a: 'b10', b: 'b15' }, { t: 'led', a: 'c15', k: 'c16' }], cables: [['U:5V', '+5', 'rojo'], ['U:GND', '-20', 'negro'], ['+10', 'a10', 'rojo'], ['a16', '-16', 'negro']] } }],
    pasos: ['USB desconectado. Lleva 5V al riel + y GND al riel −.', 'Pon la resistencia de b10 a b15.', 'Pon el LED: pata larga en c15, pata corta en c16.', 'Cierra el camino: riel + a a10, y a16 a riel −.', 'Sigue el recorrido con el dedo, de + a −. Si no se corta, conecta el USB.', 'Mide el voltaje del LED y el de la resistencia. Súmalos.', 'Calcula la corriente con lo que mediste en la resistencia.', 'Desconecta, voltea el LED y prueba otra vez.'],
    ves: 'El LED enciende. En él mides cerca de 2 V y el resto cae en la resistencia. Al voltearlo se apaga, sin dañarse.',
    falla: [['No enciende', 'Voltea el LED. Es la causa más común.'], ['Sigue sin encender', 'Mide 5 V en los rieles. Luego revisa que cada pata esté en la columna correcta.'], ['Enciende muy tenue', 'Tu resistencia es muy alta. Mira la nota de la lección 1.3.']],
    quiz: [['¿Para qué va la resistencia junto al LED?', ['Para limitar la corriente', 'Para darle más brillo', 'Para guardar energía'], 'Sin ella el LED deja pasar demasiada corriente y se quema.'],
      ['¿Cuál es la pata positiva del LED?', ['La larga', 'La corta', 'Cualquiera'], 'Larga = ánodo = +.'],
      ['LED de 2 V, fuente de 5 V, resistencia de 300 Ω. ¿Corriente?', ['10 mA', '16,7 mA', '6,7 mA'], 'En la resistencia quedan 3 V: 3 ÷ 300 = 0,01 A.']] },
  { id: '2.3', t: 'En serie y en paralelo', min: 50,
    meta: 'Predecir qué cambia según cómo conectes dos LEDs.',
    teoria: `<p><strong>En serie</strong> las piezas van en fila: hay un solo camino. La corriente es la misma en todas y el voltaje se reparte. Si una se desconecta, se apagan todas.</p>
<p><strong>En paralelo</strong> cada pieza tiene su propio camino. Todas reciben el mismo voltaje y la corriente total es la suma. Si una se daña, las demás siguen. Así están conectados los bombillos de tu casa.</p>
<p>Dos LEDs rojos en serie necesitan unos 2 + 2 = 4 V. Con 5 V queda solo 1 V para la resistencia, así que brillan menos. Tres en serie pedirían 6 V: no encienden.</p>`,
    video: V('KO4hyfUgriA', 'Cuál es la diferencia entre circuito en serie y paralelo'),
    mats: ['Montaje de la lección 2.2', '2 LEDs rojos', '2 resistencias iguales', 'Cables', 'Multímetro'],
    figs: [{ pie: 'En serie: un solo camino.', d: { partes: [{ t: 'r', a: 'b5', b: 'b10' }, { t: 'led', a: 'c10', k: 'c11' }, { t: 'led', a: 'c15', k: 'c16' }], cables: [['+5', 'a5', 'rojo'], ['a11', 'a15', 'amarillo'], ['a16', '-16', 'negro']] } },
      { pie: 'En paralelo: cada LED con su propia resistencia.', d: { partes: [{ t: 'r', a: 'b5', b: 'b10' }, { t: 'led', a: 'c10', k: 'c11' }, { t: 'r', a: 'b17', b: 'b22' }, { t: 'led', a: 'c22', k: 'c23' }], cables: [['+5', 'a5', 'rojo'], ['a11', '-11', 'negro'], ['+17', 'a17', 'rojo'], ['a23', '-23', 'negro']] } }],
    pasos: ['Arma el circuito en serie (los rieles siguen conectados a 5V y GND). Mira el brillo.', 'Mide el voltaje de cada LED y el de la resistencia.', 'Saca un LED. ¿Qué pasa con el otro?', 'Desconecta y arma el circuito en paralelo.', 'Compara el brillo y mide cada LED.', 'Saca un LED. ¿Y ahora?', 'Escribe en tu bitácora una regla de una frase para cada tipo.'],
    ves: 'En serie brillan menos y se apagan juntos. En paralelo brillan igual que uno solo y son independientes.',
    falla: [['En serie no encienden', 'Revisa que ambos apunten al mismo lado: larga hacia +. Usa dos rojos; el verde puede pedir más voltaje.'], ['En paralelo solo enciende uno', 'Prueba el otro con su resistencia por separado y busca la pata mal puesta.']],
    quiz: [['En serie se daña un LED y queda abierto. ¿Qué pasa con el otro?', ['Se apaga', 'Sigue igual', 'Brilla más'], 'Había un solo camino y se cortó.'],
      ['¿Cómo están conectados los bombillos de una casa?', ['En paralelo', 'En serie', 'En cortocircuito'], 'Por eso puedes apagar uno sin apagar los demás.'],
      ['En paralelo, la corriente total es…', ['La suma de cada camino', 'La misma que en un camino', 'Siempre cero'], 'Cada camino pide su parte.']] },
  { id: '2.4', t: 'Botones', min: 40,
    meta: 'Controlar un circuito con la mano y entender las cuatro patas del botón.',
    teoria: `<p>Un botón cierra el camino mientras lo oprimes. Tiene <strong>cuatro patas pero solo dos contactos</strong>: van unidas por parejas. En la protoboard, montado sobre el canal, las dos patas de una misma columna están siempre unidas. Al oprimir, se unen las dos columnas.</p>
<p>El error más común es conectar las dos patas que ya están unidas: el LED queda encendido siempre. Por eso primero se mide y luego se conecta.</p>`,
    video: V('AD5PjOB9NNg', 'Botón pulsador, resistencia pull up y pull down'),
    mats: ['1 botón', '1 LED', '1 resistencia', 'Cables', 'Multímetro'],
    figs: [{ pie: 'El botón queda montado sobre el canal del medio. Si el tuyo es pequeño, sus patas irán en e y f.', d: { partes: [{ t: 'btn', c: 5 }, { t: 'r', a: 'b7', b: 'b12' }, { t: 'led', a: 'c12', k: 'c13' }], cables: [['+5', 'a5', 'rojo'], ['a13', '-13', 'negro']] } }],
    pasos: ['Con el botón suelto, mide continuidad entre todas las parejas de patas. Dibuja cuáles están unidas siempre.', 'Mide otra vez oprimiendo. ¿Qué cambió?', 'Monta el botón sobre el canal como en el diagrama.', 'Completa el circuito y conecta el USB.', 'Oprime y suelta. Luego mide el voltaje entre a7 y el riel − en los dos casos.', 'Pon el botón después del LED, entre el LED y el riel −. ¿Sigue funcionando? Explica por qué.'],
    ves: 'El LED enciende solo mientras oprimes. Y funciona igual antes o después del LED, porque es un solo camino.',
    falla: [['Está siempre encendido', 'Usaste dos patas que ya están unidas. Gira el botón un cuarto de vuelta.'], ['El botón se sale', 'Endereza las patas con el alicate y presiona parejo.']],
    quiz: [['¿Cuántos contactos distintos tiene un botón de cuatro patas?', ['Dos', 'Cuatro', 'Uno'], 'Las patas van unidas por parejas.'],
      ['El LED queda encendido sin oprimir. ¿Qué pasó?', ['Conecté dos patas que siempre están unidas', 'El LED está al revés', 'Falta voltaje'], 'Gira el botón un cuarto de vuelta.']] },
  { id: '2.5', t: 'El potenciómetro', min: 45,
    meta: 'Repartir un voltaje a tu gusto girando una perilla.',
    teoria: `<p>El potenciómetro es una resistencia con tres patas. Entre las dos de los extremos el valor es fijo. La del centro, el <strong>cursor</strong>, se desliza sobre ella al girar la perilla.</p>
<p>Si conectas un extremo a 5 V y el otro a GND, en el centro obtienes <strong>cualquier voltaje entre 0 y 5</strong>. Es un <strong>divisor de voltaje</strong>, la misma idea de las dos resistencias de la lección 1.4. Con esto funcionan los controles de volumen y las palancas de los controles de juego.</p>`,
    video: V('Pw80VsOQoow', 'Cómo funciona un potenciómetro', 'Neheyler Mecatrónico'),
    mats: ['1 potenciómetro', '1 LED', '1 resistencia', 'Cables', 'Multímetro'],
    figs: [{ pie: 'Extremos a + y −. El centro alimenta el LED a través de su resistencia.', d: { partes: [{ t: 'pot', c: 4 }, { t: 'r', a: 'b6', b: 'b14' }, { t: 'led', a: 'c14', k: 'c15' }], cables: [['+4', 'a4', 'rojo'], ['a8', '-8', 'negro'], ['a15', '-15', 'negro']] } }],
    pasos: ['Mide el potenciómetro suelto en Ω: primero entre los dos extremos, luego entre un extremo y el centro mientras giras.', 'Móntalo en la protoboard. Aún no pongas el LED.', 'Conecta el USB y mide entre el centro (columna 6) y el riel − mientras giras.', 'Déjalo lo más cerca que puedas de 2,50 V.', 'Desconecta, agrega la resistencia y el LED, y conecta de nuevo.', 'Gira despacio y mide en qué voltaje empieza a encender el LED.'],
    ves: 'El voltaje sube y baja suave entre 0 y 5 V. El LED no enciende hasta que el centro pasa de unos 1,6 a 1,8 V.',
    falla: [['El voltaje no cambia', 'Tienes el cable en un extremo y no en el centro.'], ['Las patas no entran', 'Endereza las patas con el alicate, con cuidado de no partirlas.']],
    quiz: [['Perilla en la mitad, con 5 V y GND en los extremos. ¿Cuánto hay en el centro?', ['Cerca de 2,5 V', '5 V', '0 V'], 'Reparte el voltaje por la mitad.'],
      ['¿Por qué el LED no enciende con 1 V?', ['Necesita cerca de 2 V para dejar pasar corriente', 'Está al revés', 'La resistencia se quemó'], 'Por debajo de ese voltaje casi no conduce.']] }],
  reto: { t: 'Lámpara con interruptor y brillo', d: 'Diseña un circuito sin mirar los diagramas.', c: ['Un botón la enciende', 'El potenciómetro cambia el brillo', 'Un segundo LED siempre encendido indica que hay energía', 'Dibujé el circuito antes de armarlo'] } },

{ id: 3, nombre: 'Soldadura', icono: 'cautin',
  resumen: 'Del primer punto de estaño a soldar pines en una placa.',
  lecciones: [
  { id: '3.1', t: 'Encender y cuidar el cautín', min: 60, adulto: 1,
    meta: 'Preparar un puesto seguro y dejar la punta brillante.',
    teoria: `<p>Soldar es unir dos metales con un tercero que se derrite: el estaño. Lo importante es que <strong>se calientan las piezas, no el estaño</strong>. Si las piezas están calientes, el estaño fluye solo hacia ellas.</p>
<dl><dt>El estaño</dt><dd>Es un alambre que por dentro suele traer <strong>flux</strong> (resina), que limpia el metal al calentarse. El humo que ves es del flux: no lo respires.</dd>
<dt>La temperatura</dt><dd>Si el cautín se puede regular, empieza en 330 a 350 °C. Más caliente no es mejor: quema el flux y levanta las pistas.</dd>
<dt>Estañar la punta</dt><dd>Cubrirla con una capa fina de estaño. Una punta negra y seca no pasa el calor; una brillante, sí.</dd></dl>
<p class="aviso">La etiqueta de tu estaño no dice de qué está hecho. Trátalo como si tuviera <strong>plomo</strong>: no comas mientras trabajas, no te toques la boca y lávate las manos con jabón al terminar.</p>`,
    video: V('nGmSMP7sTUw', 'Cómo soldar con cautín y estaño: trucos y consejos', 'Tecnocom Ingeniería'),
    mats: ['Cautín y soporte', 'Esponja húmeda, no empapada', 'Estaño', 'Gafas de seguridad', 'Ventana abierta o ventilador que aleje el humo', 'Tapete'],
    pasos: ['Pon el soporte del lado de tu mano hábil y pasa el cable por donde no lo vayas a halar.', 'Humedece la esponja y escúrrela.', 'Gafas puestas, cabello recogido, ventana abierta. Avísale a tu papá y conecta el cautín.', 'Espera a que caliente. Toca la punta con estaño: si se derrite al instante, está lista.', 'Limpia la punta en la esponja con una pasada y ponle estaño nuevo enseguida.', 'Repite limpiar y estañar cinco veces hasta que quede brillante.', 'Practica devolverlo al soporte sin mirar otra cosa. Nunca se deja sobre la mesa.', 'Al terminar: punta estañada, cautín desconectado y manos lavadas. Espera a que enfríe antes de guardarlo.'],
    ves: 'Una punta plateada y brillante a la que el estaño se pega parejo.',
    falla: [['El estaño hace bolitas y no se pega a la punta', 'Está oxidada. Limpia y estaña varias veces seguidas. No la lijes: se daña el recubrimiento.'], ['Me quemé', 'Agua corriente fresca, no helada, por 20 minutos. Sin cremas ni hielo. Si sale ampolla grande o es en la cara, atención médica.']],
    quiz: [['¿Qué se calienta al soldar?', ['Las piezas que se van a unir', 'Solo el estaño', 'El tapete'], 'El estaño fluye hacia el metal caliente.'],
      ['¿Por qué se deja la punta estañada?', ['Para que no se oxide y pase bien el calor', 'Para ahorrar estaño', 'Para que enfríe más rápido'], 'El estaño la protege del aire.'],
      ['¿Dónde va el cautín cuando no lo usas?', ['En el soporte, siempre', 'Sobre el tapete de silicona', 'En la mano'], 'El tapete aguanta calor, pero el cautín puede rodar.']] },
  { id: '3.2', t: 'Unir cables', min: 60, adulto: 1,
    meta: 'Hacer empalmes firmes y aislados.',
    teoria: `<p>Una buena unión empieza antes del cautín: los cables se pelan, se retuercen y quedan firmes <strong>sin estaño</strong>. El estaño conecta; no es pegante.</p>
<p>El orden siempre es el mismo:</p>
<ol><li>Apoya la punta del cautín en el cobre, por debajo.</li><li>Cuenta dos segundos.</li><li>Acerca el estaño al <strong>cobre</strong>, no a la punta.</li><li>Retira el estaño, después el cautín.</li><li>No muevas nada hasta que enfríe.</li></ol>
<p>Una soldadura buena se ve brillante, lisa y deja adivinar la forma de los hilos. Una <strong>soldadura fría</strong> se ve opaca, granulada o como una bola encima.</p>`,
    video: V('o5gap3xzRR4', 'Cómo soldar cables con estaño', 'SupereFix'),
    mats: ['Cautín listo', 'Cable delgado sobrante: de audífonos o cargadores viejos, desconectados', 'Tercera mano con pinzas', 'Cinta Kapton o termoencogible', 'Multímetro'],
    pasos: ['Corta seis pedazos de cable de 8 cm y pela 1 cm en cada punta.', 'Retuerce los hilos de cada punta con los dedos.', 'Estaña una punta suelta: calienta, acerca el estaño y mira cómo se mete entre los hilos.', 'Cruza dos cables en X y retuércelos entre sí. Sujétalos con la tercera mano.', 'Suelda la unión con el orden de cinco pasos.', 'Cuando enfríe, hala con firmeza. Debe aguantar.', 'Mide continuidad de punta a punta.', 'Aísla con Kapton. Haz tres empalmes y compara el primero con el último.'],
    ves: 'Empalmes delgados, brillantes, que pitan en continuidad y no se sueltan al halar.',
    falla: [['Queda una bola de estaño', 'Usaste demasiado o el cobre no estaba caliente. Calienta de nuevo y deja que fluya.'], ['El plástico se derrite', 'Mucho tiempo de calor. Estaña la punta del cautín y suelda más rápido.'], ['El estaño no se pega al cable de audífonos', 'Esos hilos tienen esmalte. Quémalo con la punta estañada unos segundos, con buena ventilación.']],
    quiz: [['¿Dónde se acerca el estaño?', ['Al cobre caliente', 'A la punta del cautín, para que gotee', 'Al plástico'], 'Si el cobre lo derrite, está a la temperatura correcta.'],
      ['Una unión opaca y granulada es…', ['Una soldadura fría: hay que recalentarla', 'Una soldadura perfecta', 'Un cable quemado'], 'Se movió al enfriar o le faltó calor.']] },
  { id: '3.3', t: 'Soldar pines en una placa', min: 60, adulto: 1,
    meta: 'Hacer puntos con forma de volcán en un circuito impreso.',
    teoria: `<p>En una placa se unen dos cosas: el <strong>pin</strong> y el <strong>pad</strong>, el anillo de cobre que lo rodea. Hay que calentar los dos a la vez, apoyando la punta en la esquina donde se tocan.</p>
<p>La forma correcta es un <strong>volcán pequeño</strong>: falda cóncava que cubre todo el pad y punta del pin visible. Si parece una bola, sobra estaño o faltó calor en el pad. Si se ve el agujero, falta estaño.</p>
<p>Cada punto toma de 2 a 4 segundos. Si te pasas, el calor despega el cobre de la placa.</p>
<p>Vas a usar la plaquita verde adaptadora SOP8/SOP16 de tu kit y las tiras de pines que vinieron con ella. Es una pieza útil: la volverás a usar en el nivel 8.</p>`,
    juego: 'juntas',
    video: V('tLUTH3A8LXE', 'Cómo soldar headers a placas con cautín'),
    mats: ['Placa verde adaptadora', 'Tiras de pines', 'Cautín, estaño fino', 'Protoboard vieja o tercera mano, para sostener', 'Multímetro'],
    pasos: ['Practica primero: suelda diez puntos sobre pads de la placa vieja de tableta. Está para eso.', 'Mete los pines en la placa verde y comprueba que queden derechos. Puedes clavar el lado largo en la protoboard para sostenerlos.', 'Suelda solo un pin de una esquina.', 'Mira de lado. Si quedó torcido, recalienta ese punto y endereza. Todavía es fácil.', 'Suelda la esquina opuesta y luego los demás, con pausas para que la protoboard no se caliente.', 'Revisa cada punto con la cámara del celular en zoom.', 'Mide continuidad entre pines vecinos: no debe pitar.', 'Mide entre cada pin y su pad del otro lado: sí debe pitar.'],
    ves: 'Pines derechos, volcanes brillantes y ningún corto entre vecinos.',
    falla: [['Dos pines quedaron unidos (puente)', 'Limpia la punta, ponla entre los dos y arrastra hacia afuera: el estaño sobrante se va con ella.'], ['El estaño se queda en el pin y no toca el pad', 'Apoya la punta de modo que toque ambos.']],
    quiz: [['¿Qué forma tiene una buena soldadura de pin?', ['Volcán con falda cóncava', 'Bola redonda', 'Capa plana que tapa dos pines'], 'La falda muestra que el estaño mojó el pad y el pin.'],
      ['¿Por qué se suelda primero un solo pin?', ['Para poder corregir si quedó torcido', 'Para ahorrar estaño', 'Porque los demás se sueldan solos'], 'Con uno puedes mover la pieza; con ocho, ya no.'],
      ['Mides continuidad entre dos pines vecinos y pita. En esta placa eso es…', ['Un puente: hay que corregirlo', 'Correcto', 'Falta de estaño'], 'Hay estaño uniendo lo que debe estar separado.']] },
  { id: '3.4', t: 'Desoldar y rescatar piezas', min: 60, adulto: 1,
    meta: 'Quitar componentes sin romper la placa.',
    teoria: `<p>Quitar es más difícil que poner. Tienes que derretir todas las patas al tiempo o sacar el estaño de cada una.</p>
<dl><dt>Malla desoldadora</dt><dd>Trenza de cobre que chupa el estaño. Se pone la malla sobre el punto y el cautín encima de la malla.</dd>
<dt>Bomba extractora</dt><dd>Un émbolo con resorte. Derrites, acercas la boquilla y disparas.</dd>
<dt>Estaño nuevo</dt><dd>Suena raro, pero agregar estaño fresco ayuda: trae flux y baja la temperatura de fusión del viejo.</dd></dl>
<p>Practicas en la placa azul de tableta. No tiene arreglo y tiene decenas de puntos para equivocarse.</p>`,
    video: V('652RxhjcnqI', 'Cómo se usa la malla desoldadora', 'Raul'),
    mats: ['Placa de tableta vieja, sin batería', 'Cautín, estaño', 'Malla o bomba, si tienes', 'Pinzas ESD', 'Cinta Kapton'],
    pasos: ['Confirma que la placa no tenga batería ni cable conectado.', 'Protege con Kapton lo que esté cerca y no quieras calentar.', 'Desuelda los cables rojo y negro: calienta el punto y retira el cable con la pinza.', 'Busca un condensador o resistencia de dos terminales. Pon bastante estaño fresco en ambos lados.', 'Alterna la punta entre los dos lados, rápido, hasta que la pieza se suelte. Retírala con la pinza ESD-15.', 'Limpia los pads con la malla hasta que queden planos.', 'Repite con cinco piezas y guárdalas pegadas en cinta con su nombre.'],
    ves: 'Pads limpios y planos, sin cobre levantado.',
    falla: [['Se levantó el pad', 'Demasiado calor o halaste antes de tiempo. En esta placa no importa: ya sabes dónde está el límite.'], ['La malla no chupa', 'Usa un pedazo limpio y estaña la punta. El cobre oxidado no absorbe.'], ['La malla se quedó pegada', 'No hales. Caliéntala otra vez y levanta malla y cautín juntos.']],
    quiz: [['¿Por qué agregar estaño nuevo ayuda a desoldar?', ['Trae flux y ayuda a derretir el viejo', 'Hace más fuerte la unión', 'Enfría la placa'], 'También reparte mejor el calor entre los terminales.'],
      ['¿Qué haces antes de tocar una placa vieja con el cautín?', ['Confirmar que no tenga batería', 'Conectarla al USB', 'Mojarla'], 'Con energía puede haber corto, y una batería con calor es peligrosa.']] }],
  reto: { t: 'Llavero con luz', d: 'Un LED soldado de forma permanente.', c: ['LED y resistencia soldados a dos cables, sin protoboard', 'Los puntos están aislados con Kapton', 'Enciende al conectarlo a 5V y GND del Arduino', 'Aguanta un halón firme'] } },

{ id: 4, nombre: 'Lógica digital', icono: 'puerta',
  resumen: 'Cómo un montón de interruptores termina pensando en ceros y unos.',
  lecciones: [
  { id: '4.1', t: 'Ceros y unos', min: 40,
    meta: 'Entender cómo un voltaje se convierte en información.',
    teoria: `<p>El potenciómetro da infinitos valores: eso es una señal <strong>analógica</strong>. Un botón da solo dos: oprimido o no. Eso es <strong>digital</strong>.</p>
<p>Los circuitos digitales se ponen de acuerdo en dos nombres: <strong>1</strong> (HIGH, alto), un voltaje cercano al de la fuente, y <strong>0</strong> (LOW, bajo), cercano a GND. Como hay espacio entre los dos, un poco de ruido no cambia el mensaje.</p>
<p>¿Y si un cable no está conectado a nada? Queda <strong>flotando</strong>: ni 1 ni 0, puede leerse cualquier cosa. Por eso se usa una resistencia <strong>pull-down</strong> (a GND) o <strong>pull-up</strong> (a +) que le da un valor por defecto.</p>`,
    video: V('yba4E2WSJok', 'Electrónica digital: compuertas lógicas'),
    mats: ['1 botón', '1 resistencia (ideal 10 kΩ, sirve la tuya)', 'Cables', 'Multímetro'],
    figs: [{ pie: 'Pull-down: sin oprimir, la resistencia mantiene la salida en 0. La salida se mide en la columna 7.', d: { partes: [{ t: 'btn', c: 5 }, { t: 'r', a: 'b7', b: 'b12' }], cables: [['+5', 'a5', 'rojo'], ['a12', '-12', 'negro']] } }],
    pasos: ['Arma el circuito con pull-down. Riel + a 5V y riel − a GND.', 'Mide el voltaje entre la columna 7 y el riel − sin oprimir. Ese es tu 0.', 'Oprime y mide. Ese es tu 1.', 'Cambia los papeles: resistencia hacia el riel + y botón hacia el riel −. Ahora es pull-up.', 'Mide otra vez. ¿Qué lee al oprimir?', 'Haz una tabla con las cuatro mediciones.'],
    ves: 'Pull-down: 0 V suelto y 5 V oprimido. Pull-up: justo al revés.',
    falla: [['Siempre marca 5 V', 'El botón está girado: usas dos patas que siempre están unidas.']],
    quiz: [['¿Qué es una entrada flotante?', ['Una que no está conectada ni a + ni a GND', 'Una que está en 1', 'Una con poco voltaje'], 'Su lectura es impredecible.'],
      ['Con pull-up, ¿qué se lee al oprimir un botón conectado a GND?', ['0', '1', '5'], 'El botón la conecta a GND: queda en bajo.'],
      ['¿Cuál es analógica?', ['La salida del potenciómetro', 'La salida del botón', 'Un interruptor de luz'], 'Puede tomar cualquier valor intermedio.']] },
  { id: '4.2', t: 'Y, O: tus primeras compuertas', min: 50,
    meta: 'Construir AND y OR con botones.',
    teoria: `<p>Una <strong>compuerta lógica</strong> recibe ceros y unos y responde con otro. Puedes construirlas con botones:</p>
<ul><li><strong>AND (Y)</strong>: la salida es 1 solo si A <em>y</em> B son 1. Son dos botones en <strong>serie</strong>.</li>
<li><strong>OR (O)</strong>: la salida es 1 si A <em>o</em> B, o ambos, son 1. Son dos botones en <strong>paralelo</strong>.</li></ul>
<p>La <strong>tabla de verdad</strong> es la lista completa de lo que hace una compuerta. Con dos entradas hay cuatro combinaciones: 00, 01, 10 y 11.</p>
<p>En Scratch ya usaste esto: los bloques verdes “y”, “o” y “no” son exactamente estas compuertas.</p>`,
    juego: 'compuertas',
    video: V('aUI7a4GyV9Y', 'Fundamentos de lógica digital: compuertas lógicas'),
    mats: ['2 botones', '1 LED', '1 resistencia', 'Cables'],
    figs: [{ pie: 'AND: un botón detrás del otro.', d: { partes: [{ t: 'btn', c: 3, n: 'A' }, { t: 'btn', c: 9, n: 'B', color: '#1D5FD1' }, { t: 'r', a: 'b11', b: 'b16' }, { t: 'led', a: 'c16', k: 'c17', color: 'verde' }], cables: [['+3', 'a3', 'rojo'], ['b5', 'b9', 'amarillo'], ['a17', '-17', 'negro']] } },
      { pie: 'OR: cada botón es un camino distinto hacia el LED.', d: { partes: [{ t: 'btn', c: 3, n: 'A' }, { t: 'btn', c: 9, n: 'B', color: '#1D5FD1' }, { t: 'r', a: 'b11', b: 'b16' }, { t: 'led', a: 'c16', k: 'c17', color: 'verde' }], cables: [['+3', 'a3', 'rojo'], ['+9', 'a9', 'rojo'], ['b5', 'c11', 'amarillo'], ['a17', '-17', 'negro']] } }],
    pasos: ['Escribe la tabla de verdad que esperas para AND, antes de armar.', 'Arma AND y prueba las cuatro combinaciones.', 'Compara con tu tabla y con el simulador.', 'Desconecta. Convierte el circuito en OR cambiando los cables según el segundo diagrama.', 'Prueba y llena su tabla.', 'Busca un ejemplo de cada una en tu casa.'],
    ves: 'AND enciende solo con los dos botones. OR enciende con cualquiera.',
    falla: [['AND enciende con un solo botón', 'Uno de los botones está girado y siempre conduce.'], ['OR solo responde a uno', 'Revisa el cable amarillo: une las salidas de los dos botones.']],
    quiz: [['A = 1, B = 0. ¿Qué da AND?', ['0', '1'], 'Necesita los dos en 1.'],
      ['Dos botones en paralelo forman una…', ['OR', 'AND', 'NOT'], 'Cualquiera de los dos cierra un camino.'],
      ['¿Cuántas filas tiene la tabla de verdad con 3 entradas?', ['8', '6', '3'], 'Cada entrada duplica las combinaciones: 2 × 2 × 2.']] },
  { id: '4.3', t: 'NO, y las compuertas combinadas', min: 50,
    meta: 'Construir NOT y descubrir NAND, NOR y XOR.',
    teoria: `<p><strong>NOT</strong> voltea: si entra 1, sale 0. Con un botón se logra dándole a la corriente un atajo: al oprimir, se va directo a GND y el LED se queda sin nada. La resistencia evita que ese atajo sea un cortocircuito.</p>
<p>Si pones NOT después de otra compuerta aparecen nuevas:</p>
<dl><dt>NAND</dt><dd>Lo contrario de AND. Con puras NAND se puede construir cualquier circuito digital, incluso un computador completo.</dd>
<dt>NOR</dt><dd>Lo contrario de OR.</dd>
<dt>XOR</dt><dd>1 solo si las entradas son <strong>distintas</strong>. Es la base para sumar en binario.</dd></dl>
<p>Dentro de un chip, los botones son <strong>transistores</strong>: interruptores microscópicos que se activan con voltaje en vez de un dedo. El procesador de tu ESP32 tiene muchísimos.</p>`,
    juego: 'compuertas',
    video: V('2f04Y2Bh9Zs', 'Compuerta lógica NAND: funcionamiento y tabla de verdad'),
    mats: ['2 botones', '1 LED', '1 resistencia', 'Cables'],
    figs: [{ pie: 'NOT: al oprimir, la corriente toma el atajo a GND y el LED se apaga.', d: { partes: [{ t: 'r', a: 'b4', b: 'b9' }, { t: 'led', a: 'c9', k: 'c10', color: 'amarillo' }, { t: 'btn', c: 15 }], cables: [['+4', 'a4', 'rojo'], ['a10', '-10', 'negro'], ['a9', 'a15', 'amarillo'], ['a17', '-17', 'negro']] } }],
    pasos: ['Arma NOT y comprueba: suelto enciende, oprimido apaga.', 'Con lo que sabes de Ohm, calcula cuánta corriente pasa por la resistencia al oprimir (5 ÷ R). ¿Es segura?', 'Ahora diseña NAND: necesitas que el atajo exista solo cuando A y B estén oprimidos. Dibuja primero.', 'Ármala y llena su tabla.', 'Diseña NOR de la misma forma.', 'En el simulador, estudia XOR. ¿Dónde has visto en una casa una luz que se comporte así?'],
    ves: 'NAND: botones en serie dentro del atajo. NOR: botones en paralelo dentro del atajo. Y XOR se comporta como la luz de una escalera con interruptor arriba y abajo.',
    falla: [['El LED no se apaga del todo', 'Revisa que el botón llegue bien al riel −.'], ['El Arduino se apaga al oprimir', 'Hiciste un corto. Desconecta: falta la resistencia en el camino.']],
    quiz: [['A = 1, B = 1. ¿Qué da XOR?', ['0', '1'], 'XOR pide entradas distintas.'],
      ['¿Qué tiene de especial NAND?', ['Con ella se puede construir cualquier otra compuerta', 'Es la única que usa botones', 'No necesita energía'], 'Por eso se le llama compuerta universal.'],
      ['Dentro de un chip, ¿qué hace el papel de los botones?', ['Los transistores', 'Las resistencias', 'Los LEDs'], 'Son interruptores que se controlan con voltaje.']] },
  { id: '4.4', t: 'Contar en binario', min: 45,
    meta: 'Escribir y leer números con cuatro LEDs.',
    teoria: `<p>Nosotros contamos con diez símbolos. Un circuito solo tiene dos, y le bastan. Cada posición vale el doble de la anterior: <strong>8, 4, 2, 1</strong>.</p>
<p>Para leer 1011, suma los valores donde hay un 1: 8 + 2 + 1 = <strong>11</strong>. Para escribir 6: cabe el 4, sobran 2, cabe el 2 → 0110.</p>
<p>Cada cifra es un <strong>bit</strong>. Con 4 bits cuentas de 0 a 15. Con 8 bits, que son un <strong>byte</strong>, de 0 a 255. Ese 255 lo vas a volver a ver en Arduino.</p>`,
    juego: 'binario',
    video: V('No_jFYdw4T8', 'Sistema binario, explicación básica', 'El Mundo Del Aprendiz'),
    mats: ['4 LEDs', '4 resistencias', 'Cables', 'Protoboard'],
    figs: [{ pie: 'Cuatro bits. El cable rojo de cada LED es su interruptor: puesto es 1, quitado es 0. Aquí se ve 1111.', d: { partes: [3, 10, 17, 24].flatMap(c => [{ t: 'r', a: 'b' + c, b: 'b' + (c + 3) }, { t: 'led', a: 'c' + (c + 3), k: 'c' + (c + 4) }]), cables: [3, 10, 17, 24].flatMap(c => [['+' + c, 'a' + c, 'rojo'], ['a' + (c + 4), '-' + (c + 4), 'negro']]) } }],
    pasos: ['En el contador de arriba, forma tu edad.', 'Arma los cuatro LEDs. Rotúlalos de izquierda a derecha: 8, 4, 2, 1.', 'Escribe 5 quitando y poniendo los cables rojos.', 'Escribe 10 y 13.', 'Que alguien te muestre un número en los LEDs y tú lo digas.', 'Cuenta de 0 a 15 moviendo cables. Fíjate en el ritmo del LED del 1.'],
    ves: 'El LED del 1 cambia en cada número, el del 2 cada dos, el del 4 cada cuatro. En el nivel 5 el Arduino lo hará solo.',
    falla: [['Un LED no enciende', 'Intercámbialo por uno que sí. Así sabes si el problema es el LED o su lugar.']],
    quiz: [['¿Cuánto es 1010 en decimal?', ['10', '12', '5'], '8 + 2 = 10.'],
      ['¿Cómo se escribe 7 en binario con 4 bits?', ['0111', '1000', '0110'], '4 + 2 + 1 = 7.'],
      ['¿Hasta qué número cuentas con 8 bits?', ['255', '256', '88'], 'Son 256 combinaciones, pero la primera es el 0.']] }],
  reto: { t: 'La caja fuerte', d: 'Un circuito con tres botones que enciende el LED solo con la combinación correcta.', c: ['Escribí la tabla de verdad de 8 filas', 'Enciende solo oprimiendo A y B, sin oprimir C', 'Usé la idea de AND y la de NOT en el mismo circuito', 'Alguien intentó abrirla y no pudo'] } }
];
