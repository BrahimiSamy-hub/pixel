import { z } from 'zod'

/** What `formOrigin()` (lib/web-stats.ts) sends with a form, checked on the server. */
export const formOriginSchema = z.object({
  page: z.string().min(1).max(300),
  fromPage: z.string().max(300).optional(),
  referrer: z.string().max(500).optional(),
  utmSource: z.string().max(80).optional(),
  known: z.boolean(),
})

/** Adds the site's own host, so that arriving from one of our pages is not counted as a source. */
export async function withSiteHost<T extends object>(origin: T | undefined) {
  if (!origin) return undefined
  const { headers } = await import('next/headers')
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  return { ...origin, siteHost: host?.split(':')[0] }
}

/** The same from a hidden field; a missing or broken value never blocks the message. */
export function parseFormOrigin(value: FormDataEntryValue | null) {
  try {
    return formOriginSchema.safeParse(JSON.parse(String(value))).data
  } catch {
    return undefined
  }
}
