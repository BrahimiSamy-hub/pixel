/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */
import type { CSSProperties } from 'react'
import type { MenuImage, PublicMenu } from '@/lib/menu-types'
import { lettering } from '../look'
import { printLook } from './looks'
import { QrWithLogo } from './qr'
import styles from './table-cards.module.css'

export const printFormats = ['stand', 'a4', 'sticker', 'qr'] as const
export type PrintFormat = (typeof printFormats)[number]

/** Millimetres. `bleed` runs past the cut on every side, as printers ask. */
export const papers: Record<PrintFormat, { width: number; height: number; bleed: number; page: [number, number]; perPage: number }> = {
  stand: { width: 105, height: 148, bleed: 3, page: [111, 154], perPage: 1 },
  a4: { width: 105, height: 148, bleed: 0, page: [210, 297], perPage: 4 },
  sticker: { width: 120, height: 120, bleed: 3, page: [126, 126], perPage: 1 },
  qr: { width: 80, height: 80, bleed: 0, page: [80, 80], perPage: 1 },
}

export type TableCardsProps = { menu: PublicMenu; format: PrintFormat; label: string; tables: number[] }

/** Table stands, window stickers and bare QR codes, in the colours of the client's menu. */
export function TableCards({ menu, format, label, tables }: TableCardsProps) {
  const paper = papers[format]
  const cards = format === 'sticker' ? [null] : tables
  const pages = Array.from({ length: Math.ceil(cards.length / paper.perPage) }, (_, index) => cards.slice(index * paper.perPage, (index + 1) * paper.perPage))
  return pages.map((page, index) => (
    <section key={index} className={styles.paper} data-sheet style={{ width: `${paper.page[0]}mm`, height: `${paper.page[1]}mm` }}>
      {page.map((table) => (
        <Card key={table} menu={menu} format={format} label={label} table={table} />
      ))}
    </section>
  ))
}

function Card({ menu, format, label, table }: { menu: PublicMenu; format: PrintFormat; label: string; table: number | null }) {
  const { settings, media } = menu
  const { primary, accent } = settings.colors
  const look = printLook(settings.world, primary, accent)
  const { width, height, bleed } = papers[format]
  // The table travels in the address, so the same print can serve table orders one day.
  const url = table === null ? menu.url : `${menu.url}?t=${table}`
  const qr = <QrWithLogo url={url} logo={media.logo} name={settings.name} tile={look.tile} className={styles.qr} />
  const number = table === null ? '' : String(table).padStart(2, '0')
  const box = { width: `${width + bleed * 2}mm`, height: `${height + bleed * 2}mm` }

  if (format === 'qr') {
    return (
      <article className={styles.bare} style={box}>
        {qr}
        <p>
          {label} {number}
        </p>
      </article>
    )
  }

  const second = settings.defaultLang === 'ar' ? 'fr' : 'ar'
  const [left, right] = format === 'a4' || format === 'stand' ? pickPhotos(menu) : []
  const style = {
    ...box,
    ...lettering(settings.font, settings.world, settings.defaultLang),
    '--ground': look.ground,
    '--tint': primary,
    '--ink': look.ink,
    '--title': look.title,
    '--sign': look.sign,
    '--sign-ink': look.signInk,
    '--bleed': `${bleed}mm`,
  } as CSSProperties

  return (
    <article className={styles.card} data-format={format === 'sticker' ? 'sticker' : 'stand'} data-decor={look.decor} data-world={settings.world} style={style}>
      <div className={styles.ground} data-tint={(look.painted && look.painted !== primary.toLowerCase()) || undefined} />
      {look.decor === 'drip' && <img className={styles.drip} src="/menu/poster/drip.webp" alt="" />}
      {look.decor === 'curtain' && <div className={styles.valance} />}
      {look.decor === 'mandala' && (
        // Real elements: a drawing used as a mask on ::before is lost when the card becomes a PDF.
        <>
          <div className={styles.mandala} />
          <div className={styles.mandala} data-end />
        </>
      )}
      <div className={styles.inner}>
        <div className={styles.logo}>{media.logo ? <img src={media.logo} alt={settings.name} /> : <strong>{settings.name}</strong>}</div>
        <div className={styles.scan}>
          <p lang={settings.defaultLang} dir="auto">
            {scan[settings.defaultLang]}
          </p>
          <p lang={second} dir="auto">
            {scan[second]}
          </p>
        </div>
        <div className={styles.middle} data-own>
          {left && <img className={styles.photo} data-side="left" src={left.url} alt="" />}
          {right && <img className={styles.photo} data-side="right" src={right.url} alt="" />}
          <div className={styles.panel}>{qr}</div>
          {table !== null && (
            <p className={styles.sign} dir="auto">
              {label && <span>{label}</span>} <b>{number}</b>
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

const scan = { fr: 'Scannez le menu', en: 'Scan the menu', ar: 'امسح لرؤية القائمة' }

/** Two different cut-out photos that are neither tall nor flat; none is better than a framed one. */
function pickPhotos(menu: PublicMenu): MenuImage[] {
  const good = (image: MenuImage | null): image is MenuImage => !!image?.cutout && image.width / image.height > 0.72 && image.width / image.height < 1.75 && image.width >= 300
  const heads = menu.categories.filter(({ kind }) => kind === 'DISHES').map(({ image }) => image)
  const dishes = menu.categories.filter(({ kind }) => kind === 'DISHES').map(({ items }) => items.find(({ image }) => good(image))?.image ?? null)
  const found = [...new Map([...heads, ...dishes].filter(good).map((image) => [image.id, image])).values()]
  return found.length > 1 ? found.slice(0, 2) : []
}
