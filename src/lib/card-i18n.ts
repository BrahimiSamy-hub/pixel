import type { CardLang } from '@/lib/card-types'

// Landing pages live outside the next-intl tree (/c/…), so their few labels live here.
const dict = {
  fr: {
    call: 'Appeler',
    phone: 'Téléphone',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    directions: 'Itinéraire',
    website: 'Site web',
    seeMenu: 'Voir le menu',
    saveContact: 'Enregistrer le contact',
    links: 'Liens',
    contact: 'Contact',
    share: 'Partager',
    copied: 'Lien copié',
    madeBy: 'Carte digitale par',
    wantOne: 'Je veux la mienne',
    language: 'Langue',
  },
  en: {
    call: 'Call',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    email: 'Email',
    directions: 'Directions',
    website: 'Website',
    seeMenu: 'See the menu',
    saveContact: 'Save contact',
    links: 'Links',
    contact: 'Contact',
    share: 'Share',
    copied: 'Link copied',
    madeBy: 'Digital card by',
    wantOne: 'I want one',
    language: 'Language',
  },
  ar: {
    call: 'اتصال',
    phone: 'الهاتف',
    whatsapp: 'واتساب',
    email: 'البريد',
    directions: 'الاتجاهات',
    website: 'الموقع',
    seeMenu: 'عرض القائمة',
    saveContact: 'حفظ جهة الاتصال',
    links: 'روابط',
    contact: 'التواصل',
    share: 'مشاركة',
    copied: 'تم نسخ الرابط',
    madeBy: 'بطاقة رقمية من',
    wantOne: 'أريد مثلها',
    language: 'اللغة',
  },
} satisfies Record<CardLang, Record<string, string>>

export type CardDict = (typeof dict)['fr']

export function cardDict(lang: CardLang): CardDict {
  return dict[lang]
}

export const langNames: Record<CardLang, string> = { fr: 'Français', en: 'English', ar: 'العربية' }
