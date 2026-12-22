'use client'

import { type MouseEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import styles from './category-nav.module.css'
import { Glass } from './glass'

type Item = { anchor: string; name: string }

/** The page counts as still once it has not scrolled for this long; a busy phone can skip a few frames. */
const SETTLED = 260

/**
 * The floating glass bar of links to the sections. One drop of colour marks the current
 * section and flows from link to link, following the scroll or a click.
 * Colours come from the world: --glass, --pill and --on-pill.
 */
export function CategoryNav({ items, label, className }: { items: Item[]; label: string; className?: string }) {
  const [current, setCurrent] = useState(items[0]?.anchor)
  const bar = useRef<HTMLElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const drop = useRef<HTMLSpanElement>(null)
  /** Set while the page travels to a clicked section: the sections passed on the way stay quiet. */
  const travelling = useRef(false)

  // Which section is being read: the last one whose top has passed under the bar.
  useEffect(() => {
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    const read = () => {
      frame = 0
      if (travelling.current || !bar.current) return
      const page = document.documentElement
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= page.scrollHeight - 4
      if (atEnd) return setCurrent(items.at(-1)?.anchor)
      const line = bar.current.getBoundingClientRect().bottom + window.innerHeight * 0.22
      let reached = items[0]?.anchor
      for (const { anchor } of items) {
        const section = document.getElementById(anchor)
        if (section && section.getBoundingClientRect().top <= line) reached = anchor
      }
      setCurrent(reached)
    }
    const settle = () => {
      clearTimeout(timer)
      timer = setTimeout(() => (travelling.current = false), SETTLED)
    }
    const onScroll = () => {
      if (travelling.current) settle()
      else frame ||= requestAnimationFrame(read)
    }
    // The visitor takes over before the page has arrived.
    const takeOver = () => {
      travelling.current = false
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', takeOver, { passive: true })
    window.addEventListener('touchmove', takeOver, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', takeOver)
      window.removeEventListener('touchmove', takeOver)
    }
  }, [items])

  // Soft edges only where there is more to see.
  const fade = useCallback(() => {
    const box = strip.current
    if (!box) return
    const hidden = Math.abs(box.scrollLeft)
    const rest = box.scrollWidth - box.clientWidth - hidden
    const rtl = getComputedStyle(box).direction === 'rtl'
    box.toggleAttribute('data-more-left', (rtl ? rest : hidden) > 4)
    box.toggleAttribute('data-more-right', (rtl ? hidden : rest) > 4)
  }, [])

  // Lays the drop over the current link. Its two ends move at different speeds, so it stretches.
  const place = useCallback(() => {
    const line = row.current
    const link = line?.querySelector<HTMLElement>('[aria-current]')
    if (!line || !link || !drop.current) return
    const left = link.offsetLeft
    const right = line.clientWidth - left - link.offsetWidth
    const before = parseFloat(drop.current.style.left)
    if (Math.abs(left - before) > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Lifts off the bar while it travels, like a lens held over it.
      drop.current.animate([{ scale: 1 }, { scale: '1.05 1.16', offset: 0.35 }, { scale: '0.99 0.96', offset: 0.8 }, { scale: 1 }], { duration: 560, easing: 'ease-out' })
    }
    drop.current.dataset.to = left < before ? 'left' : 'right'
    drop.current.style.left = `${left}px`
    drop.current.style.right = `${right}px`
  }, [])

  useLayoutEffect(() => {
    place()
    const box = strip.current
    const link = row.current?.querySelector<HTMLElement>('[aria-current]')
    if (!box || !link) return
    // Only the strip scrolls; scrollIntoView would also move the page.
    const offset = link.getBoundingClientRect().left - box.getBoundingClientRect().left
    const still = !box.dataset.ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    box.scrollBy({ left: offset - (box.clientWidth - link.offsetWidth) / 2, behavior: still ? 'instant' : 'smooth' })
  }, [current, place])

  // Late fonts and turning the phone change the widths.
  useEffect(() => {
    const box = strip.current
    if (!box || !row.current) return
    const observer = new ResizeObserver(() => {
      place()
      fade()
    })
    observer.observe(row.current)
    observer.observe(box)
    // The first placement must not be animated.
    const frame = requestAnimationFrame(() => (box.dataset.ready = 'true'))
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [place, fade])

  const go = (event: MouseEvent, anchor: string) => {
    const section = document.getElementById(anchor)
    if (!section || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setCurrent(anchor)
    // Kept in the address for sharing, without filling the back button with categories.
    window.history.replaceState(window.history.state, '', `#${anchor}`)
    section.tabIndex = -1
    section.focus({ preventScroll: true })
    const before = window.scrollY
    travelling.current = true
    section.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    // Already there: no scroll event will come to end the journey.
    setTimeout(() => {
      if (window.scrollY === before) travelling.current = false
    }, 1000)
  }

  return (
    <nav ref={bar} className={`${styles.bar} ${className ?? ''}`} aria-label={label}>
      <Glass />
      <div ref={strip} className={styles.strip} onScroll={fade}>
        <div ref={row} className={styles.row}>
          <span ref={drop} className={styles.drop} aria-hidden />
          {items.map((item) => (
            <a key={item.anchor} href={`#${item.anchor}`} aria-current={item.anchor === current ? 'true' : undefined} onClick={(event) => go(event, item.anchor)} dir="auto">
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
