import type { StudioKey } from '@/lib/studios'

/**
 * Reviews now live in the Pixel API (dashboard: Contenu → Avis), loaded by lib/content.ts.
 * Real Google reviews of Pixel Creative Agency (Google Maps, copied November 2026), quoted word for
 * word in their original language. Left out: the owner's own review, reviews without text, an
 * emoji-only one, one only visible as Google's translation, and one negative review from 2023.
 * Names are shortened to first name + initial. `studio` only when the review names the service.
 * `home` marks the three shown on the home page; the first one is the featured quote.
 */
export type Review = {
  key: string
  name: string
  year: number
  text: string
  studio?: StudioKey
  home?: boolean
}


/** First letters of the first name and of the initial: "Walid Y." → "WY". */
export const reviewInitials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
