'use client'

import { Globe } from 'lucide-react'
import { langNames } from '@/lib/card-i18n'
import type { CardLang } from '@/lib/card-types'
import { LANG_COOKIE } from '@/lib/menu-lang'
import styles from './lang-switch.module.css'

type Props = { username: string; langs: CardLang[]; lang: CardLang; defaultLang: CardLang; label: string }

/** One choice per language, in its own script. The choice is kept, and wins over the browser's language. */
export function LangSwitch({ username, langs, lang, defaultLang, label }: Props) {
  if (langs.length < 2) return null
  return (
    <nav className={styles.switch} aria-label={label}>
      <Globe size={20} strokeWidth={1.8} aria-hidden />
      <ul>
        {langs.map((other) => (
          <li key={other}>
            <a
              href={other === defaultLang ? `/m/${username}` : `/m/${username}/${other}`}
              hrefLang={other}
              lang={other}
              aria-current={other === lang ? 'true' : undefined}
              onClick={() => {
                document.cookie = `${LANG_COOKIE}=${other}; path=/m; max-age=31536000; samesite=lax`
              }}
            >
              {langNames[other]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
