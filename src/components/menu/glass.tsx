'use client'

import { useEffect, useRef } from 'react'
import styles from './glass.module.css'

/** How far in from the edge the glass is curved, and how far it bends what is behind, in pixels. */
const BEVEL = 20
const BEND = 34

/**
 * Which way each point of a pill-shaped lens looks: red is left to right, green top to bottom,
 * and the middle grey means straight through. Read by feDisplacementMap.
 */
function lensMap(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) return null
  const image = context.createImageData(width, height)
  const radius = height / 2
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // From the pill's spine to this point.
      const dx = x + 0.5 - Math.min(Math.max(x + 0.5, radius), width - radius)
      const dy = y + 0.5 - radius
      const distance = Math.hypot(dx, dy)
      const edge = Math.min(1, Math.max(0, 1 - (radius - distance) / BEVEL))
      const slope = 1 - Math.sqrt(1 - edge * edge)
      const at = (y * width + x) * 4
      image.data[at] = 127.5 - (distance && dx / distance) * slope * 127.5
      image.data[at + 1] = 127.5 - (distance && dy / distance) * slope * 127.5
      image.data[at + 2] = 127.5
      image.data[at + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)
  return canvas.toDataURL()
}

/**
 * Fills its positioned parent with a sheet of liquid glass. Browsers built on Chromium really bend
 * the page behind its edges; Safari cannot do that to a live page and gets a bright, thick rim instead.
 */
export function Glass() {
  const lens = useRef<HTMLSpanElement>(null)
  const map = useRef<SVGFEImageElement>(null)

  useEffect(() => {
    const sheet = lens.current
    // Safari claims to support this filter, then draws nothing: only the browser's name tells.
    if (!sheet || !/Chrome\/\d/.test(navigator.userAgent)) return
    let size = ''
    const observer = new ResizeObserver(() => {
      const width = Math.round(sheet.offsetWidth)
      const height = Math.round(sheet.offsetHeight)
      if (!width || !height || size === `${width}x${height}`) return
      size = `${width}x${height}`
      const url = lensMap(width, height)
      if (!url || !map.current) return
      map.current.setAttribute('href', url)
      map.current.setAttribute('width', String(width))
      map.current.setAttribute('height', String(height))
      sheet.dataset.bends = 'true'
    })
    observer.observe(sheet)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <svg className={styles.defs} width="0" height="0" aria-hidden>
        <filter id="menu-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="soft" />
          <feImage ref={map} x="0" y="0" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="soft" in2="map" scale={BEND * 2} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <span ref={lens} className={styles.lens} aria-hidden />
      <span className={styles.rim} aria-hidden />
    </>
  )
}
