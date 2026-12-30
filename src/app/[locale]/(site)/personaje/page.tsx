import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { projects } from "@/content/projects";
import { inkOn } from "@/lib/color";
import { BeardBust, ChainLoop, CrankLoop, HatchBust } from "@/components/character/ink/Ink";
import styles from "./personaje.module.css";

/** A working page, only for choosing the character; it leaves with the version that is not chosen. */
export const metadata: Metadata = { title: "Personaje", robots: { index: false, follow: false } };

const signs = projects.map(({ name, color }) => ({ name, color, ink: inkOn(color) }));
/** The plane behind the chain changes in this order (scenes.ts). */
const chain = ["to-work", "to-planner", "B2B Marketplace", "MeetScribe", "Attendance"];
const chainSigns = chain.flatMap((name) => signs.filter((sign) => sign.name === name));

export default async function CharacterPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <div className={styles.page} lang="es">
      <section className={styles.hero} data-version="1">
        <h1 className={`type-display ${styles.big}`}>
          <span>La barba</span> <span>habla</span>
        </h1>
        <p className={styles.idea}>
          <strong>Versión 1.</strong> Él no dice nada. Su barba es una pantalla y lo dice todo.
        </p>
        <BeardBust
          className={styles.bustA}
          label="Cambiar el mensaje de la barba"
          messages={["HOLA", "SOY LUIS", "*", "MIS OJOS ESTAN ARRIBA", ">"]}
        />
      </section>

      <ChainLoop className={styles.chain} signs={chainSigns}>
        <p className={styles.note}>Para cambiar de proyecto se cuelga de la cadena con todo su peso. La barba marca cuánto falta.</p>
      </ChainLoop>

      <section className={styles.hero} data-version="2">
        <h2 className={`type-display ${styles.big}`}>
          <span>Le falta un</span> <span>
            tornill<span className={styles.hole}>o</span>
          </span>
        </h2>
        <p className={styles.idea}>
          <strong>Versión 2.</strong> Vive detrás de la página y la mantiene andando. El tornillo que falta lo trae en la boca.
        </p>
        <HatchBust className={styles.bustB} label="Hacer que se esconda" color="#f5b82e" />
      </section>

      <section className={styles.crank}>
        <p className={styles.note}>Los proyectos no pasan solos: él les da vuelta a la manivela.</p>
        <CrankLoop signs={signs} />
      </section>

      <section className={styles.machines}>
        <h2 className="type-display">¿Y los proyectos?</h2>
        <figure>
          <Image src="/models/to-work/still-1600.webp" alt="" width={1600} height={1200} sizes="(min-width: 64rem) 48vw, 94vw" />
          <figcaption>Como está hoy</figcaption>
        </figure>
        <figure>
          <Image src="/ink/to-work.webp" alt="" width={1600} height={1200} sizes="(min-width: 64rem) 48vw, 94vw" />
          <figcaption>El mismo modelo, a tinta</figcaption>
        </figure>
      </section>
    </div>
  );
}
