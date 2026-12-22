import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { after } from 'next/server'
import { MenuPage } from '@/components/menu/menu-page'
import { menuDict } from '@/lib/menu-i18n'
import { menuFonts, menuWorlds } from '@/lib/menu-types'
import { pixelApi } from '@/lib/pixel-api'
import { getPublicMenu, resolveMenuRequest } from './resolve'

// Always fresh: a new price or a sold-out dish shows immediately, and views are counted.
export const dynamic = 'force-dynamic'

export async function generateViewport({ params }: PageProps<'/m/[slug]/[[...lang]]'>): Promise<Viewport> {
  const menu = await getPublicMenu((await params).slug)
  return { themeColor: menu?.settings.colors.primary ?? '#0b0b10', viewportFit: 'cover' }
}

export async function generateMetadata({ params }: PageProps<'/m/[slug]/[[...lang]]'>): Promise<Metadata> {
  const resolved = await resolveMenuRequest(await params)
  if (!resolved) return {}
  const { menu, lang } = resolved
  const title = `${menu.settings.name} · ${menuDict(lang).menu}`
  const description = menu.settings.tagline
  const image = menu.media.cover ?? menu.media.logo
  return {
    metadataBase: new URL(menu.url),
    title,
    description,
    alternates: { canonical: menu.url, languages: Object.fromEntries(menu.langs.map((l) => [l, `${menu.url}/${l}`])) },
    openGraph: { type: 'website', title, description, url: menu.url, images: image ? [{ url: image }] : undefined },
    icons: menu.media.logo ? { icon: menu.media.logo } : undefined,
  }
}

export default async function ClientMenuPage({ params, searchParams }: PageProps<'/m/[slug]/[[...lang]]'>) {
  const resolved = await resolveMenuRequest(await params)
  if (!resolved) notFound()
  const { menu, lang } = resolved

  // `?world=…&font=…&primary=…&accent=…` shows another look without saving it: the dashboard's and the app's preview.
  const query = await searchParams
  const world = menuWorlds.find((name) => name === query.world)
  const font = menuFonts.find((name) => name === query.font)
  const color = (value: unknown) => (typeof value === 'string' && /^[0-9a-f]{6}$/i.test(value) ? `#${value}` : undefined)
  const primary = color(query.primary)
  const accent = color(query.accent)
  if (!world && !font && !primary && !accent) {
    // Counted after the response is sent so it never slows the page down; a failure is ignored.
    after(() => pixelApi(`/v1/public/menus/${menu.username}/view`, { method: 'POST', cache: 'no-store' }).catch(() => undefined))
  }
  const settings = {
    ...menu.settings,
    world: world ?? menu.settings.world,
    font: font ?? menu.settings.font,
    colors: { primary: primary ?? menu.settings.colors.primary, accent: accent ?? menu.settings.colors.accent },
  }

  return <MenuPage menu={{ ...menu, settings }} lang={lang} />
}
