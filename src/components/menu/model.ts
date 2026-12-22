import type { CardLang } from '@/lib/card-types'
import { localize } from '@/lib/menu-i18n'
import type { MenuCategory, MenuItem, PublicMenu } from '@/lib/menu-types'
import { type ArtName, artFor } from './art'

/** The menu with its texts already in the page's language: what every world draws. */
export type Dish = Omit<MenuItem, 'name' | 'description'> & {
  name: string
  description: string
  /** The name in the menu's other language, for the designs that print both. */
  alt: string
  /** A drawing that fits this very dish (null: nothing in its name says what it is). */
  art: ArtName | null
}
export type Section = Omit<MenuCategory, 'name' | 'description' | 'items'> & { anchor: string; name: string; description: string; alt: string; art: ArtName; items: Dish[] }
export type MenuView = Omit<PublicMenu, 'categories'> & { lang: CardLang; sections: Section[] }

export function menuView(menu: PublicMenu, lang: CardLang): MenuView {
  const { categories, ...rest } = menu
  const text = (value: MenuItem['description']) => localize(value, lang, menu.settings.defaultLang)
  const alt = (value: MenuItem['name']) => {
    const other = lang === 'ar' ? (value.fr ?? value.en) : value.ar
    return other && other !== text(value) ? other : ''
  }
  return {
    ...rest,
    lang,
    sections: categories.map((category, index) => ({
      ...category,
      anchor: `c${index + 1}`,
      name: text(category.name),
      alt: alt(category.name),
      description: text(category.description),
      art: artFor(category.name) ?? artFor(...category.items.map((item) => item.name)) ?? 'plate',
      items: category.items.map((item) => ({ ...item, name: text(item.name), alt: alt(item.name), description: text(item.description), art: artFor(item.name) })),
    })),
  }
}

/** Every world gets the same props. */
export type WorldProps = { menu: MenuView }
