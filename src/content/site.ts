// Todo el contenido del sitio vive aquí. Los textos marcados con TODO son de
// ejemplo: reemplázalos por los tuyos.

export const site = {
  url: "https://vicenteabse.cl",
  name: "Vicente Abse",
  // TODO: tu rol / título corto
  role: "Desarrollador Full Stack",
  // TODO: una frase que resuma qué haces
  tagline:
    "Construyo aplicaciones web y móviles de punta a punta: desde la API en Spring Boot hasta la app en Angular e Ionic.",
  location: "Chile",
  about: [
    "Soy desarrollador full stack y me gusta llevar ideas desde el boceto hasta producción. Trabajo principalmente con Java y Spring Boot en el backend, y con Angular, Ionic y Next.js en el frontend.",
    // "¿Tienes una idea dando vueltas? Quiero ayudarte a hacerla realidad. Te acompaño desde el primer boceto hasta que está publicada y funcionando: te explico cada decisión en simple y construyo con bases sólidas, para que tu proyecto sea rápido, y pueda crecer contigo.",
  ],
  facts: [
    { label: "Enfoque", value: "Apps web, móviles y backend" },
    { label: "Ubicación", value: "Chile" },
    { label: "Experiencia", value: "4+ años" },
    // { label: "Disponible para", value: "Proyectos freelance" },
  ],
} as const;

export const contact = {
  // TODO: reemplaza por tu email y tus perfiles
  email: "vicente.abse@gmail.com",
  github: "https://github.com/VicenteAbse",
  linkedin: "https://www.linkedin.com/in/vicenteabsehidalgo",
} as const;

export type Project = {
  name: string;
  description: string;
  stack: string[];
  status?: "produccion" | "demo" | "desarrollo";
  // Enlaces opcionales: si no hay, no se muestra el botón.
  url?: string; // sitio en producción
  repos?: { label: string; url: string }[];
  demo?: string;
  // Destacado: ocupa todo el ancho, con captura y la identidad visual del proyecto.
  featured?: boolean;
  preview?: { src: string; alt: string };
  // Identidad del proyecto: tiñe el foco, el borde y los detalles de su tarjeta.
  brand?: { accent: string; logo?: string };
  // Si existe, el proyecto tiene página propia en /proyectos/<slug>/.
  detail?: ProjectDetail;
};

export type ProjectDetail = {
  slug: string;
  tagline: string;
  intro: string[];
  // Sitios web: capturas de escritorio (16:10), en ventana de navegador. Van primero.
  desktopScreenshots?: { src: string; caption: string }[];
  // Capturas de celular (720×1396), en marco de teléfono.
  screenshots: { src: string; caption: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  features: { title: string; text: string }[];
  tech: { title: string; items: string[] }[];
  role: string;
  // Tiendas de apps. Sin `url` se muestra como "Próximamente"; con `url`, como enlace de descarga.
  stores?: { store: "app-store" | "google-play"; url?: string }[];
};

export const projects: Project[] = [
  {
    name: "Abryl",
    // TODO: ajusta qué parte hiciste tú
    description:
      "Sitio web del estudio jurídico ABRyL (Abogadas Barbosa, Ramírez y Lemungürü). Diseño editorial con animaciones al hacer scroll y un blog que el estudio administra por su cuenta desde Sanity CMS.",
    stack: ["Next.js", "React", "Tailwind", "Framer Motion", "Sanity CMS", "Vercel"],
    status: "produccion",
    url: "https://www.abryl.cl",
    featured: true,
    preview: { src: "/projects/abryl.jpg", alt: "Portada del sitio abryl.cl" },
    brand: { accent: "#a70b0b", logo: "/projects/abryl-logo.svg" },
  },
  {
    name: "Sistema de reservas",
    description:
      "Reservas en línea con pago anticipado para negocios de servicios. El cliente elige servicio, día y hora, y paga por adelantado con Webpay Plus. Es una demostración con un negocio ficticio y el ambiente de prueba de Transbank.",
    stack: ["Angular", "Angular Material", "Spring Boot", "PostgreSQL", "Webpay Plus", "Docker"],
    status: "demo",
    url: "https://reservas.vicenteabse.cl",
    // repos: [
    //   { label: "Frontend", url: "https://github.com/VicenteAbse/sistema-reservas-test-frontend" },
    //   { label: "Backend", url: "https://github.com/VicenteAbse/sistema-reservas-test-backend" },
    // ],
    brand: { accent: "#0a8585" },
    detail: {
      slug: "reservas",
      tagline: "Reserva tu hora y págala por adelantado.",
      intro: [
        "Los negocios chicos de servicios pierden tiempo coordinando horas por mensajes, y dinero cuando el cliente no llega. Este sistema resuelve las dos cosas: muestra solo las horas que están libres y pide el pago por adelantado para confirmar.",
        "El ejemplo es «Estudio Calma», un centro de masajes ficticio. Puedes recorrer la demo completa: los pagos usan el ambiente de prueba de Transbank, así que no se cobra nada.",
      ],
      desktopScreenshots: [
        { src: "/projects/reservas/pc-1-inicio.jpg", caption: "Portada" },
        { src: "/projects/reservas/pc-2-servicios.jpg", caption: "Servicios y precios" },
        { src: "/projects/reservas/pc-3-fecha-hora.jpg", caption: "Elegir día y hora" },
        { src: "/projects/reservas/pc-4-pago.jpg", caption: "Resumen y pago" },
      ],
      screenshots: [
        { src: "/projects/reservas/movil-1-inicio.jpg", caption: "Portada" },
        { src: "/projects/reservas/movil-2-fecha-hora.jpg", caption: "Elegir día y hora" },
        { src: "/projects/reservas/movil-3-pago.jpg", caption: "Resumen y pago" },
      ],
      stepsTitle: "De la hora libre a la reserva pagada",
      steps: [
        {
          title: "Elige servicio, día y hora",
          text: "El calendario muestra solo los horarios disponibles, según la atención del negocio y la duración de cada servicio.",
        },
        {
          title: "La hora queda retenida",
          text: "Mientras el cliente paga, nadie más puede tomarla. Tiene 10 minutos; si no paga, se libera sola.",
        },
        {
          title: "Paga con Webpay Plus",
          text: "El cliente paga en la página de Transbank y vuelve al sitio. Si el pago se rechaza, puede reintentar mientras le quede tiempo.",
        },
        {
          title: "Se confirma la reserva",
          text: "El backend consulta el resultado a Transbank antes de confirmar. El negocio ve la reserva y el pago en su panel.",
        },
      ],
      features: [
        { title: "Sin doble reserva", text: "La propia base de datos impide que dos reservas se crucen, aunque dos personas elijan la misma hora al mismo tiempo." },
        { title: "Pagos tardíos resueltos", text: "Si un pago se aprueba tarde y la hora ya no está disponible, el sistema lo reembolsa." },
        { title: "Panel de administración", text: "Reservas, pagos, servicios y horarios en un solo lugar. Los feriados de Chile están cargados hasta 2030 como días sin atención." },
        { title: "Errores rastreables", text: "Cada error muestra un código al usuario, y con ese código se encuentra la solicitud exacta en los registros." },
        { title: "Demo pública segura", text: "Datos de clientes enmascarados, límite de solicitudes por IP y reinicio automático todas las noches." },
        { title: "Tests automatizados", text: "103 en el frontend y 62 en el backend, que se prueba contra un PostgreSQL real con Testcontainers." },
      ],
      tech: [
        { title: "Sitio web", items: ["Angular 22", "TypeScript", "Angular Material 3", "RxJS", "Vitest"] },
        { title: "API", items: ["Java 21", "Spring Boot 4.2", "Spring Security + JWT", "PostgreSQL 17 + Flyway", "Webpay Plus (Transbank)", "Testcontainers"] },
        { title: "Infraestructura", items: ["Docker Compose", "Caddy (HTTPS automático)", "DigitalOcean"] },
      ],
      role: "Proyecto personal de punta a punta: diseño del flujo de reserva, desarrollo del frontend y de la API, integración con Webpay Plus, modelo de datos y publicación en un servidor propio.",
    },
  },
  {
    name: "Trivy",
    description:
      "App móvil para encontrar grupos de personas cercanas con intereses en común. Das like a los grupos que te interesan y, cuando se completa el mínimo de integrantes, se abre el chat del grupo.",
    stack: ["Ionic", "Angular", "Capacitor", "Spring Boot", "PostgreSQL", "WebSocket"],
    status: "desarrollo",
    brand: { accent: "#6c63ff" },
    detail: {
      slug: "trivy",
      tagline: "Encuentra a tu grupo cerca de ti.",
      intro: [
        "Trivy nace de una idea simple: armar un grupo para hacer algo que te gusta es difícil si no conoces a nadie con los mismos intereses. Creas un grupo (por ejemplo, «Devs Santiago»), defines cuántas personas necesitas como mínimo y la app se lo muestra a la gente que está cerca.",
        "Quien lo ve puede darle like o pasar. Al dar like se suma como interesado y, cuando se completa el mínimo de integrantes, el grupo se activa y se abre su chat. A partir de ahí, el creador y los administradores pueden organizar eventos y decidir quién más entra.",
      ],
      screenshots: [
        { src: "/projects/trivy/01-descubrir.jpg", caption: "Descubrir grupos cercanos" },
        { src: "/projects/trivy/02-deslizar.jpg", caption: "Deslizar: like o pasar" },
        { src: "/projects/trivy/03-detalle-grupo.jpg", caption: "Detalle del grupo" },
        { src: "/projects/trivy/04-chat.jpg", caption: "Chat en tiempo real" },
        { src: "/projects/trivy/05-admin-eventos.jpg", caption: "Administración: eventos" },
        { src: "/projects/trivy/06-nuevo-evento.jpg", caption: "Crear un evento" },
        { src: "/projects/trivy/07-crear-grupo.jpg", caption: "Crear un grupo" },
        { src: "/projects/trivy/08-crear-grupo-politica.jpg", caption: "Tamaño y política de acceso" },
      ],
      stepsTitle: "De la idea al grupo",
      steps: [
        {
          title: "Crea un grupo",
          text: "Nombre, categoría, ubicación, mínimo y máximo de integrantes, y si cualquiera puede entrar o necesita aprobación.",
        },
        {
          title: "La gente cercana lo descubre",
          text: "Los usuarios ven tarjetas de grupos dentro de su radio de búsqueda y las deslizan: like para sumarse, pasar para descartar.",
        },
        {
          title: "Se completa el mínimo y se activa",
          text: "Cuando los likes alcanzan el mínimo de integrantes, el grupo pasa a activo, todos los interesados quedan como miembros y reciben una notificación.",
        },
        {
          title: "Chat, eventos y administración",
          text: "Los miembros conversan en tiempo real. El creador y los admins crean eventos, aprueban solicitudes y gestionan a los integrantes.",
        },
      ],
      features: [
        { title: "Búsqueda por cercanía", text: "Grupos filtrados por distancia (fórmula de Haversine) según el radio que elige cada usuario, con filtro por categoría." },
        { title: "Deslizar para unirse", text: "Tarjetas con gestos de like o pasar y un límite de likes diarios para que cada like cuente." },
        { title: "Activación por mínimo", text: "Barra de progreso hacia el mínimo de integrantes; al alcanzarlo, el grupo se activa automáticamente." },
        { title: "Chat en tiempo real", text: "Mensajería por WebSocket (STOMP) con historial paginado y contadores de mensajes sin leer en vivo." },
        { title: "Roles y aprobación", text: "Creador, administradores y miembros. Los grupos pueden exigir aprobación para entrar; los admins aceptan, silencian o expulsan." },
        { title: "Eventos y notificaciones", text: "Los admins crean eventos para el grupo y los miembros reciben notificaciones push con Firebase." },
      ],
      tech: [
        { title: "App", items: ["Ionic 8", "Angular 20", "Capacitor 8", "Geolocalización", "STOMP sobre WebSocket", "Tema claro y oscuro"] },
        { title: "API", items: ["Java 17", "Spring Boot 3", "Spring Security + JWT", "JPA / PostgreSQL", "WebSocket (STOMP)", "Firebase Cloud Messaging"] },
        { title: "Infraestructura", items: ["Docker", "Caddy (HTTPS automático)", "DigitalOcean", "GitHub Actions (CI/CD)"] },
      ],
      // TODO: ajusta tu rol si corresponde
      role: "Proyecto personal de punta a punta: diseño de la app, desarrollo del frontend móvil y de la API, modelo de datos y despliegue con CI/CD en un servidor propio.",
      stores: [{ store: "app-store" }, { store: "google-play" }],
    },
  },
];

export type TechGroup = { title: string; items: string[] };

export const techGroups: TechGroup[] = [
  { title: "Backend", items: ["Java", "Spring Boot", "PostgreSQL", "REST APIs"] },
  { title: "Frontend y móvil", items: ["Angular", "Ionic", "Next.js", "TypeScript", "Tailwind"] },
  { title: "DevOps", items: ["Docker", "Caddy", "GitHub Actions", "Linux"] },
];

// Líneas que se tipean en la terminal del hero.
export type TerminalLine = { command: string; output: string[] };

export const terminalScript: TerminalLine[] = [
  { command: "whoami", output: [`${site.name} — ${site.role}`] },
  {
    command: "cat stack.txt",
    output: ["Java · Spring Boot · Angular · Ionic", "Next.js · Docker · PostgreSQL"],
  },
  {
    command: "ls proyectos/",
    output: [projects.map((p) => p.name.toLowerCase().replace(/\s+/g, "-") + "/").join("  ")],
  },
  { command: "./contacto.sh", output: ["→ " + contact.email] },
];
