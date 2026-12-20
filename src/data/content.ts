// Todo el texto del CV vive aquí. Edita este archivo para actualizar la página.
export type Lang = 'es' | 'en';

// Rellena lo que quieras mostrar; lo vacío no se muestra.
export const contact = {
  github: 'https://github.com/afabri24',
  linkedin: 'https://www.linkedin.com/in/angel-fabrizio-franyutti-pulido-66058927b/',
  email: 'franyuttiafabri24@gmail.com',
  cvPdf: '', // p. ej. '/cv-angel-fabrizio.pdf' (pon el archivo en /public)
};

export const languages = ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'Kotlin', 'C#', 'PHP'];
export const tools = ['React', 'Angular', 'Django', 'Laravel', 'Node.js', 'Express', 'NestJS', 'Prisma', 'Astro', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Git', 'Godot', 'MediaPipe'];

// badge: insignia (en /public/certs). date/expires: 'AAAA-MM'.
// url: link para verificar; si no hay, cert: imagen del certificado. id: código de la credencial.
export const certifications = [
  {
    name: 'Professional Cloud Architect', issuer: 'Google Cloud', date: '2026-07', expires: '2028-07',
    badge: '/certs/badge-cloud-architect.webp', cert: '/certs/cloud-architect.webp',
    url: 'https://www.credly.com/badges/8159225e-28ea-4ad4-89b7-9abc30f0fe78/public_url',
  },
  {
    name: 'Certified Partner Specialist: Gemini Enterprise Agent Development', issuer: 'Google Cloud',
    date: '2026-11', expires: '2027-05', badge: '/certs/badge-gemini-agents.webp',
    url: 'https://www.credly.com/badges/df389304-d2f2-4afd-b57d-34c5267e5c9b/public_url',
  },
  {
    name: 'Certified Partner Specialist: Gemini Enterprise Deployment', issuer: 'Google Cloud',
    date: '2026-11', expires: '2027-05', badge: '/certs/badge-gemini-deployment.webp',
    url: 'https://www.credly.com/badges/dd3952cd-85cc-4455-a73e-69ad4c46afc2/public_url',
  },
  {
    name: 'Checkout Pro', issuer: 'Mercado Pago Developers', date: '2026-12',
    badge: '/certs/badge-checkout-pro.png', cert: '/certs/checkout-pro.webp',
    url: 'https://www.mercadopago.com.mx/partners/developers/certifications/certificate/cert_abf9abcbfbf611f1b09cce503b0af32f',
  },
  { name: 'Google Cloud Computing Foundations', issuer: 'Google Cloud', date: '2024-11', url: 'https://www.credly.com/badges/28a16d2e-bf99-4290-aa94-091297f854dc/public_url' },
  { name: 'Google AI Essentials', issuer: 'Google', date: '2024-10', id: 'S8VAY6VNA9GF', url: 'https://www.coursera.org/account/accomplishments/records/S8VAY6VNA9GF' },
];

// private: true → se muestra "Repo privado" y no hay link al código.
// status (opcional) → etiqueta como "En progreso".
// highlights → puntos clave que aparecen como lista en la tarjeta.
const projects = [
  {
    key: 'pasteleria',
    private: true,
    tags: ['React 19', 'Express 5', 'PostgreSQL', 'Docker', 'Mercado Pago', 'Anime.js'],
    es: {
      title: 'Pastelería con Checkout Pro',
      desc: 'Tienda en línea de una pastelería con catálogo, carrito, personalizador de pasteles animado y pago real con Checkout Pro de Mercado Pago.',
      highlights: [
        'Integración de pagos con la API de Preferencias de Mercado Pago y webhooks firmados.',
        'El servidor recalcula los precios desde la base de datos: el navegador nunca decide cuánto se cobra.',
        'Panel de administración con pedidos, notificaciones del webhook y bloqueo tras intentos fallidos de inicio de sesión.',
        'Personalizador de pasteles en 2.5D con Zdog y Anime.js; base de datos PostgreSQL en Docker y pruebas automatizadas.',
      ],
    },
    en: {
      title: 'Bakery with Checkout Pro',
      desc: 'Online bakery store with a catalog, cart, animated cake customizer and real payments through Mercado Pago Checkout Pro.',
      highlights: [
        'Payment integration with the Mercado Pago Preferences API and signed webhooks.',
        'The server recalculates prices from the database: the browser never decides what gets charged.',
        'Admin panel with orders, webhook notifications and lockout after failed login attempts.',
        '2.5D cake customizer with Zdog and Anime.js; PostgreSQL in Docker and automated tests.',
      ],
    },
  },
  {
    key: 'agenda',
    image: '/agenda.webp',
    tags: ['React', 'Django', 'MySQL', 'Vercel', 'Heroku'],
    demo: 'https://front-end-agenda.vercel.app/',
    repo: 'https://github.com/afabri24/FrontEndAgenda',
    repo2: 'https://github.com/afabri24/BackEndAgendaAfabri',
    es: {
      title: 'Agenda de asesorías de idiomas',
      desc: 'Sistema web que hice en mi servicio social en la Universidad Veracruzana, junto a un compañero, para que los estudiantes agenden asesorías con los asesores de idiomas y se eviten empalmes de horarios.',
      highlights: [
        'Frontend en React y API REST en Django con inicio de sesión para asesores y estudiantes (por correo o matrícula).',
        'Registro de asesores por idioma, agenda de asesorías y cancelación con motivo.',
        'Desplegado en Vercel (frontend) y Heroku (backend); más de 230 commits entre los dos repositorios.',
      ],
    },
    en: {
      title: 'Language tutoring scheduler',
      desc: 'Web system I built during my social service at Universidad Veracruzana, with a teammate, so students can book sessions with language tutors without schedule conflicts.',
      highlights: [
        'React frontend and Django REST API with login for tutors and students (by email or student ID).',
        'Tutor registration by language, session booking and cancellation with a reason.',
        'Deployed on Vercel (frontend) and Heroku (backend); 230+ commits across both repositories.',
      ],
    },
  },
  {
    key: 'recetas',
    private: true,
    tags: ['Angular 21', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL'],
    es: {
      title: 'App de recetas',
      desc: 'Red social de recetas en la que descubres platillos deslizando tarjetas, como en una app de citas, y la comunidad publica sus propias recetas.',
      highlights: [
        'Frontend en Angular 21 y backend en NestJS con Prisma, todo en TypeScript.',
        'Inicio de sesión con cuenta propia o con Google, perfiles y recetas de la comunidad.',
        'Recetas con tiempo, calorías, dificultad y video; ingredientes con alternativas y lista de compras.',
      ],
    },
    en: {
      title: 'Recipe app',
      desc: 'Recipe social network where you discover dishes by swiping cards, like a dating app, and the community publishes its own recipes.',
      highlights: [
        'Angular 21 frontend and NestJS backend with Prisma, all in TypeScript.',
        'Sign in with your own account or with Google, user profiles and community recipes.',
        'Recipes with time, calories, difficulty and video; ingredients with alternatives and a shopping list.',
      ],
    },
  },
  {
    key: 'mundo',
    private: true,
    tags: ['Godot', 'GDScript', 'Shaders', 'Multijugador'],
    es: {
      title: 'Mundo Oscuro',
      status: 'En desarrollo',
      desc: 'Videojuego shooter multijugador asimétrico en tercera persona (3 vs 3 vs 2): dos facciones pelean entre sí mientras un tercer equipo, los Oráculos, gana asustando en vez de matando.',
      highlights: [
        'Desarrollado en Godot con estética low poly, shaders de terror e interfaz en pixel art.',
        'La oscuridad es una mecánica: ver de noche tiene un costo para el jugador.',
        'Trabajo por hitos con pull requests, documento de diseño (GDD) y pruebas automatizadas.',
      ],
    },
    en: {
      title: 'Mundo Oscuro',
      status: 'In development',
      desc: 'Asymmetric third-person multiplayer shooter (3 vs 3 vs 2): two factions fight each other while a third team, the Oracles, wins by scaring instead of killing.',
      highlights: [
        'Built in Godot with a low poly look, horror shaders and a pixel art UI.',
        'Darkness is a mechanic: seeing at night has a cost for the player.',
        'Milestone-based work with pull requests, a game design document (GDD) and automated tests.',
      ],
    },
  },
  {
    key: 'redis',
    tags: ['Laravel', 'PHP', 'Redis', 'Docker'],
    repo: 'https://github.com/afabri24/proyectoRedis',
    es: {
      title: 'Reproductor de sonidos con Redis',
      desc: 'Aplicación web en Laravel para subir, guardar y reproducir sonidos cortos, usando Redis como base de datos principal.',
      highlights: [
        'Replicación maestro–réplica de Redis, cada servidor en su propio contenedor Docker.',
        'Red de Docker y configuración de cada servidor incluidas en el repositorio.',
        'Proyecto de la materia Bases de Datos no Convencionales (UV).',
      ],
    },
    en: {
      title: 'Sound player with Redis',
      desc: 'Laravel web app for uploading, storing and playing short sounds, using Redis as the main database.',
      highlights: [
        'Redis primary–replica replication, each server in its own Docker container.',
        'Docker network and per-server configuration included in the repository.',
        'Project for the Non-conventional Databases course (UV).',
      ],
    },
  },
  {
    key: 'playlist',
    tags: ['Node.js', 'Express', 'Spotify API', 'OAuth'],
    repo: 'https://github.com/afabri24/SeparadorPlaylist',
    es: {
      title: 'Separador de playlists',
      desc: 'App que se conecta a tu cuenta de Spotify, analiza los géneros de los artistas de una playlist y la divide en playlists nuevas por género.',
      highlights: [
        'Inicio de sesión con Spotify (OAuth) y consumo de la API web de Spotify.',
        'Puedes revisar y renombrar los grupos antes de crear las playlists en tu cuenta.',
      ],
    },
    en: {
      title: 'Playlist splitter',
      desc: 'App that connects to your Spotify account, analyzes the artists’ genres in a playlist and splits it into new playlists by genre.',
      highlights: [
        'Spotify sign-in (OAuth) and Spotify Web API usage.',
        'You can review and rename the groups before creating the playlists in your account.',
      ],
    },
  },
  {
    key: 'ayuda',
    tags: ['Python', 'Machine Learning', 'NLP'],
    es: {
      title: 'AYUDA',
      status: 'En progreso',
      desc: 'Sistema web con un modelo de aprendizaje entrenado para encontrar las dudas y preguntas sobre programación que la gente deja en los comentarios de videos educativos de YouTube.',
      highlights: [
        'Ayuda a quien hace los videos a saber qué temas no quedaron claros.',
        'Pronto subiré el código y mis avances.',
      ],
    },
    en: {
      title: 'AYUDA',
      status: 'In progress',
      desc: 'Web system with a trained machine learning model that finds the programming questions people leave in the comments of educational YouTube videos.',
      highlights: [
        'Helps video creators see which topics were not clear.',
        'Code and progress coming soon.',
      ],
    },
  },
  {
    key: 'reps',
    tags: ['Python', 'MediaPipe', 'PySide6', 'Visión por computadora'],
    repo: 'https://github.com/afabri24/Aplicacion-Ejercicio-Intefaces',
    es: {
      title: 'Contador de repeticiones',
      status: 'En progreso',
      desc: 'Aplicación de escritorio que usa la cámara y visión por computadora para contar las repeticiones de tus ejercicios.',
      highlights: [
        'Detección de la postura del cuerpo con MediaPipe.',
        'Interfaz en PySide6 (Qt) con pantallas de inicio, rutinas, ejercicio y cámara.',
      ],
    },
    en: {
      title: 'Rep counter',
      status: 'In progress',
      desc: 'Desktop app that uses the camera and computer vision to count your exercise repetitions.',
      highlights: [
        'Body pose detection with MediaPipe.',
        'PySide6 (Qt) interface with home, routines, exercise and camera screens.',
      ],
    },
  },
];

const text = {
  es: {
    meta: 'CV y portafolio de Angel Fabrizio, desarrollador full-stack interesado en DevOps, la nube e inteligencia artificial.',
    nav: { about: 'Sobre mí', skills: 'Habilidades', projects: 'Proyectos', education: 'Educación', certs: 'Certificaciones', contact: 'Contacto' },
    role: 'Desarrollador Full Stack',
    location: 'Xalapa, Veracruz, México',
    hello: 'Hola 👾, soy',
    about: [
      'Soy Licenciado en Tecnologías Computacionales y desarrollador full-stack. He construido sistemas web completos con React, Django y Laravel, y los he desplegado en la nube y en contenedores.',
      'Soy Google Cloud Certified Professional Cloud Architect y tengo certificaciones de Google en Gemini Enterprise y de Mercado Pago en Checkout Pro. Ahora mismo me estoy enfocando en DevOps, y me interesan mucho la nube, la inteligencia artificial y los modelos de lenguaje.',
    ],
    langsTitle: 'Lenguajes',
    toolsTitle: 'Frameworks y herramientas',
    interestsTitle: 'Me interesa',
    interests: ['DevOps', 'Cloud', 'Machine Learning', 'LLMs'],
    demo: 'Ver demo',
    repo: 'Código',
    repoBack: 'Backend',
    private: 'Repo privado',
    degree: 'Licenciatura en Tecnologías Computacionales',
    school: 'Facultad de Estadística e Informática · Universidad Veracruzana',
    contactText: '¿Tienes un proyecto o una vacante? Escríbeme.',
    codeFile: 'contacto.ts', codeVar: 'contacto', codeKey: 'correo', copy: 'Copiar', copied: '¡Copiado!', copyHint: 'Presiona Ctrl+C (⌘C) para copiar',
    downloadCv: 'Descargar CV',
    verify: 'Verificar',
    viewCert: 'Ver certificado',
    expires: 'Vence',
    switchLabel: 'English',
  },
  en: {
    meta: 'CV and portfolio of Angel Fabrizio, a full-stack developer interested in DevOps, cloud and artificial intelligence.',
    nav: { about: 'About', skills: 'Skills', projects: 'Projects', education: 'Education', certs: 'Certifications', contact: 'Contact' },
    role: 'Full Stack Developer',
    location: 'Xalapa, Veracruz, Mexico',
    hello: 'Hi 👾, I’m',
    about: [
      'I hold a degree in Computer Technologies and I’m a full-stack developer. I’ve built complete web systems with React, Django and Laravel, and deployed them to the cloud and in containers.',
      'I’m a Google Cloud Certified Professional Cloud Architect, with Google certifications in Gemini Enterprise and a Mercado Pago Checkout Pro certification. Right now I’m focusing on DevOps, and I’m very interested in cloud, artificial intelligence and large language models.',
    ],
    langsTitle: 'Languages',
    toolsTitle: 'Frameworks & tools',
    interestsTitle: 'Interested in',
    interests: ['DevOps', 'Cloud', 'Machine Learning', 'LLMs'],
    demo: 'Live demo',
    repo: 'Code',
    repoBack: 'Backend',
    private: 'Private repo',
    degree: 'B.Sc. in Computer Technologies',
    school: 'School of Statistics and Informatics · Universidad Veracruzana',
    contactText: 'Have a project or an opening? Get in touch.',
    codeFile: 'contact.ts', codeVar: 'contact', codeKey: 'email', copy: 'Copy', copied: 'Copied!', copyHint: 'Press Ctrl+C (⌘C) to copy',
    downloadCv: 'Download CV',
    verify: 'Verify',
    viewCert: 'View certificate',
    expires: 'Expires',
    switchLabel: 'Español',
  },
};

export const name = 'Angel Fabrizio Franyutti Pulido';
export const getText = (lang: Lang) => text[lang];
export const getProjects = (lang: Lang) => projects.map((p) => ({ ...p, ...p[lang] }));
