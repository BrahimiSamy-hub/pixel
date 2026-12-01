import { timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'
import { z } from 'zod'

/**
 * Called by the Pixel API when the dashboard changes data this site caches (shop, delivery
 * rates, content, prices): drops those cache tags so the next visitor sees the change.
 * Same secret on both sides: REVALIDATE_SECRET here, WEBSITE_REVALIDATE_SECRET on the API.
 */
const bodySchema = z.object({ tags: z.array(z.string().min(1).max(64)).min(1).max(20) })

function authorized(given: string | null) {
  const expected = process.env.REVALIDATE_SECRET
  if (!expected || !given) return false
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  if (!authorized(request.headers.get('x-revalidate-secret'))) {
    return Response.json({ error: 'unauthorized' }, { status: 401 })
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: 'invalid_body' }, { status: 400 })
  // expire 0: the next request rebuilds with fresh data (a price change must not be served stale).
  for (const tag of parsed.data.tags) revalidateTag(tag, { expire: 0 })
  return Response.json({ revalidated: parsed.data.tags })
}
