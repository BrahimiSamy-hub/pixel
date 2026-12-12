import { site } from './site'

/** Pixel's email and phone, as set in the ERP dashboard (Contenu → Contact). One number for calls and WhatsApp. */
export type Contact = {
  email: string
  phone: { display: string; href: string; e164: string }
  whatsapp: { display: string; href: string; e164: string }
}

/** '0770 69 69 82' → '+213770696982'. */
function toE164(display: string) {
  const digits = display.replace(/\D/g, '')
  if (digits.startsWith('213')) return `+${digits}`
  return `+213${digits.replace(/^0/, '')}`
}

export function contactFrom(email: string, phone: string): Contact {
  const e164 = toE164(phone)
  return {
    email,
    phone: { display: phone, href: `tel:${e164}`, e164 },
    whatsapp: { display: phone, href: `https://wa.me/${e164.slice(1)}`, e164 },
  }
}

/** Used until the API answers (and if it is down). */
export const defaultContact = contactFrom(site.email, site.phone.display)
