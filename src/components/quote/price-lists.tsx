import type { ReactNode } from 'react'
import { type L10n, formatDA, l, type Lang, type Price } from '@/shared/catalog/core'
import { ads, menus, print } from '@/shared/catalog/creative'
import { leds, materials } from '@/shared/catalog/enseigne'
import { type ExtraId, extraPrices, otherEvents, packIncludes, packs, photobookPrices } from '@/shared/catalog/events'
import { soundOffers, sounds } from '@/shared/catalog/sounds'
import { tapini, tapiniProducts } from '@/shared/catalog/tapini'
import { eventsText as E, quoteText } from '@/shared/catalog/text'
import { Container } from '@/components/ui/container'
import { SectionHeader } from '@/components/ui/section-header'

/**
 * Prices to read, nothing to tick. Server components: the page calls getPriceSheets() first, so
 * the prices published from the ERP are the ones printed.
 */
const text = {
  eyebrow: l('Nos tarifs', 'Our prices', 'أسعارنا'),
  title: l('Les prix, clairement.', 'Clear prices.', 'أسعار واضحة.'),
  materials: l('Matières', 'Materials', 'المواد'),
  led: l('LED, le module', 'LED, per module', 'LED، للوحدة'),
} satisfies Record<string, L10n>

const fill = (template: string, values?: Record<string, string | number>) => Object.entries(values ?? {}).reduce((out, [k, v]) => out.replace(`{${k}}`, String(v)), template)

function priceText(locale: Lang, price: Price, unit?: keyof typeof quoteText.unit, from?: boolean) {
  if (price === null) return quoteText.onQuote[locale]
  const base = fill((from ? quoteText.from : quoteText.price)[locale], { amount: formatDA(price) })
  return unit ? `${base} / ${quoteText.unit[unit][locale]}` : base
}

type Row = { key: string; label: string; hint?: string; price: string }

function PriceTable({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h3>
      <ul className="border-t border-line">
        {rows.map((row) => (
          <li key={row.key} className="flex items-start justify-between gap-5 border-b border-line py-3.5">
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="font-semibold">{row.label}</span>
              {row.hint ? <span className="text-[0.8125rem] text-mist">{row.hint}</span> : null}
            </span>
            <span className="shrink-0 text-end text-sm font-semibold text-orange">{row.price}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const Columns = ({ children }: { children: ReactNode }) => <div className="grid grid-cols-[repeat(auto-fit,minmax(min(22rem,100%),1fr))] items-start gap-x-14 gap-y-12">{children}</div>

/** Page section around a price list, anchored at #tarifs. */
export function PriceSection({ index, locale, children }: { index: string; locale: Lang; children: ReactNode }) {
  return (
    <section id="tarifs" className="section-y scroll-mt-6 border-t border-line">
      <Container>
        <SectionHeader index={index} eyebrow={text.eyebrow[locale]} title={text.title[locale]} />
        {children}
      </Container>
    </section>
  )
}

export function WeddingPacks({ locale }: { locale: Lang }) {
  const plus = (amount: number) => fill(E.plus[locale], { amount: formatDA(amount) })
  return (
    <div className="flex flex-col gap-12">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(17rem,100%),1fr))] gap-4">
        {packs.map((pack) => (
          <article key={pack.id} className="flex flex-col gap-4 rounded-card border border-line bg-ink-2 p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-mono text-lg font-bold tracking-[0.08em] uppercase">Pack {pack.name}</h3>
              <span className="font-semibold text-orange">{fill(E.price[locale], { amount: formatDA(pack.price) })}</span>
            </div>
            <ul className="flex flex-col gap-1.5 text-[0.9375rem] text-lavender">
              {packIncludes(pack).map((line) => (
                <li key={line.key} className="flex gap-2">
                  <span aria-hidden className="text-orange">✓</span>
                  {fill(E.inc[line.key][locale], line.values)}
                </li>
              ))}
            </ul>
            {pack.prep === 'one' ? <p className="text-[0.8125rem] text-mist">{E.secondPrep[locale]}</p> : null}
          </article>
        ))}
      </div>
      <Columns>
        <PriceTable
          title={E.extrasTitle[locale]}
          rows={[
            ...(Object.keys(extraPrices) as ExtraId[]).map((id) => ({ key: id, label: E.extra[id][locale], price: plus(extraPrices[id]) })),
            ...(['A4', 'A5'] as const).map((format) => ({ key: format, label: `${E.photobook[locale]} ${format}`, price: plus(photobookPrices[format]) })),
            { key: 'travel', label: E.travel[locale], price: E.onQuote[locale] },
          ]}
        />
        <PriceTable title={E.otherTitle[locale]} rows={otherEvents.map((id) => ({ key: id, label: E.types[id][locale], price: E.onQuote[locale] }))} />
      </Columns>
    </div>
  )
}

export function SoundPrices({ locale }: { locale: Lang }) {
  return <PriceTable title={sounds.title[locale]} rows={soundOffers.map((o) => ({ key: o.id, label: o.label[locale], hint: o.desc[locale], price: priceText(locale, o.price, undefined, o.from) }))} />
}

export function TapiniPrices({ locale }: { locale: Lang }) {
  return <PriceTable title={tapini.title[locale]} rows={tapiniProducts.map((p) => ({ key: p.id, label: p.label[locale], hint: p.hint[locale], price: priceText(locale, p.price, p.price ? 'piece' : undefined) }))} />
}

export function CreativePrices({ locale }: { locale: Lang }) {
  return (
    <Columns>
      <PriceTable
        title={print.title[locale]}
        rows={print.services.map((s) => {
          const billing: { perM2?: number; indicative?: L10n } = s.billing
          return { key: s.id, label: s.label[locale], hint: s.hint[locale], price: billing.perM2 ? priceText(locale, billing.perM2, 'm2') : (billing.indicative?.[locale] ?? priceText(locale, null)) }
        })}
      />
      <PriceTable title={menus.title[locale]} rows={menus.types.map((m) => ({ key: m.id, label: m.label[locale], hint: m.hint[locale], price: priceText(locale, m.price, 'unit') }))} />
      <PriceTable
        title={ads.title[locale]}
        rows={ads.items.map((item) => ({
          key: item.id,
          label: item.label[locale],
          hint: ['hint' in item ? item.hint[locale] : null, item.min > 1 ? fill(quoteText.min[locale], { n: item.min }) : null].filter(Boolean).join(' · ') || undefined,
          price: priceText(locale, item.price, item.price ? 'piece' : undefined),
        }))}
      />
    </Columns>
  )
}

export function SignPrices({ locale }: { locale: Lang }) {
  return (
    <Columns>
      <PriceTable title={text.materials[locale]} rows={materials.map((m) => ({ key: m.id, label: m.label[locale], hint: m.spec[locale], price: priceText(locale, m.perM2, 'm2') }))} />
      <PriceTable title={text.led[locale]} rows={leds.map((led) => ({ key: led.id, label: led.name[locale], price: priceText(locale, led.price) }))} />
    </Columns>
  )
}
