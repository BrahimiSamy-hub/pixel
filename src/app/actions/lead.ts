'use server'

import { z } from 'zod'
import { pixelApi, visitorIp } from '@/lib/pixel-api'

/** A quote builder's request (components/quote/kit.tsx `QuoteRequest`), sent to the ERP inbox. */
const leadSchema = z.object({
  service: z.string().trim().max(60),
  lang: z.enum(['fr', 'en', 'ar']),
  answers: z.array(z.object({ label: z.string().max(200), value: z.string().max(2000) })).max(80),
  lines: z
    .array(z.object({ label: z.string().max(300), detail: z.string().max(500).optional(), amount: z.number().nullable() }))
    .max(80),
  notes: z.string().max(5000).optional(),
  contact: z.object({
    name: z.string().max(120),
    phone: z.string().max(40),
    city: z.string().max(120),
    company: z.string().max(160),
    email: z.string().max(200),
    date: z.string().max(120),
    budget: z.string().max(120),
  }),
})
export type LeadPayload = z.input<typeof leadSchema>

/**
 * Stores the request in the Pixel ERP ("Demandes") and returns its reference (DEM-00012) for the
 * WhatsApp message. Never throws: if the API is down the visitor still reaches WhatsApp.
 */
export async function sendLead(payload: LeadPayload): Promise<{ reference: string | null }> {
  const parsed = leadSchema.safeParse(payload)
  if (!parsed.success) return { reference: null }
  const { contact, ...rest } = parsed.data
  try {
    return await pixelApi<{ reference: string | null }>('/v1/public/leads', {
      method: 'POST',
      cache: 'no-store',
      clientIp: await visitorIp(),
      body: JSON.stringify({
        source: 'WEBSITE',
        kind: 'QUOTE',
        ...rest,
        // The API refuses empty optional fields' bad formats, so empty strings are dropped.
        contact: Object.fromEntries(Object.entries(contact).filter(([, value]) => value.trim())),
      }),
    })
  } catch (error) {
    console.error('sendLead failed', error)
    return { reference: null }
  }
}
