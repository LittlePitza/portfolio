import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getProject, projects } from "@/content/projects";
import { CaseStudy } from "@/components/lab/CaseStudy";
import { isVariant } from "@/components/lab/variants";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/propuestas/[variant]/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  return hasLocale(locale) && project ? { title: project.name, description: project.summary[locale] } : {};
}

export default async function LabProjectPage({ params }: PageProps<"/[locale]/propuestas/[variant]/[slug]">) {
  const { locale, variant, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(locale) || !isVariant(variant) || !project) notFound();
  return <CaseStudy locale={locale} variant={variant} project={project} />;
}
