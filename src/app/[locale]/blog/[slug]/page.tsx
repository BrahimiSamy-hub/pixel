import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ArticleSection } from '@/components/blog/article-section'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { JsonLd } from '@/components/ui/json-ld'
import { Link } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { getPost, posts } from '@/data/posts'
import { cn } from '@/lib/cn'
import { formatDate } from '@/lib/format'
import { localizedUrl, pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { tidy } from '@/lib/typography'
import { toneClasses } from '@/lib/studios'
import { initials } from '@/data/team'
import { getContact, getTeam } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })))
}

export async function generateMetadata({ params }: PageProps<'/[locale]/blog/[slug]'>) {
  const { locale: raw, slug } = await params
  const locale = raw as Locale
  const post = getPost(slug)
  if (!post) return {}
  const c = post.copy[locale]
  const meta = pageMetadata({ locale, path: `/blog/${slug}`, title: c.seoTitle ?? c.title, description: c.excerpt })
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date, modifiedTime: post.updated ?? post.date, ...(post.author ? { authors: [post.author] } : {}) } }
}

export default async function PostPage({ params }: PageProps<'/[locale]/blog/[slug]'>) {
  const { locale: raw, slug } = await params
  const locale = raw as Locale
  setRequestLocale(locale)
  const post = getPost(slug)
  if (!post) notFound()
  const [t, tNav, contact, team] = await Promise.all([getTranslations('Blog'), getTranslations('Nav'), getContact(), getTeam(locale)])
  // Someone who left the team page no longer signs: the agency does.
  const author = team.find((member) => member.name === post.author)
  const c = post.copy[locale]
  const tone = toneClasses[post.service]
  const url = localizedUrl(locale, `/blog/${slug}`)
  const rest = posts.filter((p) => p.slug !== slug)
  const others = [...rest.filter((p) => p.category === post.category), ...rest.filter((p) => p.category !== post.category)].slice(0, 3)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: c.title,
          description: c.excerpt,
          image: `${site.url}${post.image.src}`,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          inLanguage: locale,
          mainEntityOfPage: url,
          url,
          author: author
            ? {
                '@type': 'Person',
                name: author.name,
                jobTitle: author.role,
                url: localizedUrl(locale, '/a-propos'),
                worksFor: { '@id': `${site.url}/#organization` },
                ...(Object.values(author.links ?? {}).length ? { sameAs: Object.values(author.links ?? {}) } : {}),
              }
            : { '@id': `${site.url}/#organization` },
          publisher: { '@id': `${site.url}/#organization` },
        }}
      />
      <article>
        <Container className="flex max-w-200 flex-col gap-6 pt-10 pb-10 md:pt-16">
          <Breadcrumbs items={[{ label: tNav('blog'), href: '/blog' }, { label: c.title }]} />
          <p className="flex flex-wrap gap-x-4.5 gap-y-2 text-label">
            <span className={tone.text}>{t(`filters.${post.category}`)}</span>
            <time dateTime={post.date} className="text-mist">
              {formatDate(post.date, locale)}
            </time>
            {post.updated ? (
              <time dateTime={post.updated} className="text-mist">
                {t('updated', { date: formatDate(post.updated, locale) })}
              </time>
            ) : null}
          </p>
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance rtl:leading-[1.3]">{tidy(c.title)}</h1>
          <p className="text-lead text-lavender">{tidy(c.excerpt)}</p>
          {author ? (
            <Link href="/a-propos" className="group flex items-center gap-3.5 self-start">
              {author.photo ? (
                <Image src={author.photo} alt="" sizes="48px" className="size-12 rounded-full object-cover" />
              ) : (
                <span aria-hidden className="grid size-12 place-items-center rounded-full bg-orange text-sm font-extrabold text-ink">
                  {initials(author.name)}
                </span>
              )}
              <span className="flex flex-col">
                <strong className="font-semibold group-hover:text-orange">{t('by', { name: author.name })}</strong>
                <span className="text-sm text-mist">{author.role} · Pixel</span>
              </span>
            </Link>
          ) : null}
        </Container>
        <Container className="max-w-260">
          <Image src={post.image} alt={c.title} preload fetchPriority="high" sizes="(min-width: 1040px) 1040px, 100vw" style={{ aspectRatio: Math.max(post.image.width / post.image.height, 16 / 9), objectPosition: post.imagePosition }} className="w-full rounded-card object-cover" />
        </Container>
        <Container className="flex max-w-200 flex-col gap-10 py-12 md:py-16">
          {c.answer ? (
            <aside className="flex flex-col gap-3 rounded-card border border-line border-s-4 border-s-orange bg-ink-2 p-6 sm:p-8">
              <strong className="text-label text-orange">{t('answer')}</strong>
              <p className="text-xl leading-relaxed">{tidy(c.answer)}</p>
            </aside>
          ) : null}
          {c.answer ? (
            <nav aria-label={t('contents')} className="flex flex-col gap-3">
              <strong className="text-label text-mist">{t('contents')}</strong>
              <ol className="flex flex-col">
                {c.sections.map((s, i) => (
                  <li key={s.h} className="border-t border-line last:border-b">
                    <a href={`#s-${i + 1}`} className="block py-3 font-semibold hover:text-orange">
                      {tidy(s.h)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          {c.sections.map((s, i) => (
            <ArticleSection key={s.h} id={`s-${i + 1}`} section={s} bullet={tone.bg} />
          ))}
          {c.sources ? (
            <section className="flex flex-col gap-3 border-t border-line pt-8">
              <h2 className="text-label text-mist">{t('sources')}</h2>
              <ul className="flex flex-col gap-2 text-lavender">
                {c.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} className="underline underline-offset-4 hover:text-orange">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <div className="flex flex-wrap gap-3.5 rounded-card border border-line bg-ink-2 p-5 sm:p-8">
            <ButtonLink href={post.href}>{c.cta}</ButtonLink>
            <ButtonLink href={contact.whatsapp.href} variant="secondary">
              WhatsApp {contact.whatsapp.display}
            </ButtonLink>
          </div>
        </Container>
      </article>
      <section className="section-y border-t border-line">
        <Container>
          <h2 className="mb-8 text-h2">{t('more')}</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(18rem,100%),1fr))] gap-4">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="flex h-full flex-col gap-3 rounded-card border border-line bg-ink-2 p-7 hover:border-line-strong">
                  <span className={cn('text-label', toneClasses[p.service].text)}>{t(`filters.${p.category}`)}</span>
                  <strong className="text-xl leading-tight font-semibold">{p.copy[locale].title}</strong>
                  <ArrowRight size={18} aria-hidden className="flip-rtl mt-auto text-mist" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
