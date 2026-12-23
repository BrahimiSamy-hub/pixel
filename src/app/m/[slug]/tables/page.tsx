import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PrintButton } from '@/components/menu/print/print-button'
import { papers, printFormats, TableCards } from '@/components/menu/print/table-cards'
import styles from '@/components/menu/print/table-cards.module.css'
import { getPublicMenu } from '../[[...lang]]/resolve'

export const dynamic = 'force-dynamic'

const MOST = 100

export async function generateMetadata({ params }: PageProps<'/m/[slug]/tables'>): Promise<Metadata> {
  const menu = await getPublicMenu((await params).slug)
  // The browser offers the title as the PDF's file name.
  return { title: menu ? `qr-tables-${menu.username}` : undefined, robots: { index: false, follow: false } }
}

/**
 * `/m/<slug>/tables?format=stand&from=1&count=10&label=Table`: cards to print, opened from the
 * dashboard. `preview` hides the bar, for the dashboard's frame.
 */
export default async function TablesPage({ params, searchParams }: PageProps<'/m/[slug]/tables'>) {
  const menu = await getPublicMenu((await params).slug)
  if (!menu) notFound()
  const query = await searchParams
  const whole = (value: unknown, fallback: number, most: number) => {
    const number = Number(value)
    return Number.isInteger(number) && number >= 1 ? Math.min(number, most) : fallback
  }
  const format = printFormats.find((name) => name === query.format) ?? 'stand'
  const from = whole(query.from, 1, 999)
  const count = whole(query.count, 1, MOST)
  const label = typeof query.label === 'string' ? query.label.trim().slice(0, 16) : 'Table'
  const [width, height] = papers[format].page
  const { bleed } = papers[format]

  return (
    <main className={styles.desk} data-preview={query.preview !== undefined || undefined}>
      <style>{`@page { size: ${width}mm ${height}mm; margin: 0 }`}</style>
      {query.preview === undefined && (
        <div className={styles.bar}>
          <span>
            Page de {width} × {height} mm{bleed > 0 && `, dont ${bleed} mm de fond perdu à couper sur chaque côté`}. Dans la fenêtre d’impression : « Enregistrer au format PDF », marges « Aucune », échelle 100 %.
          </span>
          {/* A code printed from a test server would lead nowhere. */}
          {!menu.url.startsWith('https://') && <strong style={{ color: '#ffb4a8' }}>Version de test : ces QR codes ne marchent que sur ce réseau. N’imprimez pas.</strong>}
          <PrintButton label="Imprimer / PDF" busy="Préparation…" />
        </div>
      )}
      <TableCards menu={menu} format={format} label={label} tables={Array.from({ length: count }, (_, index) => from + index)} />
    </main>
  )
}
