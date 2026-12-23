import type { CardLang } from './card-types'

/** The language a visitor picked in the footer. */
export const LANG_COOKIE = 'menu-lang'

/**
 * The language to open a menu in: the visitor's own choice, else the first one their browser asks
 * for that the menu has, else the menu's. Search engines and link previews ask for none.
 */
export function visitorLang(langs: CardLang[], fallback: CardLang, chosen?: string, accepted?: string | null): CardLang {
  const has = (lang?: string): lang is CardLang => langs.includes(lang as CardLang)
  if (has(chosen)) return chosen
  const wanted = (accepted ?? '')
    .split(',')
    .map((part) => {
      const [tag = '', ...options] = part.trim().toLowerCase().split(';')
      const weight = options.map((option) => option.trim()).find((option) => option.startsWith('q='))
      return { lang: tag.split('-')[0], weight: weight ? Number(weight.slice(2)) || 0 : 1 }
    })
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight)
  return wanted.map(({ lang }) => lang).find(has) ?? fallback
}
