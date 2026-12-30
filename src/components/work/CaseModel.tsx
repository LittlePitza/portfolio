import type { ReactNode } from "react";
import { enterStep } from "@/components/ui/enterStep";
import styles from "./caseModel.module.css";

interface Props {
  /** "Despiece". */
  title: string;
  /** What each piece of the cover is, in the order it is drawn. */
  pieces: readonly { title: string; text: string }[];
  /** The cover with `view="model"`, drawn on the server. */
  children: ReactNode;
}

/**
 * The project's cover taken apart (docs/03-modelos.md): the pieces rise off the mat as the
 * page scrolls and a numbered legend says what each one does. Pointing at a line of the
 * legend, or at nothing, is all the interaction there is: the other two pieces fade.
 */
export function CaseModel({ title, pieces, children }: Props) {
  return (
    <section aria-labelledby="model-title" className={`page-grid gap-y-8 ${styles.section}`}>
      <div className={`col-span-4 stage:col-span-5 ${styles.room}`}>{children}</div>
      <div className="col-span-4 stage:col-span-3 stage:col-start-6 stage:self-center">
        <h2 id="model-title" data-enter-view className="text-ui text-muted">
          {title}
        </h2>
        <ol className="mt-4 border-t border-line">
          {pieces.map((piece, index) => (
            <li
              key={piece.title}
              data-piece={index + 1}
              data-enter-view
              style={enterStep(index)}
              className="grid grid-cols-[2.5rem_1fr] border-b border-line py-4"
            >
              <span aria-hidden className={styles.number}>
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-lead">{piece.title}</h3>
                <p className="mt-1 max-w-[44ch] text-body text-muted">{piece.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
