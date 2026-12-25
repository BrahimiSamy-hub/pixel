import { brandOgImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Caisse POS par Pixel'

export default function Image() {
  return brandOgImage({ title: 'Caisse POS', kicker: 'Restaurants & fast food' })
}
