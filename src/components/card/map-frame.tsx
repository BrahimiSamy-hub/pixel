'use client'

import { useEffect, useState } from 'react'
import styles from './card-page.module.css'

/**
 * The map is a picture here: it takes no touch, so it never traps the page's scroll. It starts
 * after the page has loaded, so the name and the picture never wait for Google.
 */
export function MapFrame({ src }: { src: string }) {
  const [ready, setReady] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const start = () => setReady(true)
    if (document.readyState === 'complete') {
      const timer = setTimeout(start)
      return () => clearTimeout(timer)
    }
    window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  if (!ready) return null
  return <iframe src={src} title="Google Maps" tabIndex={-1} aria-hidden className={styles.map} data-shown={shown || undefined} onLoad={() => setShown(true)} referrerPolicy="no-referrer-when-downgrade" />
}
