'use client'

import { Globe } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { type MouseEvent, useLayoutEffect, useState, useTransition } from 'react'
import { langNames } from '@/lib/card-i18n'
import type { CardLang } from '@/lib/card-types'
import { LANG_COOKIE } from '@/lib/menu-lang'
import styles from './lang-switch.module.css'

/** Set while a language change is on its way: the page it brings opens at the top. */
let changing = false

function choose(lang: CardLang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/m; max-age=31536000; samesite=lax`
}

const leave = () => {
  changing = true
}

function arrive() {
  if (!changing) return
  changing = false
  window.scrollTo({ top: 0, behavior: 'instant' })
}

type Props = { username: string; langs: CardLang[]; lang: CardLang; defaultLang: CardLang; label: string }

/**
 * One choice per language, in its own script. The choice is kept, and wins over the browser's
 * language. The page changes in place, without a reload, and starts again from the top.
 */
export function LangSwitch({ username, langs, lang, defaultLang, label }: Props) {
  const router = useRouter()
  const [picked, setPicked] = useState(lang)
  const [waiting, startTransition] = useTransition()
  useLayoutEffect(arrive, [lang])
  if (langs.length < 2) return null
  // The pill moves at the tap, before the new page has arrived.
  const shown = waiting ? picked : lang

  const pick = (event: MouseEvent<HTMLAnchorElement>, other: CardLang) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    choose(other)
    event.preventDefault()
    if (other === lang) return
    setPicked(other)
    leave()
    const { pathname } = event.currentTarget
    startTransition(() => {
      // The menu's own address shows any language, so it may already be the current one.
      if (pathname === location.pathname) router.refresh()
      else router.replace(pathname + location.search, { scroll: false })
    })
  }

  return (
    <nav className={styles.switch} aria-label={label} aria-busy={waiting || undefined}>
      <Globe size={20} strokeWidth={1.8} aria-hidden />
      <ul>
        {langs.map((other) => (
          <li key={other}>
            <a
              href={other === defaultLang ? `/m/${username}` : `/m/${username}/${other}`}
              hrefLang={other}
              lang={other}
              aria-current={other === shown ? 'true' : undefined}
              onClick={(event) => pick(event, other)}
            >
              {langNames[other]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
