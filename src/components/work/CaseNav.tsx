import type { ReactNode } from "react";
import { CurtainLink } from "@/components/chrome/Curtain";
import { enterStep } from "@/components/ui/enterStep";

interface Neighbour {
  name: string;
  href: string;
}

interface Props {
  /** "Proyectos", the navigation's accessible name. */
  label: string;
  previous: Neighbour;
  next: Neighbour;
  /** The next project's cover, drawn on the server: pressed, it grows into its page. */
  nextCover: ReactNode;
  labels: { previous: string; next: string };
}

/**
 * On to the next project (section 6.4). The next one is shown, not only named: its cover is
 * the link, and it travels into the page it opens. The previous one stays a line of text.
 */
export function CaseNav({ label, previous, next, nextCover, labels }: Props) {
  return (
    <nav aria-label={label} data-enter-view style={enterStep(0)} className="page-grid items-end gap-y-12">
      <CurtainLink
        href={next.href}
        label={next.name}
        className="col-span-4 block stage:col-start-5 stage:row-start-1"
      >
        <span className="block text-ui text-muted">{labels.next} →</span>
        <span className="mb-4 block font-display text-title">{next.name}</span>
        <span className="block aspect-[4/3] w-full">{nextCover}</span>
      </CurtainLink>
      <CurtainLink
        href={previous.href}
        label={previous.name}
        className="col-span-4 block py-4 stage:col-start-1 stage:row-start-1 stage:py-0"
      >
        <span className="block text-ui text-muted">← {labels.previous}</span>
        <span className="block font-display text-heading">{previous.name}</span>
      </CurtainLink>
    </nav>
  );
}
