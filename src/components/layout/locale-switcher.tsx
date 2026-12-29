'use client'

import { Check, ChevronDown, Globe } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { cn } from '@/lib/cn'

/** Each language in its own script, so it is found by those who can't read the page. */
const names = { fr: 'Français', en: 'English', ar: 'العربية' } as const

/**
 * Language dropdown of the footer. A native <details>, opening upwards: it works without JS, and
 * its plain links to the same page in each language stay crawlable while it is closed.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations('Nav')
  const current = useLocale()
  const href = usePathname()
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const box = ref.current
    if (!box) return
    const onPointer = (event: PointerEvent) => {
      if (!box.contains(event.target as Node)) box.open = false
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !box.open) return
      box.open = false
      box.querySelector('summary')?.focus()
    }
    const onFocus = (event: FocusEvent) => {
      if (event.relatedTarget && !box.contains(event.relatedTarget as Node)) box.open = false
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    box.addEventListener('focusout', onFocus)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
      box.removeEventListener('focusout', onFocus)
    }
  }, [])

  return (
    <details ref={ref} className={cn('group relative w-56', className)}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 border border-line bg-ink-2 px-4 text-[0.9375rem] font-semibold text-white transition-colors select-none group-open:border-orange hover:border-orange [&::-webkit-details-marker]:hidden">
        <Globe size={18} className="shrink-0 text-orange" aria-hidden />
        <span className="sr-only">{t('language')} : </span>
        <span className="flex-1">{names[current]}</span>
        <ChevronDown size={18} className="shrink-0 text-mist transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
      </summary>
      <ul className="absolute inset-x-0 bottom-full z-20 mb-2 border border-line bg-ink-2 p-1.5 shadow-[0_24px_60px_-12px_rgb(0_0_0/0.8)]">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href={href}
              locale={locale}
              lang={locale}
              hrefLang={locale}
              aria-current={locale === current ? 'true' : undefined}
              onClick={() => {
                if (ref.current) ref.current.open = false
              }}
              className={cn(
                'flex min-h-11 items-center justify-between gap-3 px-3 text-[0.9375rem] transition-colors hover:bg-ink hover:text-white',
                locale === current ? 'font-bold text-orange' : 'text-lavender',
              )}
            >
              {names[locale]}
              {locale === current ? <Check size={17} aria-hidden /> : null}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  )
}
