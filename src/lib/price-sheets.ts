import 'server-only'
import { cache } from 'react'
import { applyPriceSheets, type PriceSheets } from '@/shared/catalog/sheets'
import { pixelApi } from './pixel-api'

export type PublishedPrices = { sheets: PriceSheets; version: string }

/**
 * Prices published from the ERP dashboard (Tarifs). Also applied here, on the server, so pages
 * that print prices (JSON-LD, "from" prices) use them. Pass the result to <PriceSheets> around a
 * quote builder so the browser applies them too. If the API is down, the catalog's own values
 * (or the last ones applied) stay.
 */
export const getPriceSheets = cache(async (): Promise<PublishedPrices> => {
  try {
    const prices = await pixelApi<PublishedPrices>('/v1/public/price-sheets', {
      next: { revalidate: 300, tags: ['price-sheets'] },
    })
    applyPriceSheets(prices.sheets, prices.version)
    return prices
  } catch (error) {
    console.error('Price sheets unavailable, using the catalog defaults', error)
    return { sheets: {}, version: '' }
  }
})
