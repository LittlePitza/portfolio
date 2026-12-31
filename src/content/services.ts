import type { Localized } from "@/i18n/config";

export interface Service {
  title: Localized;
  text: Localized;
  /** Slugs of the projects that show it. One that leaves the selection leaves this list too, and
      a service with nothing to show is not offered. */
  shownBy: string[];
}

/** What someone with a project can ask him for. Only what the projects already show. */
export const services: Service[] = [
  {
    title: { en: "A tool for your team", es: "Una herramienta para tu equipo" },
    text: {
      en: "Tasks, requests, documents or attendance in one place, with permissions for each person.",
      es: "Tareas, solicitudes, documentos o asistencia en un solo lugar, con permisos para cada persona.",
    },
    shownBy: ["to-work", "to-planner", "ti-hub", "attendance"],
  },
  {
    title: { en: "An online store", es: "Una tienda en línea" },
    text: {
      en: "Catalog, quotes, and payment by card or bank transfer.",
      es: "Catálogo, cotizaciones y pago con tarjeta o transferencia.",
    },
    shownBy: ["marketplace"],
  },
  {
    title: { en: "A desktop app", es: "Una app de escritorio" },
    text: {
      en: "A Windows program that keeps working without internet and stores its data on the computer.",
      es: "Un programa para Windows que sigue funcionando sin internet y guarda los datos en el equipo.",
    },
    shownBy: ["to-work", "meetscribe"],
  },
  {
    title: { en: "AI where it helps", es: "Inteligencia artificial donde ayude" },
    text: {
      en: "An assistant that updates your system with each person's permissions, or that writes the minutes for you.",
      es: "Un asistente que actualiza tu sistema con los permisos de cada quien, o que redacta el acta por ti.",
    },
    shownBy: ["to-work", "meetscribe"],
  },
];
