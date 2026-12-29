import { getTranslations, setRequestLocale } from 'next-intl/server'
import { PriceSection, TapiniPrices } from '@/components/quote/price-lists'
import { QuoteSection } from '@/components/quote/quote-section'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Container } from '@/components/ui/container'
import { JsonLd } from '@/components/ui/json-ld'
import type { Locale } from '@/i18n/routing'
import { pageMetadata } from '@/lib/seo'
import { serviceJsonLd } from '@/lib/structured-data'
import { servicesText } from '@/shared/catalog/text'
import { getPriceSheets } from '@/lib/price-sheets'
import { tapiniFrom } from '@/lib/studios'

const tapini = servicesText.items.tapini
const titles = { fr: 'Cartes de visite NFC en Algérie — Tapini', en: 'NFC business cards in Algeria — Tapini', ar: 'بطاقات زيارة NFC في الجزائر — Tapini' } as const

export async function generateMetadata({ params }: PageProps<'/[locale]/tapini'>) {
  const { locale } = await params
  const l = locale as Locale
  return pageMetadata({ locale: l, path: '/tapini', title: titles[l], description: tapini.desc[l] })
}

/** Tapini: Pixel's NFC cards and connected supports, with their quote builder. */
export default async function TapiniPage({ params }: PageProps<'/[locale]/tapini'>) {
  await getPriceSheets()
  const { locale: raw } = await params
  const locale = raw as Locale
  setRequestLocale(locale)
  const tNav = await getTranslations('Nav')

  return (
    <>
      <JsonLd data={serviceJsonLd({ locale, path: '/tapini', name: 'Tapini', description: tapini.desc[locale], price: tapiniFrom() ?? undefined })} />
      <section className="border-b border-line">
        <Container className="flex flex-col gap-6.5 pt-12 pb-14 md:pt-20 md:pb-20">
          <Breadcrumbs items={[{ label: tNav('services'), href: '/services' }, { label: 'Tapini' }]} />
          <p className="text-label text-orange">{tapini.tagline[locale]}</p>
          <h1 className="text-balance text-h1">Tapini</h1>
          <p className="max-w-160 text-lead text-lavender">{tapini.desc[locale]}</p>
        </Container>
      </section>
      <PriceSection index="01" locale={locale as Locale}>
        <TapiniPrices locale={locale as Locale} />
      </PriceSection>
      <QuoteSection index="02" locale={locale as Locale} service="Tapini" />
    </>
  )
}
