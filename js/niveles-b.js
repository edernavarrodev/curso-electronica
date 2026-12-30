/* Contenido del curso, niveles 5 a 9. `codigo` es una lista de {n: nombre, c: código}. */
const R = String.raw;
NIVELES.push(
{ id: 5, nombre: 'Arduino', icono: 'uno',
  resumen: 'De los bloques de Scratch al código que mueve cosas reales.',
  lecciones: [
  { id: '5.1', t: 'Del bloque al código', min: 60,
    meta: 'Instalar Arduino IDE y hacer parpadear un LED.',
    teoria: `<p>El Arduino UNO tiene un <strong>microcontrolador</strong>: un computador diminuto en un solo chip que repite un programa mientras tenga energía. Tú ya sabes programar en Scratch, así que esto es una traducción:</p>
<table><thead><tr><th>En Scratch</th><th>En Arduino</th></tr></thead><tbody>
<tr><td>Al hacer clic en la bandera verde</td><td><code>void setup() { }</code></td></tr>
<tr><td>Por siempre</td><td><code>void loop() { }</code></td></tr>
<tr><td>Esperar 1 segundo</td><td><code>delay(1000);</code></td></tr>
<tr><td>Dar a mi variable el valor 5</td><td><code>int miVariable = 5;</code></td></tr>
<tr><td>Decir “hola”</td><td><code>Serial.println("hola");</code></td></tr></tbody></table>
<p>Las diferencias: cada orden termina en <strong>punto y coma</strong>, las llaves <code>{ }</code> hacen de “boca” del bloque, y mayúsculas y minúsculas importan. <code>pinMode</code> no es lo mismo que <code>pinmode</code>.</p>
<p>Los pines digitales dan 5 V o 0 V. Cada uno entrega sin problema hasta unos <strong>20 mA</strong>: alcanza para un LED con resistencia, no para un motor.</p>`,
    video: V('jv9PCuJtRyk', 'Cómo programar un Arduino desde cero', 'RobotrónMX'),
    mats: ['Arduino UNO y cable USB', 'Computador', 'LED, resistencia, protoboard y cables'],
    figs: [{ pie: 'Ahora el LED lo maneja el pin 13, no el riel.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['13', 'GND'] }, partes: [{ t: 'r', a: 'b10', b: 'b15' }, { t: 'led', a: 'c15', k: 'c16' }], cables: [['U:13', 'a10', 'verde'], ['a16', 'U:GND', 'negro']] } }],
    codigo: [{ n: 'parpadeo.ino', c: R`const int LED = 13;        // el pin donde está el LED

void setup() {             // bandera verde: corre una vez
  pinMode(LED, OUTPUT);    // el pin va a sacar energía
}

void loop() {              // por siempre
  digitalWrite(LED, HIGH); // encender (5 V)
  delay(500);              // esperar medio segundo
  digitalWrite(LED, LOW);  // apagar (0 V)
  delay(500);
}` }],
    pasos: ['Con tu papá, descarga Arduino IDE desde la página oficial, arduino.cc, e instálalo.', 'Conecta el UNO. En el menú Herramientas elige Placa: Arduino Uno, y el Puerto que aparezca al conectarlo.', 'Copia el programa y oprime Subir (la flecha).', 'Mira el LED pequeño marcado L de la placa: también está en el pin 13.', 'Desconecta, arma el circuito y vuelve a conectar.', 'Cambia los dos 500 por 100, sube y compara.', 'Haz que diga SOS en clave morse: tres cortos, tres largos, tres cortos.'],
    ves: 'El LED de la placa y el tuyo parpadean juntos.',
    falla: [['No aparece el puerto', 'Tu UNO parece ser de los que usan el chip CH340. En algunos computadores hay que instalar su controlador, desde la página del fabricante, WCH. Prueba también otro cable USB.'], ['Error: expected “;”', 'Falta un punto y coma, casi siempre en la línea anterior a la que señala.'], ['avrdude: not in sync', 'Revisa que la placa y el puerto elegidos sean los correctos.']],
    quiz: [['¿Qué parte se repite siempre?', ['loop()', 'setup()', 'delay()'], 'Es el “por siempre” de Scratch.'],
      ['¿Cuánto espera delay(2000)?', ['2 segundos', '2000 segundos', '20 segundos'], 'Está en milisegundos.'],
      ['¿Qué hace HIGH en un pin de salida del UNO?', ['Lo pone en 5 V', 'Lo pone en GND', 'Lo apaga'], 'Es el 1 lógico del nivel 4.']] },
  { id: '5.2', t: 'Semáforo', min: 50,
    meta: 'Controlar varias salidas en secuencia.',
    teoria: `<p>Un programa es una <strong>secuencia</strong>: el orden importa. Un semáforo es perfecto para practicar, porque cada momento es un <strong>estado</strong> con luces y duración definidas.</p>
<p>Para no repetir líneas se crean <strong>funciones</strong>. En Scratch se llaman “Mis bloques”: le pones nombre a un grupo de órdenes y lo usas las veces que quieras, con datos distintos.</p>`,
    video: V('-HGujh1Eglg', 'Robótica desde cero con Arduino: LED y semáforo'),
    mats: ['LED rojo, amarillo y verde', '3 resistencias', 'Protoboard y cables'],
    figs: [{ pie: 'Tres LEDs, cada uno con su resistencia. Los tres vuelven al mismo riel −.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['GND', '11', '10', '9'] }, partes: [{ t: 'r', a: 'b4', b: 'b8' }, { t: 'led', a: 'c8', k: 'c9', color: 'rojo' }, { t: 'r', a: 'b13', b: 'b17' }, { t: 'led', a: 'c17', k: 'c18', color: 'amarillo' }, { t: 'r', a: 'b22', b: 'b26' }, { t: 'led', a: 'c26', k: 'c27', color: 'verde' }], cables: [['U:GND', '-2', 'negro'], ['U:11', 'a4', 'rojo'], ['U:10', 'a13', 'amarillo'], ['U:9', 'a22', 'verde'], ['a9', '-9', 'negro'], ['a18', '-18', 'negro'], ['a27', '-27', 'negro']] } }],
    codigo: [{ n: 'semaforo.ino', c: R`const int ROJO = 11;
const int AMARILLO = 10;
const int VERDE = 9;

void setup() {
  pinMode(ROJO, OUTPUT);
  pinMode(AMARILLO, OUTPUT);
  pinMode(VERDE, OUTPUT);
}

// "Mi bloque": enciende un LED durante un tiempo y lo apaga
void luz(int pin, int tiempo) {
  digitalWrite(pin, HIGH);
  delay(tiempo);
  digitalWrite(pin, LOW);
}

void loop() {
  luz(ROJO, 4000);
  luz(VERDE, 4000);
  luz(AMARILLO, 1000);
}` }],
    pasos: ['Arma los tres LEDs. Prueba cada uno llevando un momento su cable del pin al 5V.', 'Sube el programa y cronometra cada luz.', 'Cambia los tiempos.', 'Haz que el verde parpadee tres veces antes de pasar a amarillo.', 'Crea otra función, todoApagado(), y úsala al comienzo de loop().'],
    ves: 'La secuencia rojo, verde, amarillo, sin luces encimadas.',
    falla: [['Dos LEDs cambiados', 'Compara el número del pin en el código con el cable. Corrige el que sea más fácil.']],
    quiz: [['¿A qué se parece una función en Scratch?', ['A “Mis bloques”', 'A un disfraz', 'A un sonido'], 'Un grupo de órdenes con nombre.'],
      ['En luz(ROJO, 4000), ¿qué es 4000?', ['El tiempo en milisegundos', 'El pin', 'El brillo'], 'Es el segundo dato que recibe la función.']] },
  { id: '5.3', t: 'Leer un botón', min: 55,
    meta: 'Que el programa tome decisiones según una entrada.',
    teoria: `<p>Con <code>digitalRead(pin)</code> el Arduino lee si un pin está en 1 o en 0. En el nivel 4 usaste una resistencia para que la entrada no quedara flotando. El Arduino trae una por dentro y se activa con <code>INPUT_PULLUP</code>.</p>
<p>Consecuencia: la lectura queda <strong>al revés</strong>. Suelto es HIGH y oprimido es LOW.</p>
<table><thead><tr><th>En Scratch</th><th>En Arduino</th></tr></thead><tbody>
<tr><td>si … entonces … si no</td><td><code>if (…) { } else { }</code></td></tr>
<tr><td>¿A = B?</td><td><code>A == B</code> (doble igual)</td></tr>
<tr><td>y, o, no</td><td><code>&amp;&amp;</code>, <code>||</code>, <code>!</code></td></tr></tbody></table>
<p>Un solo <code>=</code> guarda un valor; el doble <code>==</code> pregunta. Confundirlos es el error más famoso de la programación.</p>
<p>Además, el metal del botón <strong>rebota</strong> unos milisegundos al oprimirlo y el Arduino alcanza a ver varios toques. Una pausa corta lo arregla.</p>`,
    video: V('pvetokUpfzQ', 'Pull-up y pull-down: ¿cuándo y por qué usar?', 'Bitwise Ar'),
    mats: ['1 botón', '1 LED', '1 resistencia', 'Cables'],
    figs: [{ pie: 'El botón va entre el pin 2 y GND. No necesita resistencia externa.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['2', 'GND', '13'] }, partes: [{ t: 'btn', c: 5 }, { t: 'r', a: 'b18', b: 'b23' }, { t: 'led', a: 'c23', k: 'c24' }], cables: [['U:2', 'a5', 'azul'], ['a7', '-7', 'negro'], ['U:GND', '-13', 'negro'], ['U:13', 'a18', 'verde'], ['a24', '-24', 'negro']] } }],
    codigo: [{ n: 'boton.ino', c: R`const int BOTON = 2;
const int LED = 13;

void setup() {
  pinMode(BOTON, INPUT_PULLUP);  // suelto = HIGH
  pinMode(LED, OUTPUT);
}

void loop() {
  if (digitalRead(BOTON) == LOW) {   // si está oprimido
    digitalWrite(LED, HIGH);
  } else {                           // si no
    digitalWrite(LED, LOW);
  }
}` }, { n: 'interruptor.ino', c: R`// Un toque enciende, otro toque apaga
const int BOTON = 2;
const int LED = 13;
bool encendido = false;     // recuerda el estado
int anterior = HIGH;        // lectura de la vuelta pasada

void setup() {
  pinMode(BOTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  int ahora = digitalRead(BOTON);
  if (anterior == HIGH && ahora == LOW) {  // justo al oprimir
    encendido = !encendido;                // cambia al contrario
    digitalWrite(LED, encendido);
  }
  anterior = ahora;
  delay(20);                               // espera a que no rebote
}` }],
    pasos: ['Arma el circuito y sube boton.ino.', 'Sube interruptor.ino. Oprime varias veces: un toque enciende, otro apaga.', 'Borra la línea delay(20), sube y oprime muchas veces. ¿Falla a veces? Eso es el rebote.', 'Agrega un segundo botón en el pin 3 y haz que el LED encienda solo con los dos (&&).', 'Cámbialo a ||. Acabas de hacer AND y OR sin mover un cable.'],
    ves: 'El primer programa enciende mientras oprimes. El segundo recuerda el estado.',
    falla: [['Funciona al revés', 'Con INPUT_PULLUP oprimido es LOW. Revisa la comparación.'], ['No responde', 'Revisa que el botón no esté girado y que un lado llegue a GND.']],
    quiz: [['Con INPUT_PULLUP y el botón oprimido, digitalRead da…', ['LOW', 'HIGH', '5'], 'El botón lo conecta a GND.'],
      ['¿Cuál pregunta si x vale 3?', ['x == 3', 'x = 3', 'x := 3'], 'Un solo = guardaría 3 en x.'],
      ['¿Qué es el rebote?', ['El contacto vibra y se leen varios toques', 'El LED se prende dos veces', 'La corriente se devuelve'], 'Dura unos milisegundos.']] },
  { id: '5.4', t: 'Señales analógicas y PWM', min: 55,
    meta: 'Leer una perilla y controlar el brillo de un LED.',
    teoria: `<p>Los pines <strong>A0 a A5</strong> miden voltaje: <code>analogRead</code> convierte 0 a 5 V en un número de <strong>0 a 1023</strong> (10 bits).</p>
<p>Para el brillo se usa un truco. El pin solo sabe dar 0 o 5 V, así que se enciende y apaga cientos de veces por segundo. Si pasa la mitad del tiempo encendido, tu ojo ve medio brillo. Eso es <strong>PWM</strong>, y funciona en los pines marcados con <strong>~</strong>: 3, 5, 6, 9, 10 y 11.</p>
<p><code>analogWrite</code> recibe de <strong>0 a 255</strong>: un byte, como en la lección 4.4. Con <code>map()</code> pasas de una escala a la otra.</p>`,
    juego: 'pwm',
    video: V('ArvU6pEiQdA', 'PWM con LED y potenciómetro', 'Bitwise Ar'),
    mats: ['Potenciómetro', 'LED y resistencia', 'Cables'],
    figs: [{ pie: 'El centro del potenciómetro va a A0. El LED va al pin 9.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['5V', 'A0', 'GND', '9'] }, partes: [{ t: 'pot', c: 5 }, { t: 'r', a: 'b18', b: 'b23' }, { t: 'led', a: 'c23', k: 'c24' }], cables: [['U:5V', 'a5', 'rojo'], ['U:A0', 'a7', 'amarillo'], ['a9', '-9', 'negro'], ['U:GND', '-15', 'negro'], ['U:9', 'a18', 'verde'], ['a24', '-24', 'negro']] } }],
    codigo: [{ n: 'perilla.ino', c: R`const int PERILLA = A0;
const int LED = 9;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);       // abre la conversación con el PC
}

void loop() {
  int lectura = analogRead(PERILLA);            // 0 a 1023
  int brillo = map(lectura, 0, 1023, 0, 255);   // 0 a 255
  analogWrite(LED, brillo);

  float voltios = lectura * 5.0 / 1023.0;
  Serial.print("Lectura: ");
  Serial.print(lectura);
  Serial.print("  Voltaje: ");
  Serial.println(voltios);
  delay(100);
}` }],
    pasos: ['Arma y sube el programa.', 'Abre el Monitor serie (la lupa) y elige 9600 baudios.', 'Gira la perilla y mira los números.', 'Mide con el multímetro el voltaje en A0 y compáralo con el que imprime. Acabas de construir un voltímetro.', 'Mide el voltaje del pin 9 a medio brillo. ¿Por qué da cerca de 2,5 V si solo hay 0 o 5?', 'Haz que el LED respire solo: sube de 0 a 255 y baja, con un for.'],
    ves: 'El brillo sigue a la perilla y el voltaje impreso se parece al del multímetro.',
    falla: [['Salen símbolos raros', 'El Monitor serie no está en 9600.'], ['El LED solo está encendido o apagado', 'Usaste un pin sin ~.']],
    quiz: [['Con el UNO, analogRead da 512. ¿Qué voltaje hay?', ['Cerca de 2,5 V', '5 V', '0,5 V'], 'Es la mitad de la escala.'],
      ['analogWrite(9, 64) deja el LED encendido…', ['Una cuarta parte del tiempo', 'La mitad del tiempo', 'Todo el tiempo'], '64 de 255 es cerca del 25 %.'],
      ['¿Qué pines hacen PWM en el UNO?', ['Los marcados con ~', 'Todos', 'Los A0 a A5'], 'Son 3, 5, 6, 9, 10 y 11.']] },
  { id: '5.5', t: 'Contador binario', min: 55,
    meta: 'Unir código y lógica digital en un solo proyecto.',
    teoria: `<p>En la lección 4.4 moviste cables para contar. Ahora lo hace el programa, con dos herramientas nuevas:</p>
<ul><li><strong>for</strong>: el “repetir” de Scratch, pero con una variable que cuenta las vueltas.</li>
<li><strong>Arreglo</strong>: una lista. <code>pines[0]</code> es el primer elemento, porque se cuenta desde cero.</li></ul>
<p><code>bitRead(n, i)</code> dice si el bit <em>i</em> del número <em>n</em> es 1 o 0. El Arduino ya guarda todo en binario por dentro; solo le pides que lo muestre.</p>`,
    video: V('c-hyLLdDt7I', 'Convertir de binario a decimal y viceversa, método fácil'),
    mats: ['4 LEDs', '4 resistencias', '1 botón', 'Cables'],
    figs: [{ pie: 'Los mismos cuatro LEDs de la lección 4.4. Los cables rojos ahora van a los pines 11, 10, 9 y 8.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['GND', '11', '10', '9', '8'] }, partes: [3, 10, 17, 24].flatMap(c => [{ t: 'r', a: 'b' + c, b: 'b' + (c + 3) }, { t: 'led', a: 'c' + (c + 3), k: 'c' + (c + 4) }]), cables: [['U:GND', '-1', 'negro'], ['U:11', 'a3', 'rojo'], ['U:10', 'a10', 'amarillo'], ['U:9', 'a17', 'verde'], ['U:8', 'a24', 'azul'], ['a7', '-7', 'negro'], ['a14', '-14', 'negro'], ['a21', '-21', 'negro'], ['a28', '-28', 'negro']] } }],
    codigo: [{ n: 'contador.ino', c: R`const int pines[4] = {8, 9, 10, 11};   // bit 0 (vale 1) ... bit 3 (vale 8)

void setup() {
  for (int i = 0; i < 4; i++) {
    pinMode(pines[i], OUTPUT);
  }
  Serial.begin(9600);
}

void mostrar(int n) {
  for (int i = 0; i < 4; i++) {
    digitalWrite(pines[i], bitRead(n, i));
  }
}

void loop() {
  for (int n = 0; n <= 15; n++) {
    mostrar(n);
    Serial.println(n);
    delay(700);
  }
}` }],
    pasos: ['Arma los LEDs y sube el programa.', 'Lee cada número en los LEDs y verifica en el Monitor serie.', 'Agrega un botón en el pin 2 y haz que cuente solo al oprimir. Usa lo de la lección 5.3.', 'Haz que al llegar a 15 parpadeen todos.', 'Convierte el proyecto en un dado: con random(1, 7) muestra un número al oprimir.'],
    ves: 'Los LEDs cuentan de 0 a 15 y vuelven a empezar.',
    falla: [['Cuenta en desorden', 'Los cables están cruzados: el pin 8 debe ir al LED del 1, a la derecha.'], ['El dado siempre da la misma secuencia', 'Pon randomSeed(analogRead(A0)); en setup(), con A0 sin conectar. Aquí la entrada flotante sirve de algo.']],
    quiz: [['En int pines[4] = {8, 9, 10, 11}, ¿cuánto vale pines[1]?', ['9', '8', '1'], 'Se cuenta desde cero.'],
      ['bitRead(5, 0) da…', ['1', '0', '5'], '5 es 0101: su último bit es 1.']] }],
  reto: { t: 'Juego de reflejos', d: 'El LED enciende en un momento al azar y hay que oprimir el botón lo más rápido posible.', c: ['Usa random() para el tiempo de espera', 'Mide la reacción con millis() y la muestra en el Monitor serie', 'Detecta si alguien hace trampa y oprime antes', 'Le gané a mi papá, o él me ganó y quedó registrado'] } },

{ id: 6, nombre: 'Sensores y pantalla', icono: 'oled',
  resumen: 'Haz que el Arduino sienta el mundo y te lo cuente.',
  lecciones: [
  { id: '6.1', t: 'Mezclar luz con el LED RGB', min: 40,
    meta: 'Crear cualquier color con tres valores.',
    teoria: `<p>Un LED RGB son tres LEDs en uno: rojo, verde y azul. Mezclándolos con PWM salen todos los demás. Cada punto de la pantalla de tu celular hace lo mismo.</p>
<p>Con 256 niveles por color hay 256 × 256 × 256, más de <strong>16 millones</strong> de combinaciones.</p>
<p>Tu módulo tiene los pines R, G, B y GND, y tres piezas pequeñas en la placa que parecen ser las resistencias. Por eso se puede conectar directo al Arduino. Lo vas a confirmar con el multímetro.</p>`,
    juego: 'rgb',
    video: V('wbswyGuNKQU', 'Conectar LED RGB en Arduino y variar intensidad por PWM'),
    mats: ['Módulo RGB', '4 cables macho-hembra', 'Multímetro'],
    figs: [{ pie: 'Conexión directa con cables macho-hembra.', d: { suelto: 1, tarjeta: { nombre: 'Arduino UNO', pins: ['9', '10', '11', 'GND'] }, modulos: [{ nombre: 'Módulo RGB', pins: ['R', 'G', 'B', 'GND'], color: '#27343D' }], cables: [['U:9', 'M:R', 'rojo'], ['U:10', 'M:G', 'verde'], ['U:11', 'M:B', 'azul'], ['U:GND', 'M:GND', 'negro']] } }],
    codigo: [{ n: 'rgb.ino', c: R`const int R_PIN = 9, G_PIN = 10, B_PIN = 11;

void color(int r, int g, int b) {
  analogWrite(R_PIN, r);
  analogWrite(G_PIN, g);
  analogWrite(B_PIN, b);
}

void setup() {
  pinMode(R_PIN, OUTPUT);
  pinMode(G_PIN, OUTPUT);
  pinMode(B_PIN, OUTPUT);
}

void loop() {
  color(255, 0, 0);     delay(800);   // rojo
  color(0, 255, 0);     delay(800);   // verde
  color(0, 0, 255);     delay(800);   // azul
  color(255, 80, 0);    delay(800);   // naranja
  color(120, 0, 255);   delay(800);   // morado
  color(255, 255, 255); delay(800);   // blanco
}` }],
    pasos: ['Mide en Ω los tres componentes pequeños del módulo. Si dan entre 100 y 1000 Ω, son las resistencias y puedes seguir. Si no, agrega una tuya en R, G y B.', 'Arma, sube y mira la secuencia.', 'Elige tres colores en el mezclador de arriba y ponlos en el código.', 'Haz que el color cambie suave, sin saltos, con un for.', 'Conecta el potenciómetro en A0 y úsalo para cambiar de color.'],
    ves: 'Seis colores en orden. El naranja y el blanco pueden verse distintos a la pantalla.',
    falla: [['Los colores salen cambiados', 'Lee las letras impresas en el módulo: a veces el orden es distinto.'], ['El blanco se ve azulado', 'Cada LED brilla distinto. Baja el valor del azul y del verde.']],
    quiz: [['¿Qué color da (255, 255, 0)?', ['Amarillo', 'Morado', 'Cian'], 'Rojo con verde, en luz, da amarillo.'],
      ['¿Por qué se usan pines con ~?', ['Porque necesitamos niveles intermedios', 'Porque dan más corriente', 'Porque son de colores'], 'Sin PWM solo habría 8 combinaciones.']] },
  { id: '6.2', t: 'Temperatura y humedad', min: 50,
    meta: 'Usar una librería para leer el sensor DHT11.',
    teoria: `<p>El sensor azul con rejilla parece ser un <strong>DHT11</strong>. Adentro tiene un chip que mide y envía el dato por un solo cable, como una ráfaga de ceros y unos. Descifrarla a mano es largo; por eso se usa una <strong>librería</strong>: código que alguien ya escribió y compartió.</p>
<p>Todo sensor tiene límites. El DHT11 se puede equivocar en unos 2 °C y 5 % de humedad, y necesita al menos un segundo entre lecturas. Conocer el error de tu instrumento es parte de medir bien.</p>`,
    video: V('2tdsg_K-oQQ', 'Temperatura y humedad ambiente con DHT22 o DHT11', 'Bitwise Ar'),
    mats: ['Módulo DHT11', '3 cables macho-hembra', 'Arduino'],
    figs: [{ pie: 'Guíate por las letras impresas en tu módulo: el orden de los pines cambia según el fabricante.', d: { suelto: 1, tarjeta: { nombre: 'Arduino UNO', pins: ['5V', '2', 'GND'] }, modulos: [{ nombre: 'DHT11', pins: ['VCC', 'DATA', 'GND'], color: '#1D5FD1' }], cables: [['U:5V', 'M:VCC', 'rojo'], ['U:2', 'M:DATA', 'amarillo'], ['U:GND', 'M:GND', 'negro']] } }],
    codigo: [{ n: 'clima.ino', c: R`#include <DHT.h>

DHT sensor(2, DHT11);      // pin 2, modelo DHT11

void setup() {
  Serial.begin(9600);
  sensor.begin();
}

void loop() {
  delay(2000);
  float t = sensor.readTemperature();
  float h = sensor.readHumidity();

  if (isnan(t) || isnan(h)) {          // no llegó un número
    Serial.println("No pude leer el sensor. Revisa los cables.");
    return;
  }
  Serial.print("Temperatura: ");
  Serial.print(t);
  Serial.print(" C   Humedad: ");
  Serial.print(h);
  Serial.println(" %");
}` }],
    pasos: ['En Arduino IDE abre el Gestor de librerías, busca “DHT sensor library” de Adafruit e instálala. Acepta instalar las que pide.', 'Descarga la estática, saca el sensor de su bolsa y lee sus pines.', 'Conecta, sube y abre el Monitor serie.', 'Échale aliento al sensor y mira la humedad.', 'Anota la temperatura en tres lugares de la casa. Espera 3 minutos en cada uno.', 'Enciende el LED rojo si pasa de 30 °C.'],
    ves: 'Una lectura cada 2 segundos. Con el aliento, la humedad sube rápido y baja lento.',
    falla: [['“No pude leer el sensor”', 'Desconecta ya y revisa + y −. Si estaban invertidos y el sensor se calentó, puede haberse dañado.'], ['DHT.h: No such file', 'Falta instalar la librería.']],
    quiz: [['¿Qué es una librería?', ['Código ya hecho que puedes usar', 'Un archivo de datos del sensor', 'Un tipo de chip'], 'Te ahorra escribir la parte difícil.'],
      ['El DHT11 marca 29 °C. La temperatura real puede ser…', ['Entre 27 y 31 °C', 'Exactamente 29 °C', 'Cualquier valor'], 'Por su error de unos 2 °C.']] },
  { id: '6.3', t: 'Escribir en la pantalla OLED', min: 60,
    meta: 'Mostrar datos sin el computador.',
    teoria: `<p>La OLED tiene 128 × 64 puntos y cada uno se enciende solo. Se conecta con cuatro cables gracias a <strong>I²C</strong>, un idioma para que varios chips compartan dos cables:</p>
<ul><li><strong>SCL</strong>, el reloj, marca el ritmo. En el UNO es A5.</li><li><strong>SDA</strong> lleva los datos. En el UNO es A4.</li></ul>
<p>Cada aparato tiene una <strong>dirección</strong>. La de estas pantallas casi siempre es <code>0x3C</code>. Está en hexadecimal: una forma corta de escribir binario, donde cada símbolo vale 4 bits.</p>`,
    video: V('2SyLL18L7NU', 'Usando la pantalla OLED por primera vez con Arduino'),
    mats: ['Pantalla OLED', 'DHT11', 'Protoboard', 'Cables macho-hembra y macho-macho'],
    figs: [{ pie: 'La protoboard reparte 5V y GND a los dos módulos. Revisa el orden impreso en tu pantalla.', d: { tarjeta: { nombre: 'Arduino UNO', pins: ['5V', 'GND', 'A5', 'A4', '2'] }, partes: [], cables: [['U:5V', '+7', 'rojo'], ['U:GND', '-9', 'negro'], ['U:A5', 'a12', 'amarillo'], ['U:A4', 'a15', 'verde'], ['U:2', 'a24', 'azul'], ['+4', 'a4', 'rojo'], ['-8', 'a8', 'negro'], ['+20', 'a20', 'rojo'], ['-28', 'a28', 'negro'], ['e4', 'O:VCC', 'rojo'], ['e8', 'O:GND', 'negro'], ['e12', 'O:SCL', 'amarillo'], ['e15', 'O:SDA', 'verde'], ['e20', 'D:VCC', 'rojo'], ['e24', 'D:DATA', 'azul'], ['e28', 'D:GND', 'negro']], modulos: [{ id: 'O', nombre: 'Pantalla OLED', pins: ['VCC', 'GND', 'SCL', 'SDA'], color: '#16324A' }, { id: 'D', nombre: 'DHT11', pins: ['VCC', 'DATA', 'GND'], color: '#1D5FD1' }] } }],
    codigo: [{ n: 'pantalla.ino', c: R`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <DHT.h>

Adafruit_SSD1306 pantalla(128, 64, &Wire, -1);
DHT sensor(2, DHT11);

void setup() {
  Serial.begin(9600);
  sensor.begin();
  if (!pantalla.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println("No encuentro la pantalla");
    while (true) { }          // se queda aquí
  }
  pantalla.setTextColor(SSD1306_WHITE);
}

void loop() {
  float t = sensor.readTemperature();
  float h = sensor.readHumidity();

  pantalla.clearDisplay();    // borra el dibujo anterior
  pantalla.setTextSize(1);
  pantalla.setCursor(0, 0);
  pantalla.println("Mi estacion");
  pantalla.setTextSize(2);
  pantalla.setCursor(0, 20);
  if (isnan(t) || isnan(h)) {
    pantalla.println("Sin datos");
  } else {
    pantalla.print(t, 1);
    pantalla.println(" C");
    pantalla.print(h, 0);
    pantalla.println(" %");
  }
  pantalla.display();         // muestra lo que dibujaste
  delay(2000);
}` }],
    pasos: ['Instala las librerías “Adafruit SSD1306” y “Adafruit GFX”.', 'Lee los pines de tu pantalla de izquierda a derecha. Algunas traen GND primero y otras VCC.', 'Conecta la pantalla sola y prueba el ejemplo ssd1306_128x64_i2c que trae la librería. Cambia en él la dirección a 0x3C si no enciende.', 'Agrega el DHT11 y sube pantalla.ino.', 'Cambia el título por tu nombre y el tamaño de la letra.', 'Dibuja un termómetro con drawRect() y fillRect().', 'Conecta el Arduino a un cargador USB: ya funciona sin computador.'],
    ves: 'Temperatura y humedad en letra grande, que se actualizan cada 2 segundos.',
    falla: [['Pantalla negra', 'Revisa VCC y GND. Luego intercambia SDA y SCL. Si sigue, prueba la dirección 0x3D.'], ['Aparece “No encuentro la pantalla”', 'En el UNO suele ser falta de memoria: quita variables grandes y textos largos.'], ['Se ve nieve o rayas', 'Puede que tu pantalla use el chip SH1106. Se maneja con la librería U8g2.']],
    quiz: [['¿Cuántos cables de datos usa I²C?', ['Dos', 'Ocho', 'Uno'], 'SDA para los datos y SCL para el reloj.'],
      ['¿Qué pasa si olvidas pantalla.display()?', ['No se ve lo que dibujaste', 'Se borra la memoria', 'Se daña la pantalla'], 'Primero se dibuja en la memoria y luego se envía.']] },
  { id: '6.4', t: 'Agua y sonido', min: 55,
    meta: 'Tomar decisiones a partir de sensores analógicos.',
    teoria: `<p>El sensor rojo largo que dice <strong>Water Sensor</strong> tiene líneas de cobre. El agua conduce un poco entre ellas y el voltaje de salida cambia: más agua, número más alto.</p>
<p>Si se deja con energía dentro del agua, el cobre se corroe en poco tiempo. El truco es alimentarlo desde un pin digital y <strong>encenderlo solo mientras mides</strong>.</p>
<p>El módulo rojo de la otra bolsa tiene cuatro pines, AO, G, + y DO, y parece un <strong>sensor de sonido</strong>. AO da un valor analógico. DO da 0 o 1 según un límite que se ajusta con el tornillo del cuadro azul.</p>
<p>El número que separa “seco” de “mojado” se llama <strong>umbral</strong>. No se adivina: se mide.</p>`,
    video: V('MvY-arA-WEA', 'Módulo sensor de agua con Arduino Uno'),
    mats: ['Water Sensor', 'Módulo rojo de 4 pines', 'Vaso con un poco de agua, lejos del Arduino', 'Cables macho-hembra'],
    figs: [{ pie: 'El + del sensor va al pin 7, no a 5V. Así el programa lo enciende y lo apaga.', d: { suelto: 1, tarjeta: { nombre: 'Arduino UNO', pins: ['A0', '7', 'GND'] }, modulos: [{ nombre: 'Water Sensor', pins: ['S', '+', '−'], color: '#A5231C' }], cables: [['U:A0', 'M:S', 'amarillo'], ['U:7', 'M:+', 'rojo'], ['U:GND', 'M:−', 'negro']] } }],
    codigo: [{ n: 'agua.ino', c: R`const int ENERGIA = 7;
const int SENAL = A0;
const int LED = 13;
int umbral = 300;            // cámbialo por el que midas

int leerAgua() {
  digitalWrite(ENERGIA, HIGH);   // enciende el sensor
  delay(10);
  int valor = analogRead(SENAL);
  digitalWrite(ENERGIA, LOW);    // lo apaga para que no se corroa
  return valor;
}

void setup() {
  pinMode(ENERGIA, OUTPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int agua = leerAgua();
  Serial.println(agua);
  if (agua > umbral) {
    digitalWrite(LED, HIGH);     // hay agua
  } else {
    digitalWrite(LED, LOW);
  }
  delay(1000);
}` }],
    pasos: ['Conecta y sube. Anota el valor con el sensor seco.', 'Mójale solo la punta de las líneas y anota. Nunca metas los pines ni las piezas de arriba.', 'Calcula el umbral: el punto medio entre seco y mojado. Ponlo en el código.', 'Seca el sensor. Desconecta.', 'Conecta el módulo rojo: + a 5V, G a GND y AO a A1. Cambia el programa para leer A1.', 'Abre el Serial Plotter y aplaude. Si no reacciona al sonido, prueba con luz, calor o un imán y descubre qué sensor es.', 'Gira el tornillo azul con el destornillador más pequeño y mira cuándo cambia la lucecita del módulo.'],
    ves: 'Números bajos en seco y altos en mojado. En el Plotter, picos con cada aplauso.',
    falla: [['Marca agua estando seco', 'Quedó húmedo entre las líneas. Sécalo bien.'], ['El sonido no se nota', 'Acércate, o gira el tornillo azul despacio, vuelta por vuelta.']],
    quiz: [['¿Por qué se apaga el sensor de agua entre mediciones?', ['Para que el cobre no se corroa', 'Para que lea más rápido', 'Porque el agua lo apaga'], 'La corriente en el agua desgasta las líneas.'],
      ['Seco da 20 y mojado da 420. ¿Qué umbral pondrías?', ['220', '20', '500'], 'El punto medio separa bien los dos casos.']] }],
  reto: { t: 'Alarma de lluvia', d: 'Un aparato para poner junto a la ventana.', c: ['La pantalla dice “Seco” o “Llueve”', 'El LED RGB cambia de color según el estado', 'Funciona conectado a un cargador, sin computador', 'El umbral lo medí yo'] } },

{ id: 7, nombre: 'ESP32 y WiFi', icono: 'wifi',
  resumen: 'Circuitos que se controlan desde el celular.',
  lecciones: [
  { id: '7.1', t: 'Conocer el ESP32', min: 60,
    meta: 'Programar la segunda placa y respetar sus 3,3 V.',
    teoria: `<p>El ESP32 es mucho más potente que el UNO:</p>
<table><thead><tr><th></th><th>UNO</th><th>ESP32</th></tr></thead><tbody>
<tr><td>Velocidad</td><td>16 MHz</td><td>240 MHz, dos núcleos</td></tr>
<tr><td>Memoria RAM</td><td>2 KB</td><td>520 KB</td></tr>
<tr><td>WiFi y Bluetooth</td><td>No</td><td>Sí</td></tr>
<tr><td>Voltaje de los pines</td><td>5 V</td><td><strong>3,3 V</strong></td></tr>
<tr><td>analogRead</td><td>0 a 1023</td><td>0 a 4095</td></tr></tbody></table>
<p class="aviso">Los pines del ESP32 aguantan <strong>3,3 V como máximo</strong>. Meterles 5 V puede dañarlos. Los sensores de este nivel se alimentan desde <strong>3V3</strong>, nunca desde VIN.</p>
<p>Los números impresos (D2, D4…) son los que usas en el código: D4 es 4. Los pines 34, 35, VP y VN solo sirven de entrada.</p>`,
    video: V('DpBut4R8Rr8', 'ESP32: tu primer programa para encender un LED con Arduino IDE'),
    mats: ['ESP32', 'Cable micro-USB de datos', 'LED y resistencia', 'Cables macho-hembra', 'Multímetro'],
    figs: [{ pie: 'Conéctalo con cables macho-hembra: el ESP32 es ancho y casi no deja agujeros libres en la protoboard.', d: { tarjeta: { nombre: 'ESP32', pins: ['D4', 'GND'], color: '#27343D' }, partes: [{ t: 'r', a: 'b10', b: 'b15' }, { t: 'led', a: 'c15', k: 'c16', color: 'verde' }], cables: [['U:D4', 'a10', 'verde'], ['a16', 'U:GND', 'negro']] } }],
    codigo: [{ n: 'esp32_parpadeo.ino', c: R`const int LED_PLACA = 2;   // el LED azul que traen muchas ESP32
const int LED_MIO = 4;

void setup() {
  pinMode(LED_PLACA, OUTPUT);
  pinMode(LED_MIO, OUTPUT);
  Serial.begin(115200);    // más rápido que en el UNO
}

void loop() {
  digitalWrite(LED_PLACA, HIGH);
  digitalWrite(LED_MIO, LOW);
  delay(500);
  digitalWrite(LED_PLACA, LOW);
  digitalWrite(LED_MIO, HIGH);
  delay(500);
  Serial.println("Hola desde el ESP32");
}` }],
    pasos: ['En Arduino IDE abre el Gestor de placas, busca “esp32” de Espressif Systems e instálalo. Pesa bastante: ten paciencia.', 'Conecta el ESP32 y elige la placa “ESP32 Dev Module” y su puerto.', 'Mide el voltaje entre 3V3 y GND con cables hembra, sin que las puntas se toquen.', 'Sube el programa. Si se queda en “Connecting…”, mantén oprimido el botón BOOT hasta que empiece.', 'Abre el Monitor serie a 115200.', 'Desconecta, arma el LED externo y vuelve a conectar.'],
    ves: 'El LED de la placa y el tuyo se alternan.',
    falla: [['No aparece el puerto', 'Muchos cables micro-USB solo cargan. Prueba otro que pase datos.'], ['Si no hay LED azul en la placa', 'Algunas versiones no lo traen. Guíate por el tuyo, en D4.']],
    quiz: [['¿Cuánto voltaje aguanta un pin del ESP32?', ['3,3 V', '5 V', '12 V'], 'Con 5 V se puede dañar.'],
      ['¿Qué número usas en el código para el pin D4?', ['4', '14', 'A4'], 'La D solo significa digital.']] },
  { id: '7.2', t: 'Encender un LED desde el celular', min: 70,
    meta: 'Convertir el ESP32 en una página web.',
    teoria: `<p>Cuando abres una página, tu navegador hace una <strong>petición</strong> a un <strong>servidor</strong> y este responde con HTML. El ESP32 puede ser ese servidor.</p>
<ol><li>El ESP32 se conecta al WiFi y el router le da una dirección <strong>IP</strong>, como 192.168.1.50.</li><li>Escribes esa dirección en el celular.</li><li>El ESP32 responde con una página que tiene dos botones.</li><li>Cada botón pide una ruta distinta, <code>/on</code> o <code>/off</code>, y el programa cambia el LED.</li></ol>
<p>Solo funciona dentro de tu casa, con el celular en el mismo WiFi. Eso es bueno: nadie de afuera puede entrar. Las claves van en el código, así que <strong>no publiques este archivo</strong> con tu clave escrita.</p>`,
    video: V('rlecwJulJw0', 'ESP32 desde cero: servidor web', 'SinapTec'),
    mats: ['Montaje de la lección 7.1', 'WiFi de la casa (red de 2,4 GHz)', 'Celular'],
    codigo: [{ n: 'web_led.ino', c: R`#include <WiFi.h>
#include <WebServer.h>

const char* RED = "NOMBRE_DE_TU_WIFI";
const char* CLAVE = "CLAVE_DE_TU_WIFI";
const int LED = 4;

WebServer servidor(80);

void pagina() {
  String html = "<!doctype html><meta name='viewport' content='width=device-width'>";
  html += "<style>body{font-family:sans-serif;text-align:center}";
  html += "a{display:block;margin:20px;padding:24px;font-size:24px;background:#0777AF;color:white}</style>";
  html += "<h1>Mi LED</h1>";
  html += digitalRead(LED) ? "<p>Encendido</p>" : "<p>Apagado</p>";
  html += "<a href='/on'>Encender</a><a href='/off'>Apagar</a>";
  servidor.send(200, "text/html; charset=utf-8", html);
}

void encender() {
  digitalWrite(LED, HIGH);
  pagina();
}

void apagar() {
  digitalWrite(LED, LOW);
  pagina();
}

void setup() {
  Serial.begin(115200);
  pinMode(LED, OUTPUT);
  WiFi.begin(RED, CLAVE);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println();
  Serial.print("Abre en tu celular: http://");
  Serial.println(WiFi.localIP());

  servidor.on("/", pagina);
  servidor.on("/on", encender);
  servidor.on("/off", apagar);
  servidor.begin();
}

void loop() {
  servidor.handleClient();   // atiende a quien llegue
}` }],
    pasos: ['Pide permiso para usar el WiFi. Escribe el nombre de la red y la clave en el código.', 'Sube y abre el Monitor serie a 115200. Espera la dirección.', 'Abre esa dirección en el celular, conectado al mismo WiFi.', 'Enciende y apaga.', 'Cambia el título y los colores de la página.', 'Agrega un segundo LED en D5 con sus dos botones.', 'Borra la clave del código antes de compartirlo o guardarlo en internet.'],
    ves: 'Una página con dos botones que controla el LED desde cualquier lugar de la casa.',
    falla: [['Solo salen puntos', 'Nombre o clave mal escritos, o la red es de 5 GHz: el ESP32 solo usa la de 2,4 GHz.'], ['La página no abre', 'Revisa que el celular esté en el WiFi y no en datos móviles, y que la dirección empiece por http://']],
    quiz: [['En este proyecto, ¿quién es el servidor?', ['El ESP32', 'El celular', 'El router'], 'Es el que responde con la página.'],
      ['¿Qué ocurre al abrir /on?', ['El programa ejecuta encender()', 'Se reinicia el ESP32', 'Se abre otra página de internet'], 'Cada ruta está unida a una función.']] },
  { id: '7.3', t: 'Estación de clima en red', min: 70,
    meta: 'Ver los datos del sensor desde el celular.',
    teoria: `<p>Ahora juntas dos cosas que ya sabes: leer el DHT11 y servir una página. Así funciona el <strong>internet de las cosas</strong>: un sensor, un microcontrolador y una red.</p>
<p>Dos detalles nuevos. El sensor se alimenta con <strong>3V3</strong>, para que su señal no pase de lo que aguanta el pin. Y la página se recarga sola cada 5 segundos con una línea de HTML.</p>
<p>Para no leer el sensor demasiado seguido se usa <code>millis()</code>, el cronómetro del Arduino. A diferencia de <code>delay()</code>, no detiene el programa.</p>`,
    video: V('R8KHREY9b00', 'Servidor web con ESP32: encender y apagar LEDs fácilmente'),
    mats: ['ESP32', 'DHT11', 'Cables hembra-hembra, o macho-hembra pasando por la protoboard'],
    figs: [{ pie: 'VCC del sensor a 3V3, no a VIN.', d: { suelto: 1, tarjeta: { nombre: 'ESP32', pins: ['3V3', 'D15', 'GND'], color: '#27343D' }, modulos: [{ nombre: 'DHT11', pins: ['VCC', 'DATA', 'GND'], color: '#1D5FD1' }], cables: [['U:3V3', 'M:VCC', 'rojo'], ['U:D15', 'M:DATA', 'amarillo'], ['U:GND', 'M:GND', 'negro']] } }],
    codigo: [{ n: 'web_clima.ino', c: R`#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>

const char* RED = "NOMBRE_DE_TU_WIFI";
const char* CLAVE = "CLAVE_DE_TU_WIFI";

DHT sensor(15, DHT11);
WebServer servidor(80);
float t = NAN, h = NAN;
unsigned long ultima = 0;

void pagina() {
  String html = "<!doctype html><meta http-equiv='refresh' content='5'>";
  html += "<meta name='viewport' content='width=device-width'>";
  html += "<body style='font-family:sans-serif;text-align:center'><h1>Clima de mi cuarto</h1>";
  if (isnan(t) || isnan(h)) {
    html += "<p>Todavia no hay datos</p>";
  } else {
    html += "<p style='font-size:60px'>" + String(t, 1) + " &deg;C</p>";
    html += "<p style='font-size:40px'>" + String(h, 0) + " % de humedad</p>";
  }
  servidor.send(200, "text/html; charset=utf-8", html);
}

void setup() {
  Serial.begin(115200);
  sensor.begin();
  WiFi.begin(RED, CLAVE);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println(WiFi.localIP());
  servidor.on("/", pagina);
  servidor.begin();
}

void loop() {
  servidor.handleClient();
  if (millis() - ultima > 3000) {    // cada 3 segundos
    ultima = millis();
    t = sensor.readTemperature();
    h = sensor.readHumidity();
  }
}` }],
    pasos: ['Conecta el sensor a 3V3, D15 y GND.', 'Sube el programa y abre la dirección en el celular.', 'Compara la lectura con la que daba en el UNO.', 'Haz que el fondo de la página cambie de color si pasa de 30 °C.', 'Guarda la temperatura máxima en una variable y muéstrala.', 'Deja la estación encendida una tarde y anota la temperatura cada hora en tu bitácora.'],
    ves: 'Una página que se actualiza sola con el clima de tu cuarto.',
    falla: [['Dice que no hay datos', 'Espera 5 segundos. Si sigue, revisa el pin de datos y el 3V3.'], ['El ESP32 se reinicia solo', 'Suele ser poca energía. Prueba otro cable o puerto USB.']],
    quiz: [['¿Qué ventaja tiene millis() frente a delay()?', ['No detiene el programa', 'Es más exacto que un reloj', 'Gasta menos corriente'], 'Así el servidor sigue respondiendo mientras espera.'],
      ['¿Por qué el DHT11 va a 3V3 aquí?', ['Para no meter 5 V a un pin del ESP32', 'Porque con 5 V no mide', 'Para que mida más rápido'], 'La señal del sensor sale con el mismo voltaje que lo alimenta.']] }],
  reto: { t: 'Control remoto', d: 'Una página propia que controla y muestra.', c: ['Muestra temperatura y humedad', 'Controla el LED RGB con al menos tres colores', 'Se ve bien en el celular', 'Mi papá la usó sin que yo le explicara'] } },

{ id: 8, nombre: 'Microelectrónica y reparación', icono: 'clip',
  resumen: 'Celulares por dentro, piezas diminutas, cablecitos y memorias.',
  lecciones: [
  { id: '8.1', t: 'Desarmar un celular y leer su placa', min: 90, adulto: 1,
    meta: 'Abrir sin romper y reconocer los bloques de una placa real.',
    teoria: `<p class="aviso"><strong>Lo primero es la batería.</strong> No la dobles, no la perfores, no la calientes y no hagas palanca debajo con metal. Si está <strong>inflada</strong>, no sigas: que un adulto la lleve a un punto de recolección de baterías. Si se calienta o huele dulce, aléjense y ventilen.</p>
<p>Una placa parece una ciudad, y como en una ciudad hay barrios:</p>
<dl><dt>Procesador</dt><dd>El chip cuadrado más grande.</dd><dt>Memorias</dt><dd>Chips rectangulares cerca del procesador. A veces van en pareja.</dd><dt>Energía</dt><dd>Zona con bobinas (cuadros grises con un número, como 4R7) y condensadores grandes, cerca del conector de carga o de batería.</dd><dt>Reloj</dt><dd>Un cristal: cajita metálica que marca el ritmo.</dd><dt>Conectores planos (FPC)</dt><dd>Blancos y delgados, para pantalla y botones. Muchos tienen una pestaña que se levanta.</dd></dl>
<p>Las letras impresas ayudan: <strong>R</strong> resistencia, <strong>C</strong> condensador, <strong>L</strong> bobina, <strong>D</strong> diodo, <strong>Q</strong> transistor, <strong>U</strong> chip.</p>`,
    video: V('qcFmG51lHQA', 'Identificar componentes SMD de una placa'),
    mats: ['Celulares viejos y placa azul de tableta', 'Destornillador de precisión', 'Palancas y púas plásticas', 'Pinzas', 'Celular para fotos'],
    pasos: ['Con tu papá, revisa si el celular tiene batería y si está plana. Apágalo y desconéctala antes de cualquier otra cosa.', 'Toma una foto antes de cada paso.', 'Dibuja el contorno del celular en un papel y pon cada tornillo en su lugar del dibujo: no todos miden igual.', 'Abre con la púa plástica, recorriendo el borde poco a poco.', 'Levanta los conectores planos con la palanca, en línea recta hacia arriba.', 'En la placa azul, encuentra: el procesador, dos memorias, una bobina, un cristal y tres conectores planos.', 'Busca la referencia de un chip en internet y averigua qué hace.', 'Vuelve a armar un celular usando tus fotos.'],
    ves: 'Un celular rearmado sin tornillos sobrantes y un mapa de la placa con sus barrios.',
    falla: [['No abre', 'Falta un tornillo, muchas veces debajo de una etiqueta. No fuerces.'], ['Se partió un cristal', 'Gafas, cinta ancha sobre el vidrio y a la basura envuelto.']],
    quiz: [['¿Qué se desconecta primero?', ['La batería', 'La pantalla', 'La cámara'], 'Así ninguna otra acción puede causar un corto.'],
      ['Encuentras una batería inflada. ¿Qué haces?', ['Paro y le aviso a un adulto', 'La perforo para que salga el gas', 'La aplasto con cuidado'], 'Perforarla puede incendiarla.'],
      ['Una pieza marcada L12 es…', ['Una bobina', 'Un LED', 'Una resistencia'], 'L identifica a las bobinas o inductores.']] },
  { id: '8.2', t: 'Soldar piezas diminutas (SMD)', min: 75, adulto: 1,
    meta: 'Quitar y volver a poner componentes de montaje superficial.',
    teoria: `<p>Las piezas <strong>SMD</strong> no atraviesan la placa: se apoyan encima. Su tamaño se dice con un número: 0805 mide unos 2,0 × 1,25 mm y 0603, unos 1,6 × 0,8 mm.</p>
<p>Las resistencias SMD llevan código: <strong>103</strong> es 10 seguido de 3 ceros, 10 000 Ω. Los condensadores cafés casi nunca traen nada escrito.</p>
<p>La técnica para dos terminales:</p><ol><li>Pon estaño en <strong>un solo</strong> pad.</li><li>Sostén la pieza con la pinza.</li><li>Derrite ese estaño y desliza la pieza hasta su sitio.</li><li>Suelda el otro lado.</li><li>Repasa el primero.</li></ol>
<p>El secreto es el <strong>flux</strong>: hace que el estaño vaya al metal y no forme puentes. Apoya las muñecas en la mesa y suelta el aire despacio mientras sueldas.</p>`,
    video: V('9kQBgfa8-l4', 'Cómo soldar componentes SMD con cautín', 'UNIT Electronics'),
    mats: ['Placa de tableta', 'Cautín con punta fina', 'Estaño de 0,6 mm o menos', 'Flux', 'Pinzas ESD-11 y ESD-15', 'Lupa o celular en zoom'],
    pasos: ['Escoge en la placa vieja una resistencia grande y aislada. Lee su código.', 'Desuéldala con estaño fresco en ambos lados, como en la lección 3.4.', 'Mídela en Ω y compárala con su código.', 'Limpia los pads.', 'Vuelve a soldarla con la técnica de un solo pad.', 'Mide continuidad entre la pieza y la pista vecina.', 'Repite con cinco piezas, cada vez más pequeñas.', 'Guarda una foto en zoom de la primera y de la última.'],
    ves: 'Piezas planas, centradas y con una rampa pequeña de estaño en cada extremo.',
    falla: [['Quedó parada, como una lápida', 'Un lado se enfrió antes. Derrite los dos lados alternando y empuja con la pinza.'], ['La pieza salió volando', 'Pasa. Aprieta menos: la pinza guía, no exprime.']],
    quiz: [['Una resistencia SMD dice 472. ¿Cuánto vale?', ['4,7 kΩ', '472 Ω', '47 kΩ'], '47 seguido de dos ceros: 4700 Ω.'],
      ['¿Por qué se pone estaño en un solo pad primero?', ['Para fijar la pieza y poder acomodarla', 'Para ahorrar', 'Porque el otro no se suelda'], 'Con ambos con estaño la pieza no asienta plana.']] },
  { id: '8.3', t: 'Cablecitos: reparar una pista', min: 75, adulto: 1,
    meta: 'Hacer un puente (jumper) con alambre fino entre dos puntos.',
    teoria: `<p>Cuando una pista se rompe, un técnico la reemplaza con un <strong>puente</strong>: un alambre muy fino de un punto al otro. Es la técnica que se ve en los videos de reparación de celulares.</p>
<p>Se usa <strong>alambre esmaltado</strong> de 0,1 a 0,2 mm. El esmalte es su aislante, así que hay que quitarlo solo en las puntas, con la punta caliente y estaño fresco.</p>
<p>Las cuatro reglas de un buen puente: puntas estañadas antes de empezar, recorrido corto y pegado a la placa, poco estaño y el cable <strong>fijo</strong>. La cinta Kapton lo sostiene para que un tirón no arranque el pad.</p>`,
    video: V('g_RjHWHB90A', 'Cómo rehacer pistas rotas: jumpers en PCB', 'Checkpoint Game Center'),
    mats: ['Placa de tableta', 'Alambre esmaltado fino: sirve el de una bobina o un audífono viejo', 'Cautín punta fina, flux', 'Pinzas ESD', 'Cinta Kapton', 'Multímetro'],
    pasos: ['Busca con el multímetro dos puntos de la placa que piten entre sí.', 'Corta con una cuchilla la pista que los une, con ayuda de tu papá. Confirma que ya no pita.', 'Estaña los dos puntos con muy poco estaño.', 'Quita el esmalte y estaña los dos extremos del alambre.', 'Suelda un extremo. Fija el alambre con Kapton cerca de ese punto.', 'Lleva el alambre al otro punto con la pinza curva, córtalo a la medida y suéldalo.', 'Mide: debe pitar entre los dos puntos y no con los vecinos.', 'Cubre con Kapton y mueve la placa: la continuidad no se debe perder.'],
    ves: 'Un alambre casi invisible que devuelve la conexión.',
    falla: [['El alambre no recibe estaño', 'Todavía tiene esmalte. Insiste con estaño fresco o ráspalo muy suave.'], ['Se levantó el pad', 'Raspa con cuidado la pista un poco más atrás hasta ver cobre y suelda ahí.']],
    quiz: [['¿Por qué se fija el alambre con Kapton?', ['Para que un tirón no arranque el pad', 'Para que conduzca mejor', 'Para que se enfríe'], 'Los pads pequeños están pegados a la placa con muy poca fuerza.'],
      ['¿Cómo compruebas que el puente sirve?', ['Continuidad entre los puntos y ninguna con los vecinos', 'Mirándolo', 'Conectando la batería enseguida'], 'Primero se mide sin energía.']] },
  { id: '8.4', t: 'Memorias y el programador CH341A', min: 75,
    meta: 'Guardar datos que sobreviven sin energía y leer un chip por fuera.',
    teoria: `<p>Una variable se borra al desconectar. Una <strong>EEPROM</strong> o una <strong>flash</strong> no. Ahí vive la configuración de un router, la BIOS de un computador o el programa de tu Arduino.</p>
<p>El <strong>CH341A</strong> es un programador USB: lee y escribe memorias de las familias <strong>24</strong> (I²C, pequeñas) y <strong>25</strong> (SPI, como las de BIOS). La <strong>pinza SOIC8</strong> muerde el chip sin desoldarlo. La plaquita verde sirve para montar chips pequeños en el programador.</p>
<p>El <strong>pin 1</strong> manda: en el chip lo marca un punto o una muesca, y en la pinza, el cable rojo. Al revés puede dañar el chip.</p>
<p class="aviso">Muchos CH341A de placa negra ponen cerca de 5 V en las líneas de datos aunque alimenten el chip con 3,3 V. Mide el tuyo antes de usarlo con memorias de la familia 25. Y hay chips de 1,8 V que necesitan un adaptador especial.</p>
<p>Regla de oro: <strong>leer, guardar y comparar antes de escribir</strong>. Dos lecturas iguales significan buen contacto. Solo se trabaja en equipos propios.</p>`,
    video: V('uXIIfBGBHOc', 'Guía para reprogramar BIOS con programador CH341A', 'Xtreme PC RGB'),
    mats: ['Arduino UNO', 'CH341A, pinza y adaptadores', 'Multímetro', 'Opcional: un chip 24C02 en formato DIP-8'],
    codigo: [{ n: 'memoria.ino', c: R`#include <EEPROM.h>          // la memoria que ya trae el UNO

void setup() {
  Serial.begin(9600);
  int encendidas = EEPROM.read(0);     // casilla 0
  if (encendidas == 255) {             // una casilla nueva vale 255
    encendidas = 0;
  }
  encendidas = encendidas + 1;
  EEPROM.update(0, encendidas);        // escribe solo si cambió
  Serial.print("Me han encendido ");
  Serial.print(encendidas);
  Serial.println(" veces");
}

void loop() {
}` }],
    pasos: ['Sube memoria.ino y abre el Monitor serie. Desconecta el UNO, espera y conéctalo. El número sobrevivió.', 'Explica por qué se usa update() y no write(): cada casilla aguanta unas 100 000 escrituras.', 'Sin conectar el CH341A, usa continuidad para averiguar qué diente de la pinza corresponde a cada pin del conector. Haz un mapa del 1 al 8.', 'Conecta el CH341A sin ningún chip. Mide el voltaje del pin de alimentación y el de las líneas de datos en la tira de pines amarilla. Anótalos.', 'Si tienes un 24C02: ponlo en el zócalo según el dibujo “24XX” impreso en la placa, con el pin 1 donde lo indica.', 'Con tu papá, instala un programa para el CH341A desde su página oficial. Lee el chip dos veces, guarda ambos archivos y compáralos.', 'Escribe tu nombre en el chip, léelo de nuevo y encuéntralo en el editor hexadecimal.'],
    ves: 'Un Arduino que recuerda cuántas veces lo han encendido y, si tienes el chip, tu nombre guardado en él.',
    falla: [['El programa no detecta el chip', 'Mal contacto o pin 1 al revés. Desconecta, revisa y vuelve a morder con la pinza.'], ['Las dos lecturas son distintas', 'La pinza está haciendo mal contacto. No escribas nada hasta que coincidan.']],
    quiz: [['¿Qué haces antes de escribir una memoria?', ['Leerla, guardar una copia y comprobarla', 'Borrarla dos veces', 'Calentarla'], 'Si algo sale mal, la copia te salva.'],
      ['¿Qué indica el cable rojo de la pinza?', ['El pin 1', 'Los 5 V', 'GND'], 'Va del lado del punto del chip.'],
      ['¿Qué se pierde al desconectar el Arduino?', ['Las variables en RAM', 'El programa', 'La EEPROM'], 'Las otras dos memorias son permanentes.']] },
  { id: '8.5', t: 'Calor y pasta térmica', min: 40,
    meta: 'Entender por qué se calientan los chips y cómo se enfrían.',
    teoria: `<p>En la lección 1.4 viste P = V × I. Toda esa potencia termina en calor. Un LED tuyo gasta milivatios; el procesador de un computador puede gastar decenas de vatios en un área del tamaño de una moneda.</p>
<p>Encima del chip va un <strong>disipador</strong>, pero dos metales lisos no se tocan del todo: entre ellos queda aire, que es pésimo conductor del calor. La <strong>pasta térmica</strong>, como tu MX-4, llena esos huecos.</p>
<p>Por eso <strong>más pasta no enfría más</strong>. La capa debe ser finísima. Si es gruesa, estorba.</p>`,
    video: V('pQZWgEzG5o0', 'La mejor manera de aplicar pasta térmica'),
    mats: ['Pasta térmica MX-4', 'Dos tapas o láminas de plástico transparente y rígido', 'Servilletas'],
    pasos: ['Pon en una lámina una gota del tamaño de una lenteja.', 'Presiona con la otra lámina, parejo y sin girar. Mira cómo se extiende.', 'Repite con una línea y con una X. Compara cuál cubre mejor y cuál deja burbujas.', 'Repite con el triple de pasta y mira cuánto se sale. Limpia.', 'Con el Arduino funcionando, toca con cuidado el chip principal y el regulador. Ahora el del ESP32 con el WiFi encendido. ¿Cuál se calienta más y por qué?'],
    ves: 'La gota pequeña cubre casi todo sin salirse.',
    falla: [['Se me untó en los dedos', 'Servilleta y luego jabón. No te toques los ojos.'], ['¿Puedo abrir el computador de la casa?', 'Solo con tu papá, apagado, desconectado y si de verdad lo necesita.']],
    quiz: [['¿Para qué sirve la pasta térmica?', ['Para llenar los huecos de aire entre chip y disipador', 'Para pegar el disipador', 'Para enfriar por sí sola'], 'El aire atrapado frena el paso del calor.'],
      ['¿Cuánta pasta se pone?', ['Una gota pequeña', 'Toda la jeringa', 'Una capa gruesa'], 'La capa ideal es la más fina que cubra todo.']] }],
  reto: { t: 'Informe técnico', d: 'Escoge una placa vieja y trátala como un técnico profesional.', c: ['Mapa de la placa con al menos ocho componentes identificados', 'Un componente SMD cambiado de lugar y medido', 'Un puente con alambre fino que funciona', 'Fotos de antes y después'] } },

{ id: 9, nombre: 'Proyecto final', icono: 'caja',
  resumen: 'Tu propio aparato: diseñado, soldado, programado y presentado.',
  lecciones: [
  { id: '9.1', t: 'Escoger y diseñar', min: 60,
    meta: 'Pasar de una idea a un plano y una lista de materiales.',
    teoria: `<p>Un proyecto se termina cuando se planea pequeño. Los tres primeros se pueden hacer con lo que ya tienes:</p>
<dl><dt>Estación de clima</dt><dd>DHT11, sensor de agua, OLED y una página web con el ESP32.</dd><dt>Caja con clave</dt><dd>Tres botones, una clave que se guarda en EEPROM, RGB que dice si acertaste y mensajes en la OLED.</dd><dt>Luz que escucha</dt><dd>Sensor de sonido, LED RGB y perilla de sensibilidad. Cambia de color con aplausos o música.</dd><dt>Robot a control remoto</dt><dd>Un carrito que manejas desde el celular con la página del ESP32. Este pide comprar un chasis con dos motores, un controlador de motores y un portapilas. Los motores nunca se conectan directo a los pines: consumen mucho más de lo que un pin aguanta.</dd><dt>Equipo rescatado</dt><dd>Un aparato dañado de la casa, de pilas o USB: encuentras la falla, lo reparas y entregas el informe. Nada que se conecte al tomacorriente.</dd></dl>
<p>También puedes inventar el tuyo. La prueba es sencilla: ¿puedes explicar en una frase qué hace y para quién?</p>
<p>Un buen diseño tiene un <strong>diagrama de bloques</strong> (entradas, cerebro, salidas), un plano de conexiones con números de pin y una <strong>versión mínima</strong>: lo más pequeño que ya sirve. Eso se construye primero.</p>`,
    video: V('lcHDpwqKUbM', 'Construyo un proyecto desde cero: esquema, placa y soldadura'),
    mats: ['Cuaderno', 'Tus bitácoras de los niveles anteriores'],
    pasos: ['Escribe la frase: “Mi aparato hace… para…”.', 'Dibuja el diagrama de bloques.', 'Decide UNO o ESP32 y explica por qué.', 'Haz la tabla de pines: pieza, pin de la pieza, pin de la placa.', 'Marca qué hace parte de la versión mínima y qué es un extra.', 'Haz la lista de materiales y señala lo que falte.', 'Preséntale el plan a tu papá y ajústalo.'],
    ves: 'Una hoja que otra persona podría seguir para construirlo.',
    falla: [['No me decido', 'Escoge el que usaría alguien de tu casa esta semana.'], ['Tengo demasiadas ideas', 'Todas van a la lista de extras. La versión mínima tiene una sola función.']],
    quiz: [['¿Qué se construye primero?', ['La versión mínima que funciona', 'La caja bonita', 'Todos los extras'], 'Si algo falla, sabrás qué fue lo último que agregaste.'],
      ['¿Para qué sirve la tabla de pines?', ['Para no conectar dos cosas en el mismo pin', 'Para decorar el informe', 'Para calcular resistencias'], 'También te ahorra revisar cables a ciegas.']] },
  { id: '9.2', t: 'Construir, probar y mostrar', min: 180, adulto: 1,
    meta: 'Terminar el aparato y explicar cómo funciona.',
    teoria: `<p>Se construye por partes, y cada parte se prueba sola antes de unirla:</p>
<ol><li>Cada sensor por separado, con el Monitor serie.</li><li>Cada salida por separado.</li><li>Todo junto en protoboard.</li><li>Solo cuando funcione bien por un día, se suelda.</li></ol>
<p>Cuando algo falle, no cambies cinco cosas a la vez. <strong>Cambia una, prueba y anota.</strong> Revisa siempre en este orden: energía, GND, cables, código.</p>
<p>Para la versión permanente se usa una <strong>placa perforada</strong>. Las tarjetas y los módulos se conectan con tiras de pines, no se sueldan directo: así los puedes recuperar para el próximo proyecto.</p>`,
    video: V('5goPXktfKaQ', 'Soldar resistencias en placa perforada'),
    mats: ['Lo de tu lista', 'Placa perforada', 'Cautín, estaño', 'Una caja plástica o de cartón', 'Multímetro'],
    pasos: ['Prueba cada pieza sola con un programa corto.', 'Arma la versión mínima en protoboard y déjala funcionando un día.', 'Agrega un extra a la vez.', 'Dibuja la distribución en la placa perforada antes de soldar.', 'Suelda, revisa puentes con continuidad y mide entre + y GND: no debe pitar.', 'Conecta y prueba. Si algo se calienta, desconecta.', 'Móntalo en su caja, con un hueco para el cable y la pantalla.', 'Haz una demostración de cinco minutos para tu familia: qué hace, cómo funciona y qué fue lo más difícil.'],
    ves: 'Un aparato terminado que hace lo que dijiste en la frase de la lección 9.1.',
    falla: [['En protoboard servía y soldado no', 'Compara voltajes punto por punto entre los dos. Donde difieran está la falla.'], ['Falla de vez en cuando', 'Casi siempre es una soldadura fría. Mueve suave cada cable mientras funciona.']],
    quiz: [['¿Qué mides antes de conectar una placa recién soldada?', ['Que no haya continuidad entre + y GND', 'La temperatura', 'El peso'], 'Si pita, hay un corto.'],
      ['Algo falla. ¿Cuál es el primer paso?', ['Revisar la energía y GND', 'Cambiar todo el código', 'Volver a soldar todo'], 'Es lo más común y lo más rápido de medir.']] }],
  reto: { t: 'Técnico graduado', d: 'La presentación final ante la familia.', c: ['El aparato funciona sin computador', 'Expliqué el diagrama de bloques', 'Mostré una falla que tuve y cómo la encontré', 'Escribí qué quiero construir después'] } }
);
