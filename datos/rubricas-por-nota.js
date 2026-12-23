/* Rúbricas que cambian según la nota. Se aplican encima de datos/rubricas.js (que se puede regenerar sin perder esto).
   Reglas de Santi (23 dic 2026, vía canales de materia): auto y coevaluación solo en Notas 1 y 2; la Nota 3 es solo sumativa
   (sin auto, co ni heteroevaluación formativa); auto y hetero iguales en todas las notas; la coevaluación de trabajos sigue
   los temas del sílabo de cada nota (parte A de 6 criterios generales + parte B de 6 específicos; máximo 36).
   Fuentes (23 dic 2026): imagen-digital entregables/docente-imagen-digital/rubricas.json · dirección-de-arte
   rutas-direccion-de-arte/docente/rubricas-direccion.json · animación-digital rutas-pwa/docente-animacion/rubricas.json. */
(function () {
  const R = window.RUBRICAS; if (!R) return;
  const B = (seccion, lista) => ({ seccion, items: lista.map(([c, t]) => c + ': ' + t) });
  const NOTAS = {
    animacion: {
      'Nota 1': { trabajo: 'Pieza del proyecto WINAREQ (Nota 1, rutas 1 a 16)', b: B('B. Criterios específicos: pieza del proyecto WINAREQ (Nota 1)', [
        ['Respuesta a la consigna', 'La pieza responde al brief de WINAREQ; la idea y su intención se reconocen.'],
        ['Fotogramas clave e interpolación', 'Usa interpolación lineal, bezier y mantener con intención, y ajusta la velocidad en el editor de gráficos.'],
        ['Principios de animación', 'El timing, la anticipación y el easing hacen que el movimiento se vea natural y con ritmo.'],
        ['Formas y gráficos vectoriales', 'Usa capas de forma, combinación de trazados, Recortar trazados y Repetidor con control, y elige bien entre Illustrator y capa de forma.'],
        ['Capas y precomposiciones', 'El proyecto está ordenado y nombrado, con jerarquía clara; usa modos de fusión y precomposiciones con sentido.'],
        ['Proceso, entrega y sustentación', 'Entrega los archivos pedidos en orden, explica sus decisiones y declara el uso de IA con herramienta y alcance.']]) },
      'Nota 2': { trabajo: 'Proyecto integrador de video mapping (Nota 2, rutas 17 a 30)', b: B('B. Criterios específicos: proyecto integrador de video mapping (Nota 2)', [
        ['Respuesta a la consigna y comunicación visual', 'La pieza responde al brief y a la superficie; color, forma y tipografía mantienen unidad y comunican el mensaje.'],
        ['Relevamiento y plantilla', 'La plantilla parte de la fotografía y las medidas de la superficie, con una composición bien configurada.'],
        ['Expresiones y controladores', 'Usa expresiones (loopOut, wiggle) y controladores de expresión con criterio, y sabe explicar qué cambia en el código.'],
        ['Efectos avanzados e integración 3D', 'La distorsión, las partículas, los mates, las capas 3D, las cámaras y las luces aportan a la escena y no la recargan.'],
        ['Deformación, render y calibración', 'Usa Esquina de anclaje o Deformación de malla, entrega un render de buena calidad y calibra en Resolume sin desfases visibles.'],
        ['Proceso, entrega y sustentación', 'Entrega storyboard, nativos, render y registro de la proyección; explica sus decisiones y declara el uso de IA.']]) }
    },
    imagen: {
      'Nota 1': { trabajo: 'Primer parcial: imagen compuesta (rutas 15 y 16)', b: B('B. Criterios específicos: temas del sílabo de las unidades 1 a 3 (primer parcial)', [
        ['Fundamentos de la imagen', 'Elige la resolución, el formato y el modo de color (RGB o CMYK) que corresponden a la salida del trabajo.'],
        ['Ajustes tonales', 'Corrige brillo, contraste, niveles y curvas sin perder detalle en las luces ni en las sombras.'],
        ['Corrección de color', 'Neutraliza las dominantes y logra un color coherente y creíble en toda la imagen.'],
        ['Encuadre y retoque', 'Recorta y compone con intención, y limpia la imagen sin dejar huellas visibles del retoque.'],
        ['Capas, máscaras y modos de fusión', 'Organiza y nombra las capas, y trabaja de forma no destructiva con máscaras y modos de fusión.'],
        ['Integración de la imagen compuesta', 'Los elementos comparten escala, perspectiva y luz, y la composición se lee como una sola imagen.']]) },
      'Nota 2': { trabajo: 'Segundo parcial: desarrollo del proyecto integrador (rutas 29 y 30)', b: B('B. Criterios específicos: temas del sílabo de las unidades 4 y 5 y del inicio del proyecto integrador (segundo parcial)', [
        ['Concepto', 'La imagen expresa una idea clara que se reconoce sin necesidad de explicarla.'],
        ['Iteración y dirección de arte', 'Muestra versiones o bocetos, y sus decisiones de estilo son coherentes con la idea.'],
        ['Ajustes expresivos', 'La luz, el color y el contraste refuerzan el sentido que busca la imagen.'],
        ['Imagen y tipografía', 'Imagen y texto forman una jerarquía legible en la portada o pieza principal.'],
        ['Sistema visual', 'Las piezas derivadas mantienen la coherencia del sistema: color, tipografía, retícula y tratamiento de imagen.'],
        ['Avance del proyecto integrador', 'El proyecto está definido y su desarrollo avanza con archivos ordenados y el uso de IA declarado según el sílabo.']]) }
    },
    direccion: {
      'Nota 1': { trabajo: 'Parcial Nota 1: sistema infográfico (ruta 24)', b: B('B. Criterios específicos: Sistema Infográfico (producto de la Unidad 1)', [
        ['Cumplimiento de las siete piezas', 'Presenta 5 infografías: perfiles y funciones de DA y DG, pensamientos dominantes de DA y DG, y tendencias gráficas de DG con descripción y ejemplo. Incluye 2 brochures del genoma: DA y DG.'],
        ['Línea conceptual', 'Diferencia con precisión perfiles, funciones y pensamientos del DA y DG. Articula el ser, saber y hacer de cada perfil y sustenta la información.'],
        ['Línea gráfica', 'Mantiene unidad entre las siete piezas mediante tipografías, paleta cromática, composición y recursos gráficos consistentes.'],
        ['Línea comunicacional', 'Jerarquiza y sintetiza la información. Los textos son legibles y las relaciones entre textos, imágenes y gráficos facilitan la comprensión.'],
        ['Línea creativa', 'Propone soluciones propias y pertinentes al contenido. Las infografías y brochures aportan recursos visuales que explican y diferencian los temas.'],
        ['Proceso y sustentación', 'Presenta el video de 3 a 5 minutos que explica el proceso y justifica las líneas conceptual, gráfica, creativa y comunicacional. Entrega los archivos y enlaces solicitados.']]) },
      'Nota 2': { trabajo: 'Parcial Nota 2: marca, manual y stylescape (ruta 44)', b: B('B. Criterios específicos: marca, manual de marca y stylescape del proyecto integrador (Nota 2)', [
        ['Piezas completas', 'Entrega la marca, el manual de marca y el stylescape, con las piezas transmedia definidas en su estrategia.'],
        ['Línea conceptual', 'El concepto responde a la problemática, la necesidad y el brief del proyecto, y se sostiene en todas las piezas.'],
        ['Línea gráfica', 'Marca, manual y stylescape mantienen unidad en tipografía, color y composición; el manual da reglas de uso claras.'],
        ['Línea comunicacional y transmedia', 'Mensajes, tono y canales siguen la estrategia y las acciones transmedia; cada medio aporta algo propio.'],
        ['Línea creativa y proceso', 'La idea es propia y pertinente; se ve el camino del boceto al prototipo, con los ajustes que pidió la validación.'],
        ['Gestión y sustentación', 'Presenta el presupuesto ajustado, entrega ordenado y a tiempo, defiende sus decisiones con evidencias y declara el uso de IA.']]) }
    }
  };
  for (const [aid, notas] of Object.entries(NOTAS)) {
    const x = R.asignaturas[aid]; if (!x) continue;
    const A = x.co.find(s => /^A\./.test(s.seccion));
    x.co_por_nota = {}; x.trabajo_por_nota = {};
    for (const [n, v] of Object.entries(notas)) { x.co_por_nota[n] = [A, v.b]; x.trabajo_por_nota[n] = v.trabajo; }
    x.solo_sumativa = ['Nota 3'];
  }
})();
