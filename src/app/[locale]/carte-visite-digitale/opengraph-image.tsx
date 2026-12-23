import { brandOgImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Carte de visite digitale par Pixel'

export default function Image() {
  return brandOgImage({ title: 'Carte de visite digitale', kicker: 'NFC & QR code' })
}
