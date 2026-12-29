import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { ProjectPage } from '@/components/projects/project-page'
import { findProject, projectPath, projects } from '@/data/projects'
import { routing, type Locale } from '@/i18n/routing'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, category: p.category, project: p.slug })))
}

export async function generateMetadata({ params }: PageProps<'/[locale]/portfolio/[category]/[project]'>) {
  const { locale: raw, category, project: slug } = await params
  const locale = raw as Locale
  const project = findProject(category, slug)
  if (!project) return {}
  return pageMetadata({ locale, path: projectPath(project), title: project.meta.title[locale], description: project.meta.description[locale] })
}

export default async function Page({ params }: PageProps<'/[locale]/portfolio/[category]/[project]'>) {
  const { locale, category, project: slug } = await params
  const project = findProject(category, slug)
  if (!project) notFound()
  setRequestLocale(locale as Locale)
  return <ProjectPage project={project} locale={locale as Locale} />
}
