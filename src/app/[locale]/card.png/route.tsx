import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const asset = (path: string) => readFile(join(process.cwd(), "src/assets", path));

/** The social card: Luis from the waist up, with the name and his line. */
export async function GET(_request: Request, { params }: RouteContext<"/[locale]/card.png">) {
  const { locale } = await params;
  const lang = hasLocale(locale) ? locale : "en";
  const t = getDictionary(lang);
  const [bold, medium, luis] = await Promise.all([
    asset("fonts/Archivo-ExtraBold.ttf"),
    asset("fonts/Archivo-Medium.ttf"),
    asset("og/luis.png"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: 1200,
        height: 630,
        display: "flex",
        position: "relative",
        background: "#a9cbff",
        color: "#141414",
        fontFamily: "Archivo",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn by satori, not by a browser */}
      <img
        src={`data:image/png;base64,${luis.toString("base64")}`}
        width={720}
        height={550}
        style={{ position: "absolute", right: -110, bottom: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 640,
          padding: "56px 0 56px 60px",
        }}
      >
        <span style={{ fontSize: 30, fontWeight: 500 }}>{`${site.name} · ${t.home.role}`}</span>
        <span style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.96, letterSpacing: -5 }}>{site.claim[lang]}</span>
        <span style={{ fontSize: 30, fontWeight: 500 }}>{site.domain}</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Archivo", data: bold, style: "normal", weight: 800 },
        { name: "Archivo", data: medium, style: "normal", weight: 500 },
      ],
    },
  );
}
