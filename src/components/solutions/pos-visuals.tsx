import Image, { type StaticImageData } from 'next/image'
import caisseAr from '@/assets/solutions/pos/caisse-ar.webp'
import caisseFr from '@/assets/solutions/pos/caisse-fr.webp'
import cuisineAr from '@/assets/solutions/pos/cuisine-ar.webp'
import cuisineFr from '@/assets/solutions/pos/cuisine-fr.webp'
import dashboardAr from '@/assets/solutions/pos/dashboard-ar.webp'
import dashboardFr from '@/assets/solutions/pos/dashboard-fr.webp'
import paiementAr from '@/assets/solutions/pos/paiement-ar.webp'
import paiementFr from '@/assets/solutions/pos/paiement-fr.webp'
import rapportsAr from '@/assets/solutions/pos/rapports-ar.webp'
import rapportsFr from '@/assets/solutions/pos/rapports-fr.webp'
import stockAr from '@/assets/solutions/pos/stock-ar.webp'
import stockFr from '@/assets/solutions/pos/stock-fr.webp'
import tablesAr from '@/assets/solutions/pos/tables-ar.webp'
import tablesFr from '@/assets/solutions/pos/tables-fr.webp'
import ticket from '@/assets/solutions/pos/ticket.webp'
import { Container } from '@/components/ui/container'
import { posScreens, posTour, type PosScreen } from '@/data/pos-tour'
import type { Locale } from '@/i18n/routing'
import { PosTour } from './pos-tour'
import { Till } from './till'

const french: Record<PosScreen, StaticImageData> = { caisse: caisseFr, paiement: paiementFr, cuisine: cuisineFr, tables: tablesFr, stock: stockFr, rapports: rapportsFr, dashboard: dashboardFr }
const arabic: Record<PosScreen, StaticImageData> = { caisse: caisseAr, paiement: paiementAr, cuisine: cuisineAr, tables: tablesAr, stock: stockAr, rapports: rapportsAr, dashboard: dashboardAr }

const imagesOf = (locale: Locale) => (locale === 'ar' ? arabic : french)

/** The till, and the receipt it prints. */
export function PosVisual({ locale }: { locale: Locale }) {
  const t = posTour[locale]
  return (
    <figure className="relative pb-24 sm:pb-28">
      <Till>
        <Image src={imagesOf(locale).caisse} alt={t.tillAlt} preload sizes="(min-width: 64rem) 46vw, 92vw" className="h-auto w-full" />
      </Till>
      <div className="absolute end-[4%] bottom-0 w-[27%] rotate-3 overflow-hidden shadow-[0_24px_50px_-14px_rgb(0_0_0/0.85)] rtl:-rotate-3">
        <Image src={ticket} alt={t.ticketAlt} sizes="(min-width: 64rem) 13vw, 27vw" className="h-auto w-full motion-safe:animate-[receipt_1.6s_steps(14)_both]" />
      </div>
      <figcaption className="absolute bottom-6 start-0 max-w-[62%] text-label text-mist">{t.note}</figcaption>
    </figure>
  )
}

export function PosScreens({ locale }: { locale: Locale }) {
  const t = posTour[locale]
  const images = imagesOf(locale)
  return (
    <section className="section-y border-b border-line bg-ink-2">
      <Container>
        <h2 className="max-w-4xl text-h2">{t.title}</h2>
        <p className="mt-5 mb-10 max-w-2xl text-lead text-lavender">{t.lead}</p>
        <PosTour label={t.pick} screens={posScreens.map((key) => ({ key, label: t.screens[key][0], text: t.screens[key][1], image: images[key] }))} />
        <p className="mt-6 text-sm text-mist">{t.note}</p>
      </Container>
    </section>
  )
}
