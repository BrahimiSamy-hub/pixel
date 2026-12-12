import { Mail, MapPin } from 'lucide-react'
import { useTranslations } from 'next-intl'
import logo from '@/assets/brand/pixel-lockup-dark.svg'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '@/components/ui/brand-icons'
import { ButtonLink } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { site } from '@/lib/site'
import { CartButton } from './cart-button'
import { LocaleSwitcher } from './locale-switcher'
import { MobileMenu } from './mobile-menu'
import { NavLinks } from './nav-links'
import { HeaderLogo } from './route-theme'
import type { Contact } from '@/lib/contact'

function TopBar({ contact }: { contact: Contact }) {
  const t = useTranslations('TopBar')
  return (
    <div className="hidden border-b border-ink-3 sm:block">
      <div className="mx-auto flex min-h-11 max-w-[1360px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-10 text-[0.8125rem] text-mist">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className="flex items-center gap-2">
            <MapPin size={15} className="text-orange" aria-hidden />
            {t('location')} · {t('hours')}
          </span>
          <a href={contact.whatsapp.href} className="flex items-center gap-2 hover:text-white">
            <WhatsAppIcon size={15} className="text-whatsapp" />
            WhatsApp <bdi dir="ltr">{contact.whatsapp.display}</bdi>
          </a>
          <a href={`mailto:${contact.email}`} className="hidden items-center gap-2 hover:text-white lg:flex">
            <Mail size={15} className="text-orange" aria-hidden />
            {contact.email}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a href={site.socials.instagram.href} aria-label="Instagram" className="hover:text-white" target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={16} />
          </a>
          <a href={site.socials.tiktok.href} aria-label="TikTok" className="hover:text-white" target="_blank" rel="noopener noreferrer">
            <TikTokIcon size={16} />
          </a>
          <a href={site.socials.facebook.href} aria-label="Facebook" className="hover:text-white" target="_blank" rel="noopener noreferrer">
            <FacebookIcon size={16} />
          </a>
          <span aria-hidden className="h-4 w-px bg-line-strong" />
          <LocaleSwitcher />
        </div>
      </div>
    </div>
  )
}

/** `contact`: set in the ERP dashboard (getContact). */
export function Header({ contact }: { contact: Contact }) {
  const t = useTranslations('Nav')
  // The info bar scrolls away; only the navbar stays pinned to the top.
  return (
    <>
      <TopBar contact={contact} />
      <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-20 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-10">
          <Link href="/" aria-label={t('homeLabel')} className="flex shrink-0 items-center">
            <HeaderLogo pixel={logo} />
          </Link>
          <nav aria-label={t('main')} className="hidden lg:block">
            <NavLinks />
          </nav>
          <div className="flex items-center gap-3">
            <CartButton />
            <ButtonLink href="/contact" size="sm" className="hidden sm:inline-flex">
              {t('cta')}
            </ButtonLink>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  )
}
