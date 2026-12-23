import 'server-only'
import sharp from 'sharp'
import { printLook } from '@/components/menu/print/looks'
import { hexToRgb } from './color'
import type { PublicMenu } from './menu-types'

/** The restaurant's logo centred on its own colour: what a shared link and the browser tab show. */
export async function logoPicture({ settings, media }: PublicMenu, { width, height, fill, format }: { width: number; height: number; /** Share of the picture the logo may take. */ fill: number; format: 'jpeg' | 'png' }): Promise<Buffer | null> {
  if (!media.logo) return null
  const response = await fetch(media.logo, { cache: 'force-cache' })
  if (!response.ok) return null
  const logo = await sharp(Buffer.from(await response.arrayBuffer()))
    .trim()
    .resize(Math.round(width * fill), Math.round(height * fill), { fit: 'inside' })
    .png()
    .toBuffer()
  const [r, g, b] = hexToRgb(printLook(settings.world, settings.colors.primary, settings.colors.accent).tile)
  const picture = sharp({ create: { width, height, channels: 3, background: { r, g, b } } }).composite([{ input: logo, gravity: 'centre' }])
  return format === 'png' ? picture.png({ compressionLevel: 9 }).toBuffer() : picture.jpeg({ quality: 88, mozjpeg: true }).toBuffer()
}
