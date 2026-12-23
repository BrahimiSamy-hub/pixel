import { logoPicture } from '@/lib/menu-picture'
import { getPublicMenu } from '../[[...lang]]/resolve'

/** The logo as a square icon, for the browser tab and the phone's home screen. */
export async function GET(_request: Request, { params }: RouteContext<'/m/[slug]/icon.png'>) {
  const menu = await getPublicMenu((await params).slug)
  const picture = menu && (await logoPicture(menu, { width: 192, height: 192, fill: 0.84, format: 'png' }))
  if (!picture) return new Response(null, { status: 404 })
  // The page asks for it with the logo's id in the address: a new logo is a new address.
  return new Response(new Uint8Array(picture), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=604800' } })
}
