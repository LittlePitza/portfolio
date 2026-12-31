import type { Localized } from "@/i18n/config";

interface Part {
  /** The part's name in the drawing (drawings.tsx), which numbers them in this same order. */
  part: string;
  title: Localized;
  text: Localized;
}

interface Machine {
  /** What the picture shows, for anyone who cannot see it. */
  alt: Localized;
  /** The legend of the machine taken apart. */
  parts: readonly Part[];
}

/** Each project as a machine, by slug (docs/06-marca.md). All the data on them is invented. */
export const machines: Readonly<Record<string, Machine>> = {
  "to-work": {
    alt: {
      en: "A console with a screen of tasks, all ticked, a progress dial, an orange Done key and a small Claude module plugged in by cable.",
      es: "Una consola con una pantalla de tareas palomeadas, una perilla de avance, una tecla naranja de hecho y un módulo pequeño de Claude conectado por cable.",
    },
    parts: [
      { part: "screen", title: { en: "The list", es: "La lista" }, text: { en: "The team's tasks, each with its key, its priority and its owner. It works offline too.", es: "Las tareas del equipo, cada una con su clave, prioridad y responsable. También funciona sin conexión." } },
      { part: "dial", title: { en: "The progress", es: "El avance" }, text: { en: "It moves by itself when a task is done.", es: "Se mueve solo cuando se termina una tarea." } },
      { part: "module", title: { en: "Claude, plugged in", es: "Claude, conectado" }, text: { en: "It creates and updates the same tasks, with the permissions of whoever connected it.", es: "Crea y actualiza las mismas tareas, con los permisos de quien lo conectó." } },
    ],
  },
  "to-planner": {
    alt: {
      en: "A sheet of paper with real switches in it and a to-work card, both plugged into one display that reads LUNA-21.",
      es: "Una hoja con interruptores de verdad y una tarjeta de to-work, las dos conectadas a una misma pantalla que dice LUNA-21.",
    },
    parts: [
      { part: "page", title: { en: "The page", es: "La página" }, text: { en: "A document whose checkboxes are real tasks.", es: "Un documento cuyas casillas son tareas de verdad." } },
      { part: "card", title: { en: "The card", es: "La tarjeta" }, text: { en: "The same task, seen from to-work.", es: "La misma tarea, vista desde to-work." } },
      { part: "display", title: { en: "The row", es: "La fila" }, text: { en: "Both read this one. With no copy, there is nothing to sync.", es: "Las dos leen esta. Sin copia, no hay nada que sincronizar." } },
    ],
  },
  marketplace: {
    alt: {
      en: "A scale with a hopper full of pellets, a price screen, a volume slider, a dial, a printed receipt and a yellow Pay key.",
      es: "Una báscula con una tolva llena de pellets, una pantalla de precio, un control de volumen, una perilla, un recibo impreso y una tecla amarilla de pagar.",
    },
    parts: [
      { part: "hopper", title: { en: "The material", es: "El material" }, text: { en: "Recycled resin with its data sheet, its price and its delivery in sight.", es: "Resina reciclada con ficha técnica, precio y entrega a la vista." } },
      { part: "fader", title: { en: "The volume", es: "El volumen" }, text: { en: "It sets the price, and the database works it out, never the client.", es: "Define el precio, y lo calcula la base de datos, nunca el cliente." } },
      { part: "pay", title: { en: "The payment", es: "El pago" }, text: { en: "Card through Stripe, or a bank transfer through SPEI.", es: "Tarjeta con Stripe o transferencia por SPEI." } },
    ],
  },
  meetscribe: {
    alt: {
      en: "A tape recorder with two turning reels, a microphone, the voices drawn on a screen and the minutes coming out on paper.",
      es: "Una grabadora con dos carretes que giran, un micrófono, las voces dibujadas en una pantalla y el acta que sale en papel.",
    },
    parts: [
      { part: "reels", title: { en: "Two tracks", es: "Dos pistas" }, text: { en: "The microphone and the call, transcribed live.", es: "El micrófono y la llamada, transcritos en vivo." } },
      { part: "screen", title: { en: "Who said what", es: "Quién dijo qué" }, text: { en: "Your voice is known by its track. The others are told apart on the computer, and you name them.", es: "Tu voz se reconoce por su pista. Las demás se separan en el equipo y tú les pones nombre." } },
      { part: "paper", title: { en: "The minutes", es: "El acta" }, text: { en: "A local model, or Claude if you choose it, writes the summary and the commitments. The audio never leaves the computer.", es: "Un modelo local, o Claude si tú lo eliges, escribe el resumen y los compromisos. El audio nunca sale del equipo." } },
    ],
  },
  "ti-hub": {
    alt: {
      en: "A desk phone with a dial that measures the SLA, two keys for computer and terminal, and a support ticket.",
      es: "Un teléfono de escritorio con una perilla que mide el SLA, dos teclas de equipo y terminal, y un ticket de soporte.",
    },
    parts: [
      { part: "handset", title: { en: "The portal", es: "El portal" }, text: { en: "No friction: any worker can report a problem.", es: "Sin fricción: cualquier trabajador puede reportar una falla." } },
      { part: "gauge", title: { en: "The SLA engine", es: "El motor de SLA" }, text: { en: "Measures resolution against each priority's target, and pauses while a ticket is on hold.", es: "Mide la resolución contra la meta de cada prioridad y se pausa cuando el ticket está en espera." } },
      { part: "ticket", title: { en: "The ticket", es: "El ticket" }, text: { en: "At 80% of its time it is flagged as due soon, before it is late.", es: "Al 80% de su tiempo se marca como por vencer, antes de que se pase." } },
    ],
  },
  attendance: {
    alt: {
      en: "A time clock with a large face, a time card, fourteen pins for the fortnight and a padlock.",
      es: "Un reloj checador con carátula grande, una tarjeta de asistencia, catorce pines de la quincena y un candado.",
    },
    parts: [
      { part: "clock", title: { en: "The punch", es: "El marcaje" }, text: { en: "The server sets the time, never the browser.", es: "La hora la pone el servidor, nunca el navegador." } },
      { part: "days", title: { en: "The fortnight", es: "La quincena" }, text: { en: "Worked against expected, day by day, with late arrivals marked.", es: "Lo trabajado contra lo esperado, día por día, con las entradas tarde marcadas." } },
      { part: "lock", title: { en: "The lock", es: "El candado" }, text: { en: "PostgreSQL refuses to delete a punch. The rule lives there, not in the app.", es: "PostgreSQL se niega a borrar un marcaje. La regla vive ahí, no en la app." } },
    ],
  },
};
