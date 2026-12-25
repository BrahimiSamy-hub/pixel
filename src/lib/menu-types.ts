// Types of a digital menu as served by the Pixel API (pixelErp_Backend,
// src/features/menus/lib/menu-schema.ts). Type-only copy: validation happens in the API.
import type { CardLang, SocialPlatform } from './card-types'

export const menuWorlds = ['braise', 'comptoir', 'vitrine', 'maison', 'rapido', 'ardoise', 'bois', 'cacao', 'tasse', 'mandala', 'soleil', 'festin', 'labyrinthe', 'prestige', 'piment', 'scene'] as const
export type MenuWorld = (typeof menuWorlds)[number]
/** Lettering styles; `auto` = the world's own. */
export const menuFonts = ['auto', 'impact', 'comic', 'street', 'candy', 'script', 'retro', 'deco', 'classic', 'ticket', 'poster', 'geo', 'brush', 'round', 'modern', 'elegant'] as const
export type MenuFont = (typeof menuFonts)[number]
export type ItemTag = 'popular' | 'new' | 'spicy' | 'vegetarian' | 'chef'

/** One text per language; at least one is filled. */
export type Localized = Partial<Record<CardLang, string>>

/** `cutout`: transparent background, so the dish can float instead of being framed. */
export type MenuImage = { id: string; url: string; thumb: string; width: number; height: number; cutout: boolean }

export type MenuItem = {
  id: string
  name: Localized
  description: Localized | null
  /** Whole dinars; null = on request, unless there are `variants` (sizes). */
  price: number | null
  variants: { label: string; price: number }[]
  tags: ItemTag[]
  featured: boolean
  /** False = sold out. */
  available: boolean
  image: MenuImage | null
}

export type MenuCategory = {
  id: string
  /** EXTRAS = supplements, sauces…: a compact price box. */
  kind: 'DISHES' | 'EXTRAS'
  name: Localized
  description: Localized | null
  image: MenuImage | null
  items: MenuItem[]
}

/** GET /v1/public/menus/:username */
export type PublicMenu = {
  username: string
  url: string
  /** The same business's card page, when it has one. */
  cardUrl?: string | null
  settings: {
    name: string
    tagline?: string
    /** The tagline in the other languages. */
    taglines?: Localized
    phones: { label?: string; number: string }[]
    whatsapp?: string
    socials: { platform: SocialPlatform; url: string }[]
    address?: string
    mapsUrl?: string
    /** Google's "write a review" link. */
    reviewUrl?: string
    hours?: string
    world: MenuWorld
    font: MenuFont
    colors: { primary: string; accent: string }
    defaultLang: CardLang
  }
  media: { logo: string | null; cover: string | null; logoSize?: { width: number; height: number } | null; coverSize?: { width: number; height: number } | null }
  updatedAt?: string
  /** Languages the dishes are written in. */
  langs: CardLang[]
  categories: MenuCategory[]
}
