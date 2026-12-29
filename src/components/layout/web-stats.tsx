'use client'

import { useLocale } from 'next-intl'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { appEvent, applyStatsSwitch, sendLeave, sendView, trackStat } from '@/lib/web-stats'

/** Counts the page being read: how long it is really on screen and how far down the visitor goes. */
export function WebStats() {
  const path = usePathname()
  const lang = useLocale()

  useEffect(() => {
    let view: string | null = null
    let seconds = 0
    let since = 0
    let depth = 0
    let sent = ''

    const measure = () => {
      const height = document.documentElement.scrollHeight
      if (height) depth = Math.max(depth, Math.min(100, Math.round(((window.scrollY + window.innerHeight) / height) * 100)))
    }
    const pause = () => {
      if (since) seconds += (performance.now() - since) / 1000
      since = 0
    }
    const flush = () => {
      pause()
      const state = `${Math.round(seconds)}-${depth}`
      if (view && state !== sent) sendLeave(view, seconds, depth)
      sent = state
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flush()
      else since = performance.now()
    }
    const start = () => {
      applyStatsSwitch()
      if (document.visibilityState === 'visible') since = performance.now()
      // A short wait skips redirects, and gives the page its height before the first measure.
      timer = window.setTimeout(() => {
        view = sendView(path, lang)
        measure()
      }, 250)
    }

    let timer = 0
    // Browsers may load a page in advance: it only counts once it is really opened.
    const early = (document as Document & { prerendering?: boolean }).prerendering
    if (early) document.addEventListener('prerenderingchange', start, { once: true })
    else start()

    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('pagehide', flush)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearTimeout(timer)
      flush()
      document.removeEventListener('prerenderingchange', start)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('pagehide', flush)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [path, lang])

  useEffect(() => {
    // Forms carry data-stats-form; touching one counts as starting it.
    const started = new Set<string>()
    const onUse = (event: Event) => {
      const target = event.target instanceof Element ? event.target : null
      const form = target?.closest('[data-stats-form]')?.getAttribute('data-stats-form')
      if (!form || started.has(form)) return
      started.add(form)
      trackStat(`${form}_start` as 'contact_start')
    }
    const onClick = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null
      const href = link?.getAttribute('href')
      if (!link || !href) return
      const app = appEvent(link, href)
      if (app) return trackStat(app)
      if (href.startsWith('tel:')) trackStat('call')
      else if (href.startsWith('mailto:')) trackStat('email')
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackStat('whatsapp')
    }
    document.addEventListener('focusin', onUse)
    document.addEventListener('click', onUse)
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('focusin', onUse)
      document.removeEventListener('click', onUse)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  return null
}
