/* Conexión de la bandeja de Solicitudes con Supabase: ENCENDIDA (22 dic 2026).
   Mientras activo sea false, la app muestra SOLICITUDES DE EJEMPLO (no son estudiantes reales) y no se conecta a nada.
   Para encenderla (solo con el sí del profesor): crear el proyecto en Supabase, ejecutar supabase/esquema.sql,
   crear el usuario del docente en Authentication, poner aquí url y anonKey, cambiar activo a true y subir VERSION en sw.js.
   La clave "anon" es pública; lo que protege los datos son las reglas (RLS) del esquema y la contraseña del docente.
   Nunca pongas aquí la clave service_role. */
window.DOCENTE_CONFIG = {
  activo: true,   // encendida el 22 dic 2026: usuario docente creado en Supabase › Authentication
  url: 'https://xmhlgstretuuusgwexgz.supabase.co',   // proyecto «rutas-asignaturas» (plan gratuito), creado el 22 dic 2026
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtaGxnc3RyZXR1dXVzZ3dleGd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5Mzk1NzUsImV4cCI6MjExMzUxNTU3NX0.KtGDAhxUw4xJvDD9tuZztD_kGd_lKxF0aeYnoF--tGI',   // clave pública "anon"
  correo: 'santiago.pazmino@ute.edu.ec',
  revisarCadaMin: 2   // con la app abierta, cada cuánto busca solicitudes nuevas para avisar
};
