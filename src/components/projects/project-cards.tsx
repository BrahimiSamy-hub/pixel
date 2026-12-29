import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { projectGroups, projectPath, type Project } from '@/data/projects'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/cn'
import { serviceThemeClass } from '@/lib/studios'

/** Large cards, two by two; alone, a card lies on its side. */
async function LargeCards({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const t = await getTranslations('CaseStudy')
  const alone = projects.length === 1
  return (
      <ul className={cn('grid gap-5', !alone && 'md:grid-cols-2')}>
        {projects.map((project) => (
          <li key={project.slug} className={serviceThemeClass[project.category]}>
            <Link
              href={projectPath(project)}
              className={cn('group grid h-full overflow-hidden rounded-tile border border-line bg-ink-2 text-white hover:border-orange', alone && 'md:grid-cols-[1fr_1.3fr]')}
            >
              <span className={cn('relative block overflow-hidden', alone ? 'aspect-square md:aspect-auto md:min-h-125' : 'aspect-square')}>
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt[locale]}
                  fill
                  placeholder="blur"
                  sizes={alone ? '(min-width: 1360px) 560px, (min-width: 768px) 44vw, 100vw' : '(min-width: 1360px) 630px, (min-width: 768px) 48vw, 100vw'}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </span>
              <span className="flex flex-col justify-center gap-4 p-7 md:p-11">
                <span className="text-label text-orange">{project.kind[locale]}</span>
                <span className="text-[clamp(1.75rem,3vw,2.75rem)] text-h3">
                  {project.title[locale]} {project.accent[locale]}
                </span>
                <span className="text-lavender">{project.lead[locale]}</span>
                <span className="mt-2 flex items-center gap-2.5 font-semibold text-orange">
                  {t('open')}
                  <ArrowRight size={18} className="flip-rtl" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
  )
}

/** Small cards, four across: the photo, the kind of project and the client. */
export function ProjectTiles({ projects, locale }: { projects: Project[]; locale: Locale }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {projects.map((project) => (
        <li key={project.slug} className={serviceThemeClass[project.category]}>
          <Link href={projectPath(project)} className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-ink text-white hover:border-orange">
            <span className="relative block aspect-3/4 overflow-hidden">
              <Image
                src={project.cover.src}
                alt={project.cover.alt[locale]}
                fill
                placeholder="blur"
                sizes="(min-width: 1360px) 305px, (min-width: 1024px) 24vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </span>
            <span className="flex flex-col gap-0.5 px-4 py-4 sm:px-5">
              <strong className="font-semibold">{project.label ?? project.client}</strong>
              <span className="text-sm text-mist">{project.kind[locale]}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Every case study of a service, by kind of project. */
export async function ProjectGroups({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const t = await getTranslations('CaseStudy')
  return (
    <div className="flex flex-col gap-16 pb-14">
      {projectGroups.map((group) => {
        const list = projects.filter((p) => p.group === group)
        if (!list.length) return null
        return (
          <section key={group} aria-labelledby={`projects-${group}`}>
            <h2 id={`projects-${group}`} className="mb-6 text-h3">
              {t(`groups.${group}`)}
            </h2>
            {list.length > 2 ? <ProjectTiles projects={list} locale={locale} /> : <LargeCards projects={list} locale={locale} />}
          </section>
        )
      })}
    </div>
  )
}
