/* Guías docentes de Dirección de Arte: ESPACIO LISTO, todavía vacío.
   Las arma el canal dirección-de-arte. Formato de cada sesión (todo es opcional; las claves con HTML se muestran tal cual):
     GUIAS.direccion.sesiones[N] = {
       duracion: '2 h (120 min, aprox.)',
       objetivo: '<ul><li>…</li></ul>',            // qué debe poder hacer cada estudiante al terminar
       momentos: '<table class="mom">…</table>',  // o una lista de [minutos, 'Momento', 'Qué haces']
       recursos: '<ul>…</ul>',
       vigilar:  '<ul>…</ul>'                     // puntos a cuidar: IA, errores frecuentes, entregas
     };
   Mientras esté vacío, la app muestra la ficha de la ruta (producto, encargo, entrega) y avisa que la guía falta. */
window.GUIAS = window.GUIAS || {};
GUIAS.direccion = { fuente: 'Pendiente: canal dirección-de-arte', sesiones: {} };
