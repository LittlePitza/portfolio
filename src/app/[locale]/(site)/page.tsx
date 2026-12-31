import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { Hello } from "@/components/home/Hello";
import { Screens } from "@/components/home/Screens";
import { Selector } from "@/components/home/Selector";
import { Services } from "@/components/home/Services";
import { MachineLook } from "@/components/machine/MachineLook";
import { ContactBlock } from "@/components/site/ContactBlock";
import { projectItems } from "@/components/work/items";

/** Home, for someone with a project: what he does and the work behind it, how it looks, what to ask for, who he is. */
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
        who={t.home.who}
        title={t.home.title}
        offer={t.home.offer}
        write={{ href: `/${locale}/contact`, label: t.contact.title, text: t.home.write }}
        label={t.work.title}
        open={t.work.open}
        chosen={t.home.chosen}
      />
      <Screens locale={locale} />
      <Services locale={locale} />
      <Hello locale={locale} />
      <ContactBlock locale={locale} />
      <MachineLook />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
