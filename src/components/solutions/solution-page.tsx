import { ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { FaqSection } from '@/components/sections/faq-section'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { JsonLd } from '@/components/ui/json-ld'
import { solutionPaths, type SolutionKey } from '@/data/solution-paths'
import { solutionLabels, solutions } from '@/data/solutions'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getContact } from '@/lib/content'
import { formatNumber } from '@/lib/format'
import { getPriceSheets } from '@/lib/price-sheets'
import { localizedUrl, pageMetadata } from '@/lib/seo'
import { serviceJsonLd } from '@/lib/structured-data'
import { devProjects } from '@/shared/catalog/dev'
import { tapiniProducts } from '@/shared/catalog/tapini'
import { PosScreens, PosVisual } from './pos-visuals'
import { SolutionCards } from './solution-cards'
import { CardVisual, MenuVisual, QrVisual } from './visuals'

const visuals = { menu: MenuVisual, pos: PosVisual, card: CardVisual, qr: QrVisual }

export function solutionMetadata(locale: Locale, key: SolutionKey) {
  const { title, description } = solutions[key][locale]
  return pageMetadata({ locale, path: solutionPaths[key], title, description })
}

/** The price published in the ERP (Tarifs), else the catalogue's; the digital menu has none: on quote. */
async function priceOf(key: SolutionKey): Promise<number | null> {
  await getPriceSheets()
  if (key === 'pos') return devProjects.find(({ id }) => id === 'pos')?.price ?? null
  if (key === 'card') return tapiniProducts.find(({ id }) => id === 'TP-01')?.price ?? null
  return null
}

/** A product page of the "Vendez plus" menu: show it, explain it, price it, ask on WhatsApp. */
export async function SolutionPage({ locale, solution }: { locale: Locale; solution: SolutionKey }) {
  const c = solutions[solution][locale]
  const labels = solutionLabels[locale]
  const [tCommon, tNav, contact, amount] = await Promise.all([getTranslations('Common'), getTranslations('Nav'), getContact(), priceOf(solution)])
  const Visual = visuals[solution]
  const price = amount === null ? tCommon('onQuote') : `${formatNumber(amount, locale)} ${tCommon('currency')}`
  const priced = (text: string) => text.replaceAll('{price}', price)
  const ask = `${contact.whatsapp.href}?text=${encodeURIComponent(c.message)}`
  const path = solutionPaths[solution]
  const wide = solution === 'qr'

  return (
    <>
      <JsonLd
        data={
          solution === 'qr'
            ? {
                '@context': 'https://schema.org',
                '@type': 'WebApplication',
                name: c.title,
                description: c.description,
                url: localizedUrl(locale, path),
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Any',
                inLanguage: locale,
                offers: { '@type': 'Offer', price: 0, priceCurrency: 'DZD' },
              }
            : serviceJsonLd({ locale, path, name: c.title, description: c.description, price: amount ?? undefined })
        }
      />

      <section className="overflow-hidden border-b border-line">
        <Container className="grid items-center gap-x-16 gap-y-12 pt-10 pb-16 md:pt-14 md:pb-24 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-6">
            <Breadcrumbs tone="light" items={[{ label: tNav(`solutions.${solution}.title`) }]} />
            <p className="text-label text-orange">{c.eyebrow}</p>
            <h1 className="text-[clamp(2.75rem,5.6vw,5.25rem)] leading-[0.95] font-extrabold tracking-[-0.045em] text-balance [font-stretch:112%] rtl:leading-[1.25]">{c.h1}</h1>
            <p className="max-w-150 text-lead text-lavender">{c.lead}</p>
            {/* On the QR page the tool itself is the action. */}
            {wide ? null : (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <ButtonLink href={ask}>
                  {c.cta}
                  <ArrowRight size={18} aria-hidden className="flip-rtl" />
                </ButtonLink>
                <p className="text-[0.9375rem] text-mist">
                  <strong className="font-semibold text-white">
                    {solution === 'card' && amount !== null ? `${tCommon('from')} ` : ''}
                    {price}
                  </strong>
                  {amount === null ? ` · ${tCommon('replyIn24h')}` : null}
                </p>
              </div>
            )}
          </div>
          <div className="min-w-0">
            <Visual locale={locale} />
          </div>
        </Container>
      </section>

      {solution === 'pos' ? <PosScreens locale={locale} /> : null}

      <section className="section-y border-b border-line">
        <Container>
          <h2 className="mb-12 max-w-4xl text-h2">{c.benefitsTitle}</h2>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.benefits.map(({ title, text }) => (
              <li key={title} className="flex flex-col gap-3 border-t-2 border-line pt-6">
                <h3 className="text-[1.375rem] leading-tight font-bold tracking-[-0.02em]">{title}</h3>
                <p className="leading-relaxed text-mist">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-y border-b border-line bg-ink-2">
        <Container className="flex flex-wrap gap-x-20 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_22rem] flex-col items-start gap-6">
            <h2 className="text-h2">{c.priceTitle}</h2>
            <p className="max-w-xl text-lg leading-relaxed text-lavender">{priced(c.price)}</p>
            <ButtonLink href={ask}>{c.cta}</ButtonLink>
          </div>
          <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-6 border border-line bg-ink p-7 md:p-9">
            <h3 className="text-2xl font-bold tracking-[-0.02em]">{c.includedTitle}</h3>
            <ul className="flex flex-col gap-3.5 text-[1.0625rem] text-lavender">
              {c.included.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-1.5 h-3 w-2.75 shrink-0 bg-orange clip-mark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="section-y border-b border-line">
        <Container>
          <h2 className="mb-12 text-h2">{c.stepsTitle}</h2>
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map(({ title, text }, i) => (
              <li key={title} className="flex flex-col gap-3">
                <span aria-hidden className={i === 0 ? 'text-6xl font-extrabold tracking-[-0.05em] text-orange' : 'text-6xl font-extrabold tracking-[-0.05em] text-outline'}>
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="leading-relaxed text-mist">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <FaqSection eyebrow="FAQ" title={c.faqTitle} items={c.faq.map(({ q, a }) => ({ q, a: priced(a) }))} />

      <section className="section-y border-t border-line">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            <h2 className="text-h2">{labels.more}</h2>
            <Link href="/a-propos" className="flex min-h-11 items-center gap-2.5 font-semibold text-orange hover:text-orange-light">
              {labels.aboutLink}
              <ArrowRight size={18} aria-hidden className="flip-rtl" />
            </Link>
          </div>
          <SolutionCards locale={locale} except={solution} />
        </Container>
      </section>
    </>
  )
}
