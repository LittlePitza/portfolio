import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { projects } from "@/content/projects";
import { projectSlides } from "@/components/work/slides";
import type { Slide } from "@/components/work/types";
import { inkOn } from "@/components/work/covers/Plate";
import { machines } from "./machines";
import { labPath, type VariantId } from "./variants";

export interface LabItem extends Slide {
  /** The project's idea in a few words. */
  tagline: string;
  alt: string;
  /** The text colour that reads on the project's colour. */
  ink: string;
}

/** The projects in one language, with links that stay inside a proposal. */
export function labItems(locale: Locale, variant: VariantId): LabItem[] {
  return projectSlides(locale).map((slide, index) => {
    const project = projects[index]!;
    return {
      ...slide,
      href: labPath(locale, variant, slide.slug),
      tagline: project.coverCaption[locale],
      alt: machines[project.slug]!.alt[locale],
      ink: inkOn(slide.color),
    };
  });
}

/** A project's colour and its ink, as the stylesheets read them. */
export const matStyle = ({ color, ink }: Pick<LabItem, "color" | "ink">) =>
  ({ "--mat": color, "--mat-ink": ink }) as CSSProperties;
