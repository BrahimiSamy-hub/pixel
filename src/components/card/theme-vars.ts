import type { CardData, CardFont } from '@/lib/card-types'
import { ensureContrast, mix, onColor } from '@/lib/color'

/** The name's lettering and the text's, each with an Arabic partner. Families: menu/fonts.ts. */
const fonts: Record<CardFont, { display: [string, string]; text: [string, string]; weight: number; size?: number }> = {
  modern: { display: ['archivo', 'readex'], text: ['archivo', 'readex'], weight: 800 },
  round: { display: ['nunito', 'baloo'], text: ['nunito', 'baloo'], weight: 800 },
  geo: { display: ['outfit', 'alexandria'], text: ['outfit', 'alexandria'], weight: 700 },
  elegant: { display: ['cinzel', 'ruqaa'], text: ['josefin', 'readex'], weight: 700, size: 0.92 },
  classic: { display: ['fraunces', 'amiri'], text: ['source', 'readex'], weight: 700 },
  poster: { display: ['anton', 'lalezar'], text: ['archivo', 'readex'], weight: 400, size: 1.08 },
}

const stack = ([latin, arabic]: [string, string]) => `var(--font-${latin}), var(--font-${arabic}), system-ui, sans-serif`

/**
 * CSS custom properties of a client's card. The page is always white; the client's colours are
 * nudged until they read well on it (WCAG AA for text).
 */
export function cardVars({ colors: { primary: p, accent: a }, font }: Pick<CardData, 'colors' | 'font'>) {
  const lettering = fonts[font] ?? fonts.modern
  const tint = mix(p, '#ffffff', 0.9)
  return {
    '--p': p,
    '--a': a,
    '--on-p': onColor(p),
    '--p-text': ensureContrast(p, tint),
    // A very pale main colour still needs a visible button.
    '--edge': ensureContrast(p, '#ffffff', 1.6),
    '--tint': tint,
    '--display': stack(lettering.display),
    '--text': stack(lettering.text),
    '--display-weight': String(lettering.weight),
    '--display-size': String(lettering.size ?? 1),
  } as Record<string, string>
}
