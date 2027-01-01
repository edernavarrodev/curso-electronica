# Taller de Isaac

Curso de electrónica básica y circuitos digitales, desde cero. 10 niveles, 38 lecciones y un reto por nivel.

Es una página estática: no hay que compilar nada. Para verla en el computador:

    python3 -m http.server

y abrir http://localhost:8000

| Archivo | Qué tiene |
|---|---|
| `js/niveles-a.js`, `js/niveles-b.js` | Todo el contenido: textos, pasos, código, preguntas y videos |
| `js/conceptos.js` | Diccionario: qué es cada pieza o término, para qué sirve, dibujo y video |
| `js/diagrama.js` | Dibuja los montajes en protoboard |
| `js/juegos.js` | Simuladores |
| `js/app.js` | Páginas y avance |

Para cambiar un video, busca la lección y reemplaza el identificador de YouTube dentro de `V('...')`.
En las preguntas, la primera opción es la correcta; la página las mezcla al mostrarlas.

## Avance en la nube

El avance se guarda en el navegador y, si hay conexión configurada, también en Supabase.

1. En Supabase, abre SQL Editor, pega `supabase/avance.sql` y ejecútalo. Al final muestra la clave del taller.
2. Pon en `js/config.js` la URL del proyecto y la llave pública (publishable o anon).
3. En cada navegador, entra a "Para papá" y escribe la clave. No la guardes en el repositorio.

Fuentes: Archivo y JetBrains Mono, con licencia SIL Open Font License 1.1.
