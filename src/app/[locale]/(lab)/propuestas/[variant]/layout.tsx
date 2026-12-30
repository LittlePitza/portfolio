import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { LabShell } from "@/components/lab/LabShell";
import { isVariant, variants } from "@/components/lab/variants";

export function generateStaticParams() {
  return variants.map(({ id }) => ({ variant: id }));
}

export default async function VariantLayout({ children, params }: LayoutProps<"/[locale]/propuestas/[variant]">) {
  const { locale, variant } = await params;
  if (!hasLocale(locale) || !isVariant(variant)) notFound();
  return (
    <LabShell locale={locale} variant={variant}>
      {children}
    </LabShell>
  );
}
