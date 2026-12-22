import { Navigation, Phone } from 'lucide-react'
import { SocialIcon, socialMeta } from '@/components/card/social-icon'
import { langNames } from '@/lib/card-i18n'
import type { CardLang } from '@/lib/card-types'
import { amount, currency, menuDict } from '@/lib/menu-i18n'
import type { ItemTag } from '@/lib/menu-types'
import type { Dish, MenuView } from './model'

function Money({ value, lang }: { value: number; lang: CardLang }) {
  return (
    <bdi data-money>
      {amount(value)} <small>{currency(lang)}</small>
    </bdi>
  )
}

/** One price, or one per size. `short`: only the lowest, for tight places. */
export function Price({ dish, lang, short, className }: { dish: Pick<Dish, 'price' | 'variants'>; lang: CardLang; short?: boolean; className?: string }) {
  const t = menuDict(lang)
  if (dish.variants.length > 0 && short) {
    const lowest = Math.min(...dish.variants.map((variant) => variant.price))
    return (
      <span className={className} data-price="short">
        <small>{t.from}</small> <Money value={lowest} lang={lang} />
      </span>
    )
  }
  if (dish.variants.length > 0) {
    return (
      <span className={className} data-price="sizes">
        {dish.variants.map((variant, index) => (
          <span key={index} data-size>
            <small>
              <bdi>{variant.label}</bdi>
            </small>{' '}
            <Money value={variant.price} lang={lang} />
          </span>
        ))}
      </span>
    )
  }
  // Included in the dish it comes with, such as a sauce of one's choice.
  if (dish.price === 0) return null
  return (
    <span className={className} data-price={dish.price === null ? 'request' : 'single'}>
      {dish.price === null ? t.onRequest : <Money value={dish.price} lang={lang} />}
    </span>
  )
}

export function Tags({ tags, lang, className }: { tags: ItemTag[]; lang: CardLang; className?: string }) {
  if (tags.length === 0) return null
  const t = menuDict(lang)
  return (
    <span className={className} data-tags>
      {tags.map((tag) => (
        <span key={tag} data-tag={tag}>
          {t.tags[tag]}
        </span>
      ))}
    </span>
  )
}

const digits = (phone: string) => phone.replace(/[^+0-9]/g, '')
/** Local Algerian numbers (0X XX…) become international for wa.me. */
const waNumber = (phone: string) => digits(phone).replace(/^\+/, '').replace(/^0/, '213')

/** Phone, WhatsApp, map and social links, in the world's own button style. */
export function ContactLinks({ menu, className }: { menu: MenuView; className?: string }) {
  const { settings, lang } = menu
  const t = menuDict(lang)
  const map = settings.mapsUrl ?? (settings.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`)
  const links = [
    ...settings.phones.map((phone) => ({ href: `tel:${digits(phone.number)}`, label: phone.label ?? t.call, icon: <Phone size={20} aria-hidden />, external: false })),
    ...(settings.whatsapp ? [{ href: `https://wa.me/${waNumber(settings.whatsapp)}`, label: 'WhatsApp', icon: <SocialIcon platform="whatsapp" size={20} />, external: true }] : []),
    ...(map ? [{ href: map, label: t.directions, icon: <Navigation size={20} aria-hidden />, external: true }] : []),
    ...settings.socials.map((social) => ({ href: social.url, label: socialMeta[social.platform].name, icon: <SocialIcon platform={social.platform} size={20} />, external: true })),
  ]
  if (links.length === 0) return null
  return (
    <ul className={className}>
      {links.map((link, index) => (
        <li key={index}>
          <a href={link.href} {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}>
            {link.icon}
            <span dir="auto">{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Shown only when the dishes exist in more than one language. */
export function LangSwitch({ menu, className }: { menu: MenuView; className?: string }) {
  if (menu.langs.length < 2) return null
  return (
    <nav className={className} aria-label={menuDict(menu.lang).language}>
      {menu.langs.map((lang) => (
        <a key={lang} href={lang === menu.settings.defaultLang ? `/m/${menu.username}` : `/m/${menu.username}/${lang}`} hrefLang={lang} lang={lang} aria-current={lang === menu.lang ? 'true' : undefined}>
          {langNames[lang]}
        </a>
      ))}
    </nav>
  )
}

export function Credit({ lang, className }: { lang: CardLang; className?: string }) {
  return (
    <a href="https://pixelcreativeagency.net" className={className} target="_blank" rel="noopener">
      {menuDict(lang).madeBy} <strong>Pixel</strong>
    </a>
  )
}
