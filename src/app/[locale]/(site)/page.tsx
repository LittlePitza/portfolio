import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { Hello } from "@/components/home/Hello";
import { Selector } from "@/components/home/Selector";
import { MachineLook } from "@/components/machine/MachineLook";
import { ContactBlock } from "@/components/site/ContactBlock";
import { projectItems } from "@/components/work/items";

/** Home: the six projects on the first screen, then who makes them and how to write to him. */
export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    email: `mailto:${site.email}`,
    url: site.url,
    jobTitle: t.home.role,
    address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.country },
    sameAs: [site.links.github, site.links.linkedin],
  };

  return (
    <>
      <Selector
        items={projectItems(locale)}
        title={t.home.who}
        label={t.work.title}
        open={t.work.open}
        chosen={t.home.chosen}
      />
      <Hello locale={locale} />
      <ContactBlock locale={locale} />
      <MachineLook />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
