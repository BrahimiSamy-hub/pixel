import { cache } from 'react'
import { cardLangs, type CardLang } from '@/lib/card-types'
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

/** `/m/<slug>` uses the menu's own language; `/m/<slug>/<fr|en|ar>` forces one. */
export async function resolveMenuRequest({ slug, lang }: { slug: string; lang?: string[] }) {
  if (lang && (lang.length > 1 || !cardLangs.includes(lang[0] as CardLang))) return null
  const menu = await getPublicMenu(slug)
  if (!menu) return null
  return { menu, lang: (lang?.[0] as CardLang | undefined) ?? menu.settings.defaultLang }
}
