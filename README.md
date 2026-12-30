# Taller de Isaac

Curso de electrónica básica y circuitos digitales, desde cero. 10 niveles, 38 lecciones y un reto por nivel.

Es una página estática: no hay que compilar nada. Para verla en el computador:

    python3 -m http.server

y abrir http://localhost:8000

| Archivo | Qué tiene |
|---|---|
| `js/niveles-a.js`, `js/niveles-b.js` | Todo el contenido: textos, pasos, código, preguntas y videos |
| `js/diagrama.js` | Dibuja los montajes en protoboard |
| `js/juegos.js` | Simuladores |
| `js/app.js` | Páginas y avance |

Para cambiar un video, busca la lección y reemplaza el identificador de YouTube dentro de `V('...')`.
En las preguntas, la primera opción es la correcta; la página las mezcla al mostrarlas.

El avance se guarda en el navegador (localStorage). En "Para papá" se descarga y se recupera una copia.

Fuentes: Archivo y JetBrains Mono, con licencia SIL Open Font License 1.1.
