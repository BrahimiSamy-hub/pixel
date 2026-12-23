import { ensureContrast, luminance, mix, onColor } from '@/lib/color'
import type { MenuWorld } from '@/lib/menu-types'
import { net } from '../worlds/rapido'

/** What a printed card takes from each design of the menu. */
export type PrintLook = {
  ground: string
  /** The colour the background picture was painted in: any other one is laid over it. */
  painted?: string
  ink: string
  title: string
  /** The sign with the table number. */
  sign: string
  signInk: string
  /** Behind the logo in the middle of the QR code; the logos are drawn for this colour. */
  tile: string
  decor?: 'curtain' | 'drip' | 'mandala' | 'frame'
}

const picture = (name: string, shade = 0) => `${shade ? `linear-gradient(rgb(0 0 0 / ${shade}), rgb(0 0 0 / ${shade})), ` : ''}url(/menu/poster/ground-${name}.webp) 50% 0 / cover`

export function printLook(world: MenuWorld, p: string, a: string): PrintLook {
  const sign = { sign: a, signInk: onColor(a) }
  switch (world) {
    case 'ardoise':
      return { ground: picture('ardoise'), painted: '#0d0d0d', ink: '#fff', title: a, sign: '#c8161d', signInk: '#fff', tile: mix(p, '#ffffff', 0.08) }
    case 'bois':
      return { ground: picture('bois', 0.2), painted: '#5a2e16', ink: '#fff', title: '#fff', ...sign, signInk: '#fff', tile: mix(p, '#000000', 0.35) }
    case 'cacao':
      return { ground: `repeating-linear-gradient(90deg, ${p} 0 1.9cqw, ${mix(p, '#000000', 0.25)} 1.9cqw 3.8cqw)`, ink: '#fff', title: '#fff', ...sign, tile: p }
    case 'tasse':
      return { ground: 'url(/menu/poster/ground-tasse.webp) 50% 0 / 100% auto', ink: p, title: p, sign: p, signInk: '#fff', tile: '#e6e2dd' }
    case 'mandala':
      return { ground: p, ink: '#fff', title: a, ...sign, tile: p, decor: 'mandala' }
    case 'soleil':
      return { ground: picture('soleil'), painted: '#fdd005', ink: '#3d2200', title: '#3d2200', ...sign, signInk: '#fff', tile: p }
    case 'festin':
      return { ground: picture('festin'), painted: '#c4141c', ink: '#fff', title: '#ffd21f', sign: '#231f20', signInk: '#ffc52f', tile: mix(p, '#000000', 0.25) }
    case 'labyrinthe':
      return { ground: picture('labyrinthe'), painted: '#d40a10', ink: '#fff', title: '#fff', sign: '#fff', signInk: '#2a0f0a', tile: '#ffffff', decor: 'drip' }
    case 'prestige':
      return { ground: picture('prestige'), painted: '#161616', ink: '#fff', title: a, sign: a, signInk: '#161616', tile: p, decor: 'frame' }
    case 'piment':
      return { ground: picture('piment', 0.08), painted: '#ed1c24', ink: '#fff', title: '#fff', ...sign, tile: p }
    case 'scene':
      return { ground: a, ink: p, title: p, sign: p, signInk: a, tile: a, decor: 'curtain' }
    case 'rapido': {
      const brand = luminance(p) > 0.18 ? mix(p, '#000000', 0.55) : p
      const night = mix(brand, '#292555', 0.75)
      return { ground: `${net} 50% 0 / 30cqw, linear-gradient(90deg, ${night}, ${mix(brand, night, 0.45)} 52%, ${brand})`, ink: '#fff', title: '#fff', ...sign, signInk: '#fff', tile: mix(brand, night, 0.6) }
    }
    default: {
      const deep = mix(p, '#000000', 0.55)
      return { ground: `radial-gradient(120% 70% at 50% 20%, ${mix(p, '#000000', 0.2)}, ${deep})`, ink: '#fff', title: ensureContrast(a, deep), ...sign, tile: deep }
    }
  }
}
