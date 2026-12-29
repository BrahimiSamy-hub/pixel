import { ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { ProjectGroups, ProjectTiles } from '@/components/projects/project-cards'
import { PageHero } from '@/components/sections/page-hero'
import { Container } from '@/components/ui/container'
import { portfolioCategories, type PortfolioCategory } from '@/data/portfolio'
import { featuredProjects, projects } from '@/data/projects'
import type { Locale } from '@/i18n/routing'
import { getPortfolio } from '@/lib/content'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/cn'
import { PortfolioGrid } from './portfolio-grid'

/** Round-robin across services so the "all" view opens on variety, not 24 menus. */
function interleave<T extends { category: string }>(list: T[]) {
  const groups = Object.values(Object.groupBy(list, (i) => i.category)) as T[][]
  const out: T[] = []
  for (let i = 0; out.length < list.length; i++) {
    for (const g of groups) {
      const item = g[i]
      if (item) out.push(item)
    }
  }
  return out
}

/** Shared by /portfolio and /portfolio/[category]: the category is part of the URL so each view is indexable. */
export async function PortfolioPage({ category, locale }: { category?: PortfolioCategory; locale: Locale }) {
  const [t, tStudy, tNav, portfolioItems] = await Promise.all([getTranslations('Portfolio'), getTranslations('CaseStudy'), getTranslations('Nav'), getPortfolio(locale)])
  const items = category ? portfolioItems.filter((i) => i.category === category) : interleave(portfolioItems)
  const studies = category ? projects.filter((p) => p.category === category) : projects
  const countOf = (c?: PortfolioCategory) => [...portfolioItems, ...projects].filter((i) => !c || i.category === c).length
  const portfolioCategoriesWithWork = portfolioCategories.filter((c) => countOf(c))

  const chips = [{ key: 'all', href: '/portfolio', label: t('all'), count: countOf() }].concat(
    portfolioCategoriesWithWork.map((c) => ({ key: c, href: `/portfolio/${c}`, label: t(`categories.${c}`), count: countOf(c) })),
  )

  return (
    <>
      <PageHero
        crumbs={category ? [{ label: tNav('portfolio'), href: '/portfolio' }, { label: t(`categories.${category}`) }] : [{ label: tNav('portfolio') }]}
        eyebrow={t('eyebrow')}
        eyebrowIndex={category ? t(`categories.${category}`) : tNav('portfolio')}
        title={t('title', { count: countOf(category) })}
        accent={t('titleAccent')}
      />

      <nav aria-label={t('filterLabel')} className="border-y border-line">
        <Container className="no-scrollbar flex gap-2 overflow-x-auto py-4">
          {chips.map((chip) => {
            const current = (category ?? 'all') === chip.key
            return (
              <Link
                key={chip.key}
                href={chip.href}
                scroll={false}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4.5 text-[0.9375rem] whitespace-nowrap',
                  current ? 'border-orange bg-orange font-semibold text-ink' : 'border-line bg-ink-2 text-lavender hover:border-line-strong',
                )}
              >
                {chip.label}
                <span className={cn('font-mono text-xs', current ? 'text-ink/70' : 'text-mist')}>{chip.count}</span>
              </Link>
            )
          })}
        </Container>
      </nav>

      <section className="pt-10 pb-6">
        <Container>
          {category && studies.length ? <ProjectGroups projects={studies} locale={locale} /> : null}
          {category ? null : (
            <section aria-labelledby="case-studies" className="mb-14">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h2 id="case-studies" className="text-h3">
                  {tStudy('listTitle')}
                </h2>
                <Link href="/portfolio/dev" className="flex min-h-11 items-center gap-2.5 font-semibold text-orange">
                  {tStudy('all', { count: projects.length })}
                  <ArrowRight size={18} className="flip-rtl" aria-hidden />
                </Link>
              </div>
              <ProjectTiles projects={featuredProjects} locale={locale} />
            </section>
          )}
          {items.length ? <PortfolioGrid key={category ?? 'all'} items={items} /> : null}
        </Container>
      </section>
    </>
  )
}
