/* =========================================================
   FALSO VACÍO — Datos de las landing pages de los talleres
   ---------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para cambiar
   textos o fotos de un taller. La plantilla (curso.js) arma la
   página con lo que encuentre aquí.

   CÓMO CAMBIAR LAS FOTOS
   1. Copia tus fotos a  assets/img/cursos/<taller>/  (p. ej. assets/img/cursos/nivel-1/).
   2. "poster" es la imagen grande del banner ("Para qué…" de cada nivel).
      "galeria" se arma con fotos(carpeta, cantidad): usa foto-01.jpg, foto-02.jpg…
      Para más fotos, agrégalas con el siguiente número y sube la cantidad.
   3. Si una ruta no existe, la página muestra un recuadro
      "Foto pendiente" con el nombre del archivo: así se ve qué falta.
   Recomendado: JPG de 1600 px en su lado largo. Se muestran en blanco y
   negro (manual de marca) y toman color al pasar el cursor.

   RESEÑAS ("experiencias"): cada taller tiene una lista "resenas" con
   texto, nombre y grupo. Si la lista está vacía, la sección no aparece.

   TEXTO EN CONTORNO: en los títulos puedes encerrar palabras entre
   *asteriscos* para mostrarlas en contorno, y usar \n para un renglón nuevo.
   ========================================================= */

window.FV_CONTACTO = {
  whatsapp: '+57 312 802 2438',          // número de WhatsApp (se usa para los enlaces con mensaje)
  whatsappTexto: '312 802 24 38',        // cómo se muestra en el pie de página
  correo: 'contacto@falsovacio.com',
  inscripcion: 'https://forms.cloud.microsoft/r/wg10R7sGhw',   // formulario al que llevan los botones de inscripción
  escuela: 'Explorando el Vacío',        // nombre de la experiencia formativa
  pie: 'Falso Vacío · Grupo de teatro de improvisación',
  lema: '¡Salta al Vacío!',
  anio: 2027                             // año del pie de página (se usa el actual si es mayor)
};

/* Lista de fotos numeradas: assets/img/cursos/<carpeta>/foto-01.jpg … */
function fvFotos(carpeta, cantidad, alt) {
  return Array.from({ length: cantidad }, (_, i) => ({
    src: `assets/img/cursos/${carpeta}/foto-${String(i + 1).padStart(2, '0')}.jpg`,
    alt: `${alt} · foto ${i + 1}`
  }));
}

/* Textos comunes de las landings (cada taller puede cambiarlos en "textos") */
window.FV_TEXTOS = {
  nav: { aprenderas: '¿Qué aprenderás?', galeria: 'Así se vive', resenas: 'Experiencias', preguntas: 'Preguntas frecuentes', todos: 'Explora nuestros talleres' },
  cta: { small: '¡Inscríbete!', big: 'Quiero saltar al Vacío' },
  whatsapp: { small: '¿Tienes dudas?', big: 'Escríbenos por WhatsApp' },
  pago: 'Con facilidades de pago',
  fab: { tip: '¡Inscríbete en este taller aquí!', small: 'Inscríbete', big: 'Quiero saltar al Vacío' }
};

window.FV_CURSOS = {

  'nivel-1': {
    nivel: 'Nivel 1',
    nombre: 'Principios',
    miga: 'Taller impro · Nivel 1',
    etiqueta: 'Despegando Hacia el Vacío',
    titulo: 'Princi-\n*pios*',
    color: 'verde',                      // naranja | turquesa | verde | morado | ocre | negro
    resumen: 'Nuestro punto de entrada al teatro de improvisación. Para quienes tienen poca o ninguna experiencia y quieren jugar, comunicar, perderle el miedo a equivocarse, soltar el control y atreverse a crear en el falso vacío del escenario y la vida.',
    datos: [
      ['Duración', '8 semanas · +16 horas'],
      ['Horario', 'Miércoles 7:00 - 9:00 p.m.'],
      ['Inicio', '27 de enero']
    ],
    precio: 430000,
    poster: { src: 'assets/img/cursos/nivel-1/para-que.jpg', alt: 'Para jugar, para confiar, para escuchar, para comunicar, para pensar rápido, para aceptar el error, para colaborar en equipo. Salta al falso vacío.' },
    galeria: fvFotos('nivel-1', 12, 'Taller Nivel 1'),

    aprenderas: {
      eyebrow: 'En tu primer salto al vacío…',
      titulo: '¿Qué *aprenderás*?',
      items: [
        ['Escuchar', 'Disposición y presencia. Escuchar con todos los sentidos para conectar y crear con los demás.'],
        ['Aceptar', 'Trabajar con el error. Soltar el control. Recibir tus propias propuestas y las de los demás como nuevas posibilidades para construir.'],
        ['Desarrollar', 'Todo tiene potencial creativo inagotable. Tomar cualquier idea y transformarla con el otro.'],
        ['Explorar el cuerpo y la voz', 'Reconocer otras formas de expresarte, comunicarte y habitar el espacio.'],
        ['Saltar al vacío', 'Finalmente… perder el miedo y… ¡Saltar al Vacío!']
      ]
    },
    fotos: {
      titulo: 'Así se viven *nuestros talleres*',
      texto: 'Un vistazo a nuestros encuentros: juegos, ejercicios, escenas y momentos compartidos durante el proceso.'
    },
    experiencias: {
      eyebrow: 'Experiencias · Nivel 1',
      titulo: 'Lo que cuentan nuestros *Exploradores del Vacío*',
      texto: 'Cada Explorador llega con una expectativa diferente y se lleva una experiencia propia. Esto es lo que algunos de nuestros participantes han compartido:'
    },
    resenas: [
      { texto: 'Yo casi todos los días estoy expuesto frente al público, generalmente frente a un público médico, y siempre tengo la tranquilidad de saber qué voy a decir, qué voy a hablar, lo tengo muy claro. Por eso quise hacer este taller, quería saber qué pasaba conmigo cuando me quitaba esa tranquilidad. El taller de improvisación fue muy bueno, aprendí cosas nuevas, me divertí muchísimo, descubrí que también puedo confiar en lo que se me ocurre en el momento, no juzgar mis ideas y aprender a fluir con ellas, aceptar lo que está pasando.\n\nPara mí, saltar a ese vacío, a ese falso vacío, fue dar un paso muy importante en mi carrera. Ahora tengo herramientas para desarrollar mis talleres, para hablar en público, y me ha parecido una maravilla poder haber estado allí jugando y aprendiendo junto con Falso Vacío.', nombre: 'Diego Canaval', grupo: 'Nivel 1 · 2026' },
      { texto: 'Recomiendo muchísimo Falso Vacío. Es un espacio donde no solo aprendes, sino que también creces como persona, ganas confianza y pierdes poco a poco el miedo a hablar y desenvolverte frente al público. Las personas que hacen parte de este lugar son maravillosas; te hacen sentir en familia y crean un ambiente muy cercano, acogedor y divertido.\n\nCada encuentro se convierte en una experiencia increíble, llena de risas, aprendizajes y momentos especiales. Es mucho más que un espacio de formación: es una pequeña familia en la que aprendes, te diviertes, te descubres y creces.', nombre: 'Lina Rendón', grupo: 'Nivel 1 · 2026' },
      { texto: 'Sentí que la gente hacía como una comunidad muy interesante, en la que todo el mundo está como abierto a participar con el otro, uno se siente muy dispuesto a hacer las cosas, porque ese ánimo grupal inmediatamente lo subía a uno, sentí que conocía personas maravillosas, sentí que esto me aporta un montón de habilidades blandas para comunicarme y para desempeñarme como en la vida, pues al final uno todo el tiempo, la vida le coloca cosas que uno no tiene tiempo de planear, sino que directamente tiene que responder con espontaneidad y la Impro me colaboró un montón con eso, y creo que lo principal es que es demasiado divertido, pues la cantidad de risa, la cantidad de ideas graciosas, de imágenes charras, de comentarios inteligentes o bobadas, que simplemente lo hacen soltar un montón de carcajadas, fue demasiado hermoso, la experiencia es maravillosa.', nombre: 'Esteban Arias', grupo: 'Nivel 1 · 2026' }
    ],
    paraQuien: {
      eyebrow: '¿Es para ti?',
      titulo: 'Este espacio *es para ti* si…',
      items: [
        'Quieres acercarte al teatro y/o a la improvisación, aunque nunca hayas tomado una clase.',
        'Te gustaría expresarte con mayor confianza y comunicarte mejor.',
        'Buscas desarrollar tu creatividad y explorar nuevas formas de resolver situaciones.',
        'Quieres fortalecer tu escucha y aprender a construir ideas con otras personas.'
      ],
      nota: 'No necesitas experiencia previa. Solo ropa cómoda, disposición para jugar y ganas de explorar.'
    },
    preguntas: {
      titulo: 'Antes de dar *el salto…*',
      items: [
        ['¿Necesito experiencia previa en teatro?', '¡Para nada! Nuestro nivel 1 está pensado para personas que quieren descubrir la improvisación desde cero. No necesitas conocimientos ni experiencia escénica.'],
        ['¿Qué pasa si falto a una clase?', 'Con tres ausencias puedes continuar asistiendo, pero no podremos entregar el certificado de participación artística. Con excepción de situaciones particulares.'],
        ['¿Cómo puedo pagar?', 'Puedes realizar el pago completo o elegir la opción de cuotas disponible para este ciclo. Tu inscripción se confirma una vez realizado el proceso de pago.'],
        ['¿Y si soy una persona tímida?', '¡También hay espacio para ti! No necesitas ser extrovertido ni tener ocurrencias todo el tiempo. Avanzamos progresivamente y cada persona encuentra su propia manera de participar.']
      ]
    },
    llamado: {
      titulo: '¡Tu próximo salto *comienza aquí!*',
      texto: 'Date la oportunidad de jugar, aprender y descubrir la improvisación.',
      boton: '¡Quiero saltar al vacío!'
    }
  },

  'nivel-2': {
    nivel: 'Nivel 2',
    nombre: 'Herramientas',
    miga: 'Taller impro · Nivel 2',
    etiqueta: 'Preparando el Salto al Vacío',
    titulo: 'Herra-\n*mientas*',
    color: 'turquesa',
    resumen: 'Ya conoces el juego. Ahora es momento de llevar tus ideas más lejos. Explora personajes, construye relaciones y crea escenas e historias que evolucionan con intención, sin dejar de jugar y sorprenderte en el camino.',
    datos: [
      ['Duración', '8 semanas · +16 horas'],
      ['Horario', 'Miércoles 7:00 - 9:00 p.m.'],
      ['Inicio', '27 de enero']
    ],
    precio: 430000,
    poster: { src: 'assets/img/cursos/nivel-2/para-que.jpg', alt: 'Para jugar, para vivir historias, para crear mundos, para habitar personajes. Salta al falso vacío.' },
    galeria: fvFotos('nivel-2', 12, 'Taller Nivel 2'),
    aprenderas: {
      eyebrow: 'En este nivel',
      titulo: '¿Qué *aprenderás*?',
      items: [
        ['Construir en colectivo', 'Fortalecer la escucha grupal, reconocer cuándo entrar o salir de una escena y aportar al desarrollo de las historias de los demás.'],
        ['Darle rumbo a las escenas', 'Crear situaciones en las que los personajes tengan objetivos, encuentren obstáculos y hagan avanzar la historia.'],
        ['Dar forma a las historias', 'Aprender a reconocer los momentos importantes de una escena y encontrar cuándo continuar, transformar o cerrar.'],
        ['La plataforma', 'Comprender los elementos mínimos necesarios que hacen la escena improvisada.'],
        ['Crear personajes', 'Explorar el cuerpo, la voz, el ritmo y los deseos para construir personajes únicos y reconocibles.'],
        ['Jugar con el estatus', 'Explorar las dinámicas de poder entre personajes para enriquecer las relaciones y generar situaciones inesperadas.']
      ]
    },
    fotos: {
      titulo: 'Así se viven *nuestros talleres*',
      texto: 'Un vistazo a nuestros encuentros: juegos, ejercicios, escenas y momentos compartidos durante el proceso.'
    },
    experiencias: {
      eyebrow: 'Experiencias · Nivel 2',
      titulo: 'Lo que cuentan nuestros *Exploradores del Vacío*',
      texto: 'Cada proceso es una oportunidad para descubrir nuevas herramientas, explorar posibilidades y llevar el juego un paso más allá. Esto es lo que algunos de nuestros participantes han compartido:'
    },
    resenas: [],                          // pendientes: testimonios reales del Nivel 2
    paraQuien: {
      eyebrow: '¿Es para ti?',
      titulo: 'Este espacio *es para ti* si…',
      items: [
        'Ya tienes conocimientos básicos de improvisación y quieres seguir explorando.',
        'Disfrutas de jugar con el falso vacío pero quieres darle mayor desarrollo y profundidad a tus historias.',
        'Te interesa construir personajes con identidad, relaciones y objetivos claros.',
        'Quieres desarrollar historias en colectivo y descubrir nuevas posibilidades en escena.'
      ],
      requisito: 'Haber cursado nuestro taller de impro nivel 1 o contar con experiencia equivalente en improvisación teatral que nos puedas dar a conocer.'
    },
    preguntas: {
      titulo: 'Antes de dar *el salto…*',
      items: [
        ['¿Puedo entrar sin haber hecho un taller previamente con Falso Vacío?', '¡Sí! Si ya tienes experiencia en improvisación teatral, podemos conocerte a ti y a las herramientas necesarias para participar. Te invitamos a sumarte a nuestras clases abiertas.'],
        ['¿Hay una muestra final?', 'Sí. Opcionalmente al finalizar el proceso tendrás la oportunidad de compartir lo aprendido en una muestra académica frente al público.'],
        ['¿Qué diferencia hay entre el nivel 1 y el nivel 2 de nuestros talleres?', 'En el nivel 1 descubres los principios de la improvisación para la escena y la vida: escuchar, aceptar y desarrollar. En el nivel 2 llevamos esas herramientas a la construcción de personajes, relaciones, escenas e historias con mayor intención.'],
        ['¿Necesito tener personajes o historias preparados?', 'No. Todo se construye durante la improvisación. Aprenderás herramientas para desarrollar tus propuestas en el momento, sin necesidad de llegar con ideas previamente preparadas.']
      ]
    },
    llamado: {
      titulo: '¡Es momento de dar *el siguiente salto!*',
      texto: 'Lleva tus ideas más lejos, construye nuevas historias y sigue explorando todo lo que puedes hacer con la impro.',
      boton: '¡Quiero saltar al vacío!'
    }
  },

  'nivel-3': {
    nivel: 'Nivel continuo',
    nombre: 'Impro práctica',
    miga: 'Impro práctica · Nivel continuo',
    etiqueta: 'Jugando en el Vacío',
    titulo: 'Un espacio para\n*seguir jugando*',
    color: 'morado',
    resumen: 'Ya conoces la impro y quieres seguir explorando. Encuentra un espacio para practicar, experimentar ideas, crear escenas y compartir con otros improvisadores. Aquí el objetivo es seguir jugando, descubrir nuevas posibilidades y disfrutar del escenario.',
    datos: [
      ['Duración', '8 semanas · +16 horas'],
      ['Horario', 'Jueves 7:00 - 9:00 p.m.'],
      ['Inicio', '28 de enero'],
      ['Dirigido a', 'Improvisadores con experiencia previa.']
    ],
    precio: 430000,
    poster: { src: 'assets/img/cursos/nivel-3/para-que.jpg', alt: 'Para jugar con otros, para disfrutar el salto, para probar nuevas ideas, para improvisar sin miedo, para continuar creando historias. Salta al falso vacío.' },
    galeria: fvFotos('nivel-3', 12, 'Nivel continuo'),
    textos: {
      nav: { aprenderas: '¿Qué vamos a practicar?' },
      fab: { tip: '¡Inscríbete en este espacio aquí!' }
    },
    aprenderas: {
      eyebrow: 'En este espacio',
      titulo: '¿Qué vamos a *practicar*?',
      items: [
        ['Seguir jugando', 'Mantener viva la espontaneidad, soltar las ideas y disfrutar de la improvisación.'],
        ['Experimentar nuevas ideas', 'Probar propuestas, explorar posibilidades y descubrir diferentes maneras de abordar una escena.'],
        ['Crear personajes y mundos', 'Dar vida a personajes, imaginar universos y construir situaciones en colectivo.'],
        ['Salir de lo conocido', 'Enfrentarnos a pequeños retos que nos inviten a probar cosas diferentes y ampliar nuestras posibilidades.'],
        ['Compartir con otros improvisadores', 'Encontrarnos, conectar y aprender de las propuestas de quienes también disfrutan de la impro.'],
        ['Disfrutar el escenario', 'Jugar sin la presión de tener que hacerlo perfecto. Explorar, equivocarnos, sorprendernos y volver a intentarlo.']
      ]
    },
    fotos: {
      titulo: 'Así se vive *la experiencia*',
      texto: 'Juegos, personajes, escenas inesperadas y encuentros que nos recuerdan por qué nos gusta improvisar.'
    },
    resenas: [],                          // se agregan con testimonios reales del próximo ciclo
    paraQuien: {
      eyebrow: '¿Es para ti?',
      titulo: 'Este espacio *es para ti* si…',
      items: [
        'Ya has practicado improvisación teatral y quieres seguir jugando.',
        'Disfrutas crear escenas, personajes e historias con otras personas.',
        'Buscas un espacio para practicar y experimentar sin tanta presión técnica o teórica.',
        'Quieres compartir con otros improvisadores y mantener vivo el juego escénico.'
      ],
      requisito: 'Contar con experiencia previa en improvisación teatral.'
    },
    preguntas: {
      titulo: 'Antes de sumarte *al juego*',
      items: [
        ['¿Necesito experiencia previa en improvisación?', 'Sí. Este espacio está pensado para personas que ya han tenido un acercamiento a la improvisación teatral y conocen sus principios básicos.'],
        ['¿Tengo que haber hecho los talleres de Falso Vacío?', 'No. Puedes venir de otros procesos de formación o grupos de improvisación. Lo importante es que tengas experiencia previa para poder integrarte a las dinámicas del espacio.'],
        ['¿Es un taller avanzado?', 'No está planteado como un nivel avanzado ni como una profundización técnica. Es un espacio para practicar, explorar y disfrutar de la improvisación a través del juego.'],
        ['¿Vamos a preparar un espectáculo?', 'El objetivo principal no es montar un espectáculo, sino mantener activa la práctica de la impro, crear escenas y compartir el juego. Pero de acuerdo con la dinámica grupal se puede ¡realizar uno!']
      ]
    },
    llamado: {
      titulo: '¡Siempre hay una razón *para seguir jugando!*',
      texto: 'Imagina mundos, crea personajes y disfruta de la improvisación.',
      boton: '¡Quiero saltar al vacío!'
    }
  },

  'explorando-el-vacio': {
    nivel: 'Nivel avanzado',
    nombre: 'Inmersiones',
    miga: 'Nivel avanzado',
    etiqueta: 'Inmersiones',
    titulo: 'Explora más allá\nde *lo que ya conoces*',
    color: 'negro',
    resumen: 'Las Inmersiones son espacios para explorar y profundizar en aspectos específicos del teatro de improvisación. Cada ciclo se trabaja un tema, una mirada o un conjunto de herramientas diferente para ampliar tus posibilidades escénicas, experimentar y descubrir nuevas formas de crear.',
    datos: [
      ['Duración', '8 semanas · +16 horas'],
      ['Horario', 'Lunes 7:00 - 9:00 p.m.'],
      ['Inicio', '25 de enero'],
      ['Dirigido a', 'Improvisadores con experiencia previa.']
    ],
    precio: 430000,
    poster: { src: 'assets/img/cursos/explorando-el-vacio/para-que.jpg', alt: 'Para improvisar con estilo, para habitar otros universos, para transformar personajes, para dominar códigos escénicos. Salta al falso vacío.' },
    galeria: fvFotos('explorando-el-vacio', 12, 'Inmersiones'),
    textos: {
      nav: { aprenderas: 'Próxima Inmersión', resenas: 'Lo que dicen nuestros Exploradores' },
      cta: { small: '¡Inscríbete!', big: 'Sumérgete en la impro' },
      fab: { tip: '¡Inscríbete en este espacio aquí!', big: 'Quiero sumergirme en el Vacío' }
    },
    aprenderas: {
      eyebrow: 'Próxima Inmersión',
      titulo: 'Una historia y *mil estilos*',
      items: [
        ['Reconocer géneros', 'Identificar sus características, convenciones y elementos narrativos.'],
        ['Crear atmósferas', 'Utilizar el cuerpo, la voz, el espacio y la imaginación para construir universos reconocibles.'],
        ['Construir personajes', 'Explorar arquetipos, motivaciones y relaciones propias de varios géneros.'],
        ['Transformar historias', 'Experimentar con las convenciones de cada género y encontrar maneras propias de llevarlas a escena.'],
        ['Improvisar en distintos estilos', 'Integrar lo explorado para crear escenas e historias desde el juego colectivo.']
      ]
    },
    fotos: {
      titulo: 'Así se viven *las inmersiones*',
      texto: 'Conoce algunos momentos de nuestras Inmersiones: ejercicios, exploraciones, descubrimientos y escenas construidas en colectivo.'
    },
    experiencias: {
      eyebrow: 'Voces del vacío',
      titulo: 'Lo que dicen *nuestros Exploradores*',
      texto: 'Experiencias de quienes se han atrevido a explorar nuevas posibilidades de la improvisación.'
    },
    resenas: [],                          // pendientes: testimonios reales de las Inmersiones
    paraQuien: {
      eyebrow: '¿Es para ti?',
      titulo: 'Las inmersiones *son para ti* si…',
      items: [
        'Ya tienes experiencia en improvisación teatral y quieres seguir explorando.',
        'Te interesa profundizar en herramientas, técnicas o aspectos específicos de la impro.',
        'Disfrutas experimentar, asumir retos y descubrir nuevas maneras de construir escenas.',
        'Quieres compartir con otros improvisadores y enriquecer tu práctica escénica.'
      ],
      requisito: 'Contar con experiencia previa en teatro de improvisación. No es obligatorio haber realizado nuestros talleres.'
    },
    preguntas: {
      titulo: 'Antes de sumergirte *en la impro*',
      items: [
        ['¿Tengo que haber cursado los talleres anteriores de Falso Vacío?', 'No. Las Inmersiones son experiencias independientes. Puedes participar si tienes experiencia previa en improvisación teatral, aunque no hayas realizado nuestros talleres.'],
        ['¿Necesito experiencia en el tema de la Inmersión?', 'No. Lo importante es que tengas experiencia en teatro de improvisación. Cada Inmersión te acercará a un tema específico a través de ejercicios, exploraciones y práctica escénica.'],
        ['¿Las Inmersiones son talleres permanentes?', 'No. Cada Inmersión tiene una temática y una duración propias. Puedes participar en las que más te interesen y continuar explorando diferentes aspectos de la improvisación.'],
        ['¿Cómo puedo inscribirme?', 'Puedes completar el formulario de inscripción o escribirnos por WhatsApp para resolver tus dudas y confirmar tu cupo.']
      ]
    },
    llamado: {
      titulo: '¿Te atreves a explorar *el falso vacío profundo?*',
      texto: 'Sumérgete en otra forma de improvisar, descubre nuevas herramientas y lleva tus historias a lugares inesperados.',
      boton: '¡Quiero vivir esta Inmersión!'
    }
  }
};
