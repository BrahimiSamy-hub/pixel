'use server'

import { z } from 'zod'
import { formOriginSchema, withSiteHost } from '@/lib/form-origin'
import { pixelApi, visitorIp } from '@/lib/pixel-api'

/** A service page's quote request (components/quote/quote-form.tsx), sent to the ERP inbox. */
const leadSchema = z.object({
  service: z.string().trim().max(40),
  lang: z.enum(['fr', 'en', 'ar']),
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(8).max(40),
  message: z.string().trim().min(10).max(5000),
  origin: formOriginSchema.optional().catch(undefined),
})
export type LeadPayload = z.input<typeof leadSchema>

/**
 * Stores the request in the Pixel ERP ("Demandes") and returns its reference (DEM-00012), or null
 * when it could not be saved: the form then asks the visitor to try again.
 */
export async function sendLead(payload: LeadPayload): Promise<{ reference: string | null }> {
  const parsed = leadSchema.safeParse(payload)
  if (!parsed.success) return { reference: null }
  const { name, phone, origin, ...rest } = parsed.data
  try {
    return await pixelApi<{ reference: string | null }>('/v1/public/leads', {
      method: 'POST',
      cache: 'no-store',
      clientIp: await visitorIp(),
      body: JSON.stringify({
        source: 'WEBSITE',
        kind: 'QUOTE',
        ...rest,
        contact: { name, phone },
        origin: await withSiteHost(origin),
      }),
    })
  } catch (error) {
    console.error('sendLead failed', error)
    return { reference: null }
  }
}
