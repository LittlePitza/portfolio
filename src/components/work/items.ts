import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { projects } from "@/content/projects";
import { machines } from "@/components/machine/machines";
import { inkOn } from "@/lib/color";

/** A project in one language, safe to hand to client components. */
export interface ProjectItem {
  slug: string;
  href: string;
  name: string;
  category: string;
  launch: string;
  status: string;
  /** The project's idea in a few words. */
  tagline: string;
  summary: string;
  numbers: { value: string; label: string }[];
  /** What its machine shows. */
  alt: string;
  color: string;
  /** The text colour that reads on `color`. */
  ink: string;
  /** Its machine's accent. */
  accent: string;
}

export function projectItems(locale: Locale): ProjectItem[] {
  return projects.map((project) => ({
    slug: project.slug,
    href: `/${locale}/work/${project.slug}`,
    name: project.name,
    category: project.category[locale],
    launch: project.launch[locale],
    status: project.status[locale],
    tagline: project.tagline[locale],
    summary: project.summary[locale],
    numbers: project.numbers.map(({ value, label }) => ({ value, label: label[locale] })),
    alt: machines[project.slug]!.alt[locale],
    color: project.color,
    ink: inkOn(project.color),
    accent: project.accent,
  }));
}

/** A project's colour, its ink and its accent, as the stylesheets read them. */
export const matStyle = ({ color, ink, accent }: Pick<ProjectItem, "color" | "ink" | "accent">) =>
  ({ "--mat": color, "--mat-ink": ink, "--pop": accent }) as CSSProperties;
