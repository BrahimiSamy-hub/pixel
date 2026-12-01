/**
 * Writes the catalog's current prices and offers (src/shared/catalog) as the API's price-sheet
 * templates: the starting values of the dashboard's "Tarifs" and the shape every published
 * sheet must keep. Run after changing a catalog file's structure (new offer, new field):
 *
 *   npx tsx scripts/export-price-sheets.ts
 */
import { writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as creative from '../src/shared/catalog/creative'
import * as dev from '../src/shared/catalog/dev'
import * as enseigne from '../src/shared/catalog/enseigne'
import * as events from '../src/shared/catalog/events'
import * as sounds from '../src/shared/catalog/sounds'
import * as tapini from '../src/shared/catalog/tapini'

const pick = (mod: Record<string, unknown>, keys: readonly string[]) => Object.fromEntries(keys.map((key) => [key, mod[key]]))

const templates = {
  creative: pick(creative, creative.creativeSheetKeys),
  enseigne: {
    ...pick(enseigne, enseigne.enseigneSheetKeys),
    // Colour charts stay in the code (see applyEnseigneSheet).
    materials: enseigne.materials.map((material) => {
      const copy: Partial<typeof material> = { ...material }
      delete copy.charts
      return copy
    }),
  },
  events: pick(events, events.eventsSheetKeys),
  dev: pick(dev, dev.devSheetKeys),
  sounds: pick(sounds, sounds.soundsSheetKeys),
  tapini: pick(tapini, tapini.tapiniSheetKeys),
}

const here = path.dirname(fileURLToPath(import.meta.url))
const target = path.resolve(here, '../../pixelErp_Backend/src/features/site/lib/price-sheet-templates.json')
writeFileSync(target, `${JSON.stringify(templates, null, 2)}\n`)
console.log(`Wrote ${target}`)
