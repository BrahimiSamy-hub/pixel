import { solutionPaths } from '@/data/solution-paths'

/** `sell` has no page of its own: it opens the list of products (data/solution-paths.ts). */
export const mainNav = [
  { key: 'home', href: '/' },
  { key: 'services', href: '/services' },
  { key: 'sell', href: null },
  { key: 'portfolio', href: '/portfolio' },
  { key: 'shop', href: '/boutique' },
  { key: 'blog', href: '/blog' },
  { key: 'contact', href: '/contact' },
] as const

export type NavKey = (typeof mainNav)[number]['key']

/** Paths that also light up a nav item (e.g. studio pages belong to "Services"). */
const sections: Record<string, NavKey> = {
  '/services': 'services',
  '/photo-lab': 'services',
  '/design-graphique': 'services',
  '/mariage': 'services',
  '/developpement': 'services',
  '/sons': 'services',
  '/publicite': 'services',
  '/tapini': 'services',
  ...Object.fromEntries(Object.values(solutionPaths).map((path) => [path, 'sell' as const])),
  '/portfolio': 'portfolio',
  '/boutique': 'shop',
  '/product': 'shop',
  '/loup-garou-regles': 'shop',
  '/blog': 'blog',
  '/contact': 'contact',
}

export function activeNavKey(pathname: string): NavKey | null {
  if (pathname === '/') return 'home'
  const first = `/${pathname.split('/')[1] ?? ''}`
  return sections[first] ?? null
}

export const cities = [
  { key: 'batna', href: '/agence-batna' },
  { key: 'alger', href: '/agence-alger' },
  { key: 'oran', href: '/agence-oran' },
  { key: 'constantine', href: '/agence-constantine' },
  { key: 'annaba', href: '/agence-annaba' },
  { key: 'setif', href: '/agence-setif' },
] as const

export type CityKey = (typeof cities)[number]['key']
