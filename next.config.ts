import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

// Old English slugs that were indexed before the French slugs became canonical.
const legacyPortfolio: Array<[from: string, to: string]> = [
  ['conception', 'creative'],
  ['print', 'creative'],
  ['social', 'creative'],
  ['digital', 'dev'],
  ['video', 'photo'],
]

const legacySlugs: Array<[from: string, to: string]> = [
  ['about-us', 'a-propos'],
  ['advertisement', 'publicite'],
  ['checkout', 'paiement'],
  ['development', 'developpement'],
  ['graphic-design', 'design-graphique'],
  ['privacy-policy', 'politique-de-confidentialite'],
  ['shop', 'boutique'],
  ['sounds', 'sons'],
  ['terms', 'loup-garou-regles'],
  ['testimonials', 'temoignages'],
  ['wedding', 'mariage'],
]

// App share links: /application/<service> opens that service in the Pixel app when it is installed
// (universal links / App Links, see public/.well-known), otherwise it lands on the service's page.
const appServicePages: Array<[service: string, page: string]> = [
  ['creative', 'design-graphique'],
  ['photo', 'photo-lab'],
  ['dev', 'developpement'],
  ['events', 'mariage'],
  ['sounds', 'sons'],
  ['enseigne', 'publicite'],
  ['tapini', 'tapini'],
]

// Images uploaded in the ERP (shop, portfolio…) are served by the Pixel API's file server.
const filesUrl = new URL(process.env.PIXEL_FILES_URL ?? 'http://localhost:4000/files')

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Development reads images from the API on localhost, which Next blocks by default.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== 'production',
    remotePatterns: [
      {
        protocol: filesUrl.protocol.replace(':', '') as 'http' | 'https',
        hostname: filesUrl.hostname,
        ...(filesUrl.port && { port: filesUrl.port }),
        pathname: `${filesUrl.pathname.replace(/\/$/, '')}/**`,
      },
      { protocol: 'https', hostname: 'img.youtube.com', pathname: '/vi/**' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        // Apple reads this file (no extension) as JSON.
        source: '/.well-known/apple-app-site-association',
        headers: [{ key: 'Content-Type', value: 'application/json' }],
      },
      {
        source: '/:file*.(ico|png|svg|jpg|jpeg|webp|avif|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
  async redirects() {
    return [
      ...legacySlugs.flatMap(([from, to]) => [
        { source: `/:locale(fr|en|ar)/${from}`, destination: `/:locale/${to}`, permanent: true },
        { source: `/${from}`, destination: `/fr/${to}`, permanent: true },
      ]),
      ...appServicePages.flatMap(([service, page]) => [
        { source: `/:locale(fr|en|ar)/application/${service}`, destination: `/:locale/${page}`, permanent: false },
        { source: `/application/${service}`, destination: `/fr/${page}`, permanent: false },
      ]),
      // The cart is a sidebar now; the old checkout page sends people to the shop.
      { source: '/:locale(fr|en|ar)/paiement', destination: '/:locale/boutique', permanent: true },
      { source: '/paiement', destination: '/fr/boutique', permanent: true },
      // The portfolio used to filter by medium; it now filters by service, like the mobile app.
      ...legacyPortfolio.map(([from, to]) => ({ source: `/:locale(fr|en|ar)/portfolio/${from}`, destination: `/:locale/portfolio/${to}`, permanent: true })),
    ]
  },
}

export default withNextIntl(nextConfig)
