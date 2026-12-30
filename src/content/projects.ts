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
      es: "Mesa de ayuda con motor de SLA, inventario, mantenimiento, cartas responsiva y KPIs mensuales, más un portal sin fricción para que cualquier trabajador reporte.",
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
  {
    slug: "maintenance",
    name: "Maintenance portal",
    category: { en: "Internal platform", es: "Plataforma interna" },
    role: { en: ["Sole author", "PWA"], es: ["Autor único", "PWA"] },
    stack: ["Next.js 16", "Tailwind v4", "Supabase", "Serwist"],
    launch: { en: "2026", es: "2026" },
    status: { en: "In production", es: "En producción" },
    numbers: [
      { value: "5", label: { en: "sites", es: "plantas" } },
      { value: "3", label: { en: "customer-site centres", es: "centros en sitio de cliente" } },
      { value: "PWA", label: { en: "installable", es: "instalable" } },
    ],
    summary: {
      en: "Work orders with assignment, log, per-machine history and statistics, scoped across five sites including customer-site service centres at BRP, Hella and Faurecia.",
      es: "Órdenes de trabajo con asignación, bitácora, historial por máquina y estadísticas, con alcance multiempresa sobre cinco plantas, incluidos centros de servicio en sitio de cliente (BRP, Hella, Faurecia).",
    },
    body: {
      en: [
        "Multi-company scope: one deployment serves the plant and the service centres that operate inside customer facilities, with row-level isolation between them.",
        "Built as a progressive web app so technicians install it on the shop floor and file from a phone.",
      ],
      es: [
        "Alcance multiempresa: un solo despliegue atiende la planta y los centros de servicio que operan dentro de instalaciones de clientes, con aislamiento a nivel de fila entre ellos.",
        "Construido como PWA para que los técnicos lo instalen en piso y reporten desde el teléfono.",
      ],
    },
    color: "#2757FF",
    coverCaption: { en: "a PWA for the shop floor", es: "PWA para piso de planta" },
    coverAlt: {
      en: "The maintenance portal on a phone filing a work order, the order as the team receives it, and the machine it concerns, recreated with demo data",
      es: "El portal de mantenimiento en un teléfono levantando una orden de trabajo, la orden como la recibe el equipo y la máquina a la que se refiere, recreados con datos de demostración",
    },
    pieces: [
      { title: { en: "The phone", es: "El teléfono" }, text: { en: "The technician files the work order from the shop floor.", es: "El técnico levanta la orden de trabajo desde el piso de planta." } },
      { title: { en: "The order", es: "La orden" }, text: { en: "How the team receives it: type, site, machine, urgency and evidence.", es: "Como la recibe el equipo: tipo, planta, máquina, urgencia y evidencia." } },
      { title: { en: "The machine", es: "La máquina" }, text: { en: "Each one keeps its history and its next service.", es: "Cada una guarda su historial y su próximo servicio." } },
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
    slug: "pimsa-web",
    name: "PIMSA Web",
    category: { en: "Corporate website", es: "Sitio corporativo" },
    role: {
      en: ["Sole author", "Art direction", "Technical SEO"],
      es: ["Autor único", "Dirección de arte", "SEO técnico"],
    },
    stack: ["Next.js 16", "Drizzle ORM", "MySQL", "Tailwind v4", "Zod v4", "JSON-LD"],
    launch: { en: "2026", es: "2026" },
    status: { en: "Public, in production", es: "Público, en producción" },
    numbers: [
      { value: "8", label: { en: "schema.org types", es: "tipos de schema.org" } },
      { value: "3", label: { en: "panel roles", es: "roles en el panel" } },
      { value: "8", label: { en: "MySQL tables", es: "tablas MySQL" } },
      { value: "0", label: { en: "animation libraries", es: "librerías de animación" } },
    ],
    summary: {
      en: "Public website of an engineering-plastics recycler, with the panel that runs it: Marketing works the leads and the stock catalogue, HR runs a job board that takes CVs, and neither area sees the other's data.",
      es: "Sitio público de una recicladora de plásticos de ingeniería, con el panel que lo opera: Marketing atiende leads y catálogo de stock, RRHH lleva una bolsa de trabajo que recibe CVs, y ningún área ve los datos de la otra.",
    },
    body: {
      en: [
        "The role is read from the database on every request rather than carried in the session token, so moving someone to another area takes effect at once. The same lookup ends a deleted account's sessions, and a password-version claim in the token ends them when a password is reset. Guards run in every page, every server action and the CV download route; a hidden link is only cosmetic.",
        "A lead or an application is stored before anything is emailed, so a failed SMTP call never loses one. Recipients and the sending account are changed from the panel without a redeploy, and the SMTP password is kept encrypted with AES-256-GCM. Every attempt, test sends included, lands in a delivery log as sent, failed or skipped, and the last two record why.",
        "A vacancy keeps its place, pay and closing date as separate fields instead of free text, with schema.org values for the job type and pay period, so one record feeds its page, the JobPosting data Google reads and an Indeed-format XML feed for the job boards. Across the site, eight schema.org types describe the company, its services, its FAQs and its openings.",
        "Built to replace the company's WordPress site, it renders on the server by default and needs no animation library. The ORM stays out of client bundles, and photographs promoted from the camera originals go through a script built on sharp that bakes in the EXIF rotation, caps the long edge at 2000 px and strips GPS data. It runs as a Node app on Hostinger over MySQL, deployed from main.",
      ],
      es: [
        "El rol se lee de la base de datos en cada petición en vez de viajar en el token de sesión, así que cambiar a alguien de área surte efecto al instante. Esa misma consulta corta las sesiones de una cuenta borrada, y un claim del token con la versión de la contraseña las corta cuando se restablece. Los controles de acceso corren en cada página, cada server action y la ruta de descarga de CVs; ocultar un enlace es solo cosmético.",
        "Un lead o una postulación se guarda antes de enviar cualquier correo, así que, si falla el SMTP, no se pierde ninguno. Los destinatarios y la cuenta de envío se cambian desde el panel sin redesplegar, y la contraseña SMTP se almacena cifrada con AES-256-GCM. Cada intento, incluidos los envíos de prueba, queda registrado en una bitácora como enviado, fallido u omitido, y en los dos últimos casos se anota el motivo.",
        "Cada vacante guarda lugar, sueldo y fecha de cierre como campos separados en vez de texto libre, con valores de schema.org para la jornada y el periodo de pago, de modo que un solo registro alimenta su página, los datos JobPosting que lee Google y un feed XML en formato Indeed para las bolsas de trabajo. En todo el sitio, ocho tipos de schema.org describen a la empresa, sus servicios, sus preguntas frecuentes y sus vacantes.",
        "Hecho para reemplazar el sitio en WordPress de la empresa, renderiza en el servidor por defecto y no necesita librería de animación. El ORM queda fuera de los bundles del cliente, y las fotografías que pasan de los originales de cámara al sitio lo hacen por un script con sharp que aplica la rotación EXIF, limita el lado largo a 2000 px y elimina los datos GPS. Corre como app de Node en Hostinger sobre MySQL, desplegada desde main.",
      ],
    },
    links: [{ label: "plasticospimsa.com", href: "https://plasticospimsa.com" }],
    color: "#7F9D41",
    coverCaption: { en: "the site and the panel behind it", es: "el sitio y el panel que lo opera" },
    coverAlt: {
      en: "The headline of PIMSA Web's public site, the latest leads in its admin panel and its log of emails sent, skipped and failed, recreated with demo data",
      es: "El titular del sitio público de PIMSA Web, los últimos leads en su panel de administración y su bitácora de correos enviados, no enviados y fallidos, recreados con datos de demostración",
    },
    pieces: [
      { title: { en: "The site", es: "El sitio" }, text: { en: "What the public sees, rendered on the server.", es: "Lo que ve el público, renderizado en el servidor." } },
      { title: { en: "The leads", es: "Los leads" }, text: { en: "Each request is stored before any email goes out, so none is lost.", es: "Cada solicitud se guarda antes de enviar cualquier correo, así no se pierde ninguna." } },
      { title: { en: "The log", es: "La bitácora" }, text: { en: "Every email as sent, skipped or failed, with the reason.", es: "Cada correo como enviado, omitido o fallido, con su motivo." } },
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
    slug: "password-vault",
    name: "Password Vault",
    category: { en: "Browser extension", es: "Extensión de navegador" },
    role: { en: ["Author", "Cryptography"], es: ["Autor", "Criptografía"] },
    stack: ["Manifest V3", "AES-256-GCM", "scrypt", "TypeScript"],
    launch: { en: "2026", es: "2026" },
    status: { en: "Chrome & Edge", es: "Chrome y Edge" },
    numbers: [
      { value: "216", label: { en: "tests", es: "pruebas" } },
      { value: "2×", label: { en: "OWASP scrypt minimum", es: "mínimo OWASP de scrypt" } },
    ],
    summary: {
      en: "Local password manager for Chrome and Edge. Envelope encryption with AES-256-GCM and scrypt derivation at twice the OWASP minimum; keys live only in the service worker.",
      es: "Gestor de contraseñas local para Chrome y Edge. Cifrado por sobres con AES-256-GCM y derivación scrypt al doble del mínimo OWASP; las llaves viven solo en el service worker.",
    },
    body: {
      en: [
        "Envelope encryption: a master key derived with scrypt wraps per-entry data keys, so rotating the master never re-encrypts the vault.",
        "Keys never touch the content script or storage in clear. The popup asks the service worker to decrypt on demand.",
      ],
      es: [
        "Cifrado por sobres: una llave maestra derivada con scrypt envuelve llaves de datos por entrada, así que rotar la maestra nunca recifra la bóveda.",
        "Las llaves nunca tocan el content script ni el almacenamiento en claro. El popup pide al service worker descifrar bajo demanda.",
      ],
    },
    color: "#E0245E",
    coverCaption: { en: "envelope encryption", es: "cifrado por sobres" },
    coverAlt: {
      en: "Password Vault's popup with its saved items, the envelope-encryption scheme where two keys wrap one data key, and the notice that clears the clipboard, recreated with demo data",
      es: "El popup de Password Vault con sus elementos guardados, el esquema de cifrado por sobres en el que dos llaves envuelven una sola llave de datos y el aviso que limpia el portapapeles, recreados con datos de demostración",
    },
    pieces: [
      { title: { en: "The scheme", es: "El esquema" }, text: { en: "The master password and the recovery code each open the same data key, through scrypt.", es: "La contraseña maestra y el código de respaldo abren la misma llave de datos, cada uno por scrypt." } },
      { title: { en: "The vault", es: "La bóveda" }, text: { en: "Logins, notes and cards, encrypted one by one and searched on the device.", es: "Accesos, notas y tarjetas, cifrados uno por uno y buscados en el dispositivo." } },
      { title: { en: "The clipboard", es: "El portapapeles" }, text: { en: "What is copied is wiped after 30 seconds.", es: "Lo que se copia se borra a los 30 segundos." } },
    ],
  },
  {
    slug: "woodland-setup",
    name: "Woodland Setup",
    category: { en: "Board game companion", es: "Asistente de juego de mesa" },
    role: { en: ["Author", "Game logic", "Interface design"], es: ["Autor", "Lógica de juego", "Diseño de interfaz"] },
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Vitest"],
    launch: { en: "2026", es: "2026" },
    status: { en: "Public demo", es: "Demo pública" },
    numbers: [
      { value: "14", label: { en: "faction options", es: "opciones de facción" } },
      { value: "3", label: { en: "selection modes", es: "modos de selección" } },
      { value: "2–6", label: { en: "players", es: "jugadores" } },
    ],
    summary: {
      en: "A companion for balanced Root games, with faction selection, turn-based drafts, Reach validation and local game history.",
      es: "Asistente para preparar partidas equilibradas de Root, con selección de facciones, draft por turnos, validación de Reach e historial local.",
    },
    body: {
      en: [
        "Choose the player count and available expansions, then prepare a game with balanced random selection, a turn-based draft or manual faction selection. The setup checks Reach requirements and faction compatibility before play.",
        "The faction catalogue covers the base game and four expansions, including the second Vagabond. Game history stays in the browser so the group can revisit earlier combinations.",
        "The interface supports Spanish and English, with a warm, book-like visual style inspired by the game. The public demo lets visitors explore the setup flow directly.",
      ],
      es: [
        "Elige el número de jugadores y las expansiones disponibles, y prepara la partida mediante selección aleatoria equilibrada, draft por turnos o selección manual. La configuración comprueba los requisitos de Reach y la compatibilidad entre facciones antes de jugar.",
        "El catálogo de facciones cubre el juego base y cuatro expansiones, incluido el segundo Vagabundo. El historial se guarda en el navegador para que el grupo pueda volver a consultar combinaciones anteriores.",
        "La interfaz está disponible en español e inglés, con una estética cálida de libro inspirada en el juego. La demo pública permite recorrer directamente el proceso de preparación.",
      ],
    },
    links: [
      { label: "woodland-setup.vercel.app", href: "https://woodland-setup.vercel.app/" },
      { label: "github.com/LittlePitza/woodland-setup", href: "https://github.com/LittlePitza/woodland-setup" },
    ],
    color: "#95643F",
    coverCaption: { en: "balanced games of Root", es: "partidas de Root balanceadas" },
    coverAlt: {
      en: "Woodland Setup's headline, a balanced three-player game of Root with its total Reach, and the buttons to re-roll or save it",
      es: "El titular de Woodland Setup, una partida de Root a tres jugadores balanceada con su Reach total y los botones para volver a tirar o guardarla",
    },
    pieces: [
      { title: { en: "The result", es: "El resultado" }, text: { en: "Map and factions for the night, with their reach added up against the minimum the table needs.", es: "Mapa y facciones de la noche, con su alcance sumado contra el mínimo que pide la mesa." } },
      { title: { en: "The promise", es: "La promesa" }, text: { en: "One screen that says what it does and starts.", es: "Una pantalla que dice lo que hace y empieza." } },
      { title: { en: "The way out", es: "La salida" }, text: { en: "Roll again, or keep the setup for later.", es: "Volver a tirar o guardar la partida para después." } },
    ],
  },
  {
    slug: "dnd-companion",
    name: "D&D Companion",
    category: { en: "Tabletop RPG companion", es: "Asistente de rol de mesa" },
    role: { en: ["Author", "Rules modelling", "Interface design"], es: ["Autor", "Modelado de reglas", "Diseño de interfaz"] },
    stack: ["React 19", "TypeScript", "Vite", "Zustand", "CSS Modules", "Vitest"],
    launch: { en: "2026", es: "2026" },
    status: { en: "Personal project", es: "Proyecto personal" },
    numbers: [
      { value: "5", label: { en: "tabletop views", es: "vistas de juego" } },
      { value: "8", label: { en: "journal categories", es: "categorías de bitácora" } },
      { value: "2024", label: { en: "D&D rules edition", es: "edición de reglas de D&D" } },
    ],
    summary: {
      en: "A D&D 2024 tabletop console with a character sheet, attack rolls, rules-aware spellcasting, resource tracking and a campaign journal.",
      es: "Consola para partidas de D&D 2024 con hoja de personaje, tiradas de ataque, conjuros que validan reglas y recursos, y bitácora de campaña.",
    },
    body: {
      en: [
        "Five views keep combat, attacks, spells, the character sheet and campaign memories close at hand. The included character is Soryn Vort, a level-five Wild Magic sorcerer, with character definitions stored as data.",
        "Attacks and spellcasting bring the relevant rules and resource checks into the action, reducing the need to jump between reference pages during a session.",
        "Character state and campaign memories persist locally in the browser. The journal groups notes into eight categories, keeping the table's story alongside its combat tools.",
      ],
      es: [
        "Cinco vistas reúnen combate, ataques, conjuros, hoja de personaje y recuerdos de campaña. El personaje incluido es Soryn Vort, un hechicero de Magia Salvaje de nivel cinco, con definiciones de personajes separadas como datos.",
        "Los ataques y el lanzamiento de conjuros integran las reglas relevantes y la comprobación de recursos en la propia acción, reduciendo los saltos entre páginas de consulta durante la sesión.",
        "El estado del personaje y los recuerdos de campaña persisten localmente en el navegador. La bitácora organiza las notas en ocho categorías para mantener la historia del grupo junto a sus herramientas de combate.",
      ],
    },
    color: "#A63F35",
    coverCaption: { en: "the rules inside every roll", es: "las reglas dentro de cada tirada" },
    coverAlt: {
      en: "D&D Companion's combat console for its example sorcerer, the Fireball spell with the slots it spends, and the session log of an attack roll",
      es: "La consola de combate de D&D Companion para su hechicero de ejemplo, el conjuro Bola de Fuego con los espacios que gasta y la bitácora de una tirada de ataque",
    },
    pieces: [
      { title: { en: "The console", es: "La consola" }, text: { en: "Pick the situation and it gives the turn's sequence, already checked against the 2024 rules.", es: "Eliges la situación y te da la secuencia del turno, ya comprobada contra las reglas de 2024." } },
      { title: { en: "The spell", es: "El conjuro" }, text: { en: "Casting checks that a slot is left, and spends it.", es: "Lanzarlo comprueba que quede un espacio, y lo gasta." } },
      { title: { en: "The log", es: "La bitácora" }, text: { en: "Every roll with its arithmetic, so nobody has to ask.", es: "Cada tirada con su cuenta, para que nadie tenga que preguntar." } },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
