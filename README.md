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

## Cuentas y avance

Sin configurar nada, el avance queda en el navegador. Con esta conexión, cada persona entra con su cuenta de Google y su avance va a una fila de una hoja de cálculo privada.

1. En [Google Cloud](https://console.cloud.google.com/auth/clients) crea un cliente OAuth de tipo Aplicación web, con `https://edernavarrodev.github.io` en Orígenes autorizados de JavaScript. En Público, elige Externo y publica la aplicación.
2. En la hoja de cálculo abre Extensiones > Apps Script, pega `google/avance.gs`, pon el ID de cliente y ejecuta `preparar`.
3. Implementar > Nueva implementación > Aplicación web. Ejecutar como: Yo. Acceso: Cualquier persona.
4. Pon en `js/config.js` la dirección que termina en `/exec` y el ID de cliente.

Si cambias `avance.gs`, ve a Implementar > Gestionar implementaciones > Editar > Nueva versión, para conservar la misma dirección.

No compartas la hoja: tiene nombres y correos.

Fuentes: Archivo y JetBrains Mono, con licencia SIL Open Font License 1.1.
