// SHARED CATALOG: source of truth lives in the website repo (pixel/src/shared/catalog).
// The mobile app gets a copy with `npm run sync:catalog`; edit here, never in the app copy.
/**
 * Price sheets published from the ERP dashboard (Tarifs), one per service. GET
 * /v1/public/price-sheets returns `{ sheets: PriceSheets }`; applying them replaces the defaults
 * written in each catalog file, so every pricing function uses the published prices.
 */
import { applyCreativeSheet, type CreativeSheet } from './creative'
import { applyDevSheet, type DevSheet } from './dev'
import { applyEnseigneSheet, type EnseigneSheet } from './enseigne'
import { applyEventsSheet, type EventsSheet } from './events'
import { applySoundsSheet, type SoundsSheet } from './sounds'
import { applyTapiniSheet, type TapiniSheet } from './tapini'

export const priceSheetServices = ['creative', 'enseigne', 'events', 'dev', 'sounds', 'tapini'] as const
export type PriceSheetService = (typeof priceSheetServices)[number]

export type PriceSheets = Partial<{
  creative: CreativeSheet
  enseigne: EnseigneSheet
  events: EventsSheet
  dev: DevSheet
  sounds: SoundsSheet
  tapini: TapiniSheet
}>

let applied: string | null = null

/** Idempotent: the same sheets applied twice (every render) cost one comparison. */
export function applyPriceSheets(sheets: PriceSheets | null | undefined, version?: string) {
  if (!sheets) return
  if (version && version === applied) return
  applyCreativeSheet(sheets.creative)
  applyEnseigneSheet(sheets.enseigne)
  applyEventsSheet(sheets.events)
  applyDevSheet(sheets.dev)
  applySoundsSheet(sheets.sounds)
  applyTapiniSheet(sheets.tapini)
  if (version) applied = version
}
