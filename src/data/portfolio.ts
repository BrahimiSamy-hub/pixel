// Portfolio taxonomy. The pieces themselves live in the Pixel API (dashboard: Contenu →
// Réalisations), loaded by lib/content.ts; images come with their sizes for next/image.
import type { StaticImageData } from 'next/image'

/** The Pixel services, in the mobile app's order: the gallery filters by service, then by kind of work. */
export const portfolioCategories = ['creative', 'photo', 'dev', 'events', 'enseigne'] as const
export type PortfolioCategory = (typeof portfolioCategories)[number]

export const portfolioSubs = ['logo', 'businessCard', 'flyer', 'poster', 'banner', 'certificate', 'fridge', 'mural', 'menu', 'packaging', 'rollup', 'stickers', 'canvas', 'social', 'studio', 'product', 'food', 'wedding', 'web', 'qrmenu', 'desk', 'tshirt', 'trifold', 'reels', 'trailer', 'cinema', 'ad', 'signs'] as const
export type PortfolioSub = (typeof portfolioSubs)[number]

type Base = { id: string; category: PortfolioCategory; sub: PortfolioSub }
export type PortfolioItem =
  | (Base & { type: 'image'; image: StaticImageData })
  | (Base & { type: 'website'; title: string; image: StaticImageData; url: string })
  | (Base & { type: 'video'; title: string; youtubeId: string })
  /** Sign mockup; `pair` images hold the unlit (left) and lit (right) views side by side. */
  | (Base & { type: 'sign'; title: string; image: StaticImageData; pair: boolean })

export function isPortfolioCategory(value: string): value is PortfolioCategory {
  return (portfolioCategories as readonly string[]).includes(value)
}
