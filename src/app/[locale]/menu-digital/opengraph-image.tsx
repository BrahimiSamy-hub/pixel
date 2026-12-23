import { brandOgImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Menu digital par Pixel'

export default function Image() {
  return brandOgImage({ title: 'Menu digital', kicker: 'QR code menus for restaurants' })
}
