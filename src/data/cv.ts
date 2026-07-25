/**
 * Fuente única de verdad: datos extraídos del CV de Luis Fernando Barrantes.
 */

export const profile = {
  firstName: 'Luis Fernando',
  lastName: 'Barrantes',
  fullName: 'Luis Fernando Barrantes',
  initials: 'LB',
  role: 'Ingeniero de Software',
  headline: 'Node.js, Express y landing pages a medida',
  email: 'fernandobarrantes802@gmail.com',
  phone: '960 457 480',
  phoneHref: '+51960457480',
  /** Sin `?text=`: el chat abre vacío, sin mensaje predefinido */
  whatsapp: 'https://wa.me/51960457480',
  location: 'Lima, Perú',
  availability: 'Disponible para proyectos y prácticas profesionales',
  summary:
    'Ingeniero de Software con experiencia en el desarrollo de aplicaciones web y API REST utilizando Java, Spring Boot, Node.js, NestJS y PHP. Manejo de Arquitectura MVC, Clean Architecture y Hexagonal, así como diseño y optimización de bases de datos relacionales.',
  pitch:
    'Construyo el backend que sostiene tu producto y la landing que lo vende: APIs REST con Node.js y Express, bases de datos normalizadas y páginas de aterrizaje de cualquier rubro, rápidas y pensadas para convertir.',
} as const;

/** Cifras de la sección «Sobre mí». Las de trayectoria viven en Experiencia. */
export const stats = [
  { value: '5', label: 'Lenguajes y frameworks', detail: 'Node.js, Express, NestJS, Java y PHP' },
  { value: '3', label: 'Arquitecturas', detail: 'MVC, Clean Architecture y Hexagonal' },
  { value: '3', label: 'Landings diseñadas', detail: 'Agua El Rey, GYMBRO y ConstructorArea' },
  { value: '2', label: 'Idiomas', detail: 'Español nativo · Inglés intermedio' },
] as const;

export const competencies = [
  {
    id: 'landing',
    title: 'Landing Pages de cualquier rubro',
    description:
      'Páginas de aterrizaje a medida para restaurantes, estudios profesionales, turismo, clínicas, eventos o lanzamientos de producto. Diseño propio —sin plantillas— con formularios que sí llegan a tu correo y a tu base de datos.',
    bullets: ['Diseño a medida', 'Formularios conectados', 'Carga en menos de 1 s'],
    icon: 'spark',
  },
  {
    id: 'apps',
    title: 'Desarrollo de Apps Web con Node.js',
    description:
      'Aplicaciones dinámicas sobre Node.js y Express: rutas, middlewares, validación y operaciones CRUD completas, desde el modelo de datos hasta la interfaz.',
    bullets: ['Node.js y Express', 'Operaciones CRUD', 'Filtrado y exportación'],
    icon: 'app',
  },
  {
    id: 'web',
    title: 'Creación de Páginas Web',
    description:
      'Diseño y desarrollo de sitios responsivos, estáticos y dinámicos, cuidando rendimiento y experiencia en móvil.',
    bullets: ['Diseño responsive', 'Sitios estáticos', 'Sitios dinámicos'],
    icon: 'layout',
  },
  {
    id: 'data',
    title: 'Bases de Datos y API REST',
    description:
      'Creación, administración y optimización de bases de datos SQL —relaciones ER, normalización y procedimientos almacenados— y las API REST que las exponen, servidas con Express.',
    bullets: ['API REST con Express', 'Modelado ER', 'Normalización'],
    icon: 'database',
  },
] as const;

/**
 * Mockups de landing pages: diseños propios, no encargos de marcas reales.
 * Cada ficha se apoya en su captura de src/assets/projects y los textos
 * salen de la propia pieza.
 */
export const projects = [
  {
    slug: 'agua-el-rey',
    url: 'https://landing-page-1-henna-three.vercel.app/',
    name: 'Agua El Rey',
    sector: 'Consumo masivo',
    year: '2025',
    tagline: 'Landing de pedidos para una planta de agua de mesa ozonizada en Lima.',
    description:
      'Página de venta directa para una embotelladora con registro DIGESA. Ordena las seis presentaciones —del bidón de 20 L a la botella de 625 ml—, explica el proceso de ozonizado y cierra el pedido por WhatsApp con la zona de reparto ya seleccionada.',
    goal: 'Cerrar el pedido por WhatsApp sin llamadas',
    deliverables: ['Diseño e identidad de la página', 'Catálogo de presentaciones', 'Pedido por WhatsApp', 'Mapa de cobertura'],
    stack: ['Astro', 'Node.js', 'Express', 'JavaScript'],
    highlights: [
      { value: '6', label: 'presentaciones, de 625 ml a 20 L' },
      { value: 'Mismo día', label: 'reparto en Lima' },
    ],
    image: 'agua-el-rey',
    imageMobile: 'agua-el-rey-mobile',
    alt: 'Landing de Agua El Rey: cabecera morada y amarilla con las presentaciones de agua de mesa',
    altMobile: 'Vista móvil de la landing de Agua El Rey: cabecera morada con el pedido por WhatsApp',
  },
  {
    slug: 'gymbro',
    url: 'https://landing-page-3-lake.vercel.app/',
    name: 'GYMBRO',
    sector: 'Fitness',
    year: '2025',
    tagline: 'Landing de captación de socios para un gimnasio de San Isidro.',
    description:
      'Página construida alrededor de la inscripción: planes desde S/ 89, horarios de clases, perfiles de coaches y prueba gratuita. El hero rota entre tres mensajes y toda la navegación empuja al mismo botón de inscripción.',
    goal: 'Convertir la visita en clase de prueba agendada',
    deliverables: ['Diseño y maquetación', 'Carrusel del hero', 'Tabla de planes y horarios', 'Contacto por WhatsApp'],
    stack: ['Astro', 'Node.js', 'Express', 'JavaScript'],
    highlights: [
      { value: '48', label: 'clases a la semana en la grilla' },
      { value: 'S/ 89', label: 'plan de entrada destacado' },
    ],
    image: 'gymbro',
    imageMobile: 'gymbro-mobile',
    alt: 'Landing de GYMBRO: cabecera negra y roja con el titular Comienza tu viaje fitness',
    altMobile: 'Vista móvil de la landing de GYMBRO: cabecera negra y roja con el botón de planes',
  },
  {
    slug: 'constructorarea',
    url: 'https://landing-page-2-orpin-rho.vercel.app/',
    name: 'ConstructorArea',
    sector: 'Construcción e ingeniería',
    year: '2024',
    tagline: 'Landing de cotización para una constructora de obra civil y electromecánica.',
    description:
      'Página orientada a la licitación privada: 22 años de obra civil, montaje electromecánico y proyectos energéticos, con los indicadores de cumplimiento y seguridad por delante y un formulario de cotización como único cierre.',
    goal: 'Recibir solicitudes de cotización cualificadas',
    deliverables: ['Arquitectura de contenido', 'Panel de indicadores', 'Formulario de cotización', 'Fichas de servicio'],
    stack: ['Astro', 'Node.js', 'Express', 'JavaScript'],
    highlights: [
      { value: '96 %', label: 'entregas dentro del plazo contractual' },
      { value: '0.4', label: 'índice de accidentabilidad en obra' },
    ],
    image: 'constructorarea',
    imageMobile: 'constructorarea-mobile',
    alt: 'Landing de ConstructorArea: cabecera azul y naranja con el titular Construimos a plazo y a precio cerrado',
    altMobile: 'Vista móvil de la landing de ConstructorArea: titular sobre foto de obra y botón de cotización',
  },
] as const;

export const experience = [
  {
    company: 'BCP Consulting',
    order: '01',
    years: '2026',
    focus: 'Arquitectura Hexagonal y nube',
    role: 'Practicante Desarrollador Web',
    period: 'Junio 2026 — Actualidad',
    current: true,
    summary:
      'Desarrollo de aplicaciones web con Java y Spring Boot aplicando Arquitectura Hexagonal, junto a herramientas de nube como AWS y Terraform.',
    highlights: [
      'Aplicaciones web con Java y Spring Boot',
      'Arquitectura Hexagonal en producción',
      'Infraestructura con AWS y Terraform',
    ],
    stack: ['Java', 'Spring Boot', 'AWS', 'Terraform'],
  },
  {
    company: 'FC Contadores',
    order: '02',
    years: '2025',
    focus: 'Automatización de intranet',
    role: 'Practicante Desarrollador Web',
    period: 'Marzo — Agosto 2025',
    current: false,
    summary:
      'Módulos para la gestión eficiente de información en tablas, con filtrado y exportación avanzados, sobre bases de datos correctamente normalizadas.',
    highlights: [
      'Módulos con filtrado y exportación avanzados',
      'Bases de datos normalizadas y relaciones optimizadas',
      'Automatización de procesos en la intranet',
      'Reducción de archivos duplicados y del costo de mantenimiento',
    ],
    stack: ['PHP', 'SQL', 'Intranet', 'Automatización'],
  },
  {
    company: 'Fundación Calma',
    order: '03',
    years: '2024',
    focus: 'MVC y PostgreSQL',
    role: 'Practicante Desarrollador Web',
    period: 'Junio — Noviembre 2024',
    current: false,
    summary:
      'Desarrollo y mantenimiento de aplicaciones web con Java y Spring Boot bajo el patrón MVC, con diseño y optimización de bases de datos relacionales en PostgreSQL.',
    highlights: [
      'Aplicaciones web con Java y Spring Boot (MVC)',
      'Modelado de tablas y consultas SQL en PostgreSQL',
      'Administración de relaciones e integridad de datos',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'MVC'],
  },
] as const;

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Básico — Intermedio' },
] as const;

export const navLinks = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
] as const;
