import type { Localized } from "@/i18n/config";

export interface Metric {
  value: string;
  label: Localized;
}

export interface Project {
  slug: string;
  name: string;
  category: Localized;
  role: Localized<string[]>;
  stack: string[];
  launch: Localized;
  status: Localized;
  numbers: Metric[];
  summary: Localized;
  body: Localized<string[]>;
  links?: { label: string; href: string }[];
  /** The project's plane and swatch. */
  color: string;
  /** The one accent of its machine, which reads on ink and on the plane. */
  accent: string;
  /** The project's idea in a few words. */
  tagline: Localized;
}

/**
 * The selected work, strongest first: six systems that each show something the others do
 * not. A project that leaves this list redirects to the index (next.config.ts), and its
 * copy stays in git history.
 */
export const projects: Project[] = [
  {
    slug: "to-work",
    name: "to-work",
    category: { en: "Project management", es: "Gestión de proyectos" },
    role: {
      en: ["Full-stack development", "Interface design", "MCP server"],
      es: ["Desarrollo full stack", "Diseño de interfaz", "Servidor MCP"],
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "MCP"],
    launch: { en: "2026", es: "2026" },
    status: { en: "In use", es: "En uso" },
    numbers: [
      { value: "92", label: { en: "actions open to Claude", es: "acciones disponibles para Claude" } },
      { value: "128", label: { en: "automated tests", es: "pruebas automatizadas" } },
      {
        value: "3",
        label: {
          en: "ways to use it: web, desktop and extension",
          es: "formas de usarlo: web, escritorio y extensión",
        },
      },
    ],
    summary: {
      en: "A projects and tasks app for a small team. It runs on the web and on the desktop, even offline. Claude can create and update tasks too, with the permissions of whoever connects it.",
      es: "App de proyectos y tareas para un equipo pequeño. Funciona en la web y en el escritorio, incluso sin conexión. Claude también puede crear y actualizar tareas, con los permisos de quien lo conecta.",
    },
    body: {
      en: [
        "Every project has a short key, so you can name a task out loud. As the work grows there are subprojects, objectives, a board, diagrams and a whiteboard, and Ctrl K takes you anywhere.",
        "The desktop app keeps its data on the computer. Offline, changes wait in a queue and are sent when the connection returns.",
        "Claude connects through MCP, a protocol that lets an assistant use other applications. Each person connects it with their own access, and Claude can't do anything that person can't.",
        "Permissions are decided in the database, not in the screens. 128 tests cover the rules that are easiest to break.",
      ],
      es: [
        "Cada proyecto tiene una clave corta, así que una tarea se puede nombrar en voz alta. Si el trabajo crece, hay subproyectos, objetivos, tablero, diagramas y pizarra, y Ctrl K lleva a cualquier parte.",
        "La app de escritorio guarda los datos en el equipo. Sin conexión, los cambios esperan en una cola y se envían cuando vuelve.",
        "Claude se conecta por MCP, un protocolo que permite a un asistente usar otras aplicaciones. Cada persona lo conecta con su propio acceso, y Claude no puede hacer nada que esa persona no pueda.",
        "Los permisos se deciden en la base de datos, no en las pantallas. 128 pruebas cubren las reglas más fáciles de romper.",
      ],
    },
    color: "#F5B82E",
    accent: "#f04010",
    tagline: { en: "a team's projects and tasks", es: "proyectos y tareas de un equipo" },
  },
  {
    slug: "to-planner",
    name: "to-planner",
    category: { en: "Documents and databases", es: "Documentos y bases de datos" },
    role: {
      en: ["Full-stack development", "Data modelling", "Interface design"],
      es: ["Desarrollo full stack", "Modelado de datos", "Diseño de interfaz"],
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "BlockNote", "Supabase Realtime", "PostgreSQL"],
    launch: { en: "2026", es: "2026" },
    status: { en: "In development", es: "En desarrollo" },
    numbers: [
      { value: "1", label: { en: "database for two apps", es: "base de datos para dos apps" } },
      { value: "469", label: { en: "automated tests", es: "pruebas automatizadas" } },
      { value: "9", label: { en: "documented decisions", es: "decisiones documentadas" } },
    ],
    summary: {
      en: "Pages, databases and meeting notes for the same projects as to-work. A task inside a document is the same task, not a copy: change it in one place and it changes in the other.",
      es: "Páginas, bases de datos y notas de reunión para los mismos proyectos de to-work. Una tarea dentro de un documento es la misma tarea, no una copia: si cambia en un lado, cambia en el otro.",
    },
    body: {
      en: [
        "When notes live in one app and tasks in another, someone has to keep them matching.",
        "Here both apps read the same database, and a page only stores the task's identifier. There is no second version to fall behind. The cost is that both depend on the same schema.",
        "It is a block editor with nested pages, databases with their own views, diagrams and meeting notes. Changes reach everyone who has the page open.",
        "Private and shared pages are kept apart by rules in the database, tested on a local copy that is created and deleted each time.",
        "Nine short documents explain the main decisions and what each one ruled out.",
      ],
      es: [
        "Cuando las notas viven en una app y las tareas en otra, alguien tiene que mantenerlas iguales.",
        "Aquí las dos leen la misma base de datos, y la página solo guarda el identificador de la tarea. No hay una segunda versión que se quede atrás. El costo es que ambas dependen del mismo esquema.",
        "Es un editor por bloques con páginas anidadas, bases de datos con sus propias vistas, diagramas y notas de reunión. Los cambios le llegan a quien tenga la página abierta.",
        "Lo privado y lo compartido se separa con reglas en la base de datos, probadas sobre una copia local que se crea y se borra cada vez.",
        "Nueve documentos cortos explican las decisiones principales y qué opción descartó cada una.",
      ],
    },
    color: "#8EC5FF",
    accent: "#f04010",
    tagline: { en: "documents and tasks, no copies", es: "documentos y tareas, sin copias" },
  },
  {
    slug: "marketplace",
    name: "B2B Marketplace",
    category: { en: "E-commerce", es: "Comercio electrónico" },
    role: { en: ["Sole author", "Security audit"], es: ["Autor único", "Auditoría de seguridad"] },
    stack: ["Next.js 16", "Zod v4", "Stripe", "SPEI", "PostgreSQL"],
    launch: { en: "September 2026", es: "Septiembre 2026" },
    status: { en: "Live, multi-vendor", es: "En venta, multivendedor" },
    numbers: [
      { value: "100%", label: { en: "prices derived server-side", es: "precios derivados en servidor" } },
      { value: "0", label: { en: "client write privileges", es: "privilegios de escritura del cliente" } },
    ],
    summary: {
      en: "Recycled-plastics commerce with direct purchase and RFQ. Selling to invited customers since 1 September 2026, multi-vendor in production since 15 September.",
      es: "Comercio de plásticos reciclados con compra directa y cotización. En venta a clientes invitados desde el 1 de septiembre de 2026, multivendedor en producción desde el 15 de septiembre.",
    },
    body: {
      en: [
        "Before launch I audited the marketplace against the live database inside aborted transactions and proved a customer could set their own price. The fix derives every price in the database and revokes client writes.",
        "Checkout supports card via Stripe and bank transfer via SPEI, the Mexican interbank system.",
      ],
      es: [
        "Antes del lanzamiento audité el marketplace contra la base real dentro de transacciones abortadas y demostré que un cliente podía fijar su propio precio. La corrección deriva todo precio en la base de datos y revoca la escritura del cliente.",
        "El pago acepta tarjeta con Stripe y transferencia por SPEI.",
      ],
    },
    color: "#8B3DFF",
    accent: "#f5b82e",
    tagline: { en: "the server sets the price", es: "el precio lo pone el servidor" },
  },
  {
    slug: "meetscribe",
    name: "MeetScribe",
    category: { en: "Windows tool", es: "Herramienta para Windows" },
    role: { en: ["Author", "Audio processing"], es: ["Autor", "Procesamiento de audio"] },
    stack: ["Python", "Whisper", "WASAPI", "Windows"],
    launch: { en: "2026", es: "2026" },
    status: { en: "Open source (MIT)", es: "Código abierto (MIT)" },
    numbers: [
      { value: "329", label: { en: "automated tests", es: "pruebas automatizadas" } },
      { value: "2", label: { en: "tracks: your microphone and the call", es: "pistas: tu micrófono y la llamada" } },
      { value: "0", label: { en: "seconds of audio sent to the cloud", es: "segundos de audio enviados a la nube" } },
    ],
    summary: {
      en: "Transcribes meetings and writes the minutes on your Windows computer. The audio never leaves it. The text only does if you choose a cloud service for the summary.",
      es: "Transcribe reuniones y redacta el acta en tu computadora con Windows. El audio nunca sale del equipo. El texto solo sale si eliges un servicio en la nube para el resumen.",
    },
    body: {
      en: [
        "Many meeting assistants send the conversation to someone else's servers. In meetings about budgets or contracts, that matters.",
        "MeetScribe records your microphone and the computer's audio separately, so what you say is identified from the start. A local model tells the other voices apart, and you name them.",
        "Transcription runs on the processor, with no graphics card, no account and no bot in the call.",
        "A local model or Claude can write the minutes. With Claude, only the text is sent, never the audio, and offline mode blocks sending anything.",
      ],
      es: [
        "Muchos asistentes de reuniones envían la conversación a servidores de terceros. En juntas sobre presupuestos o contratos, eso importa.",
        "MeetScribe graba por separado tu micrófono y el audio de la computadora. Así, lo que dices tú queda identificado desde el inicio. Un modelo local distingue las demás voces y tú les pones nombre.",
        "La transcripción corre en el procesador, sin tarjeta gráfica, sin cuenta y sin un bot dentro de la llamada.",
        "El acta puede escribirla un modelo local o Claude. Con Claude se envía solo el texto, nunca el audio, y el modo sin conexión impide cualquier envío.",
      ],
    },
    links: [{ label: "github.com/LittlePitza/meetscribe", href: "https://github.com/LittlePitza/meetscribe" }],
    color: "#0FA3B1",
    accent: "#f5b82e",
    tagline: { en: "transcribes meetings without uploading audio", es: "transcribe reuniones sin subir el audio" },
  },
  {
    slug: "ti-hub",
    name: "TI Hub",
    category: { en: "Internal platform", es: "Plataforma interna" },
    role: {
      en: ["Sole author", "Architecture", "Product owner"],
      es: ["Autor único", "Arquitectura", "Dueño del producto"],
    },
    stack: ["Next.js 15", "React 19", "TypeScript", "Supabase", "PostgreSQL"],
    launch: { en: "2026", es: "2026" },
    status: { en: "In production", es: "En producción" },
    numbers: [
      { value: "160", label: { en: "tests", es: "pruebas" } },
      { value: "19", label: { en: "RLS policies", es: "políticas RLS" } },
      { value: "23", label: { en: "routes", es: "rutas" } },
      { value: "5", label: { en: "CI stages", es: "etapas de CI" } },
    ],
    summary: {
      en: "IT service desk with an SLA engine, inventory, maintenance, custody letters and monthly KPI reporting, plus a friction-free portal for any worker to file a report.",
      es: "Mesa de ayuda con motor de SLA, inventario, mantenimiento, cartas responsivas y KPIs mensuales, más un portal sin fricción para que cualquier trabajador reporte.",
    },
    body: {
      en: [
        "The SLA engine tracks per-priority response and resolution targets in clock hours, flags tickets at an 80% due-soon threshold, pauses the clock while a ticket is on hold, and takes runtime overrides from the admin panel instead of hardcoded values.",
        "The monthly KPI report is derived from immutable timestamps with no snapshot tables, so any closed month can be reconstructed: created, responded and resolved cohorts, backlog at close, per-service availability and a six-month trend.",
        "The mail layer was designed for the Microsoft 365 basic-SMTP retirement: three send methods, basic SMTP, Microsoft Graph app-only and interactive OAuth, with credentials stored in the database so the method can change without a redeploy.",
        "Free-tier gaps are covered with purpose-built infrastructure: a daily GPG AES256-encrypted dump published as a 30-day artifact with five verification assertions, plus a daily keepalive against the inactivity pause.",
      ],
      es: [
        "El motor de SLA maneja metas de respuesta y resolución por prioridad en horas de reloj, marca tickets al 80% como «por vencer», pausa el reloj en estado de espera y toma anulaciones desde el panel en vez de valores fijos en el código.",
        "El reporte mensual de KPIs se deriva de marcas de tiempo inmutables, sin tablas de snapshot, de modo que cualquier mes cerrado puede reconstruirse: cohortes de creados, respondidos y resueltos, backlog al cierre, disponibilidad por servicio y tendencia de seis meses.",
        "La capa de correo se diseñó para el retiro del SMTP básico de Microsoft 365: tres métodos de envío, SMTP básico, Microsoft Graph app-only y OAuth interactivo, con credenciales en base de datos para cambiar de método sin redesplegar.",
        "Las carencias del plan gratuito se cubren con infraestructura propia: respaldo diario cifrado con GPG AES256 publicado como artefacto de 30 días con cinco aserciones de verificación, más un latido diario contra la pausa por inactividad.",
      ],
    },
    links: [{ label: "github.com/LittlePitza/ti-hub", href: "https://github.com/LittlePitza/ti-hub" }],
    color: "#FF4A1C",
    accent: "#f5b82e",
    tagline: { en: "portal + SLA engine", es: "portal + motor de SLA" },
  },
  {
    slug: "attendance",
    name: "Attendance",
    category: { en: "Internal system", es: "Sistema interno" },
    role: { en: ["Sole author", "Database design"], es: ["Autor único", "Diseño de base de datos"] },
    stack: ["PostgreSQL", "PL/pgSQL", "pg_cron", "Supabase", "Docker"],
    launch: { en: "2026", es: "2026" },
    status: { en: "In production", es: "En producción" },
    numbers: [
      { value: "345", label: { en: "SQL assertions", es: "aserciones SQL" } },
      { value: "27", label: { en: "migrations", es: "migraciones" } },
      { value: "12,990", label: { en: "lines of SQL", es: "líneas de SQL" } },
      { value: "0", label: { en: "app servers", es: "servidores de app" } },
    ],
    summary: {
      en: "Time clock for home-office staff with no application server: every business rule lives in PostgreSQL, punches are append-only and the client holds no write privilege on any table.",
      es: "Checador para personal en home office sin servidor de aplicación: toda regla de negocio vive en PostgreSQL, las marcas son append-only y el cliente no tiene privilegio de escritura sobre ninguna tabla.",
    },
    body: {
      en: [
        "The server sets the timestamp. Punches are append-only, enforced by trigger, and corrected only through auditable adjustments.",
        "Every rule lives in SECURITY DEFINER functions across 27 migrations. An alert engine with seven kinds runs on pg_cron and is idempotent by unique key.",
        "345 SQL assertions run against a disposable Dockerised database in CI on every push.",
      ],
      es: [
        "El sello de tiempo lo pone el servidor. Las marcas son append-only, forzadas por trigger, y se corrigen solo con ajustes auditables.",
        "Toda regla vive en funciones SECURITY DEFINER a lo largo de 27 migraciones. Un motor de alertas con siete tipos corre sobre pg_cron y es idempotente por clave única.",
        "345 aserciones SQL corren contra una base desechable en Docker dentro de CI en cada push.",
      ],
    },
    color: "#1FA37A",
    accent: "#f5b82e",
    tagline: { en: "the rules live in PostgreSQL", es: "las reglas viven en PostgreSQL" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
