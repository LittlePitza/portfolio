"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { shouldHandleNavigation } from "@/lib/navigation";
import { useCurtain } from "@/components/chrome/Curtain";

/** The other language, on the same page. Remembers the choice in a cookie and never raises the curtain. */
export function LocaleSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();
  const { jump } = useCurtain();
  const other = locales.find((locale) => locale !== current)!;
  const href = `/${other}${pathname.replace(/^\/(en|es)(?=\/|$)/, "")}`;

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={label}
      onClick={(event) => {
        if (!shouldHandleNavigation(event)) return;
        event.preventDefault();
        document.cookie = `locale=${other}; path=/; max-age=31536000; samesite=lax`;
        jump(`${href}${window.location.search}${window.location.hash}`);
      }}
    >
      {other.toUpperCase()}
    </Link>
  );
}
