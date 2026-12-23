/** The products under "Vendez plus": each one has its own page, share card and link in the navbar. */
export const solutionKeys = ['menu', 'pos', 'card', 'qr'] as const
export type SolutionKey = (typeof solutionKeys)[number]

export const solutionPaths = {
  menu: '/menu-digital',
  pos: '/caisse-pos',
  card: '/carte-visite-digitale',
  qr: '/generateur-qr-code',
} as const satisfies Record<SolutionKey, string>
