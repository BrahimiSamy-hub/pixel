import type { ComponentType } from 'react'
import { JsonLd } from '@/components/ui/json-ld'
import type { CardLang } from '@/lib/card-types'
import type { MenuWorld, PublicMenu } from '@/lib/menu-types'
import { menuView, type WorldProps } from './model'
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
      <World menu={view} />
    </>
  )
}

/** Every visit starts at the top, a refresh included. Runs before the browser moves the page; also cleans older links ending in #c6. */
const startAtTop = `history.scrollRestoration='manual';if(location.hash)history.replaceState(history.state,'',location.pathname+location.search)`

/** schema.org Restaurant + Menu, so search engines can read dishes and prices. */
function structuredData(menu: PublicMenu, view: ReturnType<typeof menuView>) {
  const { settings } = view
  const offer = (price: number, name?: string) => ({ '@type': 'Offer', price, priceCurrency: 'DZD', ...(name && { name }) })
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: settings.name,
    url: menu.url,
    ...(settings.address && { address: settings.address }),
    ...(settings.phones[0] && { telephone: settings.phones[0].number }),
    ...(view.media.logo && { image: view.media.logo }),
    hasMenu: {
      '@type': 'Menu',
      inLanguage: view.lang,
      hasMenuSection: view.sections.map((section) => ({
        '@type': 'MenuSection',
        name: section.name,
        hasMenuItem: section.items.map((dish) => ({
          '@type': 'MenuItem',
          name: dish.name,
          ...(dish.description && { description: dish.description }),
          ...(dish.image && { image: dish.image.url }),
          ...(dish.variants.length > 0
            ? { offers: dish.variants.map((variant) => offer(variant.price, variant.label)) }
            : dish.price !== null && { offers: offer(dish.price) }),
        })),
      })),
    },
  }
}
