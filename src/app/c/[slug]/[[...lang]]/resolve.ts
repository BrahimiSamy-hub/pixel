import { cache } from 'react'
import { cardLangs, type CardLang, type PublicCard } from '@/lib/card-types'
import { PixelApiError, pixelApi } from '@/lib/pixel-api'

/** One API call per request, shared by metadata, viewport and the page. Null = no such page. */
export const getPublicCard = cache(async (slug: string): Promise<PublicCard | null> => {
  try {
    return await pixelApi<PublicCard>(`/v1/public/cards/${encodeURIComponent(slug)}`, { cache: 'no-store' })
  } catch (error) {
    if (error instanceof PixelApiError && (error.status === 404 || error.status === 400)) return null
    throw error
  }
})

/** `/c/<slug>` uses the client's default language; `/c/<slug>/<fr|en|ar>` forces one. */
export async function resolveCardRequest({ slug, lang }: { slug: string; lang?: string[] }) {
  if (lang && (lang.length > 1 || !cardLangs.includes(lang[0] as CardLang))) return null
  const card = await getPublicCard(slug)
  if (!card) return null
  return { card, lang: (lang?.[0] as CardLang | undefined) ?? card.card.defaultLang }
}
