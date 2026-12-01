'use client'

import type { ReactNode } from 'react'
import { applyPriceSheets, type PriceSheets as Sheets } from '@/shared/catalog/sheets'

/**
 * Applies the prices published from the ERP before the builder below renders (parents render
 * before their children). Idempotent: the same version is applied once.
 */
export function PriceSheets({ sheets, version, children }: { sheets: Sheets; version: string; children: ReactNode }) {
  applyPriceSheets(sheets, version)
  return children
}
