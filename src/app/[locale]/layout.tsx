import type { Metadata, Viewport } from "next";
import { Archivo, Geist } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { TabTitle } from "@/components/chrome/TabTitle";
import { Curtain } from "@/components/chrome/Curtain";
import { UpdateWatcher } from "@/components/chrome/UpdateWatcher";
import { BrandSwitch } from "@/components/chrome/BrandSwitch";
import { BRAND_KEY, comparesBrands } from "@/lib/brand";
import { socialImage } from "@/lib/metadata";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

/** Runs in <head>, before the first paint: from here on CSS may hide what only a script can show. */
const MARK_SCRIPTS = `document.documentElement.setAttribute("data-js","");try{if(localStorage.getItem("${BRAND_KEY}")==="perilla")document.documentElement.dataset.brand="perilla"}catch{}`;

export const viewport: Viewport = {
  themeColor: "#ecece9",
  colorScheme: "light",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s — ${site.name}` },
    description: t.meta.description,
    applicationName: site.name,
    authors: [{ name: site.fullName, url: site.url }],
    creator: site.fullName,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": "/en" },
    },
    openGraph: { type: "website", locale: locale === "es" ? "es_MX" : "en_US", alternateLocale: [locale === "es" ? "en_US" : "es_MX"], siteName: site.name, title: t.meta.title, description: t.meta.description, url: `/${locale}`, images: [socialImage(locale)] },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [socialImage(locale)] },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    // The mark lands on <html> before React arrives, which hydration is right to notice and wrong to undo.
    <html lang={locale} data-brand="initials" suppressHydrationWarning className={`${geistSans.variable} ${archivo.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MARK_SCRIPTS }} />
      </head>
      <body className="min-h-full">
        {/* The skip link has to sit above the bar it skips; no curtain is up while it has focus. */}
        <a
          href="#main-content"
          className="button sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-(--z-curtain)"
        >
          {t.nav.skip}
        </a>
        <Curtain loadingLabel={t.curtain.label}>
          {children}
        </Curtain>
        {comparesBrands && <BrandSwitch />}
        <TabTitle messages={t.tab} />
        <UpdateWatcher message={t.update.message} action={t.update.action} />
      </body>
    </html>
  );
}
