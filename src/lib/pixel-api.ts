import 'server-only'

/**
 * The Pixel API (pixelErp_Backend): cards, and later the shop, leads and content.
 * Called from the server only, so its address never has to be public. Responses use the
 * envelope `{ success, message, data }`.
 */
export const PIXEL_API_URL = (process.env.PIXEL_API_URL ?? 'http://localhost:4000').replace(/\/+$/, '')

/**
 * Shared secret with the API (its WEBSITE_API_KEY). With it, the API trusts the visitor IP this
 * server forwards, so public rate limits count visitors instead of this server.
 */
const PIXEL_API_KEY = process.env.PIXEL_API_KEY

/** The visitor's address as seen by this server (first X-Forwarded-For hop). */
export async function visitorIp(): Promise<string | undefined> {
  const { headers } = await import('next/headers')
  const h = await headers()
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || undefined
}

export class PixelApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
  }
}

type Envelope<T> = { success: boolean; message: string; data: T }

/** GET/POST to the API and unwrap `data`. `next` options pass through (ISR tags, revalidate). */
export async function pixelApi<T>(
  path: string,
  init: RequestInit & { next?: NextFetchRequestConfig; clientIp?: string } = {},
): Promise<T> {
  const { clientIp, ...rest } = init
  const response = await fetch(`${PIXEL_API_URL}${path}`, {
    ...rest,
    headers: {
      Accept: 'application/json',
      ...(rest.body ? { 'Content-Type': 'application/json' } : {}),
      ...(PIXEL_API_KEY && { 'x-pixel-site-key': PIXEL_API_KEY }),
      ...(PIXEL_API_KEY && clientIp && { 'x-client-ip': clientIp }),
      ...rest.headers,
    },
  })
  const body = (await response.json().catch(() => null)) as Envelope<T> | null
  if (!response.ok || !body) throw new PixelApiError(response.status, body?.message ?? `Pixel API ${response.status}`)
  return body.data
}

/** Absolute URL of an API path (for links the browser follows, like the vCard). */
export const pixelApiUrl = (path: string) => `${PIXEL_API_URL}${path}`
