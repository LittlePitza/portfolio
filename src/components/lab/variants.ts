import type { Localized } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

/** The three proposals for Home. Temporary: the chosen one replaces Home and the rest go. */
export const variants = [
  {
    id: "a",
    name: { en: "Showcase", es: "Escaparate" },
    idea: {
      en: "One project per screen, at full size. You scroll and each one covers the last.",
      es: "Un proyecto por pantalla, a todo tamaño. Bajas y cada uno cubre al anterior.",
    },
  },
  {
    id: "b",
    name: { en: "Mosaic", es: "Mosaico" },
    idea: {
      en: "The six in large tiles, two by two. The quickest to look over.",
      es: "Los seis en mosaicos grandes, de dos en dos. El más rápido de recorrer.",
    },
  },
  {
    id: "c",
    name: { en: "Selector", es: "Selector" },
    idea: {
      en: "The six names always in view. Point at one and the whole screen becomes that project.",
      es: "Los seis nombres siempre a la vista. Señalas uno y toda la pantalla se vuelve ese proyecto.",
    },
  },
] as const satisfies readonly { id: string; name: Localized; idea: Localized }[];

export type VariantId = (typeof variants)[number]["id"];

export function isVariant(value: string): value is VariantId {
  return variants.some((variant) => variant.id === value);
}

export const labPath = (locale: Locale, variant: VariantId, slug = "") =>
  `/${locale}/propuestas/${variant}${slug && `/${slug}`}`;

/** The proposals' own words; the chosen one's move to the dictionaries. */
export const labCopy = {
  en: {
    proposals: "Proposals",
    lead: "Three ways to show the same six projects",
    title: "I build the systems I operate.",
    intro: "I'm Luis Hernández, a full-stack developer in Querétaro, Mexico. These are six of them, each one turned into a machine.",
    projects: "Projects",
    open: "See project",
    contact: "Contact",
    write: "Shall we build something?",
    all: "All projects",
    apart: "What is inside",
    next: "Next project",
  },
  es: {
    proposals: "Propuestas",
    lead: "Tres formas de mostrar los mismos seis proyectos",
    title: "Construyo los sistemas que opero.",
    intro: "Soy Luis Hernández, desarrollador full-stack en Querétaro. Estos son seis de ellos, cada uno convertido en aparato.",
    projects: "Proyectos",
    open: "Ver proyecto",
    contact: "Contacto",
    write: "¿Construimos algo?",
    all: "Todos los proyectos",
    apart: "Lo que lleva dentro",
    next: "Siguiente proyecto",
  },
} as const;
