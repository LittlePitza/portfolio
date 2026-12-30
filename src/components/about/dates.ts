/** A role's months, e.g. "jul 2025 a dic 2025" or "oct 2026 a hoy". profile.ts writes them as "2025-07". */
export function formatRange(from: string, to: string | null, locale: "en" | "es", present: string): string {
  const format = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" });
  const month = (value: string) => format.format(new Date(`${value}-01T12:00:00Z`));
  return `${month(from)} ${locale === "es" ? "a" : "to"} ${to === null ? present : month(to)}`;
}
