"use client";

import { usePathname } from "next/navigation";
import { CurtainLink } from "@/components/chrome/Curtain";

export interface NavItem {
  href: string;
  label: string;
}

/** The three sections; the one on screen is marked. */
export function SiteNav({ items }: { items: readonly NavItem[] }) {
  const pathname = usePathname();
  return items.map(({ href, label }) => (
    <CurtainLink
      key={href}
      href={href}
      label={label}
      aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined}
    >
      {label}
    </CurtainLink>
  ));
}
