import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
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
import { toneClasses } from '@/lib/studios'
import { getContact } from '@/lib/content'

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
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date } }
}

export default async function PostPage({ params }: PageProps<'/[locale]/blog/[slug]'>) {
  const { locale: raw, slug } = await params
  const locale = raw as Locale
  setRequestLocale(locale)
  const post = getPost(slug)
  if (!post) notFound()
  const [t, tNav, contact] = await Promise.all([getTranslations('Blog'), getTranslations('Nav'), getContact()])
  const c = post.copy[locale]
  const tone = toneClasses[post.service]
  const url = localizedUrl(locale, `/blog/${slug}`)
  const others = posts.filter((p) => p.slug !== slug).slice(0, 3)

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
          dateModified: post.date,
          inLanguage: locale,
          mainEntityOfPage: url,
          url,
          author: { '@id': `${site.url}/#organization` },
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
          </p>
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance rtl:leading-[1.3]">{c.title}</h1>
          <p className="text-lead text-lavender">{c.excerpt}</p>
        </Container>
        <Container className="max-w-260">
          <Image src={post.image} alt={c.title} placeholder="blur" priority sizes="(min-width: 1040px) 1040px, 100vw" className="aspect-[16/9] w-full rounded-card object-cover" />
        </Container>
        <Container className="flex max-w-200 flex-col gap-10 py-12 md:py-16">
          {c.sections.map((s) => (
            <section key={s.h} className="flex flex-col gap-4">
              <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-semibold tracking-[-0.02em]">{s.h}</h2>
              {s.p.map((p) => (
                <p key={p} className="text-lg leading-relaxed text-lavender">
                  {p}
                </p>
              ))}
              {s.list ? (
                <ul className="flex flex-col gap-2.5 text-lg text-lavender">
                  {s.list.map((li) => (
                    <li key={li} className="flex gap-3">
                      <span aria-hidden className={cn('mt-2.5 h-3 w-2.75 shrink-0 clip-hex', tone.bg)} />
                      {li}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <div className="flex flex-wrap gap-3.5 rounded-card border border-line bg-ink-2 p-8">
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
