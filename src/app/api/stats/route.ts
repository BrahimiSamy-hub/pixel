import { after } from 'next/server'
import { pixelApi, visitorIp } from '@/lib/pixel-api'

const BOTS = /bot|crawl|spider|slurp|lighthouse|pagespeed|headless|preview|facebookexternalhit|whatsapp\/|curl|wget|python|axios|monitor/i
const MAX_BYTES = 4000

/**
 * Visit statistics from components/layout/web-stats.tsx, passed on to the Pixel API, which checks
 * the content. Always answers 204: a visitor never waits for, or sees, a statistics problem.
 */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 })
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? ''
  const origin = request.headers.get('origin')
  // Only pages of this site.
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return done
  if (BOTS.test(request.headers.get('user-agent') ?? 'bot')) return done

  const text = await request.text()
  if (text.length > MAX_BYTES) return done
  let message: Record<string, unknown>
  try {
    message = JSON.parse(text)
  } catch {
    return done
  }
  if (!message || typeof message !== 'object') return done
  if (message.type === 'view') message.siteHost = host.split(':')[0]

  const clientIp = await visitorIp()
  after(() =>
    pixelApi('/v1/public/web-stats', { method: 'POST', cache: 'no-store', clientIp, body: JSON.stringify(message) }).catch(() => undefined),
  )
  return done
}
