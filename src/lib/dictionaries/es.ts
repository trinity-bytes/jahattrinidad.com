import type { Dictionary } from '../i18n';
import { chatEs } from '../chat/script.es';

export const es: Dictionary = {
  meta: { homeTitle: 'Jahat Trinidad · Design Engineer — Frontend y producto', homeDescription: 'Jahat Trinidad, Design Engineer en Lima, Perú. Diseño y desarrollo productos web de punta a punta, del primer boceto al sitio publicado. Mira mis proyectos.', ogImageAlt: 'Jahat Trinidad en una colina al atardecer, junto a la frase «Creo productos que la gente usa de verdad».', workDescription: 'Proyectos de Jahat Trinidad, Design Engineer en Lima: casos de estudio, apps web, herramientas y experimentos, con mi aporte, el stack y enlaces al código.', notesDescription: 'Notas de Jahat Trinidad, Design Engineer en Lima: ensayos y tutoriales en inglés sobre cómo diseño, desarrollo y publico productos web, y mis decisiones.', linksDescription: 'Los enlaces de Jahat Trinidad, Design Engineer en Lima, Perú: proyectos, notas, CV, contacto y perfiles en GitHub, LinkedIn, YouTube, Instagram y X.', ogSignature: 'Jahat Trinidad · jahattrinidad.com', workWhat: 'Productos y casos de estudio', notesWhat: 'Sobre diseño y desarrollo', linksWhat: 'Perfiles, CV y contacto', aboutDescription: 'Sobre Jahat Trinidad, Design Engineer en Lima, Perú: cómo pasé de desarmar cosas a crear productos web, qué estudio y cómo trabajo cada día.', aboutWhat: 'Mi historia y cómo trabajo', projectWhat: 'Proyecto web', projectSignatures: ['Por Jahat Trinidad, Design Engineer.', 'Un proyecto del portafolio de Jahat Trinidad.', 'Del portafolio de Jahat Trinidad, Design Engineer en Lima.', 'Un proyecto del portafolio de Jahat Trinidad, Design Engineer en Lima, Perú.', 'Del portafolio de Jahat Trinidad, Design Engineer en Lima, Perú: qué es, cómo funciona y por qué.', 'Un proyecto del portafolio de Jahat Trinidad, Design Engineer en Lima, Perú, que diseña y desarrolla para la web.', 'Del portafolio de Jahat Trinidad, Design Engineer en Lima, Perú: qué hace, cómo se construyó y las decisiones detrás.'], postSignatures: ['Por Jahat Trinidad, Design Engineer.', 'Una nota de Jahat Trinidad, Design Engineer en Lima.', 'Una nota de Jahat Trinidad, Design Engineer en Lima, Perú, sobre la web.', 'Una nota de Jahat Trinidad, Design Engineer en Lima, Perú, sobre crear para la web.', 'Una nota de Jahat Trinidad, Design Engineer en Lima, Perú, sobre cómo diseñar y desarrollar para la web.', 'Una nota de Jahat Trinidad, Design Engineer en Lima, Perú, sobre cómo diseñar, desarrollar y publicar productos web.', 'De las notas de Jahat Trinidad, Design Engineer en Lima, Perú, sobre cómo diseñar, desarrollar y publicar productos web de punta a punta.'] },
  nav: { home: 'Inicio', brand: 'Jahat Trinidad', brandInside: '@trinitybytes', navigation: 'Navegación principal', skipToContent: 'Ir al contenido', links: 'Enlaces', work: 'Proyectos', experience: 'Experiencia', notes: 'Notas', about: 'Sobre mí', contact: 'Contacto', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', elsewhere: 'En otros sitios', availability: 'Disponible para prácticas.', language: 'Idioma' },
  home: {
    hero: { role: 'Design Engineer · Frontend y producto', headline: ['Diseño productos y los desarrollo,', 'del boceto al código que funciona.'], promise: 'Nada se pierde entre el diseño y el código: se ve bien, funciona y llega antes.', cta: 'Ver proyectos', projectsLabel: 'Proyectos destacados', position: (current, total) => `${current} de ${total}`, show: (project) => `Mostrar ${project}`, pause: 'Pausar el muro de proyectos', play: 'Reproducir el muro de proyectos' },
    work: { marker: 'Proyectos destacados', headline: 'Abre el que quieras.', sub: 'Por fuera, lo que hace por las personas. Por dentro, cómo lo construí.', seeAll: (count) => `Ver todos los proyectos · ${count}`, open: 'Ver detalles técnicos', close: 'Ocultar detalles técnicos', opened: (project) => `${project} por dentro`, rows: { stack: 'Stack', owned: 'Mi aporte', decision: 'Decisión clave' } },
    values: {
      marker: 'Lo que obtienes', headline: ['Lanzamientos más rápidos.', 'Menos traspasos.', 'Sin rehacer.'], sub: 'Lo que tu equipo gana con una persona que diseña y desarrolla. Cada punto se demuestra en un producto que lancé.', open: 'Cómo lo hago', close: 'Cerrar',
      rows: [
        { title: 'De ideas a productos funcionales, rápido.', description: 'Llevo una idea inicial a un producto que la gente puede usar, sin esperar a un diseñador y un desarrollador por separado.', practice: 'Una primera versión funcional en la primera semana.', detail: 'Una versión inicial lista para desplegar pronto, seguida de pequeñas versiones etiquetadas, en lugar de un desarrollo largo e invisible.' },
        { title: 'Un puente entre diseño e ingeniería.', description: 'Hablo ambos idiomas: diseños que tus ingenieros pueden construir y código que tus diseñadores reconocen como propio.', practice: 'Versiones pequeñas y numeradas.', detail: 'Los cambios de interfaz y rendimiento salen en versiones pequeñas, a veces varias en un día, nunca en una gran entrega.' },
        { title: 'Hecho para crecer, no para rehacerse.', description: 'Planeo lo que sigue para que las nuevas funciones se integren a lo existente, sin empezar de cero.', practice: 'Ampliar la base, no bifurcarla.', detail: 'Las nuevas funciones llegan a la misma Worker API, sin descartar la primera versión.' },
      ],
      proof: 'Prueba', gardenTitle: 'Inspiration Garden', gardenDescription: 'Una herramienta para guardar referencias de diseño, herramientas, librerías, artículos y tutoriales que encuentro en la web. Diseñada, desarrollada y lanzada por mí.', facts: [{ figure: '7 días', description: 'del primer commit al lanzamiento' }, { figure: '1 persona', description: 'producto, diseño y código' }, { figure: '1 semana', description: 'del lanzamiento a nuevas funciones' }], gardenLink: 'Cómo se creó el Garden', pause: 'Pausar el video de fondo', play: 'Reproducir el video de fondo',
    },
    experience: { marker: 'Experiencia', headline: 'Dónde he aportado', sub: 'Trabajo, voluntariado y lo que hago fuera de clase, y lo que cada experiencia me dejó.' },
    notes: { marker: 'Notas', headline: 'Notas sobre crear cosas', latest: 'Último artículo', also: 'También publicado', inLanguage: { en: 'en inglés', es: 'en español', pt: 'en portugués' } },
    about: { marker: 'Sobre mí', heading: 'Desarmaba cosas. Ahora las construyo.', text: 'Curioso desde niño, desarmaba todo para ver cómo funcionaba por dentro. Después vinieron el diseño gráfico, la docencia y ahora Ingeniería de Software en la UPC.', link: 'Más sobre mí', photosAlt: 'Dos fotos que se unen en una: unas manos forman un corazón alrededor de una cascada en el bosque.' },
    outside: {
      work: { marker: '03 — PROYECTOS DESTACADOS', seeAll: (count) => `Ver todos los proyectos · ${count}` }
    },
    inside: {
      work: { marker: '03 — PROYECTOS DESTACADOS · CÓMO SE HICIERON', headline: 'Cómo está hecho cada uno', seeAll: (count) => `Ver todos los proyectos · ${count}`, rowLabels: { stack: 'Stack', owned: 'Mi aporte', decision: 'Decisión clave' } },
    },
  },
  work: { eyebrow: 'PROYECTOS · PRODUCTOS, HERRAMIENTAS Y EXPERIMENTOS', headline: 'Cosas que diseñé y desarrollé, desde el primer boceto hasta su publicación.', sub: 'Los destacados incluyen la historia completa. Después encontrarás más proyectos y, al final, pequeños experimentos.', featuredMarker: '01 — DESTACADOS', moreMarker: '02 — MÁS PROYECTOS', moreHeading: 'Más proyectos', featuredHeading: 'Proyectos destacados', solo: 'Individual', moreSub: 'Herramientas, páginas y juegos publicados. De menor alcance, con el mismo cuidado.', experimentsMarker: '03 — PEQUEÑOS EXPERIMENTOS', experimentsHeading: 'Pequeños experimentos', seeProject: 'Ver proyecto', live: 'Ver sitio', code: 'Código', play: 'Jugar', moreExperiments: 'Más experimentos en GitHub', stars: (count) => (count === 1 ? '1 estrella' : `${count} estrellas`), forks: (count) => (count === 1 ? '1 fork' : `${count} forks`), updated: (date) => `actualizado ${date}` },
  caseStudy: { allWork: 'Todos los proyectos', nextProjectHeading: 'Siguiente proyecto', scrollableTable: (title) => `${title} — tabla desplazable`, eyebrow: 'CASO DE ESTUDIO', openProject: 'Abrir proyecto', source: 'Código en GitHub', atAGlance: 'DE UN VISTAZO', myRole: 'Mi rol', builtWith: 'Hecho con', status: 'Estado', contributors: 'Quiénes contribuyen', problemMarker: '01 — EL PROBLEMA', requirements: 'Requisitos', constraint: 'Limitación', featuresMarker: '02 — QUÉ HACE', underTheHood: 'Por dentro', decisionsMarker: '03 — DECISIONES', choice: 'La elección', why: 'Por qué', cost: 'El costo', mistakesMarker: '04 — EN QUÉ ME EQUIVOQUÉ', growthMarker: '05 — CÓMO CRECIÓ' },
  notes: { eyebrow: 'Notas · escritos y otros sitios', writingMarker: '01 — ESCRITOS', writingHeading: 'Ensayos y tutoriales', essay: 'Ensayo', tutorial: 'Tutorial', elsewhereLatest: 'En otros sitios · Recientes', allWriting: 'Todos los escritos', rssFeed: 'Feed RSS', latest: 'Reciente', headline: 'Lo que aprendo al crear, escrito para recordarlo.', sub: 'Ensayos sobre cómo decido y tutoriales para seguir paso a paso.', allNotes: 'Todas las notas' },
  // "Por qué construyo": el relato del propio Jahat (2026-11-27), con las erratas corregidas.
  about: {
    eyebrow: 'Sobre mí · quién soy',
    headline: 'Soy Jahat, Design Engineer en\u00a0Lima, Perú.',
    sub: 'Diseño y desarrollo productos web de punta a punta, del primer boceto al sitio publicado.',
    shortMarker: '01 — LA VERSIÓN CORTA',
    shortHeading: 'Diseño productos y luego los construyo.',
    intro: 'Soy estudiante de Ingeniería de Software en la UPC y diseño y desarrollo productos completos. Antes del código pasé tres años como diseñador gráfico, así que cómo se ve un producto y cómo funciona salen de la misma persona.',
    portraitAlt: 'Jahat Trinidad apoyado en un árbol en un parque, con la luz cálida de la tarde.',
    facts: [
      { label: 'Rol', value: 'Design Engineer · frontend y producto' },
      { label: 'Estudios', value: 'Ingeniería de Software en la UPC, 6.º ciclo' },
      { label: 'Diseñando desde', value: '2019, como diseñador gráfico' },
      { label: 'Construyo con', value: 'TypeScript, Vue, React y Astro' },
    ],
    storyMarker: '02 — CÓMO LLEGUÉ AQUÍ',
    storyHeading: 'Desarmaba cosas. Ahora las construyo.',
    storyNote: 'Los puestos detrás de esta historia, con fechas y detalles, están en mi experiencia.',
    seeExperience: 'Ver mi experiencia',
    whyLabel: 'Por qué construyo',
    why: [
      { label: 'De niño', text: 'Desde niño siempre fui curioso. Mis seres cercanos recuerdan que desde muy pequeño desarmaba todo lo que encontraba para ver cómo estaba hecho por dentro. Conforme fui creciendo empecé a entender mejor, desde juguetes hasta perfumes, aprendí a volver a armarlos y empecé a reparar mis juguetes averiados.' },
      { label: 'Creciendo', text: 'Desde siempre he mostrado aptitudes creativas y me he acercado a la música, el teatro y el debate. Eso, sumado a mi gusto por el buen diseño, me encaminó a aprender diseño, producción audiovisual y temas afines.' },
      { label: 'Luego, el código', text: 'Más adelante conocí la programación y quedé enamorado de ella. Para mí era casi un superpoder: era como construir lo que sea que mi imaginación pudiera crear. Por eso me fui por el lado del desarrollo, porque ahí confluyen las pasiones que tuve toda la vida.' },
    ],
    pathLabel: 'El camino hasta ahora',
    path: [
      { years: '2019–2022', text: 'Empecé en el diseño gráfico. En Bionutricel construí una marca desde la investigación de mercado, y luego sus redes sociales y materiales impresos. En 2022 también rediseñé la identidad de Alto Huallaga Radio & TV.' },
      { years: '2022–2023', text: 'En la Municipalidad de Oxapampa monitoreé más de 30 cámaras, redacté los reportes diarios de incidencias y gestioné las redes sociales de la oficina de seguridad como community manager.' },
      { years: '2023', text: 'Enseñé en un colegio secundario de Madre de Dios. Diseñé un curso que introdujo a los estudiantes al desarrollo web y la creación de contenido, enseñé programación con VS Code y edición con Photoshop y OpenShot, y coordiné las actividades musicales del colegio.' },
      { years: '2024–actualidad', text: 'Empecé Ingeniería de Software en la UPC, en Lima. Desde entonces diseño y desarrollo productos web de punta a punta. Inspiration Garden es uno que hice por mi cuenta: producto, diseño y código.' },
    ],
    quote: 'El trabajo de marca me enseñó sistemas; la docencia, a explicar; y gestionar comunidades, a escuchar a los usuarios. Uso las tres cosas cada vez que creo algo.',
    workMarker: '03 — CÓMO TRABAJO',
    workHeading: 'Pasos cortos, publicados pronto y por escrito.',
    principles: [
      { title: 'Diseño y código en las mismas manos', text: 'Diseño una funcionalidad y la desarrollo yo mismo, así nada se pierde en el traspaso entre una cosa y la otra.' },
      { title: 'Algo que funcione, pronto', text: 'Primero pongo frente a las personas una versión simple que funcione, y luego pulo lo que de verdad usan.' },
      { title: 'Versiones pequeñas, decisiones por escrito', text: 'Publico en pasos pequeños y versionados, y escribo por qué decidí lo que decidí. Algunas de esas notas terminan en este sitio.' },
    ],
    notesLink: 'Lee cómo decido, en mis notas',
    educationMarker: '04 — ESTUDIOS E IDIOMAS',
    educationHeading: 'Sigo aprendiendo, en tres idiomas.',
    languagesLabel: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Avanzado · EF SET C2' },
      { name: 'Portugués', level: 'Básico · A2' },
    ],
  },
  experience: { carriesOver: 'Lo que aporto a tu equipo', inPractice: (what) => `Al construir: ${what}`, now: 'actualidad', groups: { work: 'Trabajo', volunteering: 'Voluntariado', 'beyond-class': 'Fuera de clase', education: 'Estudios' } },
  lens: { lookInside: 'Mirar adentro', backOutside: 'Volver afuera', escapeKey: 'Esc', insideAnnouncement: 'Vista interior: cómo está hecha cada parte', outsideAnnouncement: 'Vista exterior' },
  contact: { marker: 'Contacto', headline: '¿Buscas a alguien que diseñe y desarrolle? Hablemos.', availability: 'Estoy disponible para prácticas en frontend o ingeniería de diseño de producto, en Lima o en remoto.', copyEmail: 'Copiar mi correo', linkedIn: 'LinkedIn', cv: 'CV (PDF)', or: 'O', composerLabel: 'Tu mensaje', send: 'Enviar', copied: 'Correo copiado' },
  chat: chatEs,
  footer: { navigate: 'Navegar', elsewhere: 'En otros sitios', builtWith: 'Hecho con Astro · código en GitHub', rss: 'RSS', copyright: (year) => `© ${year} Jahat Trinidad` },
  projectPage: { eyebrow: 'PROYECTO', howMarker: '01 — CÓMO FUNCIONA', decisionMarker: '02 — LA DECISIÓN CLAVE', insteadOf: (rejected) => `En lugar de: ${rejected}` },
  project: { role: 'Rol', timeframe: 'Periodo', stack: 'Stack' },
  post: { readingTime: (minutes) => `${minutes} min de lectura`, inThisPost: 'En este post', published: 'Publicado primero en dev.to', updated: 'Actualizado', author: 'Escrito por Jahat Trinidad', authorRole: 'Design engineer, frontend y producto. Disponible para prácticas.', write: 'Escríbeme', keepReading: 'Seguir leyendo', copy: 'Copiar', copied: 'Copiado', code: 'Código', note: 'Nota' },
  links: { description: 'Diseño y desarrollo productos, del primer boceto al sitio publicado.', availability: 'Disponible para prácticas · Lima, Perú', workTitle: 'Ver mis proyectos', workSub: (projects, caseStudies) => `${projects} ${projects === 1 ? 'proyecto' : 'proyectos'} · ${caseStudies} ${caseStudies === 1 ? 'caso de estudio' : 'casos de estudio'}`, notesTitle: 'Leer mis notas', notesSub: 'Ensayos y tutoriales', writeTitle: 'Escríbeme', writeSub: 'Una charla breve, directo a mi correo', cvTitle: 'Descargar mi CV', cvSub: 'PDF · Español', elsewhere: 'En otros sitios' },
  common: { readMore: 'Leer más', problem: 'El problema', myPart: 'Mi aporte', whatItDoes: 'Qué hace', teamOf: (size) => size === 1 ? 'Individual' : `Equipo de ${size}`, newTab: '(se abre en una pestaña nueva)' },
};
