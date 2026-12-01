import type { StaticImageData } from 'next/image'
import type { ServiceId } from '@/lib/studios'

/**
 * The team on the About page, from the Pixel API (lib/content.ts). `service` colours the tile
 * (none: Pixel orange); without a photo the tile shows the initials; `studio` shows the city.
 */
export type TeamMember = {
  name: string
  /** In the page language (managed in the dashboard: Contenu → Équipe). */
  role: string
  service?: ServiceId
  studio?: 'algiers' | 'batna'
  photo?: StaticImageData
  /** Profile URLs, shown as icons under the name (only the ones filled in). */
  links?: TeamLinks
}

export const teamLinkKeys = ['linkedin', 'github', 'behance', 'wasla'] as const
export type TeamLinks = Partial<Record<(typeof teamLinkKeys)[number], string>>

/** First letters of the first and last words: "Mohamed Salah Bouzidi" → "MB". */
export const initials = (name: string) => {
  const words = name.split(' ')
  return `${words[0]?.[0] ?? ''}${words.length > 1 ? words[words.length - 1]![0] : ''}`
}
