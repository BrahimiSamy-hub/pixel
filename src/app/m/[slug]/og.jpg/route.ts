import { logoPicture } from '@/lib/menu-picture'
import { getPublicMenu } from '../[[...lang]]/resolve'

/** The picture a shared link shows: the logo, 1200 × 630. */
export async function GET(_request: Request, { params }: RouteContext<'/m/[slug]/og.jpg'>) {
  const menu = await getPublicMenu((await params).slug)
  const picture = menu && (await logoPicture(menu, { width: 1200, height: 630, fill: 0.76, format: 'jpeg' }))
  if (!picture) return new Response(null, { status: 404 })
  // The page asks for it with the logo's id in the address: a new logo is a new address.
  return new Response(new Uint8Array(picture), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=604800' } })
}
