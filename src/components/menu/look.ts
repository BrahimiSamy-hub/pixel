import type { CSSProperties } from 'react'
import type { CardLang } from '@/lib/card-types'
import type { MenuFont, MenuWorld } from '@/lib/menu-types'

type Lettering = {
  latin: string
  arabic: string
  /** Average letter width in em, to make a word fill a given space. */
  width: number
  weight?: number
  stretch?: string
  upper?: boolean
  leading?: number
}

/** `lace`, `chili` and `curtain` belong to one design each and are not offered as a choice. */
type Named = Exclude<MenuFont, 'auto'> | 'lace' | 'chili' | 'curtain'

const letterings: Record<Named, Lettering> = {
  impact: { latin: 'archivo', arabic: 'readex', width: 0.5, weight: 900, stretch: '62%', upper: true, leading: 0.9 },
  comic: { latin: 'luckiest', arabic: 'lalezar', width: 0.64, leading: 1 },
  street: { latin: 'bangers', arabic: 'lalezar', width: 0.47, upper: true, leading: 0.95 },
  candy: { latin: 'titan', arabic: 'baloo', width: 0.66, weight: 800, leading: 0.98 },
  script: { latin: 'kaushan', arabic: 'lemonada', width: 0.52, leading: 1.1 },
  retro: { latin: 'shrikhand', arabic: 'rakkas', width: 0.62, leading: 1.02 },
  deco: { latin: 'federo', arabic: 'ruqaa', width: 0.56, leading: 1.02 },
  classic: { latin: 'fraunces', arabic: 'amiri', width: 0.6, weight: 700, leading: 1.02 },
  poster: { latin: 'anton', arabic: 'lalezar', width: 0.47, leading: 1.12 },
  lace: { latin: 'amarante', arabic: 'ruqaa', width: 0.5, leading: 1.1 },
  curtain: { latin: 'fira', arabic: 'alexandria', width: 0.64, weight: 900, upper: true, leading: 1.05 },
  chili: { latin: 'saira', arabic: 'baloo', width: 0.66, weight: 900, leading: 1 },
  geo: { latin: 'tilt', arabic: 'alexandria', width: 0.68, upper: true, leading: 1.1 },
  brush: { latin: 'satisfy', arabic: 'lemonada', width: 0.46, leading: 1.15 },
  round: { latin: 'quicksand', arabic: 'baloo', width: 0.66, weight: 700, leading: 1.1 },
  modern: { latin: 'alexandria', arabic: 'alexandria', width: 0.66, weight: 400, leading: 1.15 },
  elegant: { latin: 'bigshot', arabic: 'rakkas', width: 0.62, leading: 1.05 },
  ticket: { latin: 'courier', arabic: 'readex', width: 0.62, weight: 700, leading: 1 },
}

const own: Record<MenuWorld, Named> = { braise: 'street', comptoir: 'ticket', vitrine: 'script', maison: 'deco', rapido: 'comic',
  ardoise: 'geo',
  bois: 'poster',
  cacao: 'brush',
  tasse: 'modern',
  mandala: 'lace',
  soleil: 'round',
  festin: 'comic',
  labyrinthe: 'elegant',
  prestige: 'geo',
  piment: 'chili',
  scene: 'curtain',
}

/** The lettering as CSS variables: every title in every world is set with these. */
export function lettering(font: MenuFont, world: MenuWorld, lang: CardLang) {
  const chosen = letterings[font === 'auto' ? own[world] : font]
  const arabic = lang === 'ar'
  // Both families are always listed: a French name on an Arabic page keeps its own lettering.
  const families = [`var(--font-${chosen.latin})`, `var(--font-${chosen.arabic})`]
  return {
    '--display': `${families.join(', ')}, system-ui, sans-serif`,
    '--weight': chosen.weight ?? 400,
    '--stretch': chosen.stretch ?? '100%',
    '--case': chosen.upper ? 'uppercase' : 'none',
    '--leading': arabic ? 1.3 : (chosen.leading ?? 1),
    '--letter': arabic ? Math.max(0.56, chosen.width) : chosen.width,
  } as CSSProperties
}

/** Length of the longest word: with --letter, gives the size that fills the width. */
export const chars = (text: string, least = 4) => ({ '--chars': Math.max(least, ...text.split(/\s+/).map((word) => word.length)) }) as CSSProperties
