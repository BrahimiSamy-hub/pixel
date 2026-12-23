import type { ComponentType } from 'react'
import { JsonLd } from '@/components/ui/json-ld'
import type { CardLang } from '@/lib/card-types'
import type { MenuWorld, PublicMenu } from '@/lib/menu-types'
import { menuDict } from '@/lib/menu-i18n'
import { menuDescription, menuHref, priceRange } from '@/lib/menu-seo'
import { type MenuView, menuView, type WorldProps } from './model'
import { Braise } from './worlds/braise'
import { Comptoir } from './worlds/comptoir'
import { Maison } from './worlds/maison'
import { Poster } from './worlds/poster'
import { Rapido } from './worlds/rapido'
import { Vitrine } from './worlds/vitrine'

const worlds: Record<MenuWorld, ComponentType<WorldProps>> = { braise: Braise, comptoir: Comptoir, vitrine: Vitrine, maison: Maison, rapido: Rapido,
  // One layout engine, nine skins.
  ardoise: Poster,
  bois: Poster,
  cacao: Poster,
  tasse: Poster,
  mandala: Poster,
  soleil: Poster,
  festin: Poster,
  labyrinthe: Poster,
  prestige: Poster,
  piment: Poster,
  scene: Poster,
}

export function MenuPage({ menu, lang }: { menu: PublicMenu; lang: CardLang }) {
  const view = menuView(menu, lang)
  const World = worlds[menu.settings.world]
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: startAtTop }} />
      <JsonLd data={structuredData(menu, view)} />
      {/* A fresh page per language: the motion and the category bar measure the new texts. */}
      <World key={lang} menu={view} />
    </>
  )
}

/** Every visit starts at the top, a refresh included. Runs before the browser moves the page; also cleans older links ending in #c6. */
const startAtTop = `history.scrollRestoration='manual';if(location.hash)history.replaceState(history.state,'',location.pathname+location.search)`

/** schema.org: the page, the restaurant and its menu, so search engines and assistants can quote dishes and prices. */
function structuredData(menu: PublicMenu, view: MenuView) {
  const { settings, sections, lang, media } = view
  const url = menuHref(menu, lang)
  const place = `${menu.url}#restaurant`
  const offer = (price: number, available: boolean, name?: string) => ({
    '@type': 'Offer',
    price,
    priceCurrency: 'DZD',
    availability: `https://schema.org/${available ? 'InStock' : 'OutOfStock'}`,
    ...(name && { name }),
  })
  const range = priceRange(sections, lang)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: `${settings.name} · ${menuDict(lang).prices}`,
        description: menuDescription(settings.name, sections, lang),
        inLanguage: lang,
        about: { '@id': place },
        ...(menu.updatedAt && { dateModified: menu.updatedAt }),
      },
      {
        '@type': 'Restaurant',
        '@id': place,
        name: settings.name,
        url: menu.url,
        currenciesAccepted: 'DZD',
        ...(range && { priceRange: range }),
        ...(settings.address && { address: settings.address }),
        ...(settings.mapsUrl && { hasMap: settings.mapsUrl }),
        ...(settings.phones[0] && { telephone: settings.phones[0].number }),
        ...(settings.socials.length > 0 && { sameAs: settings.socials.map((social) => social.url) }),
        ...(media.logo && { logo: media.logo, image: `${menu.url}/og.jpg` }),
        hasMenu: { '@id': `${url}#menu` },
      },
      {
        '@type': 'Menu',
        '@id': `${url}#menu`,
        name: `${settings.name} · ${menuDict(lang).menu}`,
        url,
        inLanguage: lang,
        hasMenuSection: sections.map((section) => ({
          '@type': 'MenuSection',
          name: section.name,
          ...(section.description && { description: section.description }),
          hasMenuItem: section.items.map((dish) => ({
            '@type': 'MenuItem',
            name: dish.name,
            ...(dish.description && { description: dish.description }),
            ...(dish.image && { image: dish.image.url }),
            ...(dish.tags.includes('vegetarian') && { suitableForDiet: 'https://schema.org/VegetarianDiet' }),
            ...(dish.variants.length > 0
              ? { offers: dish.variants.map((variant) => offer(variant.price, dish.available, variant.label)) }
              : !!dish.price && { offers: offer(dish.price, dish.available) }),
          })),
        })),
      },
    ],
  }
}
