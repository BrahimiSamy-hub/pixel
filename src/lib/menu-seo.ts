import type { Section } from '@/components/menu/model'
import type { CardLang } from './card-types'
import { amount, currency, menuDict } from './menu-i18n'
import type { Localized, MenuItem, PublicMenu } from './menu-types'
import { pixelApi } from './pixel-api'

/** The page's address in a language: the menu's own one has no suffix. */
export const menuHref = ({ url, settings }: Pick<PublicMenu, 'url'> & { settings: Pick<PublicMenu['settings'], 'defaultLang'> }, lang: CardLang) =>
  lang === settings.defaultLang ? url : `${url}/${lang}`

/** hreflang of every version, itself included; `x-default` is what the QR code opens. */
export const menuLanguages = (menu: Parameters<typeof menuHref>[0] & Pick<PublicMenu, 'langs'>) => ({
  ...Object.fromEntries(menu.langs.map((lang) => [lang, menuHref(menu, lang)])),
  'x-default': menu.url,
})

const separator = (lang: CardLang) => (lang === 'ar' ? '، ' : ', ')

/** What the restaurant serves, in one sentence that fits a search result. */
export function menuDescription(name: string, sections: Section[], lang: CardLang): string {
  const count = sections.reduce((sum, section) => sum + (section.kind === 'EXTRAS' ? 0 : section.items.length), 0)
  const kinds: string[] = []
  for (const section of sections) {
    if (section.kind === 'EXTRAS') continue
    const next = [...kinds, section.name]
    if (menuDict(lang).about(name, next.join(separator(lang)), count).length > 155) break
    kinds.push(section.name)
  }
  return menuDict(lang).about(name, kinds.join(separator(lang)), count)
}

/** Lowest and highest price of the dishes: "100 – 2 400 DA". */
export function priceRange(sections: Section[], lang: CardLang): string | undefined {
  const prices = sections
    .filter((section) => section.kind !== 'EXTRAS')
    .flatMap((section) => section.items.flatMap(({ price, variants }) => (variants.length > 0 ? variants.map((variant) => variant.price) : price ? [price] : [])))
  if (prices.length === 0) return undefined
  return `${amount(Math.min(...prices))} – ${amount(Math.max(...prices))} ${currency(lang)}`
}

export function priceText({ price, variants, available }: Pick<MenuItem, 'price' | 'variants' | 'available'>, lang: CardLang): string {
  const t = menuDict(lang)
  const money = (value: number) => `${value} ${currency(lang)}`
  const cost = variants.length > 0 ? variants.map((variant) => `${variant.label} ${money(variant.price)}`).join(' / ') : price === null ? t.onRequest : price > 0 ? money(price) : ''
  return [cost, !available && t.soldOut].filter(Boolean).join(' · ')
}

export type MenuSummary = { username: string; url: string; name: string; defaultLang: CardLang; langs: CardLang[]; categories: Localized[]; updatedAt: string }

/** Every published menu, for the sitemap and llms.txt. An API that is down must not break either. */
export const getMenuList = () => pixelApi<MenuSummary[]>('/v1/public/menus', { next: { revalidate: 3600 } }).catch(() => [] as MenuSummary[])
