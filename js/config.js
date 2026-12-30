/* Conexión con Supabase para guardar el avance en la nube.
   Las dos salen de Supabase > Project Settings > API. La llave es la pública
   (publishable o anon), nunca la secreta ni service_role.
   La clave del taller NO va aquí: se escribe en cada navegador. */
const NUBE = { url: '', llave: '' };
