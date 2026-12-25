// Types of a Pixel Card as served by the Pixel API (pixelErp_Backend,
// src/features/cards/lib/card-schema.ts). Type-only copy: validation happens in the API.
// The mobile app has the same copy in Pixel_MobileApp/src/lib/types.ts.

export const cardLangs = ['fr', 'en', 'ar'] as const
export type CardLang = (typeof cardLangs)[number]

/** Every card has the same layout: the theme is only kept for app versions already in the stores. */
export const cardThemes = ['aurora', 'minimal', 'bold', 'card', 'elegant'] as const
export type CardTheme = (typeof cardThemes)[number]

export const cardFonts = ['modern', 'round', 'geo', 'elegant', 'classic', 'poster'] as const
export type CardFont = (typeof cardFonts)[number]
export const iconShapes = ['circle', 'rounded', 'plain'] as const
export type IconShape = (typeof iconShapes)[number]
/** `brand`: each network's own colour. `client`: the card's main colour. */
export const iconColors = ['brand', 'client'] as const
export type IconColor = (typeof iconColors)[number]

export const socialPlatforms = [
  'instagram',
  'facebook',
  'tiktok',
  'linkedin',
  'x',
  'youtube',
  'snapchat',
  'telegram',
  'threads',
  'pinterest',
  'behance',
  'github',
] as const
export type SocialPlatform = (typeof socialPlatforms)[number]

export type CardData = {
  displayName: string
  title?: string
  company?: string
  bio?: string
  logoId?: string
  avatarId?: string
  coverId?: string
  phones: { label?: string; number: string }[]
  emails: { label?: string; address: string }[]
  whatsapp?: string
  website?: string
  address?: string
  mapsUrl?: string
  socials: { platform: SocialPlatform; url: string }[]
  links: { label: string; url: string }[]
  theme: CardTheme
  colors: { primary: string; accent: string }
  defaultLang: CardLang
  font: CardFont
  iconShape: IconShape
  iconColor: IconColor
  /** Exact position, read by the API from `mapsUrl`. */
  mapPoint?: { lat: number; lng: number }
}

/** Absolute image URLs (the API's file server). */
export type CardMedia = { logo?: string; avatar?: string; cover?: string }

/** GET /v1/public/cards/:username */
export type PublicCard = {
  username: string
  /** Canonical page URL, also what the printed QR code holds. */
  url: string
  card: CardData
  media: CardMedia
  /** The same business's menu page, while visitors can open it. */
  menuUrl?: string | null
  /** Path on the API, e.g. /v1/public/cards/<username>/vcard */
  vcardUrl: string
}
