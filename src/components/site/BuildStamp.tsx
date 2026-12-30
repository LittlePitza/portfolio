import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getBuild } from "@/lib/build";

/** "build a1b2c3d · 17 nov 2026": the deployed commit and its day, or "build local" without one. */
export function BuildStamp({ locale, footer }: { locale: Locale; footer: Dictionary["footer"] }) {
  const build = getBuild(locale);
  return (
    <span>
      {build ? footer.build.replace("{sha}", build.commit).replace("{date}", build.date) : footer.buildLocal}
    </span>
  );
}
