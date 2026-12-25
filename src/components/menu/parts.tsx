import { ContactRound, Navigation, Phone, Star } from 'lucide-react'
import type { CSSProperties } from 'react'
import { SocialIcon, socialMeta } from '@/components/card/social-icon'
import type { CardLang } from '@/lib/card-types'
import { amount, currency, dirOf, menuDict } from '@/lib/menu-i18n'
import type { ItemTag } from '@/lib/menu-types'
import langStyles from './lang-switch.module.css'
import { LangSwitch } from './lang-switch'
import type { Dish, MenuView } from './model'
import styles from './review.module.css'
import { site } from '@/lib/site'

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
            <span dir={dirOf(link.label, lang)}>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Asks everyone the same way, happy or not: Google removes reviews that were filtered or rewarded. */
export function ReviewLink({ menu }: { menu: MenuView }) {
  const t = menuDict(menu.lang)
  if (!menu.settings.reviewUrl) return null
  return (
    <a href={menu.settings.reviewUrl} className={styles.review} data-move="card" target="_blank" rel="noopener noreferrer">
      <span className={styles.stars} aria-hidden>
        {[0, 1, 2, 3, 4].map((star) => (
          <Star key={star} size={30} style={{ '--i': star } as CSSProperties} />
        ))}
      </span>
      <strong>{t.enjoyed}</strong>
      <span className={styles.button}>
        <GoogleMark />
        {t.review}
      </span>
    </a>
  )
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden>
      <path fill="#4285f4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8a10.1 10.1 0 0 1-4.4 6.6v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.1z" />
      <path fill="#34a853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.9-12.3-9.1H4.3v5.7A22 22 0 0 0 24 46z" />
      <path fill="#fbbc05" d="M11.7 28.2a13.2 13.2 0 0 1 0-8.4v-5.7H4.3a22 22 0 0 0 0 19.8z" />
      <path fill="#ea4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3A22 22 0 0 0 4.3 14.1l7.4 5.7c1.8-5.2 6.6-9.1 12.3-9.1z" />
    </svg>
  )
}

/** The end of every footer: the business's card if it has one, the languages, then who made the menu. */
export function FooterEnd({ menu, className }: { menu: MenuView; className?: string }) {
  const t = menuDict(menu.lang)
  return (
    <>
      {menu.cardUrl && (
        <a href={`/c/${menu.username}/${menu.lang}`} className={langStyles.card}>
          <ContactRound size={20} strokeWidth={1.8} aria-hidden />
          {t.card}
        </a>
      )}
      <LangSwitch username={menu.username} langs={menu.langs} lang={menu.lang} defaultLang={menu.settings.defaultLang} label={t.language} />
      <a href={`${site.url}/${menu.lang}/menu-digital?utm_source=menu&utm_medium=footer&utm_campaign=${menu.username}`} className={className} target="_blank" rel="noopener">
        {t.madeBy} <strong>Pixel</strong> · <u style={{ textUnderlineOffset: '0.25em' }}>{t.wantOne}</u>
      </a>
    </>
  )
}
