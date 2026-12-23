/* Rúbricas formativas (auto, co y heteroevaluación) tomadas de rubricas/Rubricas_Formativas_*.xlsx, canal rúbricas-de-evaluación,
   el 2026-12-22. EN REVISIÓN: si el canal cambia las rúbricas, vuelve a generar con fuentes/build_rubricas.py.
   Escala 0–3. Nota sobre 10 = 60 % hetero + 20 % auto + 20 % co (como la hoja PROMEDIOS: puntaje × peso × 10 ÷ máximo). */
window.RUBRICAS = {
 "escala": [
  [
   3,
   "Competencia adquirida"
  ],
  [
   2,
   "En proceso avanzado"
  ],
  [
   1,
   "En proceso inicial"
  ],
  [
   0,
   "Competencia no adquirida"
  ]
 ],
 "pesos": {
  "hetero": 0.6,
  "auto": 0.2,
  "co": 0.2
 },
 "asignaturas": {
  "animacion": {
   "hetero": [
    {
     "seccion": "Actitudes básicas",
     "items": [
      "Mantiene el entorno ordenado como parte fundamental de la seguridad y la higiene en clase, asegurando un espacio propicio para el aprendizaje.",
      "Ordena y cuida con responsabilidad los materiales del aula, demostrando respeto por los recursos y facilitando su uso para todos.",
      "Cumple con los tiempos y plazos establecidos para la entrega de trabajos."
     ]
    },
    {
     "seccion": "Actitudes frente al aprendizaje",
     "items": [
      "Muestra interés genuino y participación activa en la actividad propuesta, evidenciando motivación por el tema.",
      "Plantea sus dudas de manera clara, coherente y respetuosa, fomentando un ambiente de diálogo constructivo.",
      "Realiza aportes significativos al debate, contribuyendo con ideas relevantes y fundamentadas.",
      "Escucha con atención y respeto a sus compañeros, valorando sus opiniones y promoviendo la comunicación efectiva.",
      "Se evidencia preparación conceptual para el debate, demostrando conocimiento previo y comprensión del tema.",
      "Hace buen uso de los elementos empleados en clase, como recursos audiovisuales o materiales de apoyo, para enriquecer su participación."
     ]
    },
    {
     "seccion": "Actitudes de respeto y colaboración",
     "items": [
      "Cumple los acuerdos propuestos para el desarrollo de la actividad, mostrando compromiso y responsabilidad grupal.",
      "Respeta y complementa las opiniones de sus compañeros, promoviendo un ambiente de respeto y colaboración.",
      "Presenta sus opiniones de manera clara y ordenada, facilitando la comprensión y el diálogo durante el debate."
     ]
    },
    {
     "seccion": "Interés en clases",
     "items": [
      "Termina a tiempo las actividades asignadas en la clase.",
      "Organiza y entrega los trabajos de acuerdo a los parámetros solicitados por el docente.",
      "Realiza preguntas acerca de temas que no comprende."
     ]
    },
    {
     "seccion": "Participación en clase",
     "items": [
      "Busca información adicional a la que le proporciona el docente.",
      "Aporta con información adicional en clase cuando el docente o los compañeros exponen un tema."
     ]
    },
    {
     "seccion": "Tutorías",
     "items": [
      "Solicita tutorías sobre temas no comprendidos en clase.",
      "Asiste a las Tutorías autoconvocadas o convocadas por el docente."
     ]
    }
   ],
   "auto": [
    {
     "seccion": "Disciplina",
     "items": [
      "Soy puntual.",
      "Mantengo mi espacio de trabajo ordenado.",
      "Destino el espacio adecuado para mi aprendizaje.",
      "Cumplo con los tiempos y plazos establecidos para la entrega de trabajos."
     ]
    },
    {
     "seccion": "Relación con compañeros",
     "items": [
      "Participo activamente en el trabajo colaborativo"
     ]
    },
    {
     "seccion": "Atención a clases",
     "items": [
      "Presto la debida atención a clases cuando el docente o un compañero exponen algún tema."
     ]
    },
    {
     "seccion": "Interés en clases",
     "items": [
      "Termino a tiempo las actividades asignadas en la clase.",
      "Organizo y entrego los trabajos de acuerdo con los parámetros solicitados por el docente.",
      "Realizo preguntas acerca de temas que no comprendo."
     ]
    },
    {
     "seccion": "Participación en clase",
     "items": [
      "Busco información adicional a la que el docente me proporciona.",
      "Aporto con información adicional en clase cuando el docente o mis compañeros exponen un tema."
     ]
    },
    {
     "seccion": "Tutorías",
     "items": [
      "Solicito tutorías sobre temas no comprendidos en clase",
      "Asisto a las tutorías convocadas o autoconvocadas.",
      "Llevo material complementario para las tutorías."
     ]
    }
   ],
   "co": [
    {
     "seccion": "A. Criterios generales: desempeño y comportamiento observable en clase",
     "items": [
      "Participación: Aporta ideas pertinentes y se involucra en las actividades.",
      "Responsabilidad: Cumple acuerdos y tareas asumidas dentro del tiempo previsto.",
      "Escucha y respeto: Escucha y ofrece comentarios respetuosos, específicos y útiles.",
      "Colaboración: Comparte recursos, respeta roles y facilita el trabajo del equipo.",
      "Enfoque y apoyo: Mantiene el foco y pide u ofrece ayuda de manera oportuna.",
      "Cuidado y responsabilidad digital: Cuida equipos, archivos y espacio; respeta acuerdos de autoría y uso de IA."
     ]
    },
    {
     "seccion": "B. Criterios específicos: producto final de Animación Digital (video mapping)",
     "items": [
      "Respuesta a la consigna: La pieza de mapping responde al brief y a la superficie elegida; la idea y su intención se reconocen desde el primer vistazo.",
      "Adaptación a la superficie: La plantilla parte del relevamiento de la superficie; la animación respeta sus bordes, volúmenes y caras, y la deformación y calibración en Resolume se ajustan sin desfases visibles.",
      "Animación y movimiento: Aplica principios de animación (easy ease, ritmo, transiciones) con control; el movimiento acompaña el sentido de la pieza y no se ve mecánico.",
      "Expresiones, controladores y efectos: Usa expresiones, controladores de expresión y efectos avanzados (y 3D cuando aporta) con criterio, y sabe explicar qué cambia en el código y por qué lo eligió.",
      "Línea gráfica y comunicación visual: Mantiene unidad gráfica en color, forma y tipografía; los modos de fusión, la luz y el contraste funcionan sobre la superficie real y comunican el mensaje.",
      "Proceso, entrega y sustentación: Entrega storyboard, nativos, render y registro de la proyección en orden; explica sus decisiones técnicas y declara el uso de IA con herramienta y alcance, según el nivel indicado en el sílabo."
     ]
    }
   ],
   "trabajo_co": "Proyecto integrador: video mapping (FAU Experience)"
  },
  "imagen": {
   "hetero": [
    {
     "seccion": "Actitudes básicas",
     "items": [
      "Mantiene el entorno ordenado como parte fundamental de la seguridad y la higiene en clase, asegurando un espacio propicio para el aprendizaje.",
      "Ordena y cuida con responsabilidad los materiales del aula, demostrando respeto por los recursos y facilitando su uso para todos.",
      "Cumple con los tiempos y plazos establecidos para la entrega de trabajos."
     ]
    },
    {
     "seccion": "Actitudes frente al aprendizaje",
     "items": [
      "Muestra interés genuino y participación activa en la actividad propuesta, evidenciando motivación por el tema.",
      "Plantea sus dudas de manera clara, coherente y respetuosa, fomentando un ambiente de diálogo constructivo.",
      "Realiza aportes significativos al debate, contribuyendo con ideas relevantes y fundamentadas.",
      "Escucha con atención y respeto a sus compañeros, valorando sus opiniones y promoviendo la comunicación efectiva.",
      "Se evidencia preparación conceptual para el debate, demostrando conocimiento previo y comprensión del tema.",
      "Hace buen uso de los elementos empleados en clase, como recursos audiovisuales o materiales de apoyo, para enriquecer su participación."
     ]
    },
    {
     "seccion": "Actitudes de respeto y colaboración",
     "items": [
      "Cumple los acuerdos propuestos para el desarrollo de la actividad, mostrando compromiso y responsabilidad grupal.",
      "Respeta y complementa las opiniones de sus compañeros, promoviendo un ambiente de respeto y colaboración.",
      "Presenta sus opiniones de manera clara y ordenada, facilitando la comprensión y el diálogo durante el debate."
     ]
    },
    {
     "seccion": "Interés en clases",
     "items": [
      "Termina a tiempo las actividades asignadas en la clase.",
      "Organiza y entrega los trabajos de acuerdo a los parámetros solicitados por el docente.",
      "Realiza preguntas acerca de temas que no comprende."
     ]
    },
    {
     "seccion": "Participación en clase",
     "items": [
      "Busca información adicional a la que le proporciona el docente.",
      "Aporta con información adicional en clase cuando el docente o los compañeros exponen un tema."
     ]
    },
    {
     "seccion": "Tutorías",
     "items": [
      "Solicita tutorías sobre temas no comprendidos en clase.",
      "Asiste a las Tutorías autoconvocadas o convocadas por el docente."
     ]
    }
   ],
   "auto": [
    {
     "seccion": "Disciplina",
     "items": [
      "Soy puntual.",
      "Mantengo mi espacio de trabajo ordenado.",
      "Destino el espacio adecuado para mi aprendizaje.",
      "Cumplo con los tiempos y plazos establecidos para la entrega de trabajos."
     ]
    },
    {
     "seccion": "Relación con compañeros",
     "items": [
      "Participo activamente en el trabajo colaborativo"
     ]
    },
    {
     "seccion": "Atención a clases",
     "items": [
      "Presto la debida atención a clases cuando el docente o un compañero exponen algún tema."
     ]
    },
    {
     "seccion": "Interés en clases",
     "items": [
      "Termino a tiempo las actividades asignadas en la clase.",
      "Organizo y entrego los trabajos de acuerdo con los parámetros solicitados por el docente.",
      "Realizo preguntas acerca de temas que no comprendo."
     ]
    },
    {
     "seccion": "Participación en clase",
     "items": [
      "Busco información adicional a la que el docente me proporciona.",
      "Aporto con información adicional en clase cuando el docente o mis compañeros exponen un tema."
     ]
    },
    {
     "seccion": "Tutorías",
     "items": [
      "Solicito tutorías sobre temas no comprendidos en clase",
      "Asisto a las tutorías convocadas o autoconvocadas.",
      "Llevo material complementario para las tutorías."
     ]
    }
   ],
   "co": [
    {
     "seccion": "A. Criterios generales: desempeño y comportamiento observable en clase",
     "items": [
      "Participación: Aporta ideas pertinentes y se involucra en las actividades.",
      "Responsabilidad: Cumple acuerdos y tareas asumidas dentro del tiempo previsto.",
      "Escucha y respeto: Escucha y ofrece comentarios respetuosos, específicos y útiles.",
      "Colaboración: Comparte recursos, respeta roles y facilita el trabajo del equipo.",
      "Enfoque y apoyo: Mantiene el foco y pide u ofrece ayuda de manera oportuna.",
      "Cuidado y responsabilidad digital: Cuida equipos, archivos y espacio; respeta acuerdos de autoría y uso de IA."
     ]
    },
    {
     "seccion": "B. Criterios específicos: producto final de Imagen Digital (proyecto integrador)",
     "items": [
      "Respuesta a la consigna: El resultado responde al brief y su intención visual se reconoce: una idea clara expresada en una imagen.",
      "Encuadre y composición: La organización visual y el recorte dirigen la atención y apoyan el mensaje.",
      "Dominio técnico: Usa con control y precisión las herramientas trabajadas: corrección, capas, máscaras y composición, con un flujo no destructivo.",
      "Calidad de imagen: Conserva detalle y evita artefactos o pérdidas tonales que distraen; la resolución y el formato se ajustan a la salida.",
      "Comunicación visual e imagen-tipografía: Luz, color y contraste contribuyen al sentido buscado; cuando hay texto, imagen y tipografía forman un sistema legible y coherente.",
      "Entrega y sustentación: Entrega los archivos solicitados ordenados y explica sus decisiones con evidencias del trabajo; declara el uso de IA según el nivel indicado en el sílabo."
     ]
    }
   ],
   "trabajo_co": "Proyecto integrador (FAU Experience)"
  },
  "direccion": {
   "hetero": [
    {
     "seccion": "Actitudes básicas",
     "items": [
      "Mantiene el entorno ordenado como parte fundamental de la seguridad y la higiene en clase, asegurando un espacio propicio para el aprendizaje.",
      "Ordena y cuida con responsabilidad los materiales del aula, demostrando respeto por los recursos y facilitando su uso para todos.",
      "Cumple con los tiempos y plazos establecidos para la entrega de trabajos."
     ]
    },
    {
     "seccion": "Actitudes frente al aprendizaje",
     "items": [
      "Muestra interés genuino y participación activa en la actividad propuesta, evidenciando motivación por el tema.",
      "Plantea sus dudas de manera clara, coherente y respetuosa, fomentando un ambiente de diálogo constructivo.",
      "Realiza aportes significativos al debate, contribuyendo con ideas relevantes y fundamentadas.",
      "Escucha con atención y respeto a sus compañeros, valorando sus opiniones y promoviendo la comunicación efectiva.",
      "Se evidencia preparación conceptual para el debate, demostrando conocimiento previo y comprensión del tema.",
      "Hace buen uso de los elementos empleados en clase, como recursos audiovisuales o materiales de apoyo, para enriquecer su participación."
     ]
    },
    {
     "seccion": "Actitudes de respeto y colaboración",
     "items": [
      "Cumple los acuerdos propuestos para el desarrollo de la actividad, mostrando compromiso y responsabilidad grupal.",
      "Respeta y complementa las opiniones de sus compañeros, promoviendo un ambiente de respeto y colaboración.",
      "Presenta sus opiniones de manera clara y ordenada, facilitando la comprensión y el diálogo durante el debate."
     ]
    },
    {
     "seccion": "Interés en clases",
     "items": [
      "Termina a tiempo las actividades asignadas en la clase.",
      "Organiza y entrega los trabajos de acuerdo a los parámetros solicitados por el docente.",
      "Realiza preguntas acerca de temas que no comprende."
     ]
    },
    {
     "seccion": "Participación en clase",
     "items": [
      "Busca información adicional a la que le proporciona el docente.",
      "Aporta con información adicional en clase cuando el docente o los compañeros exponen un tema."
     ]
    },
    {
     "seccion": "Tutorías",
     "items": [
      "Solicita tutorías sobre temas no comprendidos en clase.",
      "Asiste a las Tutorías autoconvocadas o convocadas por el docente."
     ]
    }
   ],
   "auto": [
    {
     "seccion": "Disciplina",
     "items": [
      "Soy puntual.",
      "Mantengo mi espacio de trabajo ordenado.",
      "Destino el espacio adecuado para mi aprendizaje.",
      "Cumplo con los tiempos y plazos establecidos para la entrega de trabajos."
     ]
    },
    {
     "seccion": "Relación con compañeros",
     "items": [
      "Participo activamente en el trabajo colaborativo"
     ]
    },
    {
     "seccion": "Atención a clases",
     "items": [
      "Presto la debida atención a clases cuando el docente o un compañero exponen algún tema."
     ]
    },
    {
     "seccion": "Interés en clases",
     "items": [
      "Termino a tiempo las actividades asignadas en la clase.",
      "Organizo y entrego los trabajos de acuerdo con los parámetros solicitados por el docente.",
      "Realizo preguntas acerca de temas que no comprendo."
     ]
    },
    {
     "seccion": "Participación en clase",
     "items": [
      "Busco información adicional a la que el docente me proporciona.",
      "Aporto con información adicional en clase cuando el docente o mis compañeros exponen un tema."
     ]
    },
    {
     "seccion": "Tutorías",
     "items": [
      "Solicito tutorías sobre temas no comprendidos en clase",
      "Asisto a las tutorías convocadas o autoconvocadas.",
      "Llevo material complementario para las tutorías."
     ]
    }
   ],
   "co": [
    {
     "seccion": "A. Criterios generales: desempeño y comportamiento observable en clase",
     "items": [
      "Participación: Aporta ideas pertinentes y se involucra en las actividades.",
      "Responsabilidad: Cumple acuerdos y tareas asumidas dentro del tiempo previsto.",
      "Escucha y respeto: Escucha y ofrece comentarios respetuosos, específicos y útiles.",
      "Colaboración: Comparte recursos, respeta roles y facilita el trabajo del equipo.",
      "Enfoque y apoyo: Mantiene el foco y pide u ofrece ayuda de manera oportuna.",
      "Cuidado y responsabilidad digital: Cuida equipos, archivos y espacio; respeta acuerdos de autoría y uso de IA."
     ]
    },
    {
     "seccion": "B. Criterios específicos: Sistema Infográfico (producto de la Unidad 1)",
     "items": [
      "Cumplimiento de las siete piezas: Presenta 5 infografías: perfiles y funciones de DA y DG, pensamientos dominantes de DA y DG, y tendencias gráficas de DG con descripción y ejemplo. Incluye 2 brochures del genoma: DA y DG.",
      "Línea conceptual: Diferencia con precisión perfiles, funciones y pensamientos del DA y DG. Articula el ser, saber y hacer de cada perfil y sustenta la información.",
      "Línea gráfica: Mantiene unidad entre las siete piezas mediante tipografías, paleta cromática, composición y recursos gráficos consistentes.",
      "Línea comunicacional: Jerarquiza y sintetiza la información. Los textos son legibles y las relaciones entre textos, imágenes y gráficos facilitan la comprensión.",
      "Línea creativa: Propone soluciones propias y pertinentes al contenido. Las infografías y brochures aportan recursos visuales que explican y diferencian los temas.",
      "Proceso y sustentación: Presenta el video de 3 a 5 minutos que explica el proceso y justifica las líneas conceptual, gráfica, creativa y comunicacional. Entrega los archivos y enlaces solicitados."
     ]
    }
   ],
   "trabajo_co": "Sistema Infográfico — Unidad 1"
  }
 }
};
