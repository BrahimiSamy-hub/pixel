'use client'

import { X } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useSyncExternalStore } from 'react'
import appIcon from '@/assets/brand/pixel-app-icon.png'
import { site } from '@/lib/site'

// The Android twin of Safari's Smart App Banner (iOS shows its own, from the apple-itunes-app meta tag).
const STORAGE_KEY = 'pixel_app_bar_closed'
const CHANGE_EVENT = 'pixel-app-bar-change'
/** After a close, the bar stays hidden this long. */
const HIDE_MS = 30 * 24 * 60 * 60 * 1000

function shouldShow() {
  const ua = navigator.userAgent
  // Android browsers only; not inside an Android WebView (e.g. the app itself).
  if (!/Android/i.test(ua) || /; wv\)/.test(ua)) return false
  try {
    const closed = Number(localStorage.getItem(STORAGE_KEY))
    return !closed || Date.now() - closed > HIDE_MS
  } catch {
    return true
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback)
  return () => window.removeEventListener(CHANGE_EVENT, callback)
}

function close() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()))
  } catch {
    // Private mode: the bar comes back on the next visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function AndroidAppBar() {
  const t = useTranslations('AppBar')
  const show = useSyncExternalStore(subscribe, shouldShow, () => false)
  if (!show) return null

  return (
    <div data-app-place="header" className="flex items-center gap-3 border-b border-line bg-ink-2 px-3 py-2.5 text-white">
      <button
        type="button"
        onClick={close}
        aria-label={t('close')}
        className="flex size-8 shrink-0 items-center justify-center text-mist hover:text-white"
      >
        <X size={18} aria-hidden />
      </button>
      <Image src={appIcon} alt="" sizes="48px" className="size-12 shrink-0 rounded-xl" />
      <span className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="truncate text-[0.9375rem] font-semibold">{site.name}</span>
        <span className="truncate text-xs text-mist">{t('subtitle')}</span>
      </span>
      <a
        href={site.apps.android.url}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 rounded-full bg-orange px-4 py-1.5 text-sm font-bold text-ink"
      >
        {t('view')}
      </a>
    </div>
  )
}
