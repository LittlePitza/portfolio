import type { Localized } from "@/i18n/config";

interface Part {
  /** The part's name in the 3D model, which is how its place on the picture is known. */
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

/** Each project as a machine, by slug (docs/04-propuestas.md). All the data on them is invented. */
export const machines: Readonly<Record<string, Machine>> = {
  "to-work": {
    alt: {
      en: "A yellow console with a screen of tasks, eight check keys, a progress dial, a red Done key and a small Claude module plugged in by cable.",
      es: "Una consola amarilla con una pantalla de tareas, ocho teclas de palomita, una perilla de avance, una tecla roja de hecho y un módulo de Claude conectado por cable.",
    },
    parts: [
      { part: "screen", title: { en: "The list", es: "La lista" }, text: { en: "The team's tasks, each with its key, its priority and its owner. It works offline too.", es: "Las tareas del equipo, cada una con su clave, prioridad y responsable. También funciona sin conexión." } },
      { part: "dial", title: { en: "The progress", es: "El avance" }, text: { en: "It moves by itself when a task is done.", es: "Se mueve solo cuando se termina una tarea." } },
      { part: "module", title: { en: "Claude, plugged in", es: "Claude, conectado" }, text: { en: "It works on the same tasks through the app's own MCP server.", es: "Trabaja sobre las mismas tareas por el servidor MCP de la app." } },
    ],
  },
  "to-planner": {
    alt: {
      en: "A blue desk with a sheet of paper that has real switches in it, a yellow to-work card in a dock and a small display that reads LUNA-21.",
      es: "Un escritorio azul con una hoja que tiene interruptores de verdad, una tarjeta amarilla de to-work en su base y una pantalla pequeña que dice LUNA-21.",
    },
    parts: [
      { part: "page", title: { en: "The page", es: "La página" }, text: { en: "A document whose checkboxes are real tasks.", es: "Un documento cuyas casillas son tareas de verdad." } },
      { part: "card", title: { en: "The card", es: "La tarjeta" }, text: { en: "The same task, seen from to-work.", es: "La misma tarea, vista desde to-work." } },
      { part: "display", title: { en: "The row", es: "La fila" }, text: { en: "Both read this one. With no copy, there is nothing to sync.", es: "Las dos leen esta. Sin copia, no hay nada que sincronizar." } },
    ],
  },
  marketplace: {
    alt: {
      en: "A purple scale with a hopper full of pellets, a price screen, a volume slider, a printed receipt and a green Pay key.",
      es: "Una báscula morada con una tolva llena de pellets, una pantalla de precio, un control de volumen, un recibo impreso y una tecla verde de pagar.",
    },
    parts: [
      { part: "hopper", title: { en: "The material", es: "El material" }, text: { en: "Recycled resin with its data sheet, its price and its delivery in sight.", es: "Resina reciclada con ficha técnica, precio y entrega a la vista." } },
      { part: "fader", title: { en: "The volume", es: "El volumen" }, text: { en: "It sets the price, and the database works it out, never the client.", es: "Define el precio, y lo calcula la base de datos, nunca el cliente." } },
      { part: "pay", title: { en: "The payment", es: "El pago" }, text: { en: "Card through Stripe, or a bank transfer through SPEI.", es: "Tarjeta con Stripe o transferencia por SPEI." } },
    ],
  },
  meetscribe: {
    alt: {
      en: "A teal tape recorder with two reels, a microphone, two level meters, a live transcript and the minutes coming out printed.",
      es: "Una grabadora de cinta turquesa con dos carretes, un micrófono, dos medidores, la transcripción en vivo y el acta que sale impresa.",
    },
    parts: [
      { part: "reels", title: { en: "Two tracks", es: "Dos pistas" }, text: { en: "The microphone and the call, transcribed live.", es: "El micrófono y la llamada, transcritos en vivo." } },
      { part: "screen", title: { en: "Who said what", es: "Quién dijo qué" }, text: { en: "Each voice with its name, worked out on the device.", es: "Cada voz con su nombre, resuelto en el propio equipo." } },
      { part: "paper", title: { en: "The minutes", es: "El acta" }, text: { en: "A local model writes the summary and the commitments. No audio leaves the machine.", es: "Un modelo local escribe el resumen y los compromisos. El audio no sale de la máquina." } },
    ],
  },
  "ti-hub": {
    alt: {
      en: "An orange desk phone with a dial that measures the SLA, four keys for computer, terminal, network and access, and a printed support ticket.",
      es: "Un teléfono naranja de escritorio con un reloj que mide el SLA, cuatro teclas de equipo, terminal, red y accesos, y un ticket de soporte impreso.",
    },
    parts: [
      { part: "handset", title: { en: "The portal", es: "El portal" }, text: { en: "No friction: any worker can report a problem.", es: "Sin fricción: cualquier trabajador puede reportar una falla." } },
      { part: "gauge", title: { en: "The SLA engine", es: "El motor de SLA" }, text: { en: "Measures resolution against each priority's target, and pauses while a ticket is on hold.", es: "Mide la resolución contra la meta de cada prioridad y se pausa cuando el ticket está en espera." } },
      { part: "ticket", title: { en: "The ticket", es: "El ticket" }, text: { en: "At 80% of its time it is flagged as due soon, before it is late.", es: "Al 80% de su tiempo se marca como por vencer, antes de que se pase." } },
    ],
  },
  attendance: {
    alt: {
      en: "A green time clock with a clock face, a time card, fourteen pins for the fortnight, a large Punch button and a padlock.",
      es: "Un reloj checador verde con carátula, una tarjeta de asistencia, catorce pines de la quincena, un botón grande de marcar y un candado.",
    },
    parts: [
      { part: "clock", title: { en: "The punch", es: "El marcaje" }, text: { en: "The server sets the time, never the browser.", es: "La hora la pone el servidor, nunca el navegador." } },
      { part: "days", title: { en: "The fortnight", es: "La quincena" }, text: { en: "Worked against expected, day by day, with late arrivals marked.", es: "Lo trabajado contra lo esperado, día por día, con las entradas tarde marcadas." } },
      { part: "lock", title: { en: "The lock", es: "El candado" }, text: { en: "PostgreSQL refuses to delete a punch. The rule lives there, not in the app.", es: "PostgreSQL se niega a borrar un marcaje. La regla vive ahí, no en la app." } },
    ],
  },
};
