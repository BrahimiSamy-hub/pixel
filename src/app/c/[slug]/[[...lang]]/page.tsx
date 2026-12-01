import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { after } from 'next/server'
import { CardPage } from '@/components/card/card-page'
import { themeVars } from '@/components/card/theme-vars'
import { pixelApi, pixelApiUrl } from '@/lib/pixel-api'
import { getPublicCard, resolveCardRequest } from './resolve'

// Always fresh: clients see their edits immediately, and views are counted.
export const dynamic = 'force-dynamic'

export async function generateViewport({ params }: PageProps<'/c/[slug]/[[...lang]]'>): Promise<Viewport> {
  const page = await getPublicCard((await params).slug)
  return { themeColor: page ? themeVars(page.card.theme, page.card.colors)['--bg'] : '#0b0b10' }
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
    icons: page.media.logo ? { icon: page.media.logo } : undefined,
  }
}

export default async function ClientCardPage({ params }: PageProps<'/c/[slug]/[[...lang]]'>) {
  const resolved = await resolveCardRequest(await params)
  if (!resolved) notFound()
  const { card: page, lang } = resolved

  // Counted after the response is sent so it never slows the page down; a failure is ignored.
  after(() =>
    pixelApi(`/v1/public/cards/${page.username}/view`, { method: 'POST', cache: 'no-store' }).catch(() => undefined),
  )

  return (
    <CardPage
      username={page.username}
      card={page.card}
      media={page.media}
      lang={lang}
      pageUrl={page.url}
      vcardUrl={pixelApiUrl(page.vcardUrl)}
    />
  )
}
