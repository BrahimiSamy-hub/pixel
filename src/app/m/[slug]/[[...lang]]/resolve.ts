import { cookies, headers } from 'next/headers'
import { cache } from 'react'
import { cardLangs, type CardLang } from '@/lib/card-types'
import { LANG_COOKIE, visitorLang } from '@/lib/menu-lang'
import type { PublicMenu } from '@/lib/menu-types'
import { PixelApiError, pixelApi } from '@/lib/pixel-api'

/** One API call per request, shared by metadata, viewport and the page. Null = no such menu. */
export const getPublicMenu = cache(async (slug: string): Promise<PublicMenu | null> => {
  try {
    return await pixelApi<PublicMenu>(`/v1/public/menus/${encodeURIComponent(slug)}`, { cache: 'no-store' })
  } catch (error) {
    if (error instanceof PixelApiError && (error.status === 404 || error.status === 400)) return null
    throw error
  }
})

/** `/m/<slug>`, the QR code's address, opens in the visitor's language; `/m/<slug>/<fr|en|ar>` forces one. */
export async function resolveMenuRequest({ slug, lang }: { slug: string; lang?: string[] }) {
  if (lang && (lang.length > 1 || !cardLangs.includes(lang[0] as CardLang))) return null
  const menu = await getPublicMenu(slug)
  if (!menu) return null
  if (lang) return { menu, lang: lang[0] as CardLang }
  const [kept, asked] = [await cookies(), await headers()]
  return { menu, lang: visitorLang(menu.langs, menu.settings.defaultLang, kept.get(LANG_COOKIE)?.value, asked.get('accept-language')) }
}
