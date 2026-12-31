/** How a project's name is set when he pushes it: a letter width that fills the row, and what it measures. */
interface Setting {
  /** The width axis of Archivo, in percent. */
  width: number;
  /** The length of the name at that width, with the block of its first letter, in ems. */
  length: number;
  /** How much the letters stretch upwards, so that a long name is still as tall as his palms. */
  tall: number;
}

export interface Poster extends Setting {
  /** On a phone. `split` puts the first word on a line of its own; `length` is then the longer line. */
  small: Setting & { split?: boolean };
}

const posters: Readonly<Record<string, Poster>> = {
  "to-work": { width: 100, length: 3.89, tall: 1, small: { width: 75, length: 3.09, tall: 1.36 } },
  "to-planner": { width: 70, length: 3.8, tall: 1, small: { width: 62, length: 3.45, tall: 1.5 } },
  marketplace: { width: 62, length: 5.64, tall: 1.3, small: { width: 62, length: 4.24, tall: 1.08, split: true } },
  meetscribe: { width: 62, length: 3.89, tall: 1, small: { width: 62, length: 3.89, tall: 1.66 } },
  "ti-hub": { width: 112, length: 3.68, tall: 1, small: { width: 85, length: 2.88, tall: 1.28 } },
  attendance: { width: 62, length: 3.89, tall: 1, small: { width: 62, length: 3.89, tall: 1.66 } },
};

/** The setting of a name, or a narrow one that fits any. */
export function posterOf(slug: string, name: string): Poster {
  const length = name.length * 0.4 + 0.2;
  return posters[slug] ?? { width: 62, length, tall: 1, small: { width: 62, length, tall: 1.4 } };
}
