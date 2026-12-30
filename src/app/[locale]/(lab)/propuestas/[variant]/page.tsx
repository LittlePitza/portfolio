import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { Intro } from "@/components/lab/Intro";
import { labItems } from "@/components/lab/items";
import { ModelTurn } from "@/components/lab/ModelTurn";
import { Mosaic } from "@/components/lab/Mosaic";
import { Selector } from "@/components/lab/Selector";
import { Showcase } from "@/components/lab/Showcase";
import { ShowcasePanel } from "@/components/lab/ShowcasePanel";
import { isVariant, labCopy, variants } from "@/components/lab/variants";

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/propuestas/[variant]">): Promise<Metadata> {
  const { locale, variant } = await params;
  const option = variants.find(({ id }) => id === variant);
  return hasLocale(locale) && option ? { title: `${option.id.toUpperCase()}. ${option.name[locale]}` } : {};
}

/** One proposal for Home, with the real projects. */
export default async function VariantPage({ params }: PageProps<"/[locale]/propuestas/[variant]">) {
  const { locale, variant } = await params;
  if (!hasLocale(locale) || !isVariant(variant)) notFound();
  const copy = labCopy[locale];
  const items = labItems(locale, variant);

  if (variant === "c") {
    return (
      <>
        <h1 className="sr-only">{copy.title}</h1>
        <Selector items={items} label={copy.projects} open={copy.open} />
        <Intro locale={locale} heading="p" />
        <ModelTurn />
      </>
    );
  }
  return (
    <>
      <Intro locale={locale} />
      {variant === "a" ? (
        <Showcase items={items} label={copy.projects}>
          {items.map((item, index) => (
            <ShowcasePanel key={item.slug} item={item} index={index} open={copy.open} />
          ))}
        </Showcase>
      ) : (
        <Mosaic items={items} label={copy.projects} />
      )}
      <ModelTurn />
    </>
  );
}
