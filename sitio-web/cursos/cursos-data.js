/* =========================================================
   FALSO VACÍO — Datos de las landing pages de cursos
   ---------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para cambiar
   textos o fotos de un curso. La plantilla (curso.js) arma la
   página con lo que encuentre aquí.

   CÓMO CAMBIAR LAS FOTOS
   1. Copia tus fotos a la carpeta  assets/img/cursos/
      (o a una subcarpeta por curso, p. ej. assets/img/cursos/nivel-1/).
   2. Cambia la ruta en "banner" o "galeria" del curso.
      Las rutas son desde la raíz del sitio: "assets/img/cursos/nivel-1/clase-1.jpg"
   3. Si una ruta no existe, la página muestra un recuadro
      "Foto pendiente" con el nombre del archivo: así se ve qué falta.
   Recomendado: fotos horizontales o verticales de al menos 1200 px,
   en JPG. Se muestran en blanco y negro (manual de marca) y toman
   color al pasar el cursor. Pon  color: true  en una foto para
   mostrarla siempre a color.

   CÓMO AGREGAR UN CURSO NUEVO
   1. Copia una entrada de abajo, cambia su clave (p. ej. 'impro-musical').
   2. Copia  cursos/nivel-1.html  como  cursos/impro-musical.html  y cambia
      data-curso="impro-musical", el <title> y la descripción.

   RESEÑAS: cada curso tiene una lista "resenas". Cada reseña lleva
   texto, nombre, grupo (opcional) y "ejemplo". Las reseñas con
   ejemplo: true son de relleno y se muestran con la marca
   "Reseña de ejemplo". Reemplázalas por opiniones reales de alumnos
   (con su permiso) y quita "ejemplo: true" antes de publicar.

   TEXTO EN CONTORNO: en "titulo" puedes encerrar palabras entre
   *asteriscos* para mostrarlas en contorno, y usar \n para un renglón nuevo.
   ========================================================= */

window.FV_CONTACTO = {
  whatsapp: '+57 000 000 0000',        // número de WhatsApp para inscripciones
  correo: 'hola@falsovacio.com',
  lugar: 'Sede Falso Vacío',
  inscripcion: 'https://forms.cloud.microsoft/r/wg10R7sGhw'   // formulario al que llevan los botones «Saltar al vacío»
};

window.FV_CURSOS = {

  'nivel-1': {
    nivel: 'Nivel 1',
    nombre: 'Fundamentos',
    titulo: 'Funda-\n*mentos*',
    color: 'verde',                      // naranja | turquesa | verde | morado | ocre | negro
    resumen: 'Tu primer curso de improvisación. No necesitas experiencia: solo ganas de jugar, escuchar y lanzarte al vacío con un grupo que te sostiene.',
    etiqueta: 'Más vendido',             // opcional: déjalo vacío para ocultarlo
    datos: [
      ['Duración', '10 semanas · 25 horas'],
      ['Horario', 'Martes 7:00 – 9:30 p.m.'],
      ['Inicio', '13 de enero'],
      ['Grupo', 'Máximo 16 personas']
    ],
    precio: 480000,
    cuotas: 2,
    cupos: 16,
    quedan: 5,
    requisito: 'Ninguno. Solo ropa cómoda y ganas de jugar.',

    fotos: {
      // 3 fotos del banner: [principal, secundaria, detalle]
      banner: [
        { src: 'assets/img/elenco-naranja.png', alt: 'El elenco de Falso Vacío improvisando en escena', posicion: 'center 30%' },
        { src: 'assets/img/agentes-bn.png', alt: 'Dos improvisadores en una escena de detectives', posicion: 'center 70%' },
        { src: 'assets/img/valentina.png', alt: 'Retrato de una integrante de la compañía', posicion: '85% center' }
      ],
      // galería: tantas como quieras; "pie" es opcional
      galeria: [
        { src: 'assets/img/elenco-naranja.png', alt: 'Grupo en escena', pie: 'Muestra final del ciclo anterior' },
        { src: 'assets/img/agentes-bn.png', alt: 'Escena de detectives', pie: 'Juegos de personaje' },
        { src: 'assets/img/turquesa-pixel.png', alt: 'Improvisador con micrófono', pie: 'Primera escena frente a público' },
        { src: 'assets/img/historias-ocre.png', alt: 'Elenco reunido', pie: 'El grupo, al final del curso' },
        { src: 'assets/img/valentina.png', alt: 'Retrato', pie: '' },
        { src: 'assets/img/cursos/nivel-1/clase-1.jpg', alt: 'Ejercicio de calentamiento', pie: 'Ejemplo de foto pendiente' }
      ]
    },

    aprenderas: [
      ['Escuchar de verdad', 'Dejar de pensar en lo que vas a decir y reaccionar a lo que pasa.'],
      ['Decir “sí, y además”', 'Aceptar las ideas del otro y construir encima de ellas.'],
      ['Perder el miedo al error', 'En impro equivocarse es material: aprenderás a usarlo.'],
      ['Crear escenas desde cero', 'Quién, qué y dónde: lo mínimo para que una historia arranque.'],
      ['Usar cuerpo y voz', 'Ocupar el espacio y comunicar sin depender solo de las palabras.'],
      ['Confiar en el grupo', 'Nadie improvisa solo: el grupo es tu red.']
    ],
    paraQuien: [
      'Nunca has hecho teatro, o hace mucho que no lo haces.',
      'Quieres ganar seguridad para hablar en público.',
      'Buscas un plan creativo semanal y un grupo nuevo.',
      'Te interesa pensar rápido y comunicarte mejor.'
    ],
    preguntas: [
      ['¿Necesito experiencia?', 'No. Este curso está pensado justamente para quien empieza de cero.'],
      ['¿Qué pasa si falto a una clase?', 'Puedes reponerla en otro grupo del mismo nivel, según disponibilidad.'],
      ['¿Cómo se paga?', 'Puedes pagar el total o en dos cuotas: la primera reserva tu cupo.'],
      ['¿Y si soy muy tímido o tímida?', 'Es más común de lo que crees. Avanzamos paso a paso y nadie está obligado a nada.']
    ],
    resenas: [
      { texto: 'Entré para perder el miedo a hablar en público y salí con un grupo de amigos y ganas de seguir al Nivel 2.', nombre: 'Laura M.', grupo: 'Grupo martes', ejemplo: true },
      { texto: 'Nunca había pisado un escenario. En la muestra final me reí tanto como el público.', nombre: 'Camilo T.', grupo: 'Grupo martes', ejemplo: true },
      { texto: 'Era mi plan de la semana para desconectarme del trabajo. Terminé pensando más rápido en las reuniones.', nombre: 'Daniela P.', grupo: 'Grupo sábados', ejemplo: true }
    ]
  },

  'nivel-2': {
    nivel: 'Nivel 2',
    nombre: 'Escena y personaje',
    titulo: 'Escena y\n*personaje*',
    color: 'turquesa',
    resumen: 'Ya sabes jugar: ahora toca construir. Personajes con cuerpo y voz, relaciones claras y escenas que avanzan con intención.',
    etiqueta: '',
    datos: [
      ['Duración', '10 semanas · 25 horas'],
      ['Horario', 'Jueves 7:00 – 9:30 p.m.'],
      ['Inicio', '15 de enero'],
      ['Requisito', 'Nivel 1']
    ],
    precio: 520000,
    cuotas: 2,
    cupos: 16,
    quedan: 9,
    requisito: 'Haber terminado el Nivel 1 (o una experiencia equivalente, que validamos en una clase de prueba).',
    fotos: {
      banner: [
        { src: 'assets/img/turquesa-pixel.png', alt: 'Improvisador con gorro y micrófono', posicion: 'center 25%' },
        { src: 'assets/img/valentina.png', alt: 'Retrato de una integrante de la compañía', posicion: '85% center' },
        { src: 'assets/img/agentes-bn.png', alt: 'Escena de personajes', posicion: 'center 70%' }
      ],
      galeria: [
        { src: 'assets/img/turquesa-pixel.png', alt: 'Improvisador en escena', pie: 'Trabajo de personaje' },
        { src: 'assets/img/agentes-bn.png', alt: 'Escena de detectives', pie: 'Relación y estatus' },
        { src: 'assets/img/historias-verde.png', alt: 'Actor con gabardina', pie: '' },
        { src: 'assets/img/elenco-naranja.png', alt: 'Grupo en escena', pie: 'Muestra final' }
      ]
    },
    aprenderas: [
      ['Personajes completos', 'Cuerpo, voz, ritmo y deseo: personajes que se sostienen solos.'],
      ['Relaciones claras', 'Definir rápido qué une a los personajes y qué está en juego.'],
      ['Objetivo y conflicto', 'Escenas que avanzan porque alguien quiere algo.'],
      ['Estatus', 'Usar el poder entre personajes para generar tensión y humor.'],
      ['Edición', 'Saber cuándo y cómo termina una escena.'],
      ['Escucha de grupo', 'Entrar, salir y apoyar escenas de los demás.']
    ],
    paraQuien: [
      'Terminaste el Nivel 1 y quieres seguir.',
      'Te sientes cómodo jugando pero tus escenas se quedan cortas.',
      'Quieres personajes más ricos y memorables.'
    ],
    preguntas: [
      ['¿Puedo entrar sin haber hecho el Nivel 1 con ustedes?', 'Sí, si tienes experiencia previa. Te invitamos a una clase de prueba para validar el nivel.'],
      ['¿Hay muestra final?', 'Sí, como en todos los niveles: una función frente a público real.'],
      ['¿Cómo se paga?', 'Puedes pagar el total o en dos cuotas: la primera reserva tu cupo.']
    ],
    resenas: [
      { texto: 'Mis personajes dejaron de ser “yo con otra voz”. Ahora tienen cuerpo, deseos y hasta manías.', nombre: 'Sofía R.', grupo: 'Grupo jueves', ejemplo: true },
      { texto: 'Por fin entendí por qué algunas escenas se caían. El trabajo de estatus me abrió la cabeza.', nombre: 'Julián G.', grupo: 'Grupo jueves', ejemplo: true },
      { texto: 'Más exigente que el Nivel 1, pero con la misma sensación de jugar con amigos.', nombre: 'Mariana L.', grupo: 'Grupo jueves', ejemplo: true }
    ]
  },

  'nivel-3': {
    nivel: 'Continuo jugando',
    nombre: 'Narrativa larga',
    titulo: 'Narrativa\n*larga*',
    color: 'morado',
    resumen: 'Historias de 45 minutos creadas en vivo, de principio a fin. Estructura, tramas que se cruzan y un show completo improvisado.',
    etiqueta: 'Últimos cupos',
    datos: [
      ['Duración', '12 semanas · 36 horas'],
      ['Horario', 'Sábados 10:00 a.m. – 1:00 p.m.'],
      ['Inicio', '17 de enero'],
      ['Requisito', 'Nivel 2']
    ],
    precio: 560000,
    cuotas: 2,
    cupos: 12,
    quedan: 2,
    requisito: 'Haber terminado el Nivel 2.',
    fotos: {
      banner: [
        { src: 'assets/img/historias-ocre.png', alt: 'El elenco reunido en escena', posicion: 'center 75%' },
        { src: 'assets/img/historias-verde.png', alt: 'Actor narrando con micrófono', posicion: '40% 60%' },
        { src: 'assets/img/elenco-naranja.png', alt: 'Grupo en escena', posicion: 'center 30%' }
      ],
      galeria: [
        { src: 'assets/img/historias-ocre.png', alt: 'Elenco reunido', pie: 'Show de cierre' },
        { src: 'assets/img/historias-verde.png', alt: 'Actor con gabardina', pie: 'Narrador en escena' },
        { src: 'assets/img/elenco-naranja.png', alt: 'Grupo en escena', pie: '' },
        { src: 'assets/img/agentes-bn.png', alt: 'Escena de detectives', pie: 'Tramas paralelas' }
      ]
    },
    aprenderas: [
      ['Estructura', 'Inicio, nudo y desenlace sin guion previo.'],
      ['Tramas paralelas', 'Varias historias que avanzan y se cruzan.'],
      ['Recuperar ideas', 'Traer de vuelta personajes y detalles en el momento justo.'],
      ['Ritmo', 'Alternar escenas largas, cortas, íntimas y corales.'],
      ['Formatos', 'Conocer y practicar formatos de show largo.'],
      ['Crear un show', 'Presentar una historia completa de 45 minutos.']
    ],
    paraQuien: [
      'Terminaste el Nivel 2 y quieres hacer shows completos.',
      'Te interesa la narrativa más que el chiste rápido.',
      'Quieres prepararte para formar parte de un elenco.'
    ],
    preguntas: [
      ['¿Es muy distinto a los niveles anteriores?', 'Sí: aquí el foco pasa de la escena a la historia completa.'],
      ['¿El show final es abierto?', 'Sí, se presenta en una función con boletería.'],
      ['¿Cómo se paga?', 'Puedes pagar el total o en dos cuotas: la primera reserva tu cupo.']
    ],
    resenas: [
      { texto: 'Aprendí que equivocarse en escena es un regalo. Eso me cambió también la forma de trabajar.', nombre: 'Andrés R.', grupo: 'Grupo sábados', ejemplo: true },
      { texto: 'Hacer 45 minutos de historia sin guion parecía imposible. El día del estreno salió solo.', nombre: 'Valeria C.', grupo: 'Grupo sábados', ejemplo: true },
      { texto: 'Lo mejor fue ver cómo una idea de la primera escena volvía al final y cerraba todo.', nombre: 'Felipe O.', grupo: 'Grupo sábados', ejemplo: true }
    ]
  },

  'explorando-el-vacio': {
    nivel: 'Nivel avanzado',
    nombre: 'Explorando el vacío',
    titulo: 'Explorando\nel *vacío*',
    color: 'negro',
    resumen: 'El laboratorio de la compañía, fuera de la galaxia de niveles. Investigación escénica, formatos experimentales y un show propio que se estrena frente a público.',
    etiqueta: 'Fuera de la galaxia',
    datos: [
      ['Duración', '12 semanas · 36 horas'],
      ['Horario', 'Miércoles 7:00 – 10:00 p.m.'],
      ['Inicio', '14 de enero'],
      ['Requisito', 'Continuo jugando o audición']
    ],
    precio: 620000,
    cuotas: 2,
    cupos: 10,
    quedan: 4,
    requisito: 'Haber terminado Continuo jugando o pasar una audición con la compañía.',
    fotos: {
      banner: [
        { src: 'assets/img/agentes-bn.png', alt: 'Dos improvisadores en una escena de suspenso', posicion: 'center 60%' },
        { src: 'assets/img/valentina.png', alt: 'Retrato de una integrante de la compañía', posicion: '85% center' },
        { src: 'assets/img/turquesa-pixel.png', alt: 'Improvisador con micrófono', posicion: 'center 25%' }
      ],
      galeria: [
        { src: 'assets/img/agentes-bn.png', alt: 'Escena de suspenso', pie: 'Laboratorio de género' },
        { src: 'assets/img/valentina.png', alt: 'Retrato', pie: '' },
        { src: 'assets/img/turquesa-pixel.png', alt: 'Improvisador', pie: 'Formatos experimentales' },
        { src: 'assets/img/historias-ocre.png', alt: 'Elenco', pie: 'Estreno del show propio' }
      ]
    },
    aprenderas: [
      ['Investigación escénica', 'Probar, fallar y descubrir lenguajes propios.'],
      ['Formatos experimentales', 'Romper las reglas que ya conoces, a propósito.'],
      ['Dirección y edición', 'Mirar la escena desde afuera y guiarla.'],
      ['Creación colectiva', 'Diseñar en grupo un show con identidad.'],
      ['Producción', 'Lo que hay detrás de una función: tiempos, luces, público.'],
      ['Estreno', 'Presentar el show propio en temporada.']
    ],
    paraQuien: [
      'Terminaste Continuo jugando o tienes trayectoria en impro.',
      'Quieres crear algo propio, no solo seguir ejercicios.',
      'Te interesa formar parte del elenco de Falso Vacío.'
    ],
    preguntas: [
      ['¿Cómo es la audición?', 'Una sesión corta de juegos con la compañía. Escríbenos para agendarla.'],
      ['¿Cuántas personas hay por grupo?', 'Máximo 10, para que el laboratorio sea personalizado.'],
      ['¿Cómo se paga?', 'Puedes pagar el total o en dos cuotas: la primera reserva tu cupo.']
    ],
    resenas: [
      { texto: 'Un espacio para romper todo lo que creía saber de impro. Salimos con un show que es nuestro.', nombre: 'Natalia V.', grupo: 'Laboratorio 2026', ejemplo: true },
      { texto: 'Aquí dejas de ser alumno y empiezas a crear. Es exigente, y por eso vale la pena.', nombre: 'Sebastián M.', grupo: 'Laboratorio 2026', ejemplo: true }
    ]
  }
};
