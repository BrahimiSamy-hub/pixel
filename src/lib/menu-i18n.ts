import type { CardLang } from './card-types'
import type { ItemTag, Localized } from './menu-types'

// Menu pages live outside the next-intl tree (/m/…), like the cards.
const dict = {
  fr: {
    menu: 'Menu', close: 'Fermer', soldOut: 'Épuisé', onRequest: 'Sur demande',
    prices: 'Menu et prix', about: (name: string, kinds: string, count: number) => `Menu de ${name} avec les prix en dinars (DA) : ${kinds}. ${count} plats et boissons, à consulter en ligne.`,
    card: 'Contact et infos', call: 'Appeler', directions: 'Itinéraire', language: 'Langue', madeBy: 'Menu digital par', wantOne: 'Je veux le mien', empty: 'Le menu arrive bientôt.', categories: 'Catégories', from: 'dès', top: 'Retour en haut', enjoyed: 'Vous vous êtes régalé ?', review: 'Laissez-nous un avis Google',
    tags: { popular: 'Populaire', new: 'Nouveau', spicy: 'Épicé', vegetarian: 'Végétarien', chef: 'Choix du chef' },
  },
  en: {
    menu: 'Menu', close: 'Close', soldOut: 'Sold out', onRequest: 'On request',
    prices: 'Menu and prices', about: (name: string, kinds: string, count: number) => `${name} menu with prices in Algerian dinars (DA): ${kinds}. ${count} dishes and drinks to browse online.`,
    card: 'Contact and info', call: 'Call', directions: 'Directions', language: 'Language', madeBy: 'Digital menu by', wantOne: 'I want one', empty: 'The menu is coming soon.', categories: 'Categories', from: 'from', top: 'Back to top', enjoyed: 'Did you enjoy it?', review: 'Leave us a Google review',
    tags: { popular: 'Popular', new: 'New', spicy: 'Spicy', vegetarian: 'Vegetarian', chef: "Chef's choice" },
  },
  ar: {
    menu: 'القائمة', close: 'إغلاق', soldOut: 'نفدت الكمية', onRequest: 'حسب الطلب',
    prices: 'القائمة والأسعار', about: (name: string, kinds: string, count: number) => `قائمة ${name} مع الأسعار بالدينار الجزائري (دج): ${kinds}. عدد الأطباق والمشروبات: ${count}.`,
    card: 'التواصل والمعلومات', call: 'اتصال', directions: 'الاتجاهات', language: 'اللغة', madeBy: 'قائمة رقمية من', wantOne: 'أريد مثلها', empty: 'القائمة قريبًا.', categories: 'الأقسام', from: 'من', top: 'إلى الأعلى', enjoyed: 'هل أعجبكم الطعام؟', review: 'اتركوا لنا تقييمًا على Google',
    tags: { popular: 'الأكثر طلبًا', new: 'جديد', spicy: 'حار', vegetarian: 'نباتي', chef: 'اختيار الشيف' },
  },
} satisfies Record<CardLang, Record<string, unknown> & { tags: Record<ItemTag, string> }>

export type MenuDict = (typeof dict)['fr']
export const menuDict = (lang: CardLang): MenuDict => dict[lang]

/** The text in `lang`, else in the menu's own language, else whatever exists. */
export function localize(text: Localized | null | undefined, lang: CardLang, fallback: CardLang): string {
  if (!text) return ''
  return text[lang] ?? text[fallback] ?? text.fr ?? text.en ?? text.ar ?? ''
}

/**
 * Direction of a text the owner wrote: none when it is in the page's own script (it follows the
 * page), else decided by its first letter, as for a French name left on an Arabic page.
 */
export const dirOf = (text: string | undefined, lang: CardLang) => (text && /[\u0600-\u06ff]/.test(text) === (lang === 'ar') ? undefined : 'auto')

// Sizes are typed once, in the menu's own language. These are the words they are made of.
const sizeWords: [RegExp, en: string, ar: string][] = [
  [/^sauce rouge\b/i, 'Red sauce', 'صلصة حمراء'],
  [/^sauce blanche\b/i, 'White sauce', 'صلصة بيضاء'],
  [/^petite?$/i, 'Small', 'صغير'],
  [/^moyen(ne)?$/i, 'Medium', 'متوسط'],
  [/^grande?$/i, 'Large', 'كبير'],
  [/^pm$/i, 'Small', 'صغير'],
  [/^gm$/i, 'Large', 'كبير'],
  [/^classique$/i, 'Classic', 'كلاسيكي'],
  [/^sp[ée]cial$/i, 'Special', 'سبيسيال'],
  [/\bpcs$/i, 'pcs', 'قطع'],
  [/\bcl$/i, 'cl', 'سل'],
  [/(?<=\d )l$/i, 'L', 'لتر'],
]

/** A size label in the page's language; an unknown one stays as it was typed. */
export function sizeLabel(label: string, lang: CardLang): string {
  if (lang === 'fr') return label
  const word = sizeWords.find(([pattern]) => pattern.test(label))
  return word ? label.replace(word[0], lang === 'ar' ? word[2] : word[1]) : label
}

/** 1200 → "1 200" (narrow no-break space). */
export const amount = (value: number) => String(value).replace(/\B(?=(\d{3})+$)/g, '\u202f')
export const currency = (lang: CardLang) => (lang === 'ar' ? 'دج' : 'DA')
