import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/config";
import meetscribeMeeting from "@/assets/shots/meetscribe-junta.webp";
import meetscribeMinutes from "@/assets/shots/meetscribe-acta.webp";
import toWorkNotes from "@/assets/shots/to-work-notas.webp";
import toWorkTask from "@/assets/shots/to-work-tarea.webp";
import toWorkToday from "@/assets/shots/to-work-hoy.webp";
import toWorkTodos from "@/assets/shots/to-work-pendientes.webp";

export interface Shot {
  image: StaticImageData;
  /** What to look at, in one line under the picture. */
  caption: Localized;
  alt: Localized;
  /** On a phone only a square of it is shown, large enough to read: how far to the right it starts. */
  focus?: string;
}

/**
 * Real screens of each project, the most telling first: Home shows that one and the project's page
 * shows them all. Every name, date and message in them is made up. A project without an entry
 * simply has no pictures yet.
 */
export const shots: Readonly<Record<string, readonly Shot[]>> = {
  "to-work": [
    {
      image: toWorkTask,
      caption: {
        en: "A project's tasks, with one open: status, priority, date, person and notes.",
        es: "Las tareas de un proyecto, con una abierta: estado, prioridad, fecha, responsable y notas.",
      },
      alt: {
        en: "to-work on Windows: the list of a project called Sitio web nuevo and, beside it, the task Definir el menú principal.",
        es: "to-work en Windows: la lista del proyecto Sitio web nuevo y, a un lado, la tarea Definir el menú principal.",
      },
    },
    {
      image: toWorkToday,
      focus: "48%",
      caption: {
        en: "What is due today, from every project. Offline, changes wait and go up later.",
        es: "Lo que toca hoy, de todos los proyectos. Sin conexión, los cambios esperan y suben después.",
      },
      alt: {
        en: "to-work's Today view with three tasks and two to-dos, and a notice that one change is waiting to be sent.",
        es: "La vista Hoy de to-work con tres tareas y dos pendientes, y el aviso de un cambio por subir.",
      },
    },
    {
      image: toWorkNotes,
      focus: "100%",
      caption: {
        en: "Meeting notes next to the work they start.",
        es: "Las notas de una junta, junto al trabajo que sale de ella.",
      },
      alt: {
        en: "to-work's Notes view, with the agreements of a kick-off meeting open.",
        es: "La vista Notas de to-work, con los acuerdos de una junta de arranque abiertos.",
      },
    },
    {
      image: toWorkTodos,
      focus: "48%",
      caption: { en: "Each person's own to-dos, in dark mode.", es: "Los pendientes de cada quien, en modo oscuro." },
      alt: {
        en: "to-work's personal to-do list with five items, in dark mode.",
        es: "La lista de pendientes personales de to-work con cinco elementos, en modo oscuro.",
      },
    },
  ],
  meetscribe: [
    {
      image: meetscribeMeeting,
      caption: {
        en: "During the meeting: who says what, and the commitments it picks up.",
        es: "Durante la junta: quién dice qué y los compromisos que va detectando.",
      },
      alt: {
        en: "MeetScribe's live panel: the transcript of a meeting between three people, the participants and three commitments.",
        es: "El panel en vivo de MeetScribe: la transcripción de una junta de tres personas, los participantes y tres compromisos.",
      },
    },
    {
      image: meetscribeMinutes,
      caption: {
        en: "At the end: the minutes, with decisions, commitments and open questions.",
        es: "Al terminar: el acta, con decisiones, compromisos y preguntas abiertas.",
      },
      alt: {
        en: "The minutes MeetScribe writes: a summary, topics, decisions, commitments with a person and a date, and open questions.",
        es: "El acta que redacta MeetScribe: resumen, temas, decisiones, compromisos con responsable y fecha, y preguntas abiertas.",
      },
    },
  ],
};
