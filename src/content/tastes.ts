import type { Localized } from "@/i18n/config";

export interface Taste {
  id: string;
  title: Localized;
  story: Localized;
}

/** What he likes, on the About page, told by him. */
export const tastes: Taste[] = [
  {
    id: "meeple",
    title: { en: "Board games", es: "Juegos de mesa" },
    story: {
      en: "I like learning a new one almost as much as playing it: rulebook first, then the table. My favorites are Catan, Scythe and Root.",
      es: "Me gusta aprender uno nuevo casi tanto como jugarlo: primero el reglamento, luego la mesa. Mis favoritos son Catan, Scythe y Root.",
    },
  },
  {
    id: "knight",
    title: { en: "Chess", es: "Ajedrez" },
    story: {
      en: "Everything is in plain sight and you can still be out-thought. My favorite piece is the knight, the only one that jumps.",
      es: "Todo está a la vista y aun así te pueden ganar pensando mejor. Mi pieza favorita es el caballo, la única que salta.",
    },
  },
  {
    id: "pizza",
    title: { en: "Pizza", es: "Pizza" },
    story: {
      en: "For celebrating a launch, or for a long game night.",
      es: "Para celebrar que un sistema ya arrancó o para una noche larga de juegos.",
    },
  },
  {
    id: "coffee",
    title: { en: "Coffee", es: "Café" },
    story: {
      en: "It's there for every migration and every launch.",
      es: "Me acompaña en cada migración y en cada arranque.",
    },
  },
  {
    id: "headphones",
    title: { en: "Music", es: "Música" },
    story: {
      en: "Always on when I'm chasing a bug. I go from bbno$ to Siddhartha to Imagine Dragons without warning.",
      es: "Siempre puesta cuando busco un error. Paso de bbno$ a Siddhartha y a Imagine Dragons sin avisar.",
    },
  },
  {
    id: "gamepad",
    title: { en: "Video games", es: "Videojuegos" },
    story: {
      en: "My other way to unwind: Life is Strange for the story, Cyberpunk 2077 for the city and Fallout for the wasteland.",
      es: "Mi otra forma de desconectar: Life is Strange por la historia, Cyberpunk 2077 por la ciudad y Fallout por el yermo.",
    },
  },
  {
    id: "code",
    title: { en: "Code & design", es: "Código y diseño" },
    story: {
      en: "I like designing the screen as much as the database. The code for this site is open on GitHub.",
      es: "Me gusta diseñar la pantalla tanto como la base de datos. El código de este sitio está abierto en GitHub.",
    },
  },
];
