import { site } from "@/content/site";
import type en from "./en";

const es: typeof en = {
  meta: {
    title: "Luis Hernández, desarrollador full stack en Querétaro",
    description:
      "Desarrollo aplicaciones web con Next.js, TypeScript y PostgreSQL, y tengo experiencia en infraestructura y soporte de TI. Proyectos, trayectoria y contacto.",
    imageAlt: `Luis Hernández, desarrollador full stack. ${site.claim.es}`,
  },
  nav: {
    label: "Principal",
    projects: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    language: "View in English",
    skip: "Saltar al contenido",
  },
  curtain: { label: "Cargando {page}" },
  tab: ["Luis Hernández", "Desarrollador full stack"],
  update: { message: "Hay una versión nueva del sitio", action: "Actualizar" },
  home: {
    role: "Desarrollador full stack",
    who: "Luis Hernández, desarrollador full stack en Querétaro",
    chosen: "{name}: {tagline}. Tócalo otra vez para abrir el proyecto.",
    title: site.claim.es,
    text: "Diseño y programo aplicaciones web, de la base de datos a la pantalla. Antes administré servidores, redes y soporte, así que también pienso en lo que pasa después de publicar.",
    about: "Más sobre mí",
  },
  work: {
    title: "Proyectos",
    description: "Seis sistemas web y de escritorio: qué resuelven, mi papel y las decisiones detrás de cada uno.",
    lead: "Seis sistemas que desarrollé: qué resuelven y qué decidí en cada uno.",
    open: "Ver proyecto",
    role: "Rol",
    stack: "Tecnología",
    launch: "Fecha",
    numbers: "Cifras",
    status: "Estado",
    links: "Enlaces",
    about: "Sobre el proyecto",
    apart: "Cómo funciona",
    next: "Siguiente proyecto",
  },
  about: {
    title: "Sobre mí",
    intro:
      "Soy desarrollador full stack en Ciudad Maderas y vivo en Querétaro. Antes fui responsable de TI en una planta de reciclado de plásticos: reestructuré el área y desarrollé su mesa de ayuda, su control de asistencia y su tienda en línea. También he administrado servidores y redes, y di soporte a más de 200 usuarios en una constructora.",
    description:
      "Desarrollador full stack en Querétaro con experiencia en servidores, redes y soporte. Trayectoria, tecnologías y forma de trabajar.",
    statement: "Empecé en TI dando soporte a los sistemas que usaban otros. Hoy desarrollo sistemas.",
    anchors: { capabilities: "capacidades", journey: "trayectoria", process: "proceso" },
    tastes: "Lo que me gusta",
    headAlt:
      "Luis dibujado a tinta: cabello negro peinado hacia arriba, barba, lentes, audífonos, playera negra y sobrecamisa naranja.",
    capabilities: "Con qué trabajo",
    journey: "Trayectoria",
    process: "Cómo trabajo",
    present: "hoy",
    responsibilities: "Responsabilidades",
    achievements: "Logros",
    education: "Formación y certificaciones",
    languages: "Idiomas",
  },
  contact: {
    title: "Contacto",
    description: "Escríbele a {name}, desarrollador full stack en Querétaro, México. Correo, LinkedIn, GitHub y CV.",
    question: "Cuéntame qué necesitas.",
    lead: "Escríbeme por un proyecto, una colaboración o algo que viste aquí. Si es un proyecto, dime qué problema quieres resolver, quién lo usaría y para cuándo.",
    copy: "Copiar correo",
    copied: "Copiado",
    copyFailed: "Selecciónalo y cópialo",
    links: "En otros lados",
    cv: "CV en español (PDF)",
    cvOther: "CV en inglés (PDF)",
  },
  notFound: {
    title: "Esta página no está aquí",
    text: "Puede que se haya movido o que la dirección tenga un error.",
    home: "Volver al inicio",
    projects: "Ver los proyectos",
  },
  footer: {
    made: "Hecho en Querétaro, México",
    build: "Actualizado el {date}",
    buildLocal: "Versión local",
    source: "Código en GitHub",
  },
};

export default es;
