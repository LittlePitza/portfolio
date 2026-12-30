import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getProject, projects } from "@/content/projects";
import { ContactBlock } from "@/components/site/ContactBlock";
import { CaseStudy } from "@/components/work/CaseStudy";
import { localizedPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// An unknown slug is not rendered here: it falls through to the catch-all, which draws the
// 404 inside the full layout instead of the bare shell notFound() would answer with.
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(locale) || !project) return {};
  return localizedPageMetadata({
    locale,
    path: `/work/${slug}`,
    title: project.name,
    description: project.summary[locale],
  });
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(locale) || !project) notFound();
  return (
    <>
      <CaseStudy locale={locale} project={project} />
      <ContactBlock locale={locale} />
    </>
  );
}
