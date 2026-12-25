import { site } from '@/lib/site'
/* eslint-disable @next/next/no-img-element -- media is already resized WebP served by the Pixel API's file server with immutable caching */
import { ChevronRight, Globe, Link2, Mail, MapPin, Navigation, Phone, UserRoundPlus, Utensils } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { cardDict, langNames } from '@/lib/card-i18n'
import { contrast, ensureContrast } from '@/lib/color'
import { cardLangs, type CardData, type CardLang, type CardMedia } from '@/lib/card-types'
import styles from './card-page.module.css'
import { Cover } from './cover'
import { SaveBar } from './save-bar'
import { ShareButton } from './share-button'
import { SocialIcon, socialMeta } from './social-icon'
import { cardVars } from './theme-vars'

type Props = { username: string; card: CardData; media: CardMedia; lang: CardLang; pageUrl: string; vcardUrl: string; hasMenu?: boolean }

const digits = (phone: string) => phone.replace(/[^+0-9]/g, '')
const waNumber = (phone: string) => {
  // Local Algerian numbers (0X XX…) become international for wa.me.
  const d = digits(phone).replace(/^\+/, '')
  return d.startsWith('0') ? `213${d.slice(1)}` : d
}
const host = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return url
  }
}
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

/** One icon, its shape and colour chosen by the client. `brand` is a network's own colour. */
function Icon({ card, brand, children }: { card: CardData; brand?: string; children: ReactNode }) {
  // Networks draw their mark in white. Only a very pale colour, Snapchat's yellow, takes a dark one.
  const pale = brand && contrast(brand, '#ffffff') < 1.5
  const deep = brand && ensureContrast(brand, '#ffffff', 3)
  const vars = brand && card.iconColor === 'brand' ? { '--icon': pale ? brand : deep, '--on-icon': pale ? '#111111' : '#ffffff', '--icon-text': deep } : undefined
  return (
    <span className={styles.icon} data-shape={card.iconShape} data-solid={brand ? '' : undefined} style={vars as CSSProperties} aria-hidden>
      {children}
    </span>
  )
}

/** The client's page, built like a social profile: the map is the cover, their picture sits on it. */
export function CardPage({ username, card, media, lang, pageUrl, vcardUrl, hasMenu }: Props) {
  const t = cardDict(lang)
  const { logo, avatar, cover } = media
  const firstPhone = card.phones[0]
  const firstEmail = card.emails[0]
  const place = card.mapPoint ? `${card.mapPoint.lat},${card.mapPoint.lng}` : card.address
  const directions = card.mapsUrl ?? (place ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}` : undefined)

  const tiles: Array<{ href: string; label: string; icon: ReactNode; brand?: string; external?: boolean }> = []
  if (firstPhone) tiles.push({ href: `tel:${digits(firstPhone.number)}`, label: t.call, icon: <Phone /> })
  if (card.whatsapp) tiles.push({ href: `https://wa.me/${waNumber(card.whatsapp)}`, label: t.whatsapp, icon: <SocialIcon platform="whatsapp" />, brand: socialMeta.whatsapp.color, external: true })
  if (firstEmail) tiles.push({ href: `mailto:${firstEmail.address}`, label: t.email, icon: <Mail /> })
  if (directions) tiles.push({ href: directions, label: t.directions, icon: <Navigation />, external: true })
  for (const { platform, url } of card.socials) tiles.push({ href: url, label: socialMeta[platform].name, icon: <SocialIcon platform={platform} />, brand: socialMeta[platform].color, external: true })

  // The menu has its own button: a link the client once added to it by hand would show it twice.
  const links = hasMenu ? card.links.filter(({ url }) => !new RegExp(`/m/${username}(/|\\?|#|$)`).test(url)) : card.links

  // A single number or address is already behind its button above.
  const rows = [
    ...links.map(({ label, url }) => ({ href: url, icon: <Link2 />, label, note: host(url), external: true })),
    ...(card.website ? [{ href: card.website, icon: <Globe />, label: t.website, note: host(card.website), external: true }] : []),
    ...(card.phones.length > 1 ? card.phones.map(({ label, number }) => ({ href: `tel:${digits(number)}`, icon: <Phone />, label: label ?? t.phone, note: number, external: false })) : []),
    ...(card.emails.length > 1 ? card.emails.map(({ label, address }) => ({ href: `mailto:${address}`, icon: <Mail />, label: label ?? t.email, note: address, external: false })) : []),
  ]
  const outside = { target: '_blank', rel: 'noopener noreferrer' }

  const role = [card.title, card.company].filter((part) => part && part !== card.displayName).join(' · ')
  const portrait = avatar ?? logo
  const kind = avatar ? 'avatar' : logo ? 'logo' : 'initials'
  const face = portrait ? <img src={portrait} alt="" /> : <span>{initials(card.displayName)}</span>
  const save = (
    <a href={vcardUrl} className={styles.save}>
      <UserRoundPlus size={19} aria-hidden />
      {t.saveContact}
    </a>
  )

  return (
    <div className={styles.page} style={cardVars(card) as CSSProperties}>
      <main className={styles.sheet}>
        <header>
          <Cover card={card} photo={cover} lang={lang} directions={directions} label={t.directions} />
          <ShareButton url={pageUrl} title={card.displayName} label={t.share} copiedLabel={t.copied} className={styles.share} />
          <div className={styles.top}>
            <div className={styles.portrait} data-kind={kind}>
              {face}
              {avatar && logo && (
                <span className={styles.badge}>
                  <img src={logo} alt="" />
                </span>
              )}
            </div>
            {save}
          </div>
          <h1 className={styles.name} data-long={card.displayName.length > 34 || undefined} dir="auto">{card.displayName}</h1>
          {role && <p className={styles.role} dir="auto">{role}</p>}
          {card.address && (
            <a href={directions} {...outside} className={styles.address}>
              <MapPin size={17} aria-hidden />
              <span dir="auto">{card.address}</span>
            </a>
          )}
          {card.bio && <p className={styles.bio} dir="auto">{card.bio}</p>}
        </header>

        {hasMenu && (
          <a href={lang === card.defaultLang ? `/m/${username}` : `/m/${username}/${lang}`} className={styles.menu}>
            <Utensils size={22} aria-hidden />
            <span>{t.seeMenu}</span>
            <ChevronRight size={22} className={styles.chevron} aria-hidden />
          </a>
        )}

        <SaveBar>
          <span className={styles.barFace} data-kind={kind}>{face}</span>
          <strong dir="auto">{card.displayName}</strong>
          {save}
        </SaveBar>

        {tiles.length > 0 && (
          <nav aria-label={t.contact}>
            <ul className={styles.tiles} data-few={tiles.length < 4 || undefined}>
              {tiles.map(({ href, label, icon, brand, external }, i) => (
                <li key={i}>
                  <a href={href} {...(external && outside)}>
                    <Icon card={card} brand={brand}>{icon}</Icon>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {rows.length > 0 && (
          <section aria-label={t.links}>
            <ul className={styles.rows}>
              {rows.map(({ href, icon, label, note, external }, i) => (
                <li key={i}>
                  <a href={href} {...(external && outside)}>
                    <Icon card={card}>{icon}</Icon>
                    <span className={styles.rowText}>
                      <strong dir="auto">{label}</strong>
                      <bdi dir="ltr">{note}</bdi>
                    </span>
                    <ChevronRight size={20} className={styles.chevron} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className={styles.footer}>
          <nav className={styles.langs} aria-label={t.language}>
            {cardLangs.map((l) => (
              <a key={l} href={l === card.defaultLang ? `/c/${username}` : `/c/${username}/${l}`} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined}>
                {langNames[l]}
              </a>
            ))}
          </nav>
          <a href={`${site.url}/${lang}/carte-visite-digitale?utm_source=card&utm_medium=footer&utm_campaign=${username}`} className={styles.credit} target="_blank" rel="noopener">
            {t.madeBy} <strong>Pixel</strong> · <u>{t.wantOne}</u>
          </a>
        </footer>
      </main>
    </div>
  )
}
