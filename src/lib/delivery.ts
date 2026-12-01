import 'server-only'
import { cache } from 'react'
import type { Locale } from '@/i18n/routing'
import { pixelApi } from './pixel-api'
import type { Wilaya } from './wilayas'

type ApiRate = { code: string; name: { fr: string; en: string; ar: string }; homeFee: number | null; deskFee: number | null }

/** Wilayas Pixel delivers to, with their fees, in the page language. Empty if the API is down. */
export const getWilayas = cache(async (locale: Locale): Promise<Wilaya[]> => {
  try {
    const rates = await pixelApi<ApiRate[]>('/v1/public/delivery-rates', {
      next: { revalidate: 300, tags: ['delivery-rates'] },
    })
    return rates.map((rate) => ({
      id: Number(rate.code),
      name: rate.name[locale] || rate.name.fr,
      deliveryMethods: { home: rate.homeFee, desk: rate.deskFee },
    }))
  } catch (error) {
    console.error('Delivery rates unavailable', error)
    return []
  }
})
