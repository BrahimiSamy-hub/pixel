import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { after } from 'next/server'
import { CardPage } from '@/components/card/card-page'
import { cardVars } from '@/components/card/theme-vars'
import { cardFonts, type CardData, iconColors, iconShapes } from '@/lib/card-types'
import { pixelApi, pixelApiUrl, visitorIp } from '@/lib/pixel-api'
import { isRobot } from '@/lib/robots'
import { getPublicCard, resolveCardRequest } from './resolve'

// Always fresh: clients see their edits immediately, and views are counted.
export const dynamic = 'force-dynamic'

export async function generateViewport({ params }: PageProps<'/c/[slug]/[[...lang]]'>): Promise<Viewport> {
  const page = await getPublicCard((await params).slug)
  return { themeColor: page ? cardVars(page.card)['--tint'] : '#ffffff' }
}

export async function generateMetadata({ params }: PageProps<'/c/[slug]/[[...lang]]'>): Promise<Metadata> {
  const resolved = await resolveCardRequest(await params)
  if (!resolved) return {}
  const { card: page } = resolved
  const d = page.card
  const image = page.media.avatar ?? page.media.logo
  const description = d.bio ?? [d.title, d.company].filter(Boolean).join(' · ')
  return {
    metadataBase: new URL(page.url),
    title: d.displayName,
    description: description || undefined,
    alternates: {
      canonical: page.url,
      languages: { fr: `${page.url}/fr`, en: `${page.url}/en`, ar: `${page.url}/ar` },
    },
    openGraph: {
      type: 'profile',
      title: d.displayName,
      description: description || undefined,
      url: page.url,
      images: image ? [{ url: image }] : undefined,
    },
    icons: (page.media.logo ?? page.media.avatar) ? { icon: page.media.logo ?? page.media.avatar } : undefined,
  }
}

const oneOf = <T extends string>(allowed: readonly T[], value: unknown) => allowed.find((item) => item === value)
const colour = (value: unknown) => (typeof value === 'string' && /^[0-9a-f]{6}$/i.test(value) ? `#${value}` : undefined)

/** The dashboard's preview shows a look before it is saved: /c/<slug>?font=…&iconShape=…&primary=ee7d22 */
function previewed(card: CardData, query: Record<string, string | string[] | undefined>): CardData {
  return {
    ...card,
    font: oneOf(cardFonts, query.font) ?? card.font,
    iconShape: oneOf(iconShapes, query.iconShape) ?? card.iconShape,
    iconColor: oneOf(iconColors, query.iconColor) ?? card.iconColor,
    colors: { primary: colour(query.primary) ?? card.colors.primary, accent: colour(query.accent) ?? card.colors.accent },
  }
}

export default async function ClientCardPage({ params, searchParams }: PageProps<'/c/[slug]/[[...lang]]'>) {
  const resolved = await resolveCardRequest(await params)
  if (!resolved) notFound()
  const { card: page, lang } = resolved

  const query = await searchParams

  // Counted after the response is sent so it never slows the page down; a failure is ignored.
  // The dashboard's preview is not a visit.
  if (!query.preview && !isRobot((await headers()).get('user-agent'))) {
    const clientIp = await visitorIp()
    after(() => pixelApi(`/v1/public/cards/${page.username}/view`, { method: 'POST', cache: 'no-store', clientIp }).catch(() => undefined))
  }

  return (
    <CardPage
      username={page.username}
      card={previewed(page.card, query)}
      media={page.media}
      lang={lang}
      pageUrl={page.url}
      hasMenu={!!page.menuUrl}
      vcardUrl={pixelApiUrl(page.vcardUrl)}
    />
  )
}
