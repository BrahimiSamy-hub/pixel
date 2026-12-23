'use client'

import { useState } from 'react'

/** Prints once every picture and font is there: a missing logo would only be noticed on paper. */
export function PrintButton({ label, busy }: { label: string; busy: string }) {
  const [waiting, setWaiting] = useState(false)
  const print = async () => {
    setWaiting(true)
    await Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode().catch(() => undefined))])
    setWaiting(false)
    window.print()
  }
  return (
    <button type="button" disabled={waiting} onClick={() => void print()}>
      {waiting ? busy : label}
    </button>
  )
}
