import type { CardLang } from './card-types'
import type { ItemTag, Localized } from './menu-types'

// Menu pages live outside the next-intl tree (/m/…), like the cards.
const dict = {
  fr: {
    menu: 'Menu', close: 'Fermer', soldOut: 'Épuisé', onRequest: 'Sur demande',
    call: 'Appeler', directions: 'Itinéraire', language: 'Langue', madeBy: 'Menu digital par', empty: 'Le menu arrive bientôt.', categories: 'Catégories', from: 'dès', top: 'Retour en haut', enjoyed: 'Vous vous êtes régalé ?', review: 'Laissez-nous un avis Google',
    tags: { popular: 'Populaire', new: 'Nouveau', spicy: 'Épicé', vegetarian: 'Végétarien', chef: 'Choix du chef' },
  },
  en: {
    menu: 'Menu', close: 'Close', soldOut: 'Sold out', onRequest: 'On request',
    call: 'Call', directions: 'Directions', language: 'Language', madeBy: 'Digital menu by', empty: 'The menu is coming soon.', categories: 'Categories', from: 'from', top: 'Back to top', enjoyed: 'Did you enjoy it?', review: 'Leave us a Google review',
    tags: { popular: 'Popular', new: 'New', spicy: 'Spicy', vegetarian: 'Vegetarian', chef: "Chef's choice" },
  },
  ar: {
    menu: 'القائمة', close: 'إغلاق', soldOut: 'نفد', onRequest: 'حسب الطلب',
    call: 'اتصال', directions: 'الاتجاهات', language: 'اللغة', madeBy: 'قائمة رقمية من', empty: 'القائمة قريبا.', categories: 'الأقسام', from: 'من', top: 'إلى الأعلى', enjoyed: 'هل أعجبكم الطعام؟', review: 'اتركوا لنا تقييما على Google',
    tags: { popular: 'الأكثر طلبا', new: 'جديد', spicy: 'حار', vegetarian: 'نباتي', chef: 'اختيار الشيف' },
  },
} satisfies Record<CardLang, Record<string, string> | { tags: Record<ItemTag, string> }>

export type MenuDict = (typeof dict)['fr']
export const menuDict = (lang: CardLang): MenuDict => dict[lang]

/** The text in `lang`, else in the menu's own language, else whatever exists. */
export function localize(text: Localized | null | undefined, lang: CardLang, fallback: CardLang): string {
  if (!text) return ''
  return text[lang] ?? text[fallback] ?? text.fr ?? text.en ?? text.ar ?? ''
}

/** 1200 → "1 200" (narrow no-break space). */
export const amount = (value: number) => String(value).replace(/\B(?=(\d{3})+$)/g, '\u202f')
export const currency = (lang: CardLang) => (lang === 'ar' ? 'دج' : 'DA')
