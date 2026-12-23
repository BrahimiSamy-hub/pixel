/** What a QR code must contain for a phone to open a link, a WhatsApp chat or a Wi-Fi network. */

export function linkText(value: string): string {
  const link = value.trim()
  if (!link) return ''
  return /^[a-z][a-z0-9+.-]*:/i.test(link) ? link : `https://${link}`
}

/** Algerian numbers may be typed as 0770…; WhatsApp wants 213770…. */
export function whatsappText(phone: string, message: string): string {
  const typed = phone.replace(/[^\d+]/g, '')
  const digits = typed.replace(/^(\+|00)/, '').replace(/\+/g, '')
  const number = /^0[5-7]\d{8}$/.test(typed) ? `213${typed.slice(1)}` : digits
  if (number.length < 8) return ''
  return `https://wa.me/${number}${message.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''}`
}

const escaped = (value: string) => value.replace(/([\\;,":])/g, '\\$1')

export function wifiText(name: string, password: string): string {
  if (!name) return ''
  return password ? `WIFI:T:WPA;S:${escaped(name)};P:${escaped(password)};;` : `WIFI:T:nopass;S:${escaped(name)};;`
}
