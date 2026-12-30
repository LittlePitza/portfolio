import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { SiteShell } from "@/components/site/SiteShell";

export default async function SiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
