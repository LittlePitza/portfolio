import type { Localized } from "@/i18n/config";

export interface Metric {
  value: string;
  label: Localized;
}

/** One of the three pieces of a project's cover, and what it does. */
export interface Piece {
  title: Localized;
  text: Localized;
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
  /** The cover's mat and the project's swatch. */
  color: string;
  /** The project's idea in a few words, after the slug on the cover's caption line. */
  coverCaption: Localized;
  /** What the cover shows, for anyone who cannot see it. */
  coverAlt: Localized;
  /** The cover's pieces, in the order it draws them: the legend of the exploded view. */
  pieces: [Piece, Piece, Piece];
}

/**
 * The selected work, strongest first: six systems that each show something the others do
 * not. A project that leaves this list redirects to the index (next.config.ts), and its
 * copy and drawing stay in git history.
 */
export const projects: Project[] = [
  {
    slug: "to-work",
    name: "to-work",
    category: { en: "Work management", es: "Gestión de trabajo" },
    role: {
      en: ["Full-stack development", "Interface design", "MCP server"],
      es: ["Desarrollo full-stack", "Diseño de interfaz", "Servidor MCP"],
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "MCP"],
    launch: { en: "2026", es: "2026" },
    status: { en: "In use", es: "En uso" },
    numbers: [
      { value: "92", label: { en: "tools for Claude", es: "herramientas para Claude" } },
      { value: "128", label: { en: "tests", es: "pruebas" } },
      { value: "58", label: { en: "migrations", es: "migraciones" } },
      { value: "3", label: { en: "ways in: web, desktop, extension", es: "entradas: web, escritorio y extensión" } },
    ],
    summary: {
      en: "A small team's own place for projects and tasks, on the web and as a desktop app that keeps working offline. Claude works in it too, through 92 tools.",
      es: "El lugar propio de un equipo pequeño para sus proyectos y tareas, en la web y en una app de escritorio que sigue funcionando sin conexión. Claude también trabaja en él, con 92 herramientas.",
    },
    body: {
      en: [
        "Each project has a short key, so every task can be named out loud. From there it grows as the work asks: subprojects, objectives, a board, diagrams and a whiteboard, with Ctrl K to jump anywhere.",
        "The desktop app keeps the data on the machine. Without a connection, changes wait in a queue and go up when it returns, so a train ride does not stop the work.",
        "An MCP server exposes the app to Claude with 92 tools. Each person connects with their own access and Claude acts in their name, inside the same permissions the interface has.",
        "Access is decided in PostgreSQL with row-level policies, not in the screens, and 128 tests cover the rules that are easy to break.",
      ],
      es: [
        "Cada proyecto tiene una clave corta, así que toda tarea se puede nombrar en voz alta. De ahí crece según lo pida el trabajo: subproyectos, objetivos, tablero, diagramas y pizarra, con Ctrl K para llegar a cualquier parte.",
        "La app de escritorio guarda los datos en el equipo. Sin conexión, los cambios esperan en una cola y suben cuando vuelve, así que un viaje no detiene el trabajo.",
        "Un servidor MCP abre la app a Claude con 92 herramientas. Cada persona se conecta con su propio acceso y Claude actúa a su nombre, dentro de los mismos permisos que tiene la interfaz.",
        "El acceso se decide en PostgreSQL con políticas por fila, no en las pantallas, y 128 pruebas cubren las reglas fáciles de romper.",
      ],
    },
    color: "#F5B82E",
    coverCaption: { en: "tasks for people and for Claude", es: "tareas para personas y para Claude" },
    coverAlt: {
      en: "to-work's task list for an invented project, Claude adding a task to it from a terminal and the project's progress, drawn with demo data",
      es: "La lista de tareas de to-work en un proyecto inventado, Claude agregando una tarea desde la terminal y el avance del proyecto, dibujados con datos de demostración",
    },
    pieces: [
      { title: { en: "The list", es: "La lista" }, text: { en: "The team's tasks, each with its key, its priority and its owner. It works offline too.", es: "Las tareas del equipo, cada una con su clave, prioridad y responsable. También funciona sin conexión." } },
      { title: { en: "The terminal", es: "La terminal" }, text: { en: "Claude works on the same tasks through the app's own MCP server.", es: "Claude trabaja sobre las mismas tareas por el servidor MCP de la app." } },
      { title: { en: "The progress", es: "El avance" }, text: { en: "The project's figure moves by itself when a task is done.", es: "La cifra del proyecto se mueve sola cuando se termina una tarea." } },
    ],
  },
  {
    slug: "to-planner",
    name: "to-planner",
    category: { en: "Connected workspace", es: "Espacio de trabajo conectado" },
    role: {
      en: ["Full-stack development", "Data modelling", "Interface design"],
      es: ["Desarrollo full-stack", "Modelado de datos", "Diseño de interfaz"],
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "BlockNote", "Supabase Realtime", "PostgreSQL"],
    launch: { en: "2026", es: "2026" },
    status: { en: "In active development", es: "En desarrollo activo" },
    numbers: [
      { value: "1", label: { en: "database, two apps", es: "base de datos, dos apps" } },
      { value: "0", label: { en: "synced copies", es: "copias sincronizadas" } },
      { value: "469", label: { en: "tests", es: "pruebas" } },
      { value: "9", label: { en: "written decisions", es: "decisiones por escrito" } },
    ],
    summary: {
      en: "Pages, databases and meeting notes for the same projects that live in to-work. A task written inside a document is the real task, not a copy of it.",
      es: "Páginas, bases de datos y notas de reunión para los mismos proyectos que viven en to-work. Una tarea escrita dentro de un documento es la tarea real, no una copia.",
    },
    body: {
      en: [
        "Notes and tasks usually live in two apps joined by a sync that ends up lying. Here both apps read the same PostgreSQL database: a page only keeps the task's identifier, so there is no second version that can go stale.",
        "The editor works in blocks, with nested pages, databases with their own views, diagrams and meeting notes. Changes reach everyone with the page open.",
        "Private and shared pages are told apart by the database's row-level policies, tested on a local copy that is built and thrown away.",
        "Nine short documents record the decisions that shaped it and what each one ruled out.",
      ],
      es: [
        "Las notas y las tareas suelen vivir en dos apps unidas por una sincronización que termina mintiendo. Aquí las dos leen la misma base PostgreSQL: la página solo guarda el identificador de la tarea, así que no hay una segunda versión que envejezca.",
        "El editor trabaja por bloques, con páginas anidadas, bases de datos con sus propias vistas, diagramas y notas de reunión. Los cambios le llegan a quien tenga la página abierta.",
        "Las páginas privadas y las compartidas se separan con políticas por fila en la base de datos, probadas sobre una copia local que se arma y se desecha.",
        "Nueve documentos cortos registran las decisiones que le dieron forma y lo que descartó cada una.",
      ],
    },
    color: "#8EC5FF",
    coverCaption: { en: "one row, two apps", es: "una fila, dos apps" },
    coverAlt: {
      en: "A to-planner page with a checklist, one of its tasks as a card in to-work and the single database row both read, drawn with demo data",
      es: "Una página de to-planner con una lista de pendientes, una de sus tareas como tarjeta en to-work y la única fila de base de datos que leen las dos, dibujadas con datos de demostración",
    },
    pieces: [
      { title: { en: "The page", es: "La página" }, text: { en: "A document whose checkboxes are real tasks.", es: "Un documento cuyas casillas son tareas de verdad." } },
      { title: { en: "The card", es: "La tarjeta" }, text: { en: "The same task, seen from to-work.", es: "La misma tarea, vista desde to-work." } },
      { title: { en: "The row", es: "La fila" }, text: { en: "Both read this one. With no copy, there is nothing to sync.", es: "Las dos leen esta. Sin copia, no hay nada que sincronizar." } },
    ],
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
    coverCaption: { en: "the server sets the price", es: "el precio lo pone el servidor" },
    coverAlt: {
      en: "PIMSA Marketplace's storefront headline, the volume price tiers of a recycled resin with the estimated total, and the SPEI checkout, recreated with demo data",
      es: "El titular de la tienda de PIMSA Marketplace, las escalas de precio por volumen de una resina reciclada con el total estimado y el pago por SPEI, recreados con datos de demostración",
    },
    pieces: [
      { title: { en: "The store", es: "La tienda" }, text: { en: "Recycled resin with its data sheet, its price and its delivery in sight.", es: "Resina reciclada con ficha técnica, precio y entrega a la vista." } },
      { title: { en: "The tiers", es: "Las escalas" }, text: { en: "The volume sets the price, and the database works it out, never the client.", es: "El volumen define el precio y lo calcula la base de datos, nunca el cliente." } },
      { title: { en: "The payment", es: "El pago" }, text: { en: "Card through Stripe, or a bank transfer through SPEI.", es: "Tarjeta con Stripe o transferencia por SPEI." } },
    ],
  },
  {
    slug: "meetscribe",
    name: "MeetScribe",
    category: { en: "Open source", es: "Código abierto" },
    role: { en: ["Author", "Audio pipeline"], es: ["Autor", "Pipeline de audio"] },
    stack: ["Python", "Whisper", "WASAPI", "Windows"],
    launch: { en: "2026", es: "2026" },
    status: { en: "MIT licence", es: "Licencia MIT" },
    numbers: [
      { value: "329", label: { en: "tests", es: "pruebas" } },
      { value: "2", label: { en: "audio tracks", es: "pistas de audio" } },
      { value: "0", label: { en: "bytes leave the machine", es: "bytes salen del equipo" } },
    ],
    summary: {
      en: "Real-time meeting transcription and minutes, fully local on Windows: dual-track WASAPI capture, CPU Whisper and on-device diarisation.",
      es: "Transcripción de reuniones y minutas en tiempo real, 100% local en Windows: captura WASAPI en dos pistas, Whisper en CPU y diarización en el dispositivo.",
    },
    body: {
      en: [
        "Captures the microphone and the system loopback as separate tracks, so who said what is known before any model runs.",
        "Runs Whisper on CPU with on-device diarisation. Nothing is uploaded, which is the point for meetings about budgets and contracts.",
      ],
      es: [
        "Captura el micrófono y el loopback del sistema como pistas separadas, así que quién dijo qué se sabe antes de correr cualquier modelo.",
        "Corre Whisper en CPU con diarización en el dispositivo. Nada se sube, que es el punto en reuniones sobre presupuestos y contratos.",
      ],
    },
    links: [{ label: "github.com/LittlePitza/meetscribe", href: "https://github.com/LittlePitza/meetscribe" }],
    color: "#0FA3B1",
    coverCaption: { en: "two tracks, all local", es: "dos pistas, todo local" },
    coverAlt: {
      en: "MeetScribe recording a meeting with both audio tracks live, the attributed transcript and minutes written by a local model, recreated with demo data",
      es: "MeetScribe grabando una reunión con las dos pistas de audio activas, la transcripción atribuida y el acta escrita por un modelo local, recreados con datos de demostración",
    },
    pieces: [
      { title: { en: "The recorder", es: "La grabadora" }, text: { en: "Two tracks, the microphone and the call, transcribed live. The last line stays a draft the model may still correct.", es: "Dos pistas, el micrófono y la llamada, transcritas en vivo. La última línea es un borrador que el modelo todavía puede corregir." } },
      { title: { en: "The speakers", es: "Los participantes" }, text: { en: "Who said what, worked out on the device.", es: "Quién dijo qué, resuelto en el propio equipo." } },
      { title: { en: "The minutes", es: "El acta" }, text: { en: "A local model writes the summary and the commitments. No audio leaves the machine.", es: "Un modelo local escribe el resumen y los compromisos. El audio no sale de la máquina." } },
    ],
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
    coverCaption: { en: "portal + SLA engine", es: "portal + motor de SLA" },
    coverAlt: {
      en: "TI Hub's issue reporting portal, the desk's average resolution time against its SLA and a ticket about to breach it, recreated with demo data",
      es: "El portal de reportes de TI Hub, el tiempo promedio de resolución de la mesa contra su SLA y un ticket a punto de vencer, recreados con datos de demostración",
    },
    pieces: [
      { title: { en: "The portal", es: "El portal" }, text: { en: "No friction: any worker can report a problem.", es: "Sin fricción: cualquier trabajador puede reportar una falla." } },
      { title: { en: "The SLA engine", es: "El motor de SLA" }, text: { en: "Measures resolution against each priority's target, and pauses while a ticket is on hold.", es: "Mide la resolución contra la meta de cada prioridad y se pausa cuando el ticket está en espera." } },
      { title: { en: "The ticket", es: "El ticket" }, text: { en: "At 80% of its time it is flagged as due soon, before it is late.", es: "Al 80% de su tiempo se marca como por vencer, antes de que se pase." } },
    ],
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
    coverCaption: { en: "the rules live in PostgreSQL", es: "las reglas viven en PostgreSQL" },
    coverAlt: {
      en: "Attendance's punch screen four hours into a working day, the last fourteen days, and PostgreSQL refusing to delete a punch, recreated with demo data",
      es: "La pantalla de marcaje de Attendance a cuatro horas de iniciada la jornada, los últimos catorce días y PostgreSQL negándose a borrar un marcaje, recreados con datos de demostración",
    },
    pieces: [
      { title: { en: "The punch", es: "El marcaje" }, text: { en: "The server sets the time, never the browser.", es: "La hora la pone el servidor, nunca el navegador." } },
      { title: { en: "The fortnight", es: "La quincena" }, text: { en: "Worked against expected, day by day, with late arrivals marked.", es: "Lo trabajado contra lo esperado, día por día, con las entradas tarde marcadas." } },
      { title: { en: "The database", es: "La base de datos" }, text: { en: "PostgreSQL refuses to delete a punch. The rule lives there, not in the app.", es: "PostgreSQL se niega a borrar un marcaje. La regla vive ahí, no en la app." } },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
