import { brandOgImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Générateur de QR code gratuit par Pixel'

export default function Image() {
  return brandOgImage({ title: 'QR code gratuit', kicker: 'Link, WhatsApp, Wi-Fi' })
}
