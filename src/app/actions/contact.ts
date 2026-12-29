'use server'

import { z } from 'zod'
import { getLocale } from 'next-intl/server'
import { parseFormOrigin, withSiteHost } from '@/lib/form-origin'
import { pixelApi, visitorIp } from '@/lib/pixel-api'
import { algerianPhone, fieldErrorsOf, formValues, type FormState } from '@/lib/validation'

const contactFields = ['name', 'phone', 'message'] as const
export type ContactField = (typeof contactFields)[number]

const contactSchema = z.object({
  name: z.string().trim().min(2, 'nameMin').max(100, 'nameMin'),
  phone: algerianPhone,
  message: z.string().trim().min(10, 'messageMin').max(500, 'messageMax'),
})

/** The contact form lands in the ERP inbox ("Demandes"), like the quote builders. */
async function postContact(payload: { name: string; phone: string; message: string; lang: string; origin: ReturnType<typeof parseFormOrigin> }) {
  await pixelApi('/v1/public/leads', {
    method: 'POST',
    cache: 'no-store',
    clientIp: await visitorIp(),
    body: JSON.stringify({
      source: 'WEBSITE',
      kind: 'CONTACT',
      lang: payload.lang,
      contact: { name: payload.name, phone: payload.phone },
      message: payload.message,
      origin: await withSiteHost(payload.origin),
    }),
  })
}

// Bots fill every field; humans never see the "company" input.
function isSpam(formData: FormData) {
  return Boolean(formData.get('company'))
}

export async function sendContact(_prev: FormState<ContactField>, formData: FormData): Promise<FormState<ContactField>> {
  const values = formValues(formData, contactFields)
  if (isSpam(formData)) return { status: 'success' }

  const parsed = contactSchema.safeParse(values)
  if (!parsed.success) return { status: 'error', fieldErrors: fieldErrorsOf<ContactField>(parsed.error), values }

  const { name, phone, message } = parsed.data
  try {
    await postContact({ name, phone, message, lang: await getLocale(), origin: parseFormOrigin(formData.get('origin')) })
    return { status: 'success' }
  } catch (error) {
    console.error('sendContact failed', error)
    return { status: 'error', values }
  }
}
