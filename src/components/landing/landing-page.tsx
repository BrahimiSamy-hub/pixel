import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { FaqSection } from '@/components/sections/faq-section'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { JsonLd } from '@/components/ui/json-ld'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getLanding, landings } from '@/data/landings'
import { cn } from '@/lib/cn'
import { pageMetadata } from '@/lib/seo'
import { serviceJsonLd } from '@/lib/structured-data'
import { serviceThemeClass, toneClasses } from '@/lib/studios'
import { getContact } from '@/lib/content'

export function landingMetadata(locale: Locale, path: string) {
  const { copy } = getLanding(path)
  return pageMetadata({ locale, path, title: copy[locale].title, description: copy[locale].description })
}

/** Keyword landing page ("photographe mariage Batna"…): one search, one page, ending in a quote. */
export async function LandingPage({ locale, path }: { locale: Locale; path: string }) {
  const landing = getLanding(path)
  const c = landing.copy[locale]
  const tone = toneClasses[landing.service]
  const [tNav, contact] = await Promise.all([getTranslations('Nav'), getContact()])

  return (
    <div className={serviceThemeClass[landing.service]}>
      <JsonLd data={serviceJsonLd({ locale, path, name: c.h1, description: c.description, price: landing.priceFrom })} />

      <section className="border-b border-line">
        <Container className="flex flex-wrap items-center gap-12 pt-10 pb-14 md:pt-16 md:pb-24">
          <div className="flex min-w-0 flex-[1.2_1_32rem] flex-col gap-6">
            <Breadcrumbs
              tone="light"
              items={[
                { label: tNav('services'), href: '/services' },
                { label: c.eyebrow.split(' · ')[0] ?? c.eyebrow, href: landing.parent },
                { label: c.h1 },
              ]}
            />
            <p className={cn('text-label', tone.text)}>{c.eyebrow}</p>
            <h1 className="text-display">{c.h1}</h1>
            <p className="max-w-150 text-lead text-lavender">{c.lead}</p>
            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href={contact.whatsapp.href}>{c.cta}</ButtonLink>
              <ButtonLink href={landing.parent} variant="secondary">
                {c.parentLink}
              </ButtonLink>
            </div>
          </div>
          <div className="grid min-w-0 flex-[1_1_22rem] grid-cols-2 gap-3">
            {landing.images.map((img, i) => (
              <Image
                key={img.src}
                src={img}
                alt={c.alts[i] ?? c.h1}
                placeholder="blur"
                priority={i === 0}
                sizes="(min-width: 768px) 30vw, 50vw"
                className={cn('h-full w-full rounded-tile object-cover', i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square')}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y border-b border-line">
        <Container className="flex flex-wrap gap-x-20 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-6">
            <h2 className="text-h2">{c.offerTitle}</h2>
            <ul className="flex flex-col gap-3.5 text-lg">
              {c.offer.map((o) => (
                <li key={o} className="flex gap-3">
                  <span aria-hidden className={cn('mt-2 h-3 w-2.75 shrink-0 clip-hex', tone.bg)} />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-5 rounded-card border border-line bg-ink-2 p-8">
            <h2 className="text-[1.75rem] leading-tight font-semibold">{c.priceTitle}</h2>
            <p className="text-lg leading-relaxed text-lavender">{c.price}</p>
            <Link href={landing.parent} className={cn('mt-auto inline-flex items-center gap-2 font-semibold', tone.text)}>
              {c.parentLink}
              <ArrowRight size={18} aria-hidden className="flip-rtl" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="section-y border-b border-line bg-ink-2">
        <Container>
          <h2 className="mb-10 text-h2">{c.stepsTitle}</h2>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-5">
            {c.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-3 rounded-card border border-line bg-ink p-7">
                <span className={cn('font-mono font-bold', tone.text)}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="leading-relaxed text-mist">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <FaqSection tone={landing.service} eyebrow="FAQ" title={c.faqTitle} items={c.faq} />

      <section className="section-y border-t border-line">
        <Container className="flex flex-col items-start gap-6">
          <p className="max-w-180 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight font-semibold text-balance">{c.lead}</p>
          <div className="flex flex-wrap gap-3.5">
            <ButtonLink href={contact.whatsapp.href}>{c.cta}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {tNav('contact')}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </div>
  )
}

const localTitle: Record<Locale, string> = { fr: 'Près de chez vous', en: 'Near you', ar: 'بالقرب منك' }

/** Links from a service page to its keyword landing pages, so they are crawled and get link weight. */
export function LandingLinks({ locale, parent }: { locale: Locale; parent: string }) {
  const items = landings.filter((l) => l.parent === parent)
  if (!items.length) return null
  return (
    <section className="border-t border-line py-12">
      <Container className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <h2 className="text-label text-mist">{localTitle[locale]}</h2>
        <ul className="flex flex-wrap gap-2.5">
          {items.map((l) => (
            <li key={l.path}>
              <Link href={l.path} className="flex min-h-10 items-center gap-2 rounded-full border border-line bg-ink-2 px-4 text-sm hover:border-line-strong">
                {l.copy[locale].h1}
                <ArrowRight size={14} aria-hidden className="flip-rtl text-mist" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
