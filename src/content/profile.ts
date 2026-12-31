import type { Localized } from "@/i18n/config";

/**
 * The two figures on About (section 6.2), counted by hand from src/content/projects.ts:
 * change them when a project's status or its test count changes.
 */
export const figures: { value: string; label: Localized }[] = [
  {
    // The selected projects that went into use: to-work, the B2B marketplace, TI Hub and Attendance.
    value: "4",
    label: { en: "systems put into use", es: "sistemas puestos en uso" },
  },
  {
    // Tests: 128 (to-work) + 469 (to-planner) + 329 (MeetScribe) + 160 (TI Hub), and 345 SQL
    // assertions (Attendance), from each project's numbers: 1,431.
    value: "1,400+",
    label: { en: "automated tests across five projects", es: "pruebas automatizadas en cinco proyectos" },
  },
];

const same = (items: string[]): Localized<string[]> => ({ en: items, es: items });

interface Capability {
  id: string;
  title: Localized;
  description: Localized;
  /** Said the same in both languages, but for a few. */
  items: Localized<string[]>;
}

/** What he works with, in four cards. The long list is in the résumé. */
export const capabilities: Capability[] = [
  {
    id: "development",
    title: { en: "Web development", es: "Desarrollo web" },
    description: { en: "Web applications and internal tools.", es: "Aplicaciones web y herramientas internas." },
    items: same(["TypeScript", "React", "Next.js", "Tailwind CSS", "Vitest", "GitHub Actions"]),
  },
  {
    id: "data",
    title: { en: "Databases", es: "Bases de datos" },
    description: {
      en: "Data design, business rules and permissions.",
      es: "Diseño de datos, reglas de negocio y permisos.",
    },
    items: same(["PostgreSQL", "PL/pgSQL", "Supabase", "MySQL"]),
  },
  {
    id: "integrations",
    title: { en: "Integrations and automation", es: "Integraciones y automatización" },
    description: {
      en: "Payments, email, AI assistants and repetitive tasks.",
      es: "Pagos, correo, asistentes de IA y tareas repetitivas.",
    },
    items: {
      en: ["Stripe", "SPEI", "Microsoft Graph", "Google APIs", "MCP", "Python", "Bash"],
      es: ["Stripe", "SPEI", "Microsoft Graph", "API de Google", "MCP", "Python", "Bash"],
    },
  },
  {
    id: "infrastructure",
    title: { en: "Infrastructure and support", es: "Infraestructura y soporte" },
    description: { en: "Servers, networks, users and backups.", es: "Servidores, redes, usuarios y respaldos." },
    items: same(["Windows Server", "Linux", "Active Directory", "Microsoft 365", "Fortinet", "UniFi", "Docker"]),
  },
];

export const process: Localized<{ title: string; text: string }[]> = {
  en: [
    {
      title: "Write the problem down",
      text: "Before coding, I put in writing what is wrong. In an ISO 9001 diagnostic, the worst finding was in my own area, and I wrote that down too.",
    },
    {
      title: "Protect the rules",
      text: "Prices, permissions and times are checked in the database, not just on the screen.",
    },
    { title: "Test before release", text: "Tests run on their own with every change, before it reaches users." },
    { title: "Deliver to the people who asked", text: "The tool goes live for the people who need it." },
    { title: "Measure", text: "Reports come straight from the system, even when the numbers don't flatter me." },
    { title: "Adjust", text: "Whatever changes often is set from a panel, without a new release." },
  ],
  es: [
    {
      title: "Escribir el problema",
      text: "Antes de programar, dejo por escrito qué falla. En un diagnóstico ISO 9001, el peor hallazgo fue de mi propia área, y también lo escribí.",
    },
    {
      title: "Proteger las reglas",
      text: "Precios, permisos y horarios se validan en la base de datos, no solo en la pantalla.",
    },
    {
      title: "Probar antes de publicar",
      text: "Las pruebas corren solas con cada cambio, antes de que llegue a los usuarios.",
    },
    {
      title: "Entregar a quien lo pidió",
      text: "La herramienta sale a producción para las personas que la necesitan.",
    },
    { title: "Medir", text: "Los reportes salen del propio sistema, también cuando los números no me favorecen." },
    { title: "Ajustar", text: "Lo que cambia seguido se configura desde un panel, sin publicar otra versión." },
  ],
};

export interface Role {
  company: string;
  place?: Localized;
  title: Localized;
  from: string;
  /** Null while the role lasts. */
  to: string | null;
  /** The scope of the role, in one line. */
  summary?: Localized;
  /** What the role answers for, day to day. */
  responsibilities?: Localized<string[]>;
  /** What changed because of it. */
  achievements?: Localized<string[]>;
}

export const experience: Role[] = [
  {
    company: "Ciudad Maderas",
    title: { en: "Full Stack Developer", es: "Desarrollador Full Stack" },
    from: "2026-10",
    to: null,
    summary: {
      en: "I develop all kinds of systems, from the database to the screen.",
      es: "Desarrollo sistemas de todo tipo, de la base de datos a la pantalla.",
    },
  },
  {
    company: "PIMSA",
    place: { en: "Huimilpan, Querétaro", es: "Huimilpan, Querétaro" },
    title: {
      en: "IT Manager · Internal systems engineering",
      es: "Responsable de TI · Desarrollo de sistemas internos",
    },
    from: "2026-06",
    to: "2026-10",
    summary: {
      en: "Solely responsible for IT at a plastics recycling plant: infrastructure, support, budget and internal software.",
      es: "Único responsable de TI de una planta de reciclado de plásticos: infraestructura, soporte, presupuesto y desarrollo de sistemas internos.",
    },
    responsibilities: {
      en: [
        "Ran the network, backups and Microsoft 365, and handled support against per-priority response times.",
        "Managed budget, vendors and contracts, with a monthly report to management.",
        "Coordinated projects with production, maintenance, sales and administration, and trained users.",
      ],
      es: [
        "Administré la red, los respaldos y Microsoft 365, y di soporte con tiempos de atención por prioridad.",
        "Llevé presupuesto, proveedores y contratos, con un reporte mensual a dirección.",
        "Coordiné proyectos con producción, mantenimiento, ventas y administración, y capacité a los usuarios.",
      ],
    },
    achievements: {
      en: [
        "Built and launched the help desk, time clock, maintenance portal and B2B store.",
        "Restructured the department, from defining its services to putting them into operation.",
        "Ran the department's ISO 9001 diagnostic, documented its procedures and followed up on corrective actions.",
      ],
      es: [
        "Desarrollé y puse en producción la mesa de ayuda, el control de asistencia, el portal de mantenimiento y la tienda B2B.",
        "Reestructuré el área, desde definir sus servicios hasta ponerlos en operación.",
        "Hice el diagnóstico ISO 9001 del área, documenté sus procedimientos y di seguimiento a las acciones correctivas.",
      ],
    },
  },
  {
    company: "Construcciones SB",
    place: { en: "Querétaro", es: "Querétaro" },
    title: { en: "Systems Administrator", es: "Administrador de Sistemas" },
    from: "2025-12",
    to: "2026-05",
    summary: {
      en: "Servers, network, security and support for a construction company's office and sites.",
      es: "Servidores, red, seguridad y soporte para la oficina y las obras de una constructora.",
    },
    responsibilities: {
      en: [
        "Provided first- and second-line support to more than 200 users.",
        "Managed Windows and Linux servers, plus accounts and permissions in Active Directory.",
        "Configured firewall, VPN and network segmentation with Fortinet.",
      ],
      es: [
        "Di soporte de primer y segundo nivel a más de 200 usuarios.",
        "Administré servidores Windows y Linux, y cuentas y permisos con Active Directory.",
        "Configuré firewall, VPN y segmentación de red con Fortinet.",
      ],
    },
    achievements: {
      en: [
        "Automated Windows and Android device setup with Python and Bash, cutting time spent on routine tasks by 50%.",
      ],
      es: [
        "Automaticé la preparación de equipos Windows y Android con Python y Bash, y reduje 50% el tiempo de tareas rutinarias.",
      ],
    },
  },
  {
    company: "Foton Querétaro",
    place: { en: "Querétaro", es: "Querétaro" },
    title: { en: "IT Specialist", es: "Especialista en TI" },
    from: "2025-07",
    to: "2025-12",
    summary: {
      en: "IT support and internal tools for a dealership.",
      es: "Soporte de TI y herramientas internas para una distribuidora.",
    },
    responsibilities: {
      en: [
        "Managed the production, logistics and service modules of the Infor Visual ERP.",
        "Managed access, network and workstations for several departments.",
      ],
      es: [
        "Administré los módulos de producción, logística y servicio del ERP Infor Visual.",
        "Gestioné accesos, red y equipos de varias áreas.",
      ],
    },
    achievements: {
      en: [
        "Automated reports and data syncing with Python and Google APIs.",
        "Built Excel dashboards and macros to analyze equipment effectiveness (OEE).",
        "Cleaned up the ERP configuration to make its reports more accurate.",
      ],
      es: [
        "Automaticé reportes y sincronización de datos con Python y las API de Google.",
        "Hice tableros y macros de Excel para analizar la eficiencia de los equipos (OEE).",
        "Ordené la configuración del ERP para mejorar la precisión de sus reportes.",
      ],
    },
  },
  {
    company: "Centro de Abastos Fany",
    place: { en: "Atlacomulco", es: "Atlacomulco" },
    title: { en: "Information Systems Supervisor", es: "Supervisor de Sistemas de Información" },
    from: "2024-01",
    to: "2025-07",
    summary: {
      en: "Network, server, video surveillance and support for a wholesale market.",
      es: "Red, servidor, videovigilancia y soporte de un centro de abastos.",
    },
    responsibilities: {
      en: [
        "Managed the internal network, main server and video surveillance.",
        "Maintained the computers and supported all staff.",
      ],
      es: [
        "Administré la red interna, el servidor principal y la videovigilancia.",
        "Di mantenimiento a los equipos y soporte a todo el personal.",
      ],
    },
    achievements: {
      en: ["Set up GPS tracking for the vehicle fleet."],
      es: ["Implementé el rastreo GPS de la flotilla."],
    },
  },
  {
    company: "Mercado Libre",
    place: { en: "Remote", es: "Remoto" },
    title: { en: "Logistics Specialist", es: "Especialista en Logística" },
    from: "2019-12",
    to: "2023-05",
    summary: {
      en: "Online order logistics, working remotely.",
      es: "Logística de pedidos en línea, en remoto.",
    },
    responsibilities: {
      en: [
        "Coordinated orders with carriers and handled returns and refunds.",
        "Kept product listings and inventory up to date.",
      ],
      es: [
        "Coordiné pedidos con las paqueterías y atendí devoluciones y reembolsos.",
        "Mantuve al día los productos publicados y el inventario.",
      ],
    },
    achievements: {
      en: ["Analyzed delivery data to improve delivery times."],
      es: ["Analicé datos de entrega para mejorar los tiempos."],
    },
  },
];

interface Education {
  title: Localized;
  institution: string;
  status: Localized;
}

/** Spoken languages, shown beside the education list. */
export const languages: Localized = {
  en: "Spanish (native) · English (advanced)",
  es: "Español (nativo) · Inglés (avanzado)",
};

export const education: Education[] = [
  {
    title: { en: "Computer Engineering", es: "Ingeniería en Computación" },
    institution: "Universidad Autónoma del Estado de México",
    status: { en: "Degree completion in progress", es: "Titulación en proceso" },
  },
  {
    title: { en: "Google Cybersecurity Certificate", es: "Google Cybersecurity Certificate" },
    institution: "Google",
    status: { en: "In progress", es: "En curso" },
  },
  {
    title: { en: "Google IT Support", es: "Google IT Support" },
    institution: "Google",
    status: { en: "In progress", es: "En curso" },
  },
  {
    title: { en: "Git & GitHub · Object-Oriented Programming", es: "Git y GitHub · Programación Orientada a Objetos" },
    institution: "Platzi",
    status: { en: "Courses", es: "Cursos" },
  },
];
