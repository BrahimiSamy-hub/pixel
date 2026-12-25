'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import styles from './card-page.module.css'

/** The name and the main button, back at the top once the header has scrolled away. */
export function SaveBar({ children }: { children: ReactNode }) {
  const mark = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!mark.current) return
    const observer = new IntersectionObserver(([entry]) => entry && setShown(!entry.isIntersecting && entry.boundingClientRect.top < 0))
    observer.observe(mark.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <span ref={mark} aria-hidden className={styles.mark} />
      <div className={styles.bar} data-shown={shown || undefined} inert={!shown}>
        {children}
      </div>
    </>
  )
}
