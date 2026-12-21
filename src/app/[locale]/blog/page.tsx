import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { BlogList } from '@/components/blog/blog-list'
import { PageHero } from '@/components/sections/page-hero'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { JsonLd } from '@/components/ui/json-ld'
import { posts, type Post } from '@/data/posts'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/cn'
import { formatDate } from '@/lib/format'
import { localizedUrl, staticPageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { toneClasses } from '@/lib/studios'

export async function generateMetadata({ params }: PageProps<'/[locale]/blog'>) {
  const { locale } = await params
  return staticPageMetadata(locale as Locale, 'blog', '/blog')
}

export default async function BlogPage({ params }: PageProps<'/[locale]/blog'>) {
  const { locale: raw } = await params
  const locale = raw as Locale
  setRequestLocale(locale)
  const [t, tNav] = await Promise.all([getTranslations('Blog'), getTranslations('Nav')])
  const [featured, ...rest] = posts

  const card = (p: Post, big = false) => (
    <Link
      href={`/blog/${p.slug}`}
      className={cn(
        'group flex overflow-hidden rounded-card border border-line bg-ink-2 hover:border-line-strong',
        big ? 'flex-wrap' : 'h-full flex-col',
      )}
    >
      <div className={cn('relative overflow-hidden', big ? 'min-h-105 min-w-0 flex-[1.3_1_30rem]' : 'aspect-16/10')}>
        <Image src={p.image} alt={p.copy[locale].title} fill placeholder="blur" priority={big} sizes={big ? '(min-width: 1024px) 760px, 100vw' : '(min-width: 1024px) 420px, 100vw'} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className={cn('flex flex-col gap-4', big ? 'min-w-0 flex-[1_1_23.75rem] justify-center p-8 sm:p-14' : 'p-7')}>
        <p className="flex flex-wrap gap-x-4.5 gap-y-2 text-label">
          <span className={toneClasses[p.service].text}>{t(`filters.${p.category}`)}</span>
          <time dateTime={p.date} className="text-mist">
            {formatDate(p.date, locale)}
          </time>
          {big ? <span className="text-orange">{t('featured')}</span> : null}
        </p>
        <h2 className={cn('font-semibold tracking-[-0.02em]', big ? 'text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.08] tracking-[-0.03em]' : 'text-2xl leading-tight')}>
          {p.copy[locale].title}
        </h2>
        <p className="leading-relaxed text-mist">{p.copy[locale].excerpt}</p>
      </div>
    </Link>
  )

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: t('label'),
          url: localizedUrl(locale, '/blog'),
          publisher: { '@id': `${site.url}/#organization` },
          blogPost: posts.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.copy[locale].title,
            description: p.copy[locale].excerpt,
            url: localizedUrl(locale, `/blog/${p.slug}`),
            datePublished: p.date,
            inLanguage: locale,
          })),
        }}
      />
      <PageHero crumbs={[{ label: tNav('blog') }]} eyebrowIndex={t('eyebrow')} eyebrow={t('label')} title={t('title')} accent={t('titleAccent')} lead={t('lead')} />

      <Container className="flex flex-col gap-8 pb-6">
        {featured ? card(featured, true) : null}
        <BlogList
          label={t('filtersLabel')}
          allLabel={t('filters.all')}
          emptyLabel={t('empty')}
          filters={[
            { key: 'photo', label: t('filters.photo'), tone: 'bg-teal' },
            { key: 'wedding', label: t('filters.wedding'), tone: 'bg-red' },
            { key: 'web', label: t('filters.web'), tone: 'bg-lime' },
            { key: 'design', label: t('filters.design'), tone: 'bg-yellow' },
          ]}
          posts={rest.map((p) => ({ key: p.slug, category: p.category, node: card(p) }))}
          trailing={
            <div className="flex flex-col justify-between gap-6 rounded-card bg-orange p-8 text-ink">
              <div className="flex flex-col gap-3.5">
                <span className="text-label font-bold">{t('instagram.eyebrow')}</span>
                <h2 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.02em]">{t('instagram.title')}</h2>
              </div>
              <ButtonLink href={site.socials.instagram.href} variant="ink" size="sm" className="self-start" dir="ltr">
                {site.socials.instagram.handle}
              </ButtonLink>
            </div>
          }
        />
      </Container>
    </>
  )
}
