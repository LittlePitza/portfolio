import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getBuild } from "@/lib/build";

/** "Actualizado el 17 nov 2026": the day of the deployed build, or "Versión local" without one. */
export function BuildStamp({ locale, footer }: { locale: Locale; footer: Dictionary["footer"] }) {
  const build = getBuild(locale);
  return (
    <span>
      {build ? footer.build.replace("{date}", build.date) : footer.buildLocal}
    </span>
  );
}
