import type { CSSProperties } from 'react'
import { Alexandria, Amarante, Amiri, Anton, Antonio, Aref_Ruqaa, Archivo, Baloo_Bhaijaan_2, Bangers, Barlow, Bigshot_One, Cinzel, Courier_Prime, Damion, Federo, Fira_Sans, Fraunces, Fredoka, Josefin_Sans, Kaushan_Script, Lalezar, League_Gothic, Lemonada, Luckiest_Guy, Montserrat, Nunito, Outfit, Quicksand, Rakkas, Readex_Pro, Saira, Satisfy, Shrikhand, Source_Sans_3, Tilt_Neon, Titan_One } from 'next/font/google'

// All are declared here but only downloaded by the menus that use them, so none is preloaded.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap', preload: false })
const readex = Readex_Pro({ subsets: ['arabic', 'latin'], display: 'swap', preload: false })
const fraunces = Fraunces({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], display: 'swap', preload: false })
const bangers = Bangers({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const luckiest = Luckiest_Guy({ weight: '400', subsets: ['latin'], display: 'swap', preload: false })
const titan = Titan_One({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const kaushan = Kaushan_Script({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const shrikhand = Shrikhand({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const federo = Federo({ weight: '400', subsets: ['latin'], display: 'swap', preload: false })
const courier = Courier_Prime({ weight: ['400', '700'], subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const amarante = Amarante({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const barlow = Barlow({ weight: ['600', '700'], subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const bigshot = Bigshot_One({ weight: '400', subsets: ['latin'], display: 'swap', preload: false })
const damion = Damion({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const montserrat = Montserrat({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const nunito = Nunito({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const fira = Fira_Sans({ weight: '900', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const league = League_Gothic({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const source = Source_Sans_3({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const outfit = Outfit({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const saira = Saira({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const quicksand = Quicksand({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const satisfy = Satisfy({ weight: '400', subsets: ['latin'], display: 'swap', preload: false })
const tilt = Tilt_Neon({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const alexandria = Alexandria({ subsets: ['latin', 'latin-ext', 'arabic'], display: 'swap', preload: false })
const anton = Anton({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const antonio = Antonio({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const cinzel = Cinzel({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const fredoka = Fredoka({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const josefin = Josefin_Sans({ subsets: ['latin', 'latin-ext'], display: 'swap', preload: false })
const lalezar = Lalezar({ weight: '400', subsets: ['arabic'], display: 'swap', preload: false })
const baloo = Baloo_Bhaijaan_2({ subsets: ['arabic'], display: 'swap', preload: false })
const lemonada = Lemonada({ subsets: ['arabic'], display: 'swap', preload: false })
const rakkas = Rakkas({ weight: '400', subsets: ['arabic'], display: 'swap', preload: false })
const ruqaa = Aref_Ruqaa({ weight: ['400', '700'], subsets: ['arabic'], display: 'swap', preload: false })
const amiri = Amiri({ weight: ['400', '700'], subsets: ['arabic'], display: 'swap', preload: false })

const families = { archivo, readex, fraunces, bangers, luckiest, titan, kaushan, shrikhand, federo, courier, amarante, barlow, bigshot, damion, montserrat, nunito, outfit, saira, fira, league, source, quicksand, satisfy, tilt, alexandria, anton, antonio, cinzel, fredoka, josefin, lalezar, baloo, lemonada, rakkas, ruqaa, amiri }

/**
 * `--font-<name>` for each family, without the "… Fallback" next/font appends: that one is Arial
 * or Times, which have Arabic letters and would win over the Arabic font listed after it.
 */
export const menuFontVariables = Object.fromEntries(
  Object.entries(families).map(([name, font]) => [`--font-${name}`, font.style.fontFamily.split(',')[0]]),
) as CSSProperties
