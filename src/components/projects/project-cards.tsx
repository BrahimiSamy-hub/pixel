import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { projectPath, type Project } from '@/data/projects'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/cn'
import { serviceThemeClass } from '@/lib/studios'

/** Case studies above the gallery. Alone, a card lies on its side; several share a grid. */
export async function ProjectCards({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const t = await getTranslations('CaseStudy')
  const alone = projects.length === 1
  return (
    <section aria-labelledby="case-studies" className="mb-14">
      <h2 id="case-studies" className="mb-6 text-h3">
        {t('listTitle')}
      </h2>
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
    </section>
  )
}
