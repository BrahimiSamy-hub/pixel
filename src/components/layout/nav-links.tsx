'use client'

import { ChevronDown, Contact, QrCode, ReceiptText, UtensilsCrossed } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { solutionKeys, solutionPaths, type SolutionKey } from '@/data/solution-paths'
import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/cn'
import { activeNavKey, mainNav } from '@/lib/nav'

const icons: Record<SolutionKey, typeof QrCode> = { menu: UtensilsCrossed, pos: ReceiptText, card: Contact, qr: QrCode }

const itemClass = (current: boolean) =>
  cn(
    'relative flex min-h-11 items-center gap-2 px-3.5 font-mono text-base font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-colors hover:text-white lg:px-2 lg:text-[0.9375rem] lg:tracking-[0.06em] xl:px-3.5 xl:text-base xl:tracking-[0.16em]',
    current ? 'text-white' : 'text-mist',
  )

const Marker = () => <span aria-hidden className="h-2.5 w-[0.55rem] shrink-0 bg-linear-90 from-ember to-amber clip-mark" />

function SolutionList({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  const t = useTranslations('Nav')
  const pathname = usePathname()
  return (
    <ul className={className}>
      {solutionKeys.map((key) => {
        const Icon = icons[key]
        const current = pathname === solutionPaths[key]
        return (
          <li key={key}>
            <Link
              href={solutionPaths[key]}
              onClick={onNavigate}
              aria-current={current ? 'page' : undefined}
              className={cn('group flex items-center gap-4 p-3 transition-colors hover:bg-ink-3', current && 'bg-ink-3')}
            >
              <span className="flex size-11 shrink-0 items-center justify-center border border-line bg-ink text-orange transition-colors group-hover:border-orange">
                <Icon size={20} strokeWidth={1.8} aria-hidden />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[1.0625rem] leading-tight font-bold text-white">{t(`solutions.${key}.title`)}</span>
                <span className="text-sm leading-snug text-mist">{t(`solutions.${key}.text`)}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Opens on hover with a mouse, on click or Enter otherwise; Escape or leaving it closes it. */
function SellMenu({ current }: { current: boolean }) {
  const t = useTranslations('Nav')
  const pathname = usePathname()
  // Open for the page it was opened on, so following a link closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const root = useRef<HTMLLIElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined)
  const openedByHover = useRef(false)

  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpenOn(null)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  useEffect(() => () => clearTimeout(leaving.current), [])

  return (
    <li
      ref={root}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return
        clearTimeout(leaving.current)
        openedByHover.current = !open
        setOpenOn(pathname)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') leaving.current = setTimeout(() => setOpenOn(null), 160)
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenOn(null)
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        setOpenOn(null)
        button.current?.focus()
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="nav-sell"
        onClick={() => {
          // The mouse has just opened it by arriving here: this click must not close it again.
          if (openedByHover.current) openedByHover.current = false
          else setOpenOn(open ? null : pathname)
        }}
        className={cn(itemClass(current || open), 'cursor-pointer')}
      >
        {current ? <Marker /> : null}
        {t('sell')}
        <ChevronDown size={16} strokeWidth={2.4} aria-hidden className={cn('text-orange transition-transform duration-200', open && 'rotate-180')} />
      </button>
      <div
        id="nav-sell"
        className={cn(
          'absolute top-full inset-s-0 z-10 w-92 border border-line bg-ink-2 p-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.8)] transition-[opacity,translate,visibility] duration-200',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1.5 opacity-0',
        )}
      >
        <SolutionList onNavigate={() => setOpenOn(null)} />
      </div>
    </li>
  )
}

/** `stacked`: the phone menu, where the products are listed in full instead of behind a button. */
export function NavLinks({ className, stacked, onNavigate }: { className?: string; stacked?: boolean; onNavigate?: () => void }) {
  const t = useTranslations('Nav')
  const active = activeNavKey(usePathname())

  return (
    <ul className={cn('flex items-center gap-0.5', className)}>
      {mainNav.map((item) => {
        const current = item.key === active
        if (item.href === null) {
          return stacked ? (
            <li key={item.key} className="my-2 border border-line bg-ink-2 p-2">
              <p className="px-3 pt-2 pb-1 text-label text-orange">{t(item.key)}</p>
              <SolutionList onNavigate={onNavigate} />
            </li>
          ) : (
            <SellMenu key={item.key} current={current} />
          )
        }
        return (
          <li key={item.key}>
            <Link href={item.href} onClick={onNavigate} aria-current={current ? 'page' : undefined} className={cn(itemClass(current), stacked && 'min-h-14')}>
              {current ? <Marker /> : null}
              {t(item.key)}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
