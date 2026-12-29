'use client'

import { Menu, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import logo from '@/assets/brand/pixel-lockup-dark.svg'
import { ButtonLink } from '@/components/ui/button'
import { usePathname } from '@/i18n/navigation'
import { NavLinks } from './nav-links'
import { HeaderLogo } from './route-theme'
import { useContact } from '@/components/providers/contact-provider'

/** Full-screen menu built on <dialog>: focus trap, Esc to close and inert background for free. */
export function MobileMenu() {
  const contact = useContact()
  const t = useTranslations('Nav')
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  const close = () => dialog.current?.close()

  useEffect(() => {
    dialog.current?.close()
  }, [pathname])

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={t('openMenu')}
        aria-haspopup="dialog"
        className="flex size-12 items-center justify-center rounded-card border border-line bg-ink-2 text-white lg:hidden"
      >
        <Menu size={20} strokeWidth={1.8} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-label={t('main')}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-white backdrop:bg-ink/80 open:flex open:flex-col"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-4 sm:px-10">
          <HeaderLogo pixel={logo} />
          <button
            type="button"
            onClick={close}
            aria-label={t('closeMenu')}
            className="flex size-12 items-center justify-center rounded-card border border-line bg-ink-2"
          >
            <X size={20} strokeWidth={1.8} aria-hidden />
          </button>
        </div>
        <nav aria-label={t('main')} className="flex-1 overflow-y-auto px-4 py-6 sm:px-10">
          <NavLinks stacked onNavigate={close} className="flex-col items-stretch gap-1" />
        </nav>
        <div className="flex flex-col gap-3 border-t border-line px-4 py-6 sm:px-10">
          <ButtonLink href="/contact" onClick={close}>
            {t('cta')}
          </ButtonLink>
          <a href={contact.phone.href} className="text-center text-sm text-mist" dir="ltr">
            {contact.phone.display}
          </a>
        </div>
      </dialog>
    </>
  )
}
