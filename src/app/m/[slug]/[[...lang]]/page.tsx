import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { after } from 'next/server'
import { MenuPage } from '@/components/menu/menu-page'
import { menuView } from '@/components/menu/model'
import { menuDict } from '@/lib/menu-i18n'
import { menuDescription, menuHref, menuLanguages } from '@/lib/menu-seo'
import { menuFonts, menuWorlds } from '@/lib/menu-types'
import { pixelApi, visitorIp } from '@/lib/pixel-api'
import { isRobot } from '@/lib/robots'
import { getPublicMenu, resolveMenuRequest } from './resolve'

// Always fresh: a new price or a sold-out dish shows immediately, and views are counted.
export const dynamic = 'force-dynamic'

const locales = { fr: 'fr_DZ', en: 'en_US', ar: 'ar_DZ' }

export async function generateViewport({ params }: PageProps<'/m/[slug]/[[...lang]]'>): Promise<Viewport> {
  const menu = await getPublicMenu((await params).slug)
  return { themeColor: menu?.settings.colors.primary ?? '#0b0b10', viewportFit: 'cover' }
}

export async function generateMetadata({ params }: PageProps<'/m/[slug]/[[...lang]]'>): Promise<Metadata> {
  const resolved = await resolveMenuRequest(await params)
  if (!resolved) return {}
  const { menu, lang } = resolved
  const { settings, sections } = menuView(menu, lang)
  const title = `${settings.name} · ${menuDict(lang).prices}`
  const description = menuDescription(settings.name, sections, lang)
  const url = menuHref(menu, lang)
  // The logo's id in the address, so a new logo is fetched again by the apps that keep previews.
  const version = menu.media.logo?.match(/([\w-]{8})[\w-]*\.webp/)?.[1] ?? '1'
  const picture = { url: `${menu.url}/og.jpg?v=${version}`, width: 1200, height: 630, type: 'image/jpeg', alt: settings.name }
  const icon = `/m/${menu.username}/icon.png?v=${version}`
  return {
    metadataBase: new URL(menu.url),
    title,
    description,
    applicationName: settings.name,
    alternates: { canonical: url, languages: menuLanguages(menu), types: { 'text/markdown': `${menu.url}/menu.md?lang=${lang}` } },
    openGraph: {
      type: 'website',
      siteName: settings.name,
      title,
      description,
      url,
      locale: locales[lang],
      alternateLocale: menu.langs.filter((other) => other !== lang).map((other) => locales[other]),
      images: menu.media.logo ? [picture] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description, images: menu.media.logo ? [picture] : undefined },
    icons: menu.media.logo ? { icon: { url: icon, type: 'image/png', sizes: '192x192' }, apple: icon } : undefined,
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    formatDetection: { telephone: false },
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
  // `?demo=1`: the menu shown on the site's own Menu digital page.
  if (!world && !font && !primary && !accent && !query.demo && !isRobot((await headers()).get('user-agent'))) {
    const clientIp = await visitorIp()
    // Counted after the response is sent so it never slows the page down; a failure is ignored.
    after(() => pixelApi(`/v1/public/menus/${menu.username}/view`, { method: 'POST', cache: 'no-store', clientIp }).catch(() => undefined))
  }
  const settings = {
    ...menu.settings,
    world: world ?? menu.settings.world,
    font: font ?? menu.settings.font,
    colors: { primary: primary ?? menu.settings.colors.primary, accent: accent ?? menu.settings.colors.accent },
  }

  return <MenuPage menu={{ ...menu, settings }} lang={lang} />
}
